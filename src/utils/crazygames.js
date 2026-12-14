// CrazyGames SDK v3. Every call is a no-op outside the CrazyGames build or when the SDK is unavailable.
import { IS_CRAZYGAMES } from './buildTarget';

let ready = false;
let muted = false;
const sdk = () => window.CrazyGames?.SDK;

export const isCrazyGamesMuted = () => muted;

/** Must finish before any other SDK call. Never blocks the game for more than 3 seconds. */
export const initCrazyGames = async () => {
  if (!IS_CRAZYGAMES || !sdk()) return;
  const init = (async () => {
    await sdk().init();
    ready = true;
    muted = !!sdk().game.settings?.muteAudio;
    sdk().game.addSettingsChangeListener?.((s) => { muted = !!s.muteAudio; });
  })().catch((e) => console.warn('CrazyGames SDK init failed:', e));
  await Promise.race([init, new Promise((resolve) => setTimeout(resolve, 3000))]);
};

const gameCall = (name) => {
  if (!ready) return;
  try {
    sdk().game[name]();
  } catch (e) {
    console.warn(`CrazyGames ${name} failed:`, e);
  }
};

export const crazyGamesGameplayStart = () => gameCall('gameplayStart');
export const crazyGamesGameplayStop = () => gameCall('gameplayStop');
export const crazyGamesHappytime = () => gameCall('happytime');
