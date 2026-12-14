// Used by every build: drops levels whose words are names, brands, abbreviations, code
// or unsuitable for PEGI 12, and levels that repeat a word or give away their own answer.
const BLOCKED = new Set(`
ABUSE ACER ADAM ADSL AIDS ALAN ALEX ALLAN ALOT ANDY ANNA ANNE ANNIE ANTI APRIL ARAB ARUBA ASCII ASIA ASIAN ASIN ASUS AUDI AVON
BABE BABES BALI BANG BENZ BETH BIBLE BILLY BIOL BIOS BLAH BLAKE BLVD BOMB BOOL BOOTY BRAD BRUCE BUTTS CAMS CANT CARLO CAROL CASA CASIO
CDNA CHAD CHAN CHAR CHEM CHEN CHICK CHRIS CHUCK CIAO CNET COLE COLON COMM COMP CONGO CONS CONST CORP COSTA CRACK CRUZ CTRL CUBA
DALE DANNY DANS DAVE DAVID DEAN DEATH DELHI DELL DEPT DEVEL DIANA DIANE DICKE DIEGO DIFF DIST DIVX DOCS DONNA DONT DOUG DRUG DRUGS DUBAI DUTCH DVDS
EARL EBAY EDDIE EDEN EDGAR ELLEN ELLIS EMACS EMMA ENDIF ERIC ERIK ESPN ESSEX EURO EUROS EVAL EXCEL EXEC FAQS FIJI FILME FLOYD FORD FOTO FRED
GALE GARY GAYS GENE GHANA GLEN GMBH GOTO GRAD GRAS GREG GUNS GZIP HANS HART HAYES HDTV HENRY HINDU HONDA HONG HOWTO HREF HTML HTTP HUGH HUGO HUNG
IEEE INCL INTL IOWA IPAQ IPOD IRAN IRAQ IRAQI IRISH ISBN ISSN JAKE JAMES JANE JAPAN JAVA JEFF JEEP JEWS JILL JOAN JOEL JOHN JONES JOSE JOSH JPEG JUAN JUDY JULY JUNE
KARL KATE KATHY KENO KENT KERRY KILL KINDA KODAK KONG KOREA KURT KYLE LADEN LANG LAOS LAURA LEON LEVY LEWIS LEXUS LIBS LISA LITE LUCAS LUCIA LUCY LUIS LUKE LYCOS LYNN
MALI MARC MARCO MARDI MARIA MARIO MARY MATS MATT MAUI MAZDA MENS MENT MIAMI MIKE MILAN MINS MISC MODS MONTE MPEG MPEGS MRNA MSIE MUZE MYSQL
NAKED NASA NATO NCAA NEIL NICK NIKE NTSC NUKE OCLC OECD OHIO OMAN ORAL OWEN PARA PASO PAUL PDAS PENN PERL PERU PETE PETER PHIL PHYS PMID POKER POLY PRIX PROC PROT
RANDY REHAB REID RENO RHODE RICA RICK RICKY RICO ROGER ROMAN ROME ROSS RUTH RYAN SAGEM SALEM SAMOA SANS SARA SBJCT SCOTT SCSI SEAN SEGA SEPT SIMON SIMS SKYPE SLAVE SMTP SOMA SONY STAN STEVE STUD SUDAN SUSE
TEMP TERRY THAI THEE THOU TION TIONS TODD TOKYO TONY TRACY TRANS TREO TULSA TUMOR TWIKI UNIV UNIX UNTO URLS USDA USGS USPS UTAH VEGAS VIDS VIII VOIP VSNET
WALES WALT WARE WEED WENDY WHATS WILEY WIKI WIFI XBOX YALE YORK YUKON ZDNET ZOPE BEER WINE THETA
`.trim().split(/\s+/));

const PLACEHOLDER = 'Unscramble the secret word!';

// hints: { WORD: { def } } from src/data/hints.js. Levels whose final answer has no clean clue are dropped,
// and placeholder riddles get the clue instead. `orig` keeps the old index so saved progress can be moved.
export function cleanLevels(levels, hints = null) {
  return levels
    .filter(({ puzzle: { jumbles, meta } }) => {
      const words = [...jumbles.map((j) => j.answer), meta.answer];
      if (new Set(words).size !== words.length || words.some((w) => BLOCKED.has(w))) return false;
      return !hints || meta.quote !== PLACEHOLDER || Boolean(hints[meta.answer]);
    })
    .map((level, id) => {
      const { meta } = level.puzzle;
      const quote = meta.quote === PLACEHOLDER && hints ? hints[meta.answer].def : meta.quote;
      return { ...level, orig: level.id, id, puzzle: { ...level.puzzle, meta: { ...meta, quote } } };
    });
}

// Dictionary text comes from an open, user-edited source: skip anything not suited to PEGI 12
const ADULT_TEXT = /\b(sex\w*|genital\w*|penis|vagina\w*|vulva|breasts?|buttocks|prostitut\w*|intercourse|masturbat\w*|orgasm\w*|ejaculat\w*|vulgar|slur|offensive|derogatory|drugs?|cocaine|heroin|marijuana|cannabis|narcotic\w*|semen|erotic\w*|nude|naked|f\w*ck\w*|sh[i1]t\w*|rape\w*|suicid\w*|murder\w*|kill\w*)\b/i;
export const isFamilyFriendly = (text) => !ADULT_TEXT.test(text);
