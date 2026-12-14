import React, { useState, useEffect, useRef } from 'react';
import { campaignData, hints } from '../campaignData';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Gift, ChevronRight, Trophy, Bug, BookOpen, Share2, ChevronLeft } from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { logGameEvent, logEvent } from '../utils/analytics';
import { recordLevelComplete, recordDefinitionRead } from '../utils/playerStats';
import ReportBug from '../components/ReportBug';
import TutorialOverlay from '../components/TutorialOverlay';
import Confetti from '../components/Confetti';
import { AdMob, BannerAdSize, BannerAdPosition, RewardAdPluginEvents } from '@capacitor-community/admob';

// true only in the closed-testing build (npm run build:android:test) so testers see Google test ads
import { AD_UNITS, IS_IOS, IOS_USING_TEST_UNITS } from '../utils/adUnits';
const ADMOB_TESTING = import.meta.env.VITE_ADMOB_TESTING === 'true' || IOS_USING_TEST_UNITS;
import { Capacitor } from '@capacitor/core';
import { playPopSound, playSuccessChime, playVictorySound } from '../utils/audio';
import '../App.css';

// StickyBanner removed for Monetag integration

import { WEB_ADS_ENABLED, IS_CRAZYGAMES, asset } from '../utils/buildTarget';
import { isFamilyFriendly } from '../utils/levelFilter';
import { crazyGamesGameplayStart, crazyGamesGameplayStop, crazyGamesHappytime } from '../utils/crazygames';
import { COUNTRIES, countryForLevel, flagOf } from '../utils/countries';

// Adsterra smartlink: website only. Compiled out of Android (AdMob-only) and portal builds.
const SMARTLINK_URL = WEB_ADS_ENABLED ? "https://www.effectivecpmnetwork.com/cubvc6j8?key=b4a745e0a1cd15fc948537eb585d9f31" : null;

const JumbleRow = ({ jumbleData, onSolve, isSolved, index, onBonusWord }) => {
  const [guess, setGuess] = useState(new Array(jumbleData.answer.length).fill(''));
  const inputsRef = useRef([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isWrong, setIsWrong] = useState(false);

  useEffect(() => {
    setGuess(new Array(jumbleData.answer.length).fill(''));
  }, [jumbleData]);

  const handleChange = async (val, charIndex) => {
    if (isSolved || isChecking || isWrong) return;
    const newGuess = [...guess];
    newGuess[charIndex] = val.toUpperCase();
    setGuess(newGuess);
    if (val) playPopSound();

    if (val && charIndex < jumbleData.answer.length - 1) {
      inputsRef.current[charIndex + 1]?.focus();
    }

    const guessedWord = newGuess.join('');
    if (guessedWord.length === jumbleData.answer.length) {
      if (guessedWord === jumbleData.answer) {
        onSolve(index, guessedWord);
      } else {
        let isBonus = false;
        const jumbleChars = jumbleData.jumble.split('').sort().join('');
        const guessChars = guessedWord.split('').sort().join('');
        if (jumbleChars === guessChars && onBonusWord) {
          setIsChecking(true);
          isBonus = await onBonusWord(guessedWord);
          setIsChecking(false);
          if (isBonus) {
            setGuess(new Array(jumbleData.answer.length).fill(''));
            setTimeout(() => {
              if (inputsRef.current[0]) inputsRef.current[0].focus();
            }, 50);
          }
          if (isBonus) return;
        }
        if (IS_CRAZYGAMES) {
          // Wrong word: shake the row, then clear it for another try
          setIsWrong(true);
          setTimeout(() => {
            setIsWrong(false);
            setGuess(new Array(jumbleData.answer.length).fill(''));
            inputsRef.current[0]?.focus();
          }, 350);
        }
      }
    }
  };

  const handleKeyDown = (e, charIndex) => {
    if (e.key === 'Backspace' && !guess[charIndex] && charIndex > 0) {
      inputsRef.current[charIndex - 1]?.focus();
    }
  };

  return (
    <div className={`jumble-row ${isSolved ? 'solved' : ''} ${isWrong ? 'wrong' : 'animate-fade'}`} style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="jumble-clue">{jumbleData.jumble}</div>
      <div className="input-group">
        {jumbleData.answer.split('').map((_, i) => (
          <div key={i} className={`input-wrapper ${jumbleData.circles.includes(i) ? 'circled' : ''}`}>
            <input
              ref={el => inputsRef.current[i] = el}
              type="text"
              maxLength="1"
              value={guess[i]}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              disabled={isSolved}
              className="char-input"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

function Game({ isDaily = false, onAchievementCheck }) {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [showBugReport, setShowBugReport] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [levelIndex, setLevelIndex] = useState(() => {
    if (isDaily) {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const diff = now - start;
      const oneDay = 1000 * 60 * 60 * 24;
      const dayOfYear = Math.floor(diff / oneDay);
      return dayOfYear % campaignData.length;
    }
    const saved = localStorage.getItem('scrambl_level');
    return saved !== null ? parseInt(saved, 10) : 0;
  });

  const levelData = campaignData[levelIndex];
  
  const [solvedJumbles, setSolvedJumbles] = useState([]);
  const [showMeta, setShowMeta] = useState(false);
  const [metaGuess, setMetaGuess] = useState([]);
  const [metaHint, setMetaHint] = useState("");
  const [wordDefinition, setWordDefinition] = useState(null);
  const [isTutorialActive, setIsTutorialActive] = useState(false);
  const [isAdFree, setIsAdFree] = useState(() => localStorage.getItem('scrambl_no_ads') === 'true');
  const [bonusNotification, setBonusNotification] = useState(null);
  const metaInputsRef = useRef([]);
  const hintedRef = useRef(new Set()); // meta boxes filled by a hint

  const handleBonusWord = async (word) => {
    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`,
        IS_CRAZYGAMES ? { signal: AbortSignal.timeout(700) } : undefined // never hold up typing on a slow dictionary
      );
      if (res.ok) {
        const coinsEarned = word.length;
        const currentCoins = parseInt(localStorage.getItem('scrambl_coins') || '0', 10);
        localStorage.setItem('scrambl_coins', (currentCoins + coinsEarned).toString());
        playSuccessChime();
        setBonusNotification(`✨ Bonus Word: ${word} (+${coinsEarned} Coins)`);
        setTimeout(() => setBonusNotification(null), 2500);
        return true;
      }
    } catch (e) {
      // Ignore network errors
    }
    return false;
  };

  useEffect(() => {
    if (Capacitor.isNativePlatform() && !isAdFree) {
      // iOS 14.5+: ask for App Tracking Transparency before ads load (Apple requirement)
      const ready = IS_IOS ? AdMob.requestTrackingAuthorization().catch(() => {}) : Promise.resolve();
      ready.then(() => AdMob.initialize({
        initializeForTesting: ADMOB_TESTING,
      })).then(async () => {
        try {
          await AdMob.showBanner({
            adId: AD_UNITS.banner,
            adSize: BannerAdSize.BANNER,
            position: BannerAdPosition.BOTTOM_CENTER,
            margin: 0,
            isTesting: ADMOB_TESTING
          });
        } catch (e) {
          console.error("AdMob Banner failed to load", e);
        }
      }).catch(err => console.error("AdMob Init Error", err));
    }

    return () => {
      if (Capacitor.isNativePlatform()) {
         AdMob.hideBanner().catch(() => {});
      }
    };
  }, [isAdFree]);

  useEffect(() => {
    if (levelData) {
      setSolvedJumbles(new Array(levelData.puzzle.jumbles.length).fill(null));
      setMetaGuess(new Array(levelData.puzzle.meta.answer.length).fill(''));
      setShowMeta(false);
      hintedRef.current.clear();
      setShowConfetti(false);
      
      // One bright scene that matches the store art, tinted per country (headings stay readable)
      document.body.classList.add('cg-scene');
      document.body.dataset.tint = isDaily ? 4 : COUNTRIES.indexOf(countryForLevel(levelIndex)) % 5;
    }
    return () => {
      document.body.classList.remove('cg-scene');
      document.body.style.backgroundImage = '';
      document.body.style.background = '';
    };
  }, [levelData, isDaily]);

  useEffect(() => {
    if (!isDaily) {
      localStorage.setItem('scrambl_level', levelIndex.toString());
      
      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        setDoc(userRef, { campaignLevel: levelIndex, displayName: currentUser.displayName || currentUser.email.split('@')[0] }, { merge: true });
      }
    }
  }, [levelIndex, isDaily, currentUser]);

  const isAllJumblesSolved = solvedJumbles.length > 0 && solvedJumbles.every(s => s !== null);
  const metaAnswer = levelData?.puzzle?.meta?.answer || '';
  const isMetaSolved = metaAnswer ? metaGuess.join('') === metaAnswer : false;

  // CrazyGames: report when the player is actually playing (not on the victory card or in menus)
  useEffect(() => {
    if (!IS_CRAZYGAMES || isMetaSolved) return;
    crazyGamesGameplayStart();
    return crazyGamesGameplayStop;
  }, [levelIndex, isMetaSolved]);

  // CrazyGames (mostly desktop): keep the keyboard on the next empty box, then on Next Level
  useEffect(() => {
    if (!IS_CRAZYGAMES) return;
    const t = setTimeout(() => {
      const next = isMetaSolved
        ? document.querySelector('.victory-next')
        : [...document.querySelectorAll('.char-input:not(:disabled)')].find((el) => !el.value);
      next?.focus();
    }, 60);
    return () => clearTimeout(t);
  }, [levelIndex, solvedJumbles, showMeta, isMetaSolved]);

  const handleJumbleSolve = (index, word) => {
    const newSolved = [...solvedJumbles];
    newSolved[index] = word;
    setSolvedJumbles(newSolved);
    playSuccessChime();
  };

  useEffect(() => {
    if (isAllJumblesSolved && !showMeta) {
      const timer = setTimeout(() => {
        setShowMeta(true);
        // Auto-hint the first letter to reduce difficulty
        const answer = levelData.puzzle.meta.answer;
        if (answer) {
          const newGuess = new Array(answer.length).fill('');
          newGuess[0] = answer[0];
          setMetaGuess(newGuess);
          
          // Built-in clue first: works offline and needs no network
          const local = hints[answer];
          if (local) {
            setMetaHint('');
            setWordDefinition({ word: answer, partOfSpeech: local.pos, definition: local.def, example: '', phonetic: local.ph });
            return;
          }
          // Fetch dynamic hint and word definition
          fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${answer.toLowerCase()}`)
            .then(res => res.json())
            .then(data => {
              if (data && data.length > 0 && data[0].meanings.length > 0
                && (!IS_CRAZYGAMES || isFamilyFriendly(data[0].meanings[0].definitions[0].definition))) {
                const meaning = data[0].meanings[0];
                const definition = meaning.definitions[0].definition.trim().replace(/[:;,]$/, '.');
                setMetaHint(`Hint: ${definition}`);
                // Store full definition for post-solve display
                setWordDefinition({
                  word: answer,
                  partOfSpeech: meaning.partOfSpeech || '',
                  definition: definition,
                  example: meaning.definitions[0].example || '',
                  phonetic: data[0].phonetic || (data[0].phonetics && data[0].phonetics.find(p => p.text)?.text) || '',
                });
              } else {
                setMetaHint("");
                setWordDefinition(null);
              }
            })
            .catch(() => { setMetaHint(""); setWordDefinition(null); });
        }
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isAllJumblesSolved, showMeta, levelData]);

  // Trigger confetti and achievement check when meta is solved
  useEffect(() => {
    if (isMetaSolved) {
      setShowConfetti(true);
      playVictorySound();
      crazyGamesHappytime();
      recordLevelComplete();
      
      // Track definition read
      if (wordDefinition) {
        recordDefinitionRead();
      }

      // Check for early bird (daily before noon)
      if (isDaily && new Date().getHours() < 12) {
        localStorage.setItem('scrambl_early_bird', 'true');
      }

      // Trigger achievement check with slight delay for visual effect
      setTimeout(() => {
        onAchievementCheck?.();
      }, 1500);

      // Stop confetti after a bit
      const confettiTimer = setTimeout(() => setShowConfetti(false), 3500);
      return () => clearTimeout(confettiTimer);
    }
  }, [isMetaSolved]);

  const getCircledLetters = () => {
    let letters = [];
    levelData.puzzle.jumbles.forEach((j, idx) => {
      const solvedWord = solvedJumbles[idx];
      if (solvedWord) {
        j.circles.forEach(circleIdx => {
          letters.push(solvedWord[circleIdx]);
        });
      }
    });
    // Random order reshuffles on every keystroke; keep it still on CrazyGames
    return IS_CRAZYGAMES ? letters.sort() : letters.sort(() => Math.random() - 0.5);
  };

  const handleMetaChange = (val, i) => {
    if (isMetaSolved) return;
    const newGuess = [...metaGuess];
    newGuess[i] = val.toUpperCase();
    setMetaGuess(newGuess);
    if (val) playPopSound();

    if (val && i < levelData.puzzle.meta.answer.length - 1) {
      metaInputsRef.current[i + 1]?.focus();
    }

    const full = newGuess.join('');
    if (IS_CRAZYGAMES && full.length === metaAnswer.length && full !== metaAnswer) {
      // Wrong answer: clear it for another try, keeping the free first letter and any hints
      setTimeout(() => {
        setMetaGuess(newGuess.map((c, idx) => (idx === 0 || hintedRef.current.has(idx) ? metaAnswer[idx] : '')));
        setTimeout(() => {
          [...document.querySelectorAll('.char-input:not(:disabled)')].find((el) => !el.value)?.focus();
        }, 30);
      }, 450);
    }
  };

  const handleMetaKeyDown = (e, charIndex) => {
    if (e.key === 'Backspace' && !metaGuess[charIndex] && charIndex > 1) { // Stop at index 1 because index 0 is auto-hinted
      metaInputsRef.current[charIndex - 1]?.focus();
    }
  };

  const showInterstitialAd = async (callback) => {
    let adCalled = false;
    const safeCallback = () => {
      if (!adCalled) {
        adCalled = true;
        callback();
      }
    };

    if (Capacitor.isNativePlatform()) {
      try {
        await AdMob.prepareInterstitial({
           adId: AD_UNITS.interstitial,
           isTesting: ADMOB_TESTING
        });
        await AdMob.showInterstitial();
        // The ad closes eventually, but we can safely call callback right after show returns or add listeners.
        // For simplicity, calling safeCallback immediately after showing starts.
        safeCallback();
      } catch (e) {
        console.error("AdMob Interstitial failed", e);
        safeCallback();
      }
      return;
    }

    if (IS_CRAZYGAMES) { safeCallback(); return; }

    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isDev) {
      setTimeout(safeCallback, 800);
      return;
    }

    if (!SMARTLINK_URL) { safeCallback(); return; }

    // Adsterra Smartlink Interstitial Fallback for Web
    // Pop up ad in a new tab, then proceed to the next level
    window.open(SMARTLINK_URL, '_blank');
    safeCallback();
  };

  const handleShare = async () => {
    const streak = parseInt(localStorage.getItem('scrambl_daily_streak') || '0', 10);
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const streakEmojis = Array(Math.min(streak, 10)).fill('🔥').join('');
    
    const shareText = [
      `🌍 Scrambl Daily #${dayOfYear}`,
      `🔥 Streak: ${streak} ${streakEmojis}`,
      `🟩🟩🟩🟩🟩 Solved!`,
      ``,
      `Can you unscramble the world?`,
      `▶️ https://wordscrambl.com`
    ].join('\n');
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Scrambl Daily Challenge',
          text: shareText
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(shareText);
      // Show a brief visual confirmation instead of an ugly alert()
      const btn = document.querySelector('.share-btn-daily');
      if (btn) {
        btn.textContent = '✅ Copied!';
        setTimeout(() => { btn.textContent = '📋 Share Results'; }, 2000);
      }
    }
  };

  const advanceLevel = () => {
    if (isDaily) {
      const todayStr = new Date().toDateString();
      const lastDaily = localStorage.getItem('scrambl_last_daily');
      if (lastDaily !== todayStr) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        let streak = parseInt(localStorage.getItem('scrambl_daily_streak') || '0', 10);
        if (lastDaily === yesterday.toDateString()) {
          streak += 1;
        } else {
          streak = 1;
        }
        localStorage.setItem('scrambl_daily_streak', streak.toString());
        localStorage.setItem('scrambl_last_daily', todayStr);
      }
      
      const currentCoins = parseInt(localStorage.getItem('scrambl_coins') || '0', 10);
      localStorage.setItem('scrambl_coins', (currentCoins + 5).toString());
      
      navigate('/');
      return;
    }

    const nextLevelIndex = levelIndex + 1;
    logGameEvent(levelIndex + 1, "Level Complete");
    
    // Grant coins
    const currentCoins = parseInt(localStorage.getItem('scrambl_coins') || '0', 10);
    localStorage.setItem('scrambl_coins', (currentCoins + 2).toString());
    
    const processAdvance = () => {
      if (nextLevelIndex < campaignData.length) {
        setLevelIndex(nextLevelIndex);
      } else {
        setLevelIndex(nextLevelIndex);
      }
    };
    
    if (!isAdFree && nextLevelIndex > 0 && nextLevelIndex % 3 === 0) {
      showInterstitialAd(processAdvance);
    } else {
      processAdvance();
    }
  };

  if (!levelData) {
    return (
      <div className="app-container">
        <Helmet>
          <title>{`World complete! | Word Scrambl`}</title>
        </Helmet>
        <div className="glass-panel" style={{textAlign: 'center'}}>
          <Trophy size={64} color="var(--success-color)" style={{marginBottom: '20px'}} />
          <h1 className="title">Word Scrambl</h1>
          <h2 style={{marginTop: '20px', color: 'var(--success-color)', fontSize: '2rem'}}>You've unscrambled the whole world! 🤯</h2>
          <p style={{marginTop: '15px', color: 'var(--text-secondary)', fontSize: '1.2rem'}}>
            Wow. We are currently cooking up more puzzles in the kitchen. We'll be back soon!
          </p>
          <button className="btn btn-primary" onClick={() => setLevelIndex(0)} style={{marginTop: '30px'}}>
            Play Again from Start
          </button>
        </div>
      </div>
    );
  }

  const showRewardedAd = async () => {
    if (Capacitor.isNativePlatform()) {
      try {
        // Register listeners BEFORE preparing/showing the ad
        const rewardListener = await AdMob.addListener(
          RewardAdPluginEvents.Rewarded,
          () => {
            grantHint();
          }
        );

        // Clean up all listeners when ad closes to prevent duplicates
        const closeListener = await AdMob.addListener(
          RewardAdPluginEvents.Dismissed,
          () => {
            rewardListener.remove();
            closeListener.remove();
          }
        );

        await AdMob.prepareRewardVideoAd({
           adId: AD_UNITS.rewarded,
           isTesting: ADMOB_TESTING
        });
        
        await AdMob.showRewardVideoAd();
      } catch (e) {
        console.error("AdMob Rewarded failed", e);
        // Fallback grant if ad fails to load
        grantHint();
      }
      return;
    }

    if (IS_CRAZYGAMES) { grantHint(); return; } // hints are free there until ads are enabled (Full Launch)

    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isDev) {
      setTimeout(() => grantHint(), 1500);
      return;
    }

    if (!SMARTLINK_URL) { grantHint(); return; }

    // Adsterra Smartlink Rewarded Click for Web
    // Open ad in a new tab, then grant the hint as a reward
    window.open(SMARTLINK_URL, '_blank');
    grantHint();
  };

  const grantHint = () => {
    const emptyIndices = metaGuess.map((g, idx) => g === '' ? idx : null).filter(idx => idx !== null);
    if (emptyIndices.length > 0) {
      const randomIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
      const newGuess = [...metaGuess];
      newGuess[randomIdx] = levelData.puzzle.meta.answer[randomIdx];
      hintedRef.current.add(randomIdx);
      setMetaGuess(newGuess);
    }
  };

  return (
    <div className={`app-container ${isTutorialActive ? 'tutorial-active' : ''}`}>
      <Helmet>
        <title>{`${levelData.countryName} – Level ${levelIndex + 1} | Word Scrambl`}</title>
        <meta name="description" content={`Unscramble words from ${levelData.countryName} and solve the meta-puzzle!`} />
      </Helmet>

      {/* Confetti */}
      <Confetti active={showConfetti} />

      {levelIndex === 0 && !IS_CRAZYGAMES && (
        <TutorialOverlay onComplete={() => setIsTutorialActive(false)} />
      )}

      {bonusNotification && (
        <div className="bonus-toast animate-slide-up" style={{
          position: 'fixed', top: '80px', left: '50%', transform: 'translateX(-50%)',
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)', color: 'white',
          padding: '12px 24px', borderRadius: '30px', fontWeight: 'bold', zIndex: 1000,
          boxShadow: '0 10px 25px rgba(245, 158, 11, 0.4)', fontSize: '1.1rem', pointerEvents: 'none'
        }}>
          {bonusNotification}
        </div>
      )}

      <div className="header-nav" style={{ position: 'absolute', top: '20px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', zIndex: 10 }}>
        <button className="btn-icon" onClick={() => navigate('/')} title="Back to Menu">
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="game-heading">
        <p className="game-kicker">{isDaily ? 'Daily Puzzle' : `Level ${levelIndex + 1} of ${campaignData.length}`}</p>
        <h1 className="game-country"><span aria-hidden="true">{flagOf(countryForLevel(levelIndex))}</span> {levelData.countryName}</h1>
        <p className="game-instruction">{showMeta ? 'Use the circled letters to solve the riddle' : 'Unscramble each word. Circled letters build the final answer.'}</p>
      </div>
      
      {!showMeta ? (
        <div className="jumbles-container">
          {levelData.puzzle.jumbles.map((j, i) => (
            <JumbleRow
              key={`${levelIndex}-${i}`}
              index={i}
              jumbleData={j}
              isSolved={solvedJumbles[i] !== null}
              onSolve={handleJumbleSolve}
              onBonusWord={handleBonusWord}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel meta-panel animate-fade">
          <p className="clue-text">{metaHint || levelData.puzzle.meta.quote}</p>
          <div className="meta-inputs">
            {levelData.puzzle.meta.answer.split('').map((_, i) => (
              <input
                key={`meta-${levelIndex}-${i}`}
                ref={el => metaInputsRef.current[i] = el}
                type="text"
                maxLength="1"
                value={metaGuess[i]}
                onChange={(e) => handleMetaChange(e.target.value, i)}
                onKeyDown={(e) => handleMetaKeyDown(e, i)}
                disabled={isMetaSolved || i === 0} // First letter is disabled because it's auto-hinted
                className={`char-input large ${isMetaSolved ? 'success' : ''} ${i === 0 ? 'hinted' : ''}`}
              />
            ))}
          </div>
          
          <div className="available-letters">
            {getCircledLetters().map((l, i) => (
              <span key={i} className="letter-pill">{l}</span>
            ))}
          </div>
          
          {!isMetaSolved && (
            <button className="hint-btn" onClick={showRewardedAd}>
              <Gift size={18} /> GET HINT
            </button>
          )}

          {isMetaSolved && (
            <div className="victory-card animate-fade">
              <p className="victory-kicker">{isDaily ? 'Daily Puzzle solved' : `${levelData.countryName} · Level ${levelIndex + 1}`}</p>
              <h2 className="victory-title">Brilliant! 🎉</h2>
              <p className="victory-answer">The answer was <strong>{metaAnswer}</strong></p>

              {wordDefinition && (
                <div className="victory-definition">
                  <p className="victory-word">
                    {wordDefinition.word.toLowerCase()}
                    {wordDefinition.phonetic && <span> {wordDefinition.phonetic}</span>}
                    {wordDefinition.partOfSpeech && <em> · {wordDefinition.partOfSpeech}</em>}
                  </p>
                  <p>{wordDefinition.definition}</p>
                </div>
              )}

              <p className="victory-reward">🪙 +{isDaily ? 5 : 2} coins</p>

              {isDaily && !IS_CRAZYGAMES && (
                <button className="btn btn-secondary share-btn-daily" onClick={handleShare} style={{ width: '100%', marginBottom: '10px' }}>
                  📋 Share Results
                </button>
              )}
              <button className="btn btn-primary victory-next" onClick={advanceLevel}>
                {isDaily ? 'Collect & Return Home' : 'Next Level'} <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Game;
