import { cleanLevels } from './utils/levelFilter.js';
import hints from './data/hints.js';

const allLevels = [
  {
    id: 0,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'RCA', answer: 'CAR', circles: [0] },
            { jumble: 'EAT', answer: 'TEA', circles: [0, 2] }
        ],
        meta: { quote: "Chases mice and says meow.", answer: "CAT" }
    }
  },
  {
    id: 1,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'YAD', answer: 'DAY', circles: [0] },
            { jumble: 'OLG', answer: 'LOG', circles: [1, 2] }
        ],
        meta: { quote: "Man's best friend.", answer: "DOG" }
    }
  },
  {
    id: 2,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'AES', answer: 'SEA', circles: [0] },
            { jumble: 'NUF', answer: 'FUN', circles: [1, 2] }
        ],
        meta: { quote: "The big yellow star in the sky.", answer: "SUN" }
    }
  },
  {
    id: 3,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'NUR', answer: 'RUN', circles: [0] },
            { jumble: 'EDB', answer: 'BED', circles: [1, 2] }
        ],
        meta: { quote: "The color of an apple or a stop sign.", answer: "RED" }
    }
  },
  {
    id: 4,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'UGB', answer: 'BUG', circles: [0] },
            { jumble: 'YOT', answer: 'TOY', circles: [1, 2] }
        ],
        meta: { quote: "A young male person.", answer: "BOY" }
    }
  },
  {
    id: 5,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'ACT', answer: 'CAT', circles: [0] },
            { jumble: 'ARE', answer: 'EAR', circles: [1, 2] }
        ],
        meta: { quote: "It has four wheels and you drive it.", answer: "CAR" }
    }
  },
  {
    id: 6,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'EDB', answer: 'BED', circles: [0] },
            { jumble: 'UMG', answer: 'MUG', circles: [1, 2] }
        ],
        meta: { quote: "A small insect.", answer: "BUG" }
    }
  },
  {
    id: 7,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'RCA', answer: 'CAR', circles: [0] },
            { jumble: 'OHW', answer: 'HOW', circles: [1, 2] }
        ],
        meta: { quote: "It goes moo and gives milk.", answer: "COW" }
    }
  },
  {
    id: 8,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'NUF', answer: 'FUN', circles: [0] },
            { jumble: 'YLA', answer: 'LAY', circles: [0, 2] }
        ],
        meta: { quote: "To move through the air with wings.", answer: "FLY" }
    }
  },
  {
    id: 9,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'TAF', answer: 'FAT', circles: [0] },
            { jumble: 'XOB', answer: 'BOX', circles: [1, 2] }
        ],
        meta: { quote: "A clever animal with a bushy tail.", answer: "FOX" }
    }
  },
  {
    id: 10,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'SALO', answer: 'ALSO', circles: [0, 2] },
            { jumble: 'IVLE', answer: 'EVIL', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VISA" }
    }
  },
  {
    id: 11,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'WLFO', answer: 'WOLF', circles: [0, 1] },
            { jumble: 'NOTI', answer: 'INTO', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOWN" }
    }
  },
  {
    id: 12,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'ROCD', answer: 'CORD', circles: [0, 1] },
            { jumble: 'TSOP', answer: 'TOPS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COST" }
    }
  },
  {
    id: 13,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'BDLO', answer: 'BOLD', circles: [1, 3] },
            { jumble: 'MEIT', answer: 'TIME', circles: [2, 3] },
            { jumble: 'EPST', answer: 'SEPT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MODES" }
    }
  },
  {
    id: 14,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'HISD', answer: 'DISH', circles: [2, 3] },
            { jumble: 'FWOL', answer: 'FLOW', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOW" }
    }
  },
  {
    id: 15,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'YZAL', answer: 'LAZY', circles: [0, 1] },
            { jumble: 'OKFL', answer: 'FOLK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FALL" }
    }
  },
  {
    id: 16,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'NERT', answer: 'RENT', circles: [0, 1] },
            { jumble: 'BLAE', answer: 'ABLE', circles: [0, 1] },
            { jumble: 'UROH', answer: 'HOUR', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "REHAB" }
    }
  },
  {
    id: 17,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'PINS', answer: 'SPIN', circles: [1, 2] },
            { jumble: 'CRKA', answer: 'RACK', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PICK" }
    }
  },
  {
    id: 18,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'LOCE', answer: 'COLE', circles: [1, 2] },
            { jumble: 'NALC', answer: 'CLAN', circles: [2, 3] },
            { jumble: 'ASBE', answer: 'BASE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOANS" }
    }
  },
  {
    id: 19,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'AYST', answer: 'STAY', circles: [1, 2] },
            { jumble: 'HCEA', answer: 'EACH', circles: [2, 3] },
            { jumble: 'CINO', answer: 'ICON', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CATCH" }
    }
  },
  {
    id: 20,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'ETXN', answer: 'NEXT', circles: [0, 1] },
            { jumble: 'PSNE', answer: 'ESPN', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PENN" }
    }
  },
  {
    id: 21,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'LTLE', answer: 'TELL', circles: [0, 1] },
            { jumble: 'EDAL', answer: 'DALE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LATE" }
    }
  },
  {
    id: 22,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'ELLW', answer: 'WELL', circles: [2, 3] },
            { jumble: 'BLLU', answer: 'BULL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BULL" }
    }
  },
  {
    id: 23,
    countryId: 'australia',
    countryName: 'Australia',
    puzzle: {
        jumbles: [
            { jumble: 'MRFO', answer: 'FROM', circles: [1, 2] },
            { jumble: 'NETD', answer: 'TEND', circles: [1, 3] },
            { jumble: 'HEFC', answer: 'CHEF', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RHODE" }
    }
  },
  {
    id: 24,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'DSOE', answer: 'DOES', circles: [1, 3] },
            { jumble: 'KNLI', answer: 'LINK', circles: [0, 3] },
            { jumble: 'PCYO', answer: 'COPY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOOKS" }
    }
  },
  {
    id: 25,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'ARGD', answer: 'GRAD', circles: [1, 2] },
            { jumble: 'OCEM', answer: 'COME', circles: [0, 1] },
            { jumble: 'PAMS', answer: 'MAPS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MACRO" }
    }
  },
  {
    id: 26,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'EAKT', answer: 'TAKE', circles: [0, 1] },
            { jumble: 'TATH', answer: 'THAT', circles: [0, 1] },
            { jumble: 'NALE', answer: 'LEAN', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THETA" }
    }
  },
  {
    id: 27,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'LNIE', answer: 'LINE', circles: [2, 3] },
            { jumble: 'WARD', answer: 'DRAW', circles: [0, 3] },
            { jumble: 'YLUC', answer: 'LUCY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WENDY" }
    }
  },
  {
    id: 28,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'LOAS', answer: 'ALSO', circles: [1, 3] },
            { jumble: 'RFMO', answer: 'FROM', circles: [0, 1] },
            { jumble: 'EKUD', answer: 'DUKE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FLOUR" }
    }
  },
  {
    id: 29,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'PAET', answer: 'TAPE', circles: [1, 3] },
            { jumble: 'NALG', answer: 'LANG', circles: [0, 2] },
            { jumble: 'ICKK', answer: 'KICK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LANCE" }
    }
  },
  {
    id: 30,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'REPL', answer: 'PERL', circles: [1, 2] },
            { jumble: 'ESTA', answer: 'SEAT', circles: [0, 2] },
            { jumble: 'NCIK', answer: 'NICK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RACES" }
    }
  },
  {
    id: 31,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'NWDO', answer: 'DOWN', circles: [1, 3] },
            { jumble: 'ANGG', answer: 'GANG', circles: [0, 3] },
            { jumble: 'EIHD', answer: 'HIDE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GOING" }
    }
  },
  {
    id: 32,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'VOER', answer: 'OVER', circles: [0, 3] },
            { jumble: 'UFEL', answer: 'FUEL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FOUR" }
    }
  },
  {
    id: 33,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'NBAD', answer: 'BAND', circles: [1, 2] },
            { jumble: 'INEL', answer: 'LINE', circles: [0, 1] },
            { jumble: 'KEMA', answer: 'MAKE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MILAN" }
    }
  },
  {
    id: 34,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'UDIA', answer: 'AUDI', circles: [0, 3] },
            { jumble: 'NDYA', answer: 'ANDY', circles: [0, 1] },
            { jumble: 'RGAE', answer: 'RAGE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AGAIN" }
    }
  },
  {
    id: 35,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'SSEM', answer: 'MESS', circles: [1, 2] },
            { jumble: 'ASRB', answer: 'BARS', circles: [2, 3] },
            { jumble: 'OSWL', answer: 'SLOW', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROSES" }
    }
  },
  {
    id: 36,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'IAOW', answer: 'IOWA', circles: [2, 3] },
            { jumble: 'HKAW', answer: 'HAWK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HAWK" }
    }
  },
  {
    id: 37,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'VNEE', answer: 'EVEN', circles: [1, 3] },
            { jumble: 'ILDA', answer: 'DIAL', circles: [1, 3] },
            { jumble: 'NADY', answer: 'ANDY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VINYL" }
    }
  },
  {
    id: 38,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'ARHC', answer: 'CHAR', circles: [1, 2] },
            { jumble: 'YETP', answer: 'TYPE', circles: [1, 2] },
            { jumble: 'OIVP', answer: 'VOIP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HAPPY" }
    }
  },
  {
    id: 39,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'AEKT', answer: 'TAKE', circles: [1, 3] },
            { jumble: 'XNTE', answer: 'NEXT', circles: [0, 2] },
            { jumble: 'IKSN', answer: 'SKIN', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANNEX" }
    }
  },
  {
    id: 40,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'KDES', answer: 'DESK', circles: [0, 1] },
            { jumble: 'LONA', answer: 'LOAN', circles: [2, 3] },
            { jumble: 'TMHL', answer: 'HTML', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AMEND" }
    }
  },
  {
    id: 41,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'ADNS', answer: 'SAND', circles: [1, 3] },
            { jumble: 'BIST', answer: 'BITS', circles: [0, 1] },
            { jumble: 'BLUK', answer: 'BULK', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DUBAI" }
    }
  },
  {
    id: 42,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'WDEE', answer: 'WEED', circles: [0, 3] },
            { jumble: 'KLSI', answer: 'SILK', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WILD" }
    }
  },
  {
    id: 43,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'GLAE', answer: 'GALE', circles: [0, 1] },
            { jumble: 'IWVE', answer: 'VIEW', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GAVE" }
    }
  },
  {
    id: 44,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'OMDE', answer: 'DEMO', circles: [0, 1] },
            { jumble: 'WNTI', answer: 'TWIN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WIDE" }
    }
  },
  {
    id: 45,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'SUES', answer: 'USES', circles: [0, 2] },
            { jumble: 'HITA', answer: 'THAI', circles: [0, 3] },
            { jumble: 'IUTQ', answer: 'QUIT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUITE" }
    }
  },
  {
    id: 46,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'IANG', answer: 'GAIN', circles: [0, 1] },
            { jumble: 'UROY', answer: 'YOUR', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GARY" }
    }
  },
  {
    id: 47,
    countryId: 'egypt',
    countryName: 'Egypt',
    puzzle: {
        jumbles: [
            { jumble: 'EONS', answer: 'ONES', circles: [0, 1] },
            { jumble: 'GLOS', answer: 'LOGS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LONG" }
    }
  },
  {
    id: 48,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'EROZ', answer: 'ZERO', circles: [1, 2] },
            { jumble: 'ISAM', answer: 'AIMS', circles: [0, 3] },
            { jumble: 'EHCF', answer: 'CHEF', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FARES" }
    }
  },
  {
    id: 49,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'TSUM', answer: 'MUST', circles: [2, 3] },
            { jumble: 'HEOR', answer: 'HERO', circles: [2, 3] },
            { jumble: 'POID', answer: 'IPOD', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PORTS" }
    }
  },
  {
    id: 50,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'LIEN', answer: 'LINE', circles: [0, 3] },
            { jumble: 'KFUN', answer: 'FUNK', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FUEL" }
    }
  },
  {
    id: 51,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'ONRB', answer: 'BORN', circles: [0, 2] },
            { jumble: 'LEIV', answer: 'EVIL', circles: [0, 3] },
            { jumble: 'EBAT', answer: 'BEAT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "REBEL" }
    }
  },
  {
    id: 52,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'STOP', answer: 'POST', circles: [1, 3] },
            { jumble: 'KOYR', answer: 'YORK', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROOT" }
    }
  },
  {
    id: 53,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'AAPR', answer: 'PARA', circles: [0, 2] },
            { jumble: 'ERLU', answer: 'RULE', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PERU" }
    }
  },
  {
    id: 54,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'ONST', answer: 'TONS', circles: [1, 3] },
            { jumble: 'PMEO', answer: 'POEM', circles: [0, 1] },
            { jumble: 'LALB', answer: 'BALL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOOPS" }
    }
  },
  {
    id: 55,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'MARF', answer: 'FARM', circles: [1, 2] },
            { jumble: 'OGDO', answer: 'GOOD', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GRAD" }
    }
  },
  {
    id: 56,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'LCOO', answer: 'COOL', circles: [0, 3] },
            { jumble: 'LAMI', answer: 'MAIL', circles: [1, 3] },
            { jumble: 'SELE', answer: 'ELSE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CALLS" }
    }
  },
  {
    id: 57,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'ELIT', answer: 'LITE', circles: [2, 3] },
            { jumble: 'RPKA', answer: 'PARK', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAPE" }
    }
  },
  {
    id: 58,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'AECR', answer: 'ACER', circles: [2, 3] },
            { jumble: 'WRED', answer: 'DREW', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DREW" }
    }
  },
  {
    id: 59,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'EUBT', answer: 'TUBE', circles: [0, 2] },
            { jumble: 'SEDN', answer: 'SEND', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BENT" }
    }
  },
  {
    id: 60,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'HALB', answer: 'BLAH', circles: [1, 2] },
            { jumble: 'ONWS', answer: 'SNOW', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LAWS" }
    }
  },
  {
    id: 61,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'TAHI', answer: 'THAI', circles: [0, 2] },
            { jumble: 'WDAN', answer: 'DAWN', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WANT" }
    }
  },
  {
    id: 62,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'ELLT', answer: 'TELL', circles: [1, 2] },
            { jumble: 'EAES', answer: 'EASE', circles: [1, 2] },
            { jumble: 'EVIC', answer: 'VICE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SLAVE" }
    }
  },
  {
    id: 63,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'EMAS', answer: 'SAME', circles: [1, 3] },
            { jumble: 'TLEB', answer: 'BELT', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LATE" }
    }
  },
  {
    id: 64,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'GUHN', answer: 'HUNG', circles: [0, 1] },
            { jumble: 'RAKC', answer: 'RACK', circles: [2, 3] },
            { jumble: 'HACN', answer: 'CHAN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHUCK" }
    }
  },
  {
    id: 65,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'OSME', answer: 'SOME', circles: [1, 3] },
            { jumble: 'OCMP', answer: 'COMP', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COPE" }
    }
  },
  {
    id: 66,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'YOLH', answer: 'HOLY', circles: [1, 2] },
            { jumble: 'SIAD', answer: 'AIDS', circles: [0, 3] },
            { jumble: 'EGVA', answer: 'GAVE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GOALS" }
    }
  },
  {
    id: 67,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'ALKT', answer: 'TALK', circles: [1, 3] },
            { jumble: 'PCOR', answer: 'PROC', circles: [1, 3] },
            { jumble: 'LBUC', answer: 'CLUB', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRACK" }
    }
  },
  {
    id: 68,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'IXSA', answer: 'AXIS', circles: [2, 3] },
            { jumble: 'REOL', answer: 'ROLE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RISE" }
    }
  },
  {
    id: 69,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'WEAV', answer: 'WAVE', circles: [1, 3] },
            { jumble: 'SKEY', answer: 'KEYS', circles: [2, 3] },
            { jumble: 'DRFE', answer: 'FRED', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "YEARS" }
    }
  },
  {
    id: 70,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'STPU', answer: 'PUTS', circles: [2, 3] },
            { jumble: 'IHTA', answer: 'THAI', circles: [1, 2] },
            { jumble: 'WEIF', answer: 'WIFE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHATS" }
    }
  },
  {
    id: 71,
    countryId: 'mexico',
    countryName: 'Mexico',
    puzzle: {
        jumbles: [
            { jumble: 'DNSE', answer: 'SEND', circles: [0, 1] },
            { jumble: 'OLEV', answer: 'LOVE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOLE" }
    }
  },
  {
    id: 72,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'YSKE', answer: 'KEYS', circles: [0, 1] },
            { jumble: 'ROFO', answer: 'ROOF', circles: [0, 1] },
            { jumble: 'LEBU', answer: 'BLUE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BROKE" }
    }
  },
  {
    id: 73,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'SPTO', answer: 'TOPS', circles: [1, 2] },
            { jumble: 'UERL', answer: 'RULE', circles: [0, 1] },
            { jumble: 'GOOL', answer: 'LOGO', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GROUP" }
    }
  },
  {
    id: 74,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'ATNI', answer: 'ANTI', circles: [2, 3] },
            { jumble: 'ESSE', answer: 'SEES', circles: [0, 3] },
            { jumble: 'LSUO', answer: 'SOUL', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LISTS" }
    }
  },
  {
    id: 75,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'RCOD', answer: 'CORD', circles: [0, 1] },
            { jumble: 'ISTH', answer: 'HITS', circles: [0, 1] },
            { jumble: 'YADR', answer: 'YARD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHOIR" }
    }
  },
  {
    id: 76,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'YSAW', answer: 'WAYS', circles: [1, 2] },
            { jumble: 'RSOE', answer: 'ROSE', circles: [0, 2] },
            { jumble: 'SARC', answer: 'CARS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SCARY" }
    }
  },
  {
    id: 77,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'ECIT', answer: 'CITE', circles: [0, 2] },
            { jumble: 'SABL', answer: 'LABS', circles: [2, 3] },
            { jumble: 'AUNJ', answer: 'JUAN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SBJCT" }
    }
  },
  {
    id: 78,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'YRDA', answer: 'YARD', circles: [2, 3] },
            { jumble: 'OATU', answer: 'AUTO', circles: [1, 3] },
            { jumble: 'TSPO', answer: 'STOP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PROUD" }
    }
  },
  {
    id: 79,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'AERW', answer: 'WARE', circles: [1, 2] },
            { jumble: 'ISMS', answer: 'MISS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ARMS" }
    }
  },
  {
    id: 80,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'SHAN', answer: 'HANS', circles: [1, 3] },
            { jumble: 'CVIE', answer: 'VICE', circles: [1, 2] },
            { jumble: 'IFRE', answer: 'FIRE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ASCII" }
    }
  },
  {
    id: 81,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'SWIH', answer: 'WISH', circles: [1, 2] },
            { jumble: 'EUKL', answer: 'LUKE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LUIS" }
    }
  },
  {
    id: 82,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'VWEA', answer: 'WAVE', circles: [2, 3] },
            { jumble: 'OTIN', answer: 'INTO', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VOTE" }
    }
  },
  {
    id: 83,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'KWNO', answer: 'KNOW', circles: [1, 2] },
            { jumble: 'STIF', answer: 'FITS', circles: [1, 3] },
            { jumble: 'RWMO', answer: 'WORM', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SIMON" }
    }
  },
  {
    id: 84,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'RAAE', answer: 'AREA', circles: [0, 2] },
            { jumble: 'MELA', answer: 'MEAL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MALE" }
    }
  },
  {
    id: 85,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'LOBD', answer: 'BOLD', circles: [1, 3] },
            { jumble: 'MAHT', answer: 'MATH', circles: [1, 2] },
            { jumble: 'UOYR', answer: 'YOUR', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TODAY" }
    }
  },
  {
    id: 86,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'LDOH', answer: 'HOLD', circles: [1, 2] },
            { jumble: 'EAKC', answer: 'CAKE', circles: [0, 3] },
            { jumble: 'IENK', answer: 'NIKE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CLONE" }
    }
  },
  {
    id: 87,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'SATB', answer: 'TABS', circles: [1, 2] },
            { jumble: 'IMSS', answer: 'MISS', circles: [1, 2] },
            { jumble: 'SWNE', answer: 'NEWS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BASIN" }
    }
  },
  {
    id: 88,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'DACN', answer: 'CDNA', circles: [2, 3] },
            { jumble: 'GILR', answer: 'GIRL', circles: [0, 3] },
            { jumble: 'EDYN', answer: 'DENY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANGEL" }
    }
  },
  {
    id: 89,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'SEAB', answer: 'BASE', circles: [1, 2] },
            { jumble: 'IDOP', answer: 'IPOD', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PDAS" }
    }
  },
  {
    id: 90,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'WKEA', answer: 'WAKE', circles: [0, 1] },
            { jumble: 'CATN', answer: 'CANT', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WANT" }
    }
  },
  {
    id: 91,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'CRKO', answer: 'ROCK', circles: [1, 2] },
            { jumble: 'RWKO', answer: 'WORK', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COOK" }
    }
  },
  {
    id: 92,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'IVOD', answer: 'VOID', circles: [2, 3] },
            { jumble: 'NIKS', answer: 'SKIN', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KIDS" }
    }
  },
  {
    id: 93,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'RMOF', answer: 'FORM', circles: [2, 3] },
            { jumble: 'WSAR', answer: 'WARS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WARM" }
    }
  },
  {
    id: 94,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'PLER', answer: 'PERL', circles: [0, 1] },
            { jumble: 'PEXO', answer: 'EXPO', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EXPO" }
    }
  },
  {
    id: 95,
    countryId: 'uk',
    countryName: 'United Kingdom',
    puzzle: {
        jumbles: [
            { jumble: 'AILD', answer: 'DIAL', circles: [0, 1] },
            { jumble: 'FNEI', answer: 'FINE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIND" }
    }
  },
  {
    id: 96,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'SLSO', answer: 'LOSS', circles: [0, 2] },
            { jumble: 'SICM', answer: 'MISC', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SLIM" }
    }
  },
  {
    id: 97,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'LLES', answer: 'SELL', circles: [0, 2] },
            { jumble: 'NLCI', answer: 'INCL', circles: [0, 3] },
            { jumble: 'EWEK', answer: 'WEEK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SKILL" }
    }
  },
  {
    id: 98,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'MHTE', answer: 'THEM', circles: [2, 3] },
            { jumble: 'ALML', answer: 'MALL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EMMA" }
    }
  },
  {
    id: 99,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'LHLA', answer: 'HALL', circles: [0, 2] },
            { jumble: 'EFSE', answer: 'FEES', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HEEL" }
    }
  },
  {
    id: 100,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'CSAA', answer: 'CASA', circles: [0, 1] },
            { jumble: 'RYUB', answer: 'RUBY', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CARB" }
    }
  },
  {
    id: 101,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'WTNO', answer: 'TOWN', circles: [0, 1] },
            { jumble: 'BMBO', answer: 'BOMB', circles: [0, 1] },
            { jumble: 'SKIC', answer: 'SICK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOOTS" }
    }
  },
  {
    id: 102,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'GUNH', answer: 'HUNG', circles: [0, 1] },
            { jumble: 'ITEC', answer: 'CITE', circles: [0, 2] },
            { jumble: 'DSKE', answer: 'DESK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DUTCH" }
    }
  },
  {
    id: 103,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'AMPL', answer: 'PALM', circles: [1, 2] },
            { jumble: 'MYAR', answer: 'ARMY', circles: [0, 1] },
            { jumble: 'GNHU', answer: 'HUNG', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LAURA" }
    }
  },
  {
    id: 104,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'HPUS', answer: 'PUSH', circles: [0, 1] },
            { jumble: 'IASL', answer: 'SAIL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PLUS" }
    }
  },
  {
    id: 105,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'EAMC', answer: 'CAME', circles: [2, 3] },
            { jumble: 'OESD', answer: 'DOSE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOME" }
    }
  },
  {
    id: 106,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'EARR', answer: 'REAR', circles: [0, 1] },
            { jumble: 'DPIA', answer: 'PAID', circles: [0, 2] },
            { jumble: 'LAYZ', answer: 'LAZY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PRIZE" }
    }
  },
  {
    id: 107,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'CTSO', answer: 'COST', circles: [0, 1] },
            { jumble: 'TTSE', answer: 'TEST', circles: [0, 2] },
            { jumble: 'STES', answer: 'SETS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COSTS" }
    }
  },
  {
    id: 108,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'AEID', answer: 'IDEA', circles: [0, 1] },
            { jumble: 'EHLD', answer: 'HELD', circles: [1, 2] },
            { jumble: 'IPKS', answer: 'SKIP', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LIKED" }
    }
  },
  {
    id: 109,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'PLLI', answer: 'PILL', circles: [1, 2] },
            { jumble: 'IMFL', answer: 'FILM', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MILL" }
    }
  },
  {
    id: 110,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'SATR', answer: 'STAR', circles: [0, 1] },
            { jumble: 'OPRO', answer: 'POOR', circles: [0, 1] },
            { jumble: 'JSOH', answer: 'JOSH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POSTS" }
    }
  },
  {
    id: 111,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'EOSD', answer: 'DOES', circles: [2, 3] },
            { jumble: 'LOAR', answer: 'ORAL', circles: [1, 2] },
            { jumble: 'SERT', answer: 'REST', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEARS" }
    }
  },
  {
    id: 112,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'ITME', answer: 'TIME', circles: [1, 3] },
            { jumble: 'LKCO', answer: 'LOCK', circles: [0, 1] },
            { jumble: 'LTVO', answer: 'VOLT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OLIVE" }
    }
  },
  {
    id: 113,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'ROOD', answer: 'DOOR', circles: [1, 3] },
            { jumble: 'LOEV', answer: 'LOVE', circles: [2, 3] },
            { jumble: 'EPGA', answer: 'PAGE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PROVE" }
    }
  },
  {
    id: 114,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'OREZ', answer: 'ZERO', circles: [1, 2] },
            { jumble: 'TONI', answer: 'TION', circles: [0, 2] },
            { jumble: 'TINH', answer: 'HINT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TONER" }
    }
  },
  {
    id: 115,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'TOLA', answer: 'ALOT', circles: [1, 2] },
            { jumble: 'ODOH', answer: 'HOOD', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOLD" }
    }
  },
  {
    id: 116,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'AMET', answer: 'META', circles: [0, 2] },
            { jumble: 'DHEL', answer: 'HELD', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HTML" }
    }
  },
  {
    id: 117,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'SSOR', answer: 'ROSS', circles: [1, 2] },
            { jumble: 'IHSW', answer: 'WISH', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOW" }
    }
  },
  {
    id: 118,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'MATR', answer: 'MART', circles: [1, 3] },
            { jumble: 'SJOH', answer: 'JOSH', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HATS" }
    }
  },
  {
    id: 119,
    countryId: 'germany',
    countryName: 'Germany',
    puzzle: {
        jumbles: [
            { jumble: 'GASR', answer: 'GRAS', circles: [1, 2] },
            { jumble: 'HNTE', answer: 'THEN', circles: [0, 3] },
            { jumble: 'AWRS', answer: 'WARS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRANS" }
    }
  },
  {
    id: 120,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'DANW', answer: 'DAWN', circles: [1, 3] },
            { jumble: 'DSAI', answer: 'SAID', circles: [0, 2] },
            { jumble: 'LTLO', answer: 'TOLL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NAILS" }
    }
  },
  {
    id: 121,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'LLFA', answer: 'FALL', circles: [1, 2] },
            { jumble: 'SHIF', answer: 'FISH', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LISA" }
    }
  },
  {
    id: 122,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'SOLS', answer: 'LOSS', circles: [2, 3] },
            { jumble: 'SACP', answer: 'CAPS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPAS" }
    }
  },
  {
    id: 123,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'RNAE', answer: 'NEAR', circles: [0, 2] },
            { jumble: 'VHAE', answer: 'HAVE', circles: [0, 1] },
            { jumble: 'EGST', answer: 'GETS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GHANA" }
    }
  },
  {
    id: 124,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'MEAC', answer: 'CAME', circles: [0, 3] },
            { jumble: 'EHTE', answer: 'THEE', circles: [1, 2] },
            { jumble: 'NAKR', answer: 'RANK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HENCE" }
    }
  },
  {
    id: 125,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'KEJA', answer: 'JAKE', circles: [1, 3] },
            { jumble: 'IPRA', answer: 'PAIR', circles: [1, 3] },
            { jumble: 'LOWB', answer: 'BLOW', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AWARE" }
    }
  },
  {
    id: 126,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'YARG', answer: 'GRAY', circles: [1, 2] },
            { jumble: 'AEMD', answer: 'MADE', circles: [0, 1] },
            { jumble: 'ELBT', answer: 'BELT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALARM" }
    }
  },
  {
    id: 127,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'MLLA', answer: 'MALL', circles: [2, 3] },
            { jumble: 'IOTN', answer: 'INTO', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TILL" }
    }
  },
  {
    id: 128,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'SGDO', answer: 'DOGS', circles: [0, 1] },
            { jumble: 'DAWR', answer: 'WARD', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WORD" }
    }
  },
  {
    id: 129,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'KDSI', answer: 'KIDS', circles: [1, 3] },
            { jumble: 'NBED', answer: 'BEND', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ISBN" }
    }
  },
  {
    id: 130,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'TINO', answer: 'TION', circles: [0, 3] },
            { jumble: 'DSOE', answer: 'DOES', circles: [2, 3] },
            { jumble: 'RDUG', answer: 'DRUG', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TUNES" }
    }
  },
  {
    id: 131,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'PJEE', answer: 'JEEP', circles: [0, 3] },
            { jumble: 'NGHA', answer: 'HANG', circles: [1, 2] },
            { jumble: 'ADSH', answer: 'DASH', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JAPAN" }
    }
  },
  {
    id: 132,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'MNDI', answer: 'MIND', circles: [0, 3] },
            { jumble: 'SBPU', answer: 'PUBS', circles: [1, 3] },
            { jumble: 'LROL', answer: 'ROLL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRUMS" }
    }
  },
  {
    id: 133,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'NFOI', answer: 'INFO', circles: [1, 3] },
            { jumble: 'KPCA', answer: 'PACK', circles: [2, 3] },
            { jumble: 'KWII', answer: 'WIKI', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KNOCK" }
    }
  },
  {
    id: 134,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'TENM', answer: 'MENT', circles: [2, 3] },
            { jumble: 'SCAM', answer: 'CAMS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NTSC" }
    }
  },
  {
    id: 135,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'BSTE', answer: 'BEST', circles: [2, 3] },
            { jumble: 'OECH', answer: 'ECHO', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOST" }
    }
  },
  {
    id: 136,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'SBOS', answer: 'BOSS', circles: [1, 2] },
            { jumble: 'BLET', answer: 'BELT', circles: [1, 2] },
            { jumble: 'HBSU', answer: 'BUSH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOLES" }
    }
  },
  {
    id: 137,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'NCOI', answer: 'COIN', circles: [0, 1] },
            { jumble: 'OOTB', answer: 'BOOT', circles: [0, 1] },
            { jumble: 'AMNI', answer: 'MAIN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COMBO" }
    }
  },
  {
    id: 138,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'JEGP', answer: 'JPEG', circles: [0, 2] },
            { jumble: 'EFJF', answer: 'JEFF', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JEFF" }
    }
  },
  {
    id: 139,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'PSAM', answer: 'MAPS', circles: [2, 3] },
            { jumble: 'PIHS', answer: 'SHIP', circles: [0, 1] },
            { jumble: 'OPOR', answer: 'POOR', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOPS" }
    }
  },
  {
    id: 140,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'OPUS', answer: 'SOUP', circles: [0, 3] },
            { jumble: 'SEAT', answer: 'EAST', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PEST" }
    }
  },
  {
    id: 141,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'UHSC', answer: 'SUCH', circles: [1, 2] },
            { jumble: 'NHIC', answer: 'INCH', circles: [2, 3] },
            { jumble: 'ACKJ', answer: 'JACK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHUCK" }
    }
  },
  {
    id: 142,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'SNAH', answer: 'HANS', circles: [0, 1] },
            { jumble: 'STHI', answer: 'HITS', circles: [2, 3] },
            { jumble: 'ITPS', answer: 'TIPS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PATHS" }
    }
  },
  {
    id: 143,
    countryId: 'china',
    countryName: 'China',
    puzzle: {
        jumbles: [
            { jumble: 'EKTP', answer: 'KEPT', circles: [2, 3] },
            { jumble: 'MSSA', answer: 'MASS', circles: [1, 2] },
            { jumble: 'NAGB', answer: 'BANG', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PASTA" }
    }
  },
  {
    id: 144,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'EDAL', answer: 'DEAL', circles: [0, 2] },
            { jumble: 'LOBG', answer: 'BLOG', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BALD" }
    }
  },
  {
    id: 145,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'ERBH', answer: 'HERB', circles: [1, 2] },
            { jumble: 'CYIT', answer: 'CITY', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIER" }
    }
  },
  {
    id: 146,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'RESO', answer: 'ROSE', circles: [0, 1] },
            { jumble: 'OWOD', answer: 'WOOD', circles: [0, 3] },
            { jumble: 'ACDH', answer: 'CHAD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CROWD" }
    }
  },
  {
    id: 147,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'STIF', answer: 'FITS', circles: [2, 3] },
            { jumble: 'IARP', answer: 'PAIR', circles: [0, 1] },
            { jumble: 'DAEH', answer: 'HEAD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PASTA" }
    }
  },
  {
    id: 148,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'OPTE', answer: 'POET', circles: [0, 1] },
            { jumble: 'EDEN', answer: 'NEED', circles: [1, 3] },
            { jumble: 'OHSP', answer: 'SHOP', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOPED" }
    }
  },
  {
    id: 149,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'ENDO', answer: 'NODE', circles: [0, 1] },
            { jumble: 'CERW', answer: 'CREW', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORN" }
    }
  },
  {
    id: 150,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'EENS', answer: 'SEEN', circles: [0, 3] },
            { jumble: 'ARDG', answer: 'DRAG', circles: [1, 2] },
            { jumble: 'ATRP', answer: 'PART', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRANS" }
    }
  },
  {
    id: 151,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'WATN', answer: 'WANT', circles: [0, 3] },
            { jumble: 'ISKN', answer: 'SKIN', circles: [1, 2] },
            { jumble: 'ILST', answer: 'LIST', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TWIKI" }
    }
  },
  {
    id: 152,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'RIAQ', answer: 'IRAQ', circles: [1, 2] },
            { jumble: 'EBTA', answer: 'BETA', circles: [0, 1] },
            { jumble: 'RDIE', answer: 'REID', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BREAD" }
    }
  },
  {
    id: 153,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'TSOH', answer: 'SHOT', circles: [1, 3] },
            { jumble: 'LMDO', answer: 'MOLD', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HTML" }
    }
  },
  {
    id: 154,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'USNT', answer: 'NUTS', circles: [2, 3] },
            { jumble: 'OOKL', answer: 'LOOK', circles: [1, 2] },
            { jumble: 'IHSD', answer: 'DISH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOOT" }
    }
  },
  {
    id: 155,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'OTYS', answer: 'TOYS', circles: [0, 3] },
            { jumble: 'NCSA', answer: 'SCAN', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NTSC" }
    }
  },
  {
    id: 156,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'LEBL', answer: 'BELL', circles: [2, 3] },
            { jumble: 'CSIM', answer: 'MISC', circles: [1, 2] },
            { jumble: 'HCMU', answer: 'MUCH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HILLS" }
    }
  },
  {
    id: 157,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'CPMO', answer: 'COMP', circles: [1, 2] },
            { jumble: 'RWSO', answer: 'ROWS', circles: [0, 3] },
            { jumble: 'EBLT', answer: 'BELT', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STORM" }
    }
  },
  {
    id: 158,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'SAEM', answer: 'SAME', circles: [0, 1] },
            { jumble: 'SGTA', answer: 'TAGS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAGS" }
    }
  },
  {
    id: 159,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'SEHM', answer: 'MESH', circles: [1, 2] },
            { jumble: 'OAMT', answer: 'ATOM', circles: [1, 2] },
            { jumble: 'EIVW', answer: 'VIEW', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VOTES" }
    }
  },
  {
    id: 160,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'OGAT', answer: 'GOAT', circles: [2, 3] },
            { jumble: 'NLSE', answer: 'LENS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LATE" }
    }
  },
  {
    id: 161,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'NWTA', answer: 'WANT', circles: [2, 3] },
            { jumble: 'GOEN', answer: 'GONE', circles: [1, 3] },
            { jumble: 'MRFO', answer: 'FROM', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MONTE" }
    }
  },
  {
    id: 162,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'OADL', answer: 'LOAD', circles: [1, 2] },
            { jumble: 'MTAH', answer: 'MATH', circles: [0, 1] },
            { jumble: 'IDSK', answer: 'KIDS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAMOA" }
    }
  },
  {
    id: 163,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'EAYB', answer: 'EBAY', circles: [2, 3] },
            { jumble: 'OFTR', answer: 'FORT', circles: [1, 2] },
            { jumble: 'ARYM', answer: 'ARMY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAYOR" }
    }
  },
  {
    id: 164,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'USLP', answer: 'PLUS', circles: [0, 3] },
            { jumble: 'ANEJ', answer: 'JANE', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PEAS" }
    }
  },
  {
    id: 165,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'WGOL', answer: 'GLOW', circles: [1, 2] },
            { jumble: 'LSEE', answer: 'ELSE', circles: [1, 2] },
            { jumble: 'CKAP', answer: 'PACK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POLLS" }
    }
  },
  {
    id: 166,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'RREA', answer: 'REAR', circles: [1, 2] },
            { jumble: 'ULBE', answer: 'BLUE', circles: [0, 1] },
            { jumble: 'KOCR', answer: 'ROCK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLAKE" }
    }
  },
  {
    id: 167,
    countryId: 'russia',
    countryName: 'Russia',
    puzzle: {
        jumbles: [
            { jumble: 'FMOR', answer: 'FORM', circles: [0, 1] },
            { jumble: 'EYGR', answer: 'GREY', circles: [1, 2] },
            { jumble: 'WFOL', answer: 'FLOW', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OFFER" }
    }
  },
  {
    id: 168,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'LEAC', answer: 'LACE', circles: [1, 3] },
            { jumble: 'NSIG', answer: 'SING', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AGES" }
    }
  },
  {
    id: 169,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'READ', answer: 'DEAR', circles: [0, 1] },
            { jumble: 'PTIS', answer: 'TIPS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIET" }
    }
  },
  {
    id: 170,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'ESGO', answer: 'GOES', circles: [1, 2] },
            { jumble: 'SEME', answer: 'SEEM', circles: [0, 3] },
            { jumble: 'PALM', answer: 'LAMP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POEMS" }
    }
  },
  {
    id: 171,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'BETA', answer: 'BEAT', circles: [1, 2] },
            { jumble: 'EIMS', answer: 'MSIE', circles: [0, 1] },
            { jumble: 'EWNK', answer: 'KNEW', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAKES" }
    }
  },
  {
    id: 172,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'ATRC', answer: 'CART', circles: [1, 3] },
            { jumble: 'EYHT', answer: 'THEY', circles: [1, 3] },
            { jumble: 'KEDS', answer: 'DESK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KATHY" }
    }
  },
  {
    id: 173,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'TPEY', answer: 'TYPE', circles: [0, 1] },
            { jumble: 'MHAT', answer: 'MATH', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MYTH" }
    }
  },
  {
    id: 174,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'NWEH', answer: 'WHEN', circles: [0, 2] },
            { jumble: 'TARS', answer: 'STAR', circles: [0, 2] },
            { jumble: 'DVBL', answer: 'BLVD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WAVES" }
    }
  },
  {
    id: 175,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'OHST', answer: 'SHOT', circles: [2, 3] },
            { jumble: 'NESP', answer: 'ESPN', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POET" }
    }
  },
  {
    id: 176,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'LDAI', answer: 'LAID', circles: [0, 2] },
            { jumble: 'ATSE', answer: 'EAST', circles: [0, 2] },
            { jumble: 'ILET', answer: 'LITE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TILES" }
    }
  },
  {
    id: 177,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'EFDR', answer: 'FRED', circles: [2, 3] },
            { jumble: 'EANN', answer: 'ANNE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEAN" }
    }
  },
  {
    id: 178,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'GSAY', answer: 'GAYS', circles: [1, 3] },
            { jumble: 'IUNV', answer: 'UNIV', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VISA" }
    }
  },
  {
    id: 179,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'ESLN', answer: 'LENS', circles: [1, 2] },
            { jumble: 'ATUO', answer: 'AUTO', circles: [0, 3] },
            { jumble: 'KBAC', answer: 'BACK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OCEAN" }
    }
  },
  {
    id: 180,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'REFD', answer: 'FRED', circles: [2, 3] },
            { jumble: 'REGW', answer: 'GREW', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDGE" }
    }
  },
  {
    id: 181,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'WNES', answer: 'NEWS', circles: [0, 1] },
            { jumble: 'IWTH', answer: 'WITH', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WENT" }
    }
  },
  {
    id: 182,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'AKTE', answer: 'TAKE', circles: [0, 3] },
            { jumble: 'OEPM', answer: 'POEM', circles: [0, 3] },
            { jumble: 'RYJU', answer: 'JURY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EMPTY" }
    }
  },
  {
    id: 183,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'UORE', answer: 'EURO', circles: [0, 2] },
            { jumble: 'FMLI', answer: 'FILM', circles: [0, 1] },
            { jumble: 'SBTA', answer: 'TABS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIBER" }
    }
  },
  {
    id: 184,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'NRSU', answer: 'RUNS', circles: [0, 1] },
            { jumble: 'DSKE', answer: 'DESK', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "USER" }
    }
  },
  {
    id: 185,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'SAEC', answer: 'CASE', circles: [0, 3] },
            { jumble: 'ETKN', answer: 'KENT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NECK" }
    }
  },
  {
    id: 186,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'MROO', answer: 'ROOM', circles: [1, 2] },
            { jumble: 'OFWL', answer: 'FLOW', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WOOL" }
    }
  },
  {
    id: 187,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'RENA', answer: 'NEAR', circles: [2, 3] },
            { jumble: 'TPRA', answer: 'PART', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PART" }
    }
  },
  {
    id: 188,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'EKIB', answer: 'BIKE', circles: [2, 3] },
            { jumble: 'ADSY', answer: 'DAYS', circles: [0, 1] },
            { jumble: 'DNEO', answer: 'NODE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NAKED" }
    }
  },
  {
    id: 189,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'NEOR', answer: 'RENO', circles: [1, 2] },
            { jumble: 'SDHE', answer: 'SHED', circles: [0, 2] },
            { jumble: 'DIPA', answer: 'PAID', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DENSE" }
    }
  },
  {
    id: 190,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'WRIE', answer: 'WIRE', circles: [1, 3] },
            { jumble: 'GAGN', answer: 'GANG', circles: [0, 2] },
            { jumble: 'NDBO', answer: 'BOND', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEGIN" }
    }
  },
  {
    id: 191,
    countryId: 'ukraine',
    countryName: 'Ukraine',
    puzzle: {
        jumbles: [
            { jumble: 'TLAL', answer: 'TALL', circles: [1, 2] },
            { jumble: 'CSIP', answer: 'PICS', circles: [1, 2] },
            { jumble: 'YUTD', answer: 'DUTY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LUCIA" }
    }
  },
  {
    id: 192,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'HCEN', answer: 'CHEN', circles: [1, 2] },
            { jumble: 'DOSC', answer: 'DOCS', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOSE" }
    }
  },
  {
    id: 193,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'AISN', answer: 'ASIN', circles: [0, 1] },
            { jumble: 'EPGM', answer: 'MPEG', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEGA" }
    }
  },
  {
    id: 194,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'TEUB', answer: 'TUBE', circles: [1, 2] },
            { jumble: 'KSEY', answer: 'KEYS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUYS" }
    }
  },
  {
    id: 195,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'TMES', answer: 'STEM', circles: [2, 3] },
            { jumble: 'UMIA', answer: 'MAUI', circles: [1, 3] },
            { jumble: 'DDAE', answer: 'DEAD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AIMED" }
    }
  },
  {
    id: 196,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'DPNO', answer: 'POND', circles: [1, 3] },
            { jumble: 'CDSO', answer: 'DOCS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ODDS" }
    }
  },
  {
    id: 197,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'ASGY', answer: 'GAYS', circles: [1, 3] },
            { jumble: 'TESP', answer: 'SEPT', circles: [2, 3] },
            { jumble: 'INHC', answer: 'INCH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PATHS" }
    }
  },
  {
    id: 198,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'EICV', answer: 'VICE', circles: [1, 3] },
            { jumble: 'DDSV', answer: 'DVDS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIED" }
    }
  },
  {
    id: 199,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'OFRO', answer: 'ROOF', circles: [0, 1] },
            { jumble: 'EHRI', answer: 'HIRE', circles: [0, 3] },
            { jumble: 'DAUL', answer: 'DUAL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RHODE" }
    }
  },
  {
    id: 200,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'ENSL', answer: 'LENS', circles: [0, 3] },
            { jumble: 'ISSM', answer: 'MISS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SLIM" }
    }
  },
  {
    id: 201,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'PNSA', answer: 'SPAN', circles: [0, 2] },
            { jumble: 'INEL', answer: 'NEIL', circles: [1, 3] },
            { jumble: 'DIAP', answer: 'PAID', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEALS" }
    }
  },
  {
    id: 202,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'STPE', answer: 'PETS', circles: [1, 3] },
            { jumble: 'OACT', answer: 'COAT', circles: [0, 2] },
            { jumble: 'NTEH', answer: 'THEN', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHASE" }
    }
  },
  {
    id: 203,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'HOEC', answer: 'ECHO', circles: [0, 3] },
            { jumble: 'SNME', answer: 'MENS', circles: [0, 3] },
            { jumble: 'DSAD', answer: 'ADDS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MODES" }
    }
  },
  {
    id: 204,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'RLOL', answer: 'ROLL', circles: [1, 2] },
            { jumble: 'DREI', answer: 'REID', circles: [1, 3] },
            { jumble: 'IEGV', answer: 'GIVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOVED" }
    }
  },
  {
    id: 205,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'ANGB', answer: 'BANG', circles: [0, 1] },
            { jumble: 'RBUY', answer: 'RUBY', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BABY" }
    }
  },
  {
    id: 206,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'BHOT', answer: 'BOTH', circles: [2, 3] },
            { jumble: 'IPSN', answer: 'SPIN', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HINT" }
    }
  },
  {
    id: 207,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'LEHP', answer: 'HELP', circles: [1, 3] },
            { jumble: 'ISKC', answer: 'SICK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPEC" }
    }
  },
  {
    id: 208,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'TUAH', answer: 'UTAH', circles: [1, 2] },
            { jumble: 'ESPC', answer: 'SPEC', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PAST" }
    }
  },
  {
    id: 209,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'IFEL', answer: 'LIFE', circles: [1, 3] },
            { jumble: 'ASRM', answer: 'ARMS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MSIE" }
    }
  },
  {
    id: 210,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'EOCP', answer: 'COPE', circles: [0, 2] },
            { jumble: 'TSUC', answer: 'CUTS', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CUPS" }
    }
  },
  {
    id: 211,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'WOFL', answer: 'WOLF', circles: [2, 3] },
            { jumble: 'ARPI', answer: 'PAIR', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FAIL" }
    }
  },
  {
    id: 212,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'NNIE', answer: 'NINE', circles: [1, 3] },
            { jumble: 'VEWA', answer: 'WAVE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VIEW" }
    }
  },
  {
    id: 213,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'ESIL', answer: 'ISLE', circles: [1, 3] },
            { jumble: 'EBDN', answer: 'BEND', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEDS" }
    }
  },
  {
    id: 214,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'DLEL', answer: 'DELL', circles: [1, 2] },
            { jumble: 'NAJE', answer: 'JANE', circles: [1, 3] },
            { jumble: 'DGIR', answer: 'GRID', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EAGLE" }
    }
  },
  {
    id: 215,
    countryId: 'japan',
    countryName: 'Japan',
    puzzle: {
        jumbles: [
            { jumble: 'MDPU', answer: 'DUMP', circles: [0, 1] },
            { jumble: 'RUBN', answer: 'BURN', circles: [0, 3] },
            { jumble: 'OFTN', answer: 'FONT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOUND" }
    }
  },
  {
    id: 216,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'LDCO', answer: 'COLD', circles: [0, 1] },
            { jumble: 'EFIL', answer: 'FILE', circles: [1, 2] },
            { jumble: 'GNIS', answer: 'SING', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOGIC" }
    }
  },
  {
    id: 217,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'IVXD', answer: 'DIVX', circles: [1, 2] },
            { jumble: 'SMSE', answer: 'MESS', circles: [0, 1] },
            { jumble: 'ALOG', answer: 'GOAL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOVIE" }
    }
  },
  {
    id: 218,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'GBNA', answer: 'BANG', circles: [2, 3] },
            { jumble: 'EKON', answer: 'KENO', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GONE" }
    }
  },
  {
    id: 219,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'TXNE', answer: 'NEXT', circles: [0, 1] },
            { jumble: 'ESSA', answer: 'SEAS', circles: [0, 1] },
            { jumble: 'OTLS', answer: 'LOTS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SENSE" }
    }
  },
  {
    id: 220,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'STIH', answer: 'THIS', circles: [2, 3] },
            { jumble: 'COLO', answer: 'COOL', circles: [0, 3] },
            { jumble: 'PSMA', answer: 'SPAM', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CLIPS" }
    }
  },
  {
    id: 221,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'BSLA', answer: 'LABS', circles: [0, 3] },
            { jumble: 'NYAM', answer: 'MANY', circles: [0, 3] },
            { jumble: 'FSQA', answer: 'FAQS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MYSQL" }
    }
  },
  {
    id: 222,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'CEMA', answer: 'CAME', circles: [1, 3] },
            { jumble: 'RDOW', answer: 'WORD', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WEAR" }
    }
  },
  {
    id: 223,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'GEAP', answer: 'PAGE', circles: [1, 2] },
            { jumble: 'ESTR', answer: 'REST', circles: [0, 1] },
            { jumble: 'NOUP', answer: 'UPON', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RANGE" }
    }
  },
  {
    id: 224,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'ACNH', answer: 'CHAN', circles: [1, 2] },
            { jumble: 'DWAR', answer: 'DRAW', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HARD" }
    }
  },
  {
    id: 225,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'TPSE', answer: 'STEP', circles: [0, 1] },
            { jumble: 'AYGO', answer: 'YOGA', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOYS" }
    }
  },
  {
    id: 226,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'DOES', answer: 'DOSE', circles: [0, 2] },
            { jumble: 'AHTE', answer: 'HEAT', circles: [1, 2] },
            { jumble: 'VDSD', answer: 'DVDS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAVED" }
    }
  },
  {
    id: 227,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'EVCI', answer: 'VICE', circles: [2, 3] },
            { jumble: 'RCUE', answer: 'CURE', circles: [2, 3] },
            { jumble: 'NATK', answer: 'TANK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CREEK" }
    }
  },
  {
    id: 228,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'ICRH', answer: 'RICH', circles: [1, 2] },
            { jumble: 'CKAB', answer: 'BACK', circles: [2, 3] },
            { jumble: 'AEHT', answer: 'HEAT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHICK" }
    }
  },
  {
    id: 229,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'GRIL', answer: 'GIRL', circles: [0, 2] },
            { jumble: 'WETS', answer: 'WEST', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GREW" }
    }
  },
  {
    id: 230,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'OALG', answer: 'GOAL', circles: [1, 2] },
            { jumble: 'NOCR', answer: 'CORN', circles: [0, 2] },
            { jumble: 'OADL', answer: 'LOAD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CARLO" }
    }
  },
  {
    id: 231,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'OMRE', answer: 'MORE', circles: [2, 3] },
            { jumble: 'FDRE', answer: 'FRED', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FRED" }
    }
  },
  {
    id: 232,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'ADTE', answer: 'DATE', circles: [0, 3] },
            { jumble: 'NIGS', answer: 'SIGN', circles: [1, 3] },
            { jumble: 'HSFI', answer: 'FISH', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ENDIF" }
    }
  },
  {
    id: 233,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'HLLI', answer: 'HILL', circles: [1, 2] },
            { jumble: 'ERAA', answer: 'AREA', circles: [0, 1] },
            { jumble: 'STOP', answer: 'POST', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRIAL" }
    }
  },
  {
    id: 234,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'DUED', answer: 'DUDE', circles: [0, 1] },
            { jumble: 'AITN', answer: 'ANTI', circles: [0, 1] },
            { jumble: 'SBIL', answer: 'LIBS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SUDAN" }
    }
  },
  {
    id: 235,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'EDFR', answer: 'FRED', circles: [1, 2] },
            { jumble: 'ARTE', answer: 'RATE', circles: [0, 2] },
            { jumble: 'BUYR', answer: 'RUBY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TERRY" }
    }
  },
  {
    id: 236,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'OOSL', answer: 'SOLO', circles: [0, 1] },
            { jumble: 'URKT', answer: 'KURT', circles: [2, 3] },
            { jumble: 'PWRA', answer: 'WRAP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WORST" }
    }
  },
  {
    id: 237,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'AYBE', answer: 'EBAY', circles: [0, 1] },
            { jumble: 'SUSE', answer: 'USES', circles: [0, 1] },
            { jumble: 'SNCO', answer: 'CONS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUSES" }
    }
  },
  {
    id: 238,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'FDER', answer: 'FRED', circles: [2, 3] },
            { jumble: 'YSAD', answer: 'DAYS', circles: [0, 2] },
            { jumble: 'ALFT', answer: 'FLAT', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEDDY" }
    }
  },
  {
    id: 239,
    countryId: 'southkorea',
    countryName: 'South Korea',
    puzzle: {
        jumbles: [
            { jumble: 'ERAD', answer: 'DARE', circles: [1, 2] },
            { jumble: 'EYBT', answer: 'BYTE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRAY" }
    }
  },
  {
    id: 240,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'SSKA', answer: 'ASKS', circles: [0, 1] },
            { jumble: 'LKEI', answer: 'LIKE', circles: [0, 2] },
            { jumble: 'IVEW', answer: 'VIEW', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WALKS" }
    }
  },
  {
    id: 241,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'MORO', answer: 'ROOM', circles: [1, 2] },
            { jumble: 'GRUD', answer: 'DRUG', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GOOD" }
    }
  },
  {
    id: 242,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'ASRW', answer: 'WARS', circles: [1, 3] },
            { jumble: 'RLCT', answer: 'CTRL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ACTS" }
    }
  },
  {
    id: 243,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'DNOE', answer: 'DONE', circles: [0, 1] },
            { jumble: 'DULO', answer: 'LOUD', circles: [0, 1] },
            { jumble: 'NABG', answer: 'BANG', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLOOD" }
    }
  },
  {
    id: 244,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'AKET', answer: 'KATE', circles: [1, 2] },
            { jumble: 'PISC', answer: 'PICS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ACTS" }
    }
  },
  {
    id: 245,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'GVIE', answer: 'GIVE', circles: [0, 3] },
            { jumble: 'SASP', answer: 'PASS', circles: [1, 2] },
            { jumble: 'MFLI', answer: 'FILM', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAGEM" }
    }
  },
  {
    id: 246,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'FTAS', answer: 'FAST', circles: [1, 2] },
            { jumble: 'TEIM', answer: 'ITEM', circles: [1, 3] },
            { jumble: 'SKPI', answer: 'SKIP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STAMP" }
    }
  },
  {
    id: 247,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'TKLA', answer: 'TALK', circles: [0, 1] },
            { jumble: 'LDLE', answer: 'DELL', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TALL" }
    }
  },
  {
    id: 248,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'THOS', answer: 'HOST', circles: [2, 3] },
            { jumble: 'EIVF', answer: 'FIVE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIST" }
    }
  },
  {
    id: 249,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'DOEM', answer: 'DEMO', circles: [0, 1] },
            { jumble: 'OSMM', answer: 'MOMS', circles: [0, 1] },
            { jumble: 'DVSD', answer: 'DVDS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOVED" }
    }
  },
  {
    id: 250,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'OPOS', answer: 'OOPS', circles: [0, 1] },
            { jumble: 'AMRT', answer: 'MART', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROOM" }
    }
  },
  {
    id: 251,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'BSIT', answer: 'BITS', circles: [2, 3] },
            { jumble: 'JOHS', answer: 'JOSH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOST" }
    }
  },
  {
    id: 252,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'ELAS', answer: 'SEAL', circles: [1, 3] },
            { jumble: 'NITY', answer: 'TINY', circles: [1, 3] },
            { jumble: 'REEW', answer: 'WERE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WILEY" }
    }
  },
  {
    id: 253,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'OVLA', answer: 'OVAL', circles: [1, 2] },
            { jumble: 'ADLI', answer: 'DIAL', circles: [0, 1] },
            { jumble: 'NEDT', answer: 'TEND', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DAVID" }
    }
  },
  {
    id: 254,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'TRAE', answer: 'RATE', circles: [0, 1] },
            { jumble: 'LGOF', answer: 'GOLF', circles: [1, 3] },
            { jumble: 'CVIE', answer: 'VICE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FAVOR" }
    }
  },
  {
    id: 255,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'ILSE', answer: 'LIES', circles: [1, 3] },
            { jumble: 'IDXV', answer: 'DIVX', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VIDS" }
    }
  },
  {
    id: 256,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'REME', answer: 'MERE', circles: [1, 2] },
            { jumble: 'ANME', answer: 'MEAN', circles: [1, 3] },
            { jumble: 'IWIK', answer: 'WIKI', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEWER" }
    }
  },
  {
    id: 257,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'SILT', answer: 'LIST', circles: [1, 2] },
            { jumble: 'ATTM', answer: 'MATT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AIMS" }
    }
  },
  {
    id: 258,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'MEKA', answer: 'MAKE', circles: [1, 2] },
            { jumble: 'AREG', answer: 'GEAR', circles: [1, 3] },
            { jumble: 'IASB', answer: 'BIAS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BREAK" }
    }
  },
  {
    id: 259,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'HJNO', answer: 'JOHN', circles: [1, 3] },
            { jumble: 'TEDI', answer: 'TIDE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NOTE" }
    }
  },
  {
    id: 260,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'DINW', answer: 'WIND', circles: [1, 2] },
            { jumble: 'LAID', answer: 'DIAL', circles: [0, 2] },
            { jumble: 'ABKC', answer: 'BACK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KINDA" }
    }
  },
  {
    id: 261,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'AENM', answer: 'NAME', circles: [1, 3] },
            { jumble: 'CIVE', answer: 'VICE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CAVE" }
    }
  },
  {
    id: 262,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'ETME', answer: 'MEET', circles: [0, 1] },
            { jumble: 'FTEA', answer: 'FATE', circles: [2, 3] },
            { jumble: 'AWHT', answer: 'WHAT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THEME" }
    }
  },
  {
    id: 263,
    countryId: 'indonesia',
    countryName: 'Indonesia',
    puzzle: {
        jumbles: [
            { jumble: 'KOHO', answer: 'HOOK', circles: [0, 1] },
            { jumble: 'YAEB', answer: 'EBAY', circles: [1, 3] },
            { jumble: 'BYUR', answer: 'RUBY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOBBY" }
    }
  },
  {
    id: 264,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'DRIA', answer: 'RAID', circles: [1, 2] },
            { jumble: 'IELS', answer: 'ISLE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAIL" }
    }
  },
  {
    id: 265,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'IELT', answer: 'LITE', circles: [1, 3] },
            { jumble: 'EONC', answer: 'ONCE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NICE" }
    }
  },
  {
    id: 266,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'OTEN', answer: 'NOTE', circles: [1, 3] },
            { jumble: 'ARIP', answer: 'PAIR', circles: [0, 3] },
            { jumble: 'NWHE', answer: 'WHEN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POWER" }
    }
  },
  {
    id: 267,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'VETO', answer: 'VOTE', circles: [1, 2] },
            { jumble: 'TUIN', answer: 'UNIT', circles: [1, 2] },
            { jumble: 'ETSS', answer: 'SETS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIONS" }
    }
  },
  {
    id: 268,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'ESAR', answer: 'EARS', circles: [1, 2] },
            { jumble: 'BSOS', answer: 'BOSS', circles: [0, 1] },
            { jumble: 'MUPD', answer: 'DUMP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BROAD" }
    }
  },
  {
    id: 269,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'EMOS', answer: 'SOME', circles: [0, 3] },
            { jumble: 'WESN', answer: 'NEWS', circles: [1, 3] },
            { jumble: 'LAEK', answer: 'LAKE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEEKS" }
    }
  },
  {
    id: 270,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'KEPA', answer: 'PEAK', circles: [1, 2] },
            { jumble: 'ULBE', answer: 'BLUE', circles: [0, 1] },
            { jumble: 'WAEK', answer: 'WAKE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLAKE" }
    }
  },
  {
    id: 271,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'DLLE', answer: 'DELL', circles: [0, 2] },
            { jumble: 'UAOT', answer: 'AUTO', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DUAL" }
    }
  },
  {
    id: 272,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'NLCI', answer: 'INCL', circles: [0, 3] },
            { jumble: 'BEAY', answer: 'EBAY', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BALI" }
    }
  },
  {
    id: 273,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'IDAC', answer: 'ACID', circles: [0, 1] },
            { jumble: 'MLAL', answer: 'MALL', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CALM" }
    }
  },
  {
    id: 274,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'EARA', answer: 'AREA', circles: [0, 1] },
            { jumble: 'SEUR', answer: 'USER', circles: [1, 2] },
            { jumble: 'TODL', answer: 'TOLD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LASER" }
    }
  },
  {
    id: 275,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'DAIU', answer: 'AUDI', circles: [0, 3] },
            { jumble: 'SONO', answer: 'SOON', circles: [0, 3] },
            { jumble: 'EABS', answer: 'BASE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BASIN" }
    }
  },
  {
    id: 276,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'IESL', answer: 'LIES', circles: [1, 3] },
            { jumble: 'SBNI', answer: 'ISBN', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ISBN" }
    }
  },
  {
    id: 277,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'ASPS', answer: 'PASS', circles: [2, 3] },
            { jumble: 'DETA', answer: 'DATE', circles: [2, 3] },
            { jumble: 'TMEI', answer: 'TIME', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TESTS" }
    }
  },
  {
    id: 278,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'LMFI', answer: 'FILM', circles: [0, 1] },
            { jumble: 'RABS', answer: 'BARS', circles: [1, 2] },
            { jumble: 'VYAN', answer: 'NAVY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FAIRY" }
    }
  },
  {
    id: 279,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'TEIL', answer: 'TILE', circles: [0, 1] },
            { jumble: 'IESW', answer: 'WISE', circles: [0, 2] },
            { jumble: 'PSOT', answer: 'STOP', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TWIST" }
    }
  },
  {
    id: 280,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'BEAY', answer: 'EBAY', circles: [2, 3] },
            { jumble: 'CINO', answer: 'ICON', circles: [1, 3] },
            { jumble: 'LEFL', answer: 'FELL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FANCY" }
    }
  },
  {
    id: 281,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'ONTW', answer: 'TOWN', circles: [1, 3] },
            { jumble: 'PEST', answer: 'PETS', circles: [0, 1] },
            { jumble: 'GHEU', answer: 'HUGE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PHONE" }
    }
  },
  {
    id: 282,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'ANNO', answer: 'NANO', circles: [0, 3] },
            { jumble: 'OSNW', answer: 'SNOW', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SNOW" }
    }
  },
  {
    id: 283,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'INLT', answer: 'INTL', circles: [0, 2] },
            { jumble: 'SWIH', answer: 'WISH', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HITS" }
    }
  },
  {
    id: 284,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'LENI', answer: 'LINE', circles: [2, 3] },
            { jumble: 'NPUO', answer: 'UPON', circles: [1, 3] },
            { jumble: 'YSOB', answer: 'BOYS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PENNY" }
    }
  },
  {
    id: 285,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'TGSE', answer: 'GETS', circles: [1, 3] },
            { jumble: 'EGDE', answer: 'EDGE', circles: [0, 1] },
            { jumble: 'APSG', answer: 'GAPS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPEED" }
    }
  },
  {
    id: 286,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'WIIK', answer: 'WIKI', circles: [0, 1] },
            { jumble: 'BEUL', answer: 'BLUE', circles: [1, 3] },
            { jumble: 'AOHL', answer: 'HALO', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHILE" }
    }
  },
  {
    id: 287,
    countryId: 'singapore',
    countryName: 'Singapore',
    puzzle: {
        jumbles: [
            { jumble: 'GEON', answer: 'GONE', circles: [0, 3] },
            { jumble: 'SLUP', answer: 'PLUS', circles: [0, 3] },
            { jumble: 'SASM', answer: 'MASS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MPEGS" }
    }
  },
  {
    id: 288,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'ETCI', answer: 'CITE', circles: [0, 3] },
            { jumble: 'FSTA', answer: 'FAST', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FACE" }
    }
  },
  {
    id: 289,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'DLAG', answer: 'GLAD', circles: [1, 2] },
            { jumble: 'ANPI', answer: 'PAIN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PLAN" }
    }
  },
  {
    id: 290,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'TSPU', answer: 'PUTS', circles: [1, 2] },
            { jumble: 'SHTO', answer: 'SHOT', circles: [1, 2] },
            { jumble: 'OGRF', answer: 'FROG', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OUGHT" }
    }
  },
  {
    id: 291,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'ETEM', answer: 'MEET', circles: [1, 2] },
            { jumble: 'IHFS', answer: 'FISH', circles: [0, 2] },
            { jumble: 'LDOU', answer: 'LOUD', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FEEDS" }
    }
  },
  {
    id: 292,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'YEHT', answer: 'THEY', circles: [0, 2] },
            { jumble: 'OTPS', answer: 'SPOT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEPT" }
    }
  },
  {
    id: 293,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'UHTS', answer: 'SHUT', circles: [1, 2] },
            { jumble: 'ONRB', answer: 'BORN', circles: [1, 2] },
            { jumble: 'IMSS', answer: 'MISS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HUMOR" }
    }
  },
  {
    id: 294,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'DKUC', answer: 'DUCK', circles: [1, 2] },
            { jumble: 'USDT', answer: 'DUST', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CUTS" }
    }
  },
  {
    id: 295,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'ESRI', answer: 'RISE', circles: [0, 3] },
            { jumble: 'RGEG', answer: 'GREG', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GREG" }
    }
  },
  {
    id: 296,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'PNUO', answer: 'UPON', circles: [0, 1] },
            { jumble: 'BISN', answer: 'ISBN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PUBS" }
    }
  },
  {
    id: 297,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'HSTO', answer: 'HOST', circles: [0, 2] },
            { jumble: 'AKEC', answer: 'CAKE', circles: [0, 3] },
            { jumble: 'JESO', answer: 'JOSE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHESS" }
    }
  },
  {
    id: 298,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'ENCK', answer: 'NECK', circles: [0, 3] },
            { jumble: 'LEFU', answer: 'FUEL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FUNK" }
    }
  },
  {
    id: 299,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'EPET', answer: 'PETE', circles: [1, 2] },
            { jumble: 'RFEE', answer: 'REEF', circles: [0, 1] },
            { jumble: 'ISNP', answer: 'PINS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TREES" }
    }
  },
  {
    id: 300,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'OCEN', answer: 'ONCE', circles: [0, 3] },
            { jumble: 'HFIS', answer: 'FISH', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOE" }
    }
  },
  {
    id: 301,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'DDEU', answer: 'DUDE', circles: [0, 3] },
            { jumble: 'EBLU', answer: 'BLUE', circles: [1, 3] },
            { jumble: 'VOLE', answer: 'LOVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEVEL" }
    }
  },
  {
    id: 302,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'LIML', answer: 'MILL', circles: [0, 1] },
            { jumble: 'KGNO', answer: 'KONG', circles: [1, 2] },
            { jumble: 'SHAC', answer: 'CASH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SIMON" }
    }
  },
  {
    id: 303,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'TSAC', answer: 'CATS', circles: [1, 2] },
            { jumble: 'AWTH', answer: 'WHAT', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WATT" }
    }
  },
  {
    id: 304,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'LGES', answer: 'LEGS', circles: [1, 3] },
            { jumble: 'USPL', answer: 'PLUS', circles: [2, 3] },
            { jumble: 'NDIK', answer: 'KIND', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ISSUE" }
    }
  },
  {
    id: 305,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'SSAM', answer: 'MASS', circles: [0, 1] },
            { jumble: 'OSNY', answer: 'SONY', circles: [1, 3] },
            { jumble: 'QRIA', answer: 'IRAQ', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAYOR" }
    }
  },
  {
    id: 306,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'ONTY', answer: 'TONY', circles: [0, 2] },
            { jumble: 'LEAS', answer: 'SALE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEST" }
    }
  },
  {
    id: 307,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'NLAP', answer: 'PLAN', circles: [2, 3] },
            { jumble: 'ITWH', answer: 'WITH', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WANT" }
    }
  },
  {
    id: 308,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'DSGO', answer: 'DOGS', circles: [0, 1] },
            { jumble: 'BSTE', answer: 'BEST', circles: [1, 2] },
            { jumble: 'EONC', answer: 'ONCE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NODES" }
    }
  },
  {
    id: 309,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'IDSA', answer: 'AIDS', circles: [0, 1] },
            { jumble: 'LAME', answer: 'MEAL', circles: [0, 2] },
            { jumble: 'TPAR', answer: 'PART', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MARIA" }
    }
  },
  {
    id: 310,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'NITH', answer: 'THIN', circles: [0, 1] },
            { jumble: 'IWLL', answer: 'WILL', circles: [0, 1] },
            { jumble: 'OCLA', answer: 'COAL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WITCH" }
    }
  },
  {
    id: 311,
    countryId: 'india',
    countryName: 'India',
    puzzle: {
        jumbles: [
            { jumble: 'CEDO', answer: 'CODE', circles: [1, 2] },
            { jumble: 'ARPA', answer: 'PARA', circles: [0, 2] },
            { jumble: 'UYRO', answer: 'YOUR', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PROUD" }
    }
  },
  {
    id: 312,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'TMPE', answer: 'TEMP', circles: [1, 2] },
            { jumble: 'MLIA', answer: 'MAIL', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MIME" }
    }
  },
  {
    id: 313,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'IPEK', answer: 'PIKE', circles: [1, 3] },
            { jumble: 'UOTR', answer: 'TOUR', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIER" }
    }
  },
  {
    id: 314,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'AETS', answer: 'SEAT', circles: [0, 1] },
            { jumble: 'POSH', answer: 'SHOP', circles: [1, 2] },
            { jumble: 'UOSP', answer: 'SOUP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOPES" }
    }
  },
  {
    id: 315,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'LWIL', answer: 'WILL', circles: [2, 3] },
            { jumble: 'MTEA', answer: 'TEAM', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TELL" }
    }
  },
  {
    id: 316,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'NKRA', answer: 'RANK', circles: [0, 1] },
            { jumble: 'KNUP', answer: 'PUNK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PARK" }
    }
  },
  {
    id: 317,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'CALN', answer: 'CLAN', circles: [1, 2] },
            { jumble: 'BRNO', answer: 'BORN', circles: [0, 3] },
            { jumble: 'KCOL', answer: 'LOCK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLANK" }
    }
  },
  {
    id: 318,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'OLER', answer: 'ROLE', circles: [2, 3] },
            { jumble: 'ANAN', answer: 'ANNA', circles: [0, 1] },
            { jumble: 'DSUT', answer: 'DUST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LADEN" }
    }
  },
  {
    id: 319,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'BUKL', answer: 'BULK', circles: [1, 3] },
            { jumble: 'ONJH', answer: 'JOHN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JUNK" }
    }
  },
  {
    id: 320,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'ORTU', answer: 'TOUR', circles: [2, 3] },
            { jumble: 'AHCS', answer: 'CASH', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RUSH" }
    }
  },
  {
    id: 321,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'EDEY', answer: 'EYED', circles: [0, 1] },
            { jumble: 'LOKC', answer: 'LOCK', circles: [0, 2] },
            { jumble: 'RACE', answer: 'ACRE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CYCLE" }
    }
  },
  {
    id: 322,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'NNEO', answer: 'NEON', circles: [0, 1] },
            { jumble: 'GEDA', answer: 'AGED', circles: [0, 3] },
            { jumble: 'AYMR', answer: 'ARMY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NAMED" }
    }
  },
  {
    id: 323,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'TEMI', answer: 'TIME', circles: [0, 1] },
            { jumble: 'MHCU', answer: 'MUCH', circles: [2, 3] },
            { jumble: 'NKDI', answer: 'KIND', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THICK" }
    }
  },
  {
    id: 324,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'IELN', answer: 'LINE', circles: [1, 3] },
            { jumble: 'UMPJ', answer: 'JUMP', circles: [0, 1] },
            { jumble: 'LYCU', answer: 'LUCY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JUICE" }
    }
  },
  {
    id: 325,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'IWLL', answer: 'WILL', circles: [0, 1] },
            { jumble: 'KIDN', answer: 'KIND', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WIKI" }
    }
  },
  {
    id: 326,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'MEOR', answer: 'ROME', circles: [0, 1] },
            { jumble: 'AKEW', answer: 'WEAK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WORK" }
    }
  },
  {
    id: 327,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'TSRA', answer: 'RATS', circles: [1, 2] },
            { jumble: 'OONS', answer: 'SOON', circles: [0, 3] },
            { jumble: 'WLSA', answer: 'LAWS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SANTA" }
    }
  },
  {
    id: 328,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'ONLI', answer: 'LION', circles: [0, 2] },
            { jumble: 'OTLV', answer: 'VOLT', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VOLT" }
    }
  },
  {
    id: 329,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'RELA', answer: 'EARL', circles: [0, 1] },
            { jumble: 'DOTD', answer: 'TODD', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEAD" }
    }
  },
  {
    id: 330,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'NYOT', answer: 'TONY', circles: [1, 3] },
            { jumble: 'BYBA', answer: 'BABY', circles: [0, 2] },
            { jumble: 'CTHA', answer: 'CHAT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOBBY" }
    }
  },
  {
    id: 331,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'LESO', answer: 'SOLE', circles: [0, 3] },
            { jumble: 'WNLA', answer: 'LAWN', circles: [1, 2] },
            { jumble: 'OELV', answer: 'LOVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WAVES" }
    }
  },
  {
    id: 332,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'UROF', answer: 'FOUR', circles: [0, 2] },
            { jumble: 'ZUZB', answer: 'BUZZ', circles: [2, 3] },
            { jumble: 'SEYE', answer: 'EYES', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FUZZY" }
    }
  },
  {
    id: 333,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'FHIS', answer: 'FISH', circles: [1, 3] },
            { jumble: 'HAWT', answer: 'WHAT', circles: [0, 1] },
            { jumble: 'HCIN', answer: 'INCH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHICH" }
    }
  },
  {
    id: 334,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'JNAE', answer: 'JEAN', circles: [1, 3] },
            { jumble: 'ISDB', answer: 'BIDS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEND" }
    }
  },
  {
    id: 335,
    countryId: 'canada',
    countryName: 'Canada',
    puzzle: {
        jumbles: [
            { jumble: 'PICL', answer: 'CLIP', circles: [0, 2] },
            { jumble: 'HWSO', answer: 'SHOW', circles: [1, 3] },
            { jumble: 'HUTO', answer: 'THOU', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHICH" }
    }
  },
  {
    id: 336,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'HTPT', answer: 'HTTP', circles: [0, 1] },
            { jumble: 'NEOR', answer: 'RENO', circles: [0, 3] },
            { jumble: 'FSAQ', answer: 'FAQS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHORT" }
    }
  },
  {
    id: 337,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'MSUT', answer: 'MUST', circles: [0, 3] },
            { jumble: 'REEH', answer: 'HERE', circles: [0, 1] },
            { jumble: 'CDKE', answer: 'DECK', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THEME" }
    }
  },
  {
    id: 338,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'ONEB', answer: 'BONE', circles: [0, 1] },
            { jumble: 'DLOM', answer: 'MOLD', circles: [0, 1] },
            { jumble: 'EIRC', answer: 'RICE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COMBO" }
    }
  },
  {
    id: 339,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'RYAS', answer: 'RAYS', circles: [0, 3] },
            { jumble: 'TFOS', answer: 'SOFT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROSS" }
    }
  },
  {
    id: 340,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'EFLT', answer: 'LEFT', circles: [0, 1] },
            { jumble: 'NAES', answer: 'SEAN', circles: [0, 2] },
            { jumble: 'OMSD', answer: 'MODS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MEALS" }
    }
  },
  {
    id: 341,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'XAIS', answer: 'AXIS', circles: [0, 2] },
            { jumble: 'CEFH', answer: 'CHEF', circles: [0, 1] },
            { jumble: 'NRAY', answer: 'RYAN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHAIR" }
    }
  },
  {
    id: 342,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'ICME', answer: 'MICE', circles: [0, 3] },
            { jumble: 'RERA', answer: 'REAR', circles: [0, 2] },
            { jumble: 'NRBU', answer: 'BURN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AMBER" }
    }
  },
  {
    id: 343,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'SATE', answer: 'EAST', circles: [2, 3] },
            { jumble: 'NEOG', answer: 'GONE', circles: [1, 2] },
            { jumble: 'DNFI', answer: 'FIND', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FONTS" }
    }
  },
  {
    id: 344,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'ESRA', answer: 'EARS', circles: [1, 2] },
            { jumble: 'FMRI', answer: 'FIRM', circles: [1, 3] },
            { jumble: 'NDES', answer: 'SEND', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MARDI" }
    }
  },
  {
    id: 345,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'CHPI', answer: 'CHIP', circles: [0, 2] },
            { jumble: 'HAMT', answer: 'MATH', circles: [0, 1] },
            { jumble: 'GAOL', answer: 'GOAL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAGIC" }
    }
  },
  {
    id: 346,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'DTAA', answer: 'DATA', circles: [0, 1] },
            { jumble: 'ARFE', answer: 'FEAR', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "READ" }
    }
  },
  {
    id: 347,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'BERA', answer: 'BEAR', circles: [1, 2] },
            { jumble: 'YEVR', answer: 'VERY', circles: [0, 2] },
            { jumble: 'MGAE', answer: 'GAME', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GRAVE" }
    }
  },
  {
    id: 348,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'SRMA', answer: 'MARS', circles: [1, 2] },
            { jumble: 'GSOD', answer: 'DOGS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GRAD" }
    }
  },
  {
    id: 349,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'YART', answer: 'TRAY', circles: [0, 2] },
            { jumble: 'SOBI', answer: 'BIOS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOAT" }
    }
  },
  {
    id: 350,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'TLLA', answer: 'TALL', circles: [0, 1] },
            { jumble: 'LSEE', answer: 'ELSE', circles: [0, 2] },
            { jumble: 'NDUF', answer: 'FUND', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DATES" }
    }
  },
  {
    id: 351,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'RDCO', answer: 'CORD', circles: [1, 3] },
            { jumble: 'ROTS', answer: 'SORT', circles: [0, 1] },
            { jumble: 'SWAR', answer: 'WARS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WOODS" }
    }
  },
  {
    id: 352,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'DAYN', answer: 'ANDY', circles: [1, 3] },
            { jumble: 'ASEM', answer: 'SAME', circles: [2, 3] },
            { jumble: 'JEAN', answer: 'JANE', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ENEMY" }
    }
  },
  {
    id: 353,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'RSET', answer: 'REST', circles: [1, 2] },
            { jumble: 'CAPK', answer: 'PACK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPEC" }
    }
  },
  {
    id: 354,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'CSTO', answer: 'COST', circles: [0, 1] },
            { jumble: 'ATSR', answer: 'RATS', circles: [0, 1] },
            { jumble: 'MDOE', answer: 'DEMO', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MARCO" }
    }
  },
  {
    id: 355,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'DWEE', answer: 'WEED', circles: [0, 1] },
            { jumble: 'EPSN', answer: 'ESPN', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEWS" }
    }
  },
  {
    id: 356,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'ATTH', answer: 'THAT', circles: [0, 1] },
            { jumble: 'AHBT', answer: 'BATH', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BATH" }
    }
  },
  {
    id: 357,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'EGAP', answer: 'PAGE', circles: [1, 3] },
            { jumble: 'WKNE', answer: 'KNEW', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WEAK" }
    }
  },
  {
    id: 358,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'LAID', answer: 'DIAL', circles: [0, 1] },
            { jumble: 'SKIN', answer: 'SINK', circles: [2, 3] },
            { jumble: 'DOWR', answer: 'WORD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRINK" }
    }
  },
  {
    id: 359,
    countryId: 'france',
    countryName: 'France',
    puzzle: {
        jumbles: [
            { jumble: 'EINM', answer: 'MINE', circles: [1, 3] },
            { jumble: 'TENE', answer: 'TEEN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IEEE" }
    }
  },
  {
    id: 360,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'LEST', answer: 'LETS', circles: [0, 2] },
            { jumble: 'OTAU', answer: 'AUTO', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALOT" }
    }
  },
  {
    id: 361,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'UDYT', answer: 'DUTY', circles: [1, 3] },
            { jumble: 'IALJ', answer: 'JAIL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JULY" }
    }
  },
  {
    id: 362,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'ODME', answer: 'MODE', circles: [1, 3] },
            { jumble: 'XPOE', answer: 'EXPO', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EXPO" }
    }
  },
  {
    id: 363,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'WLDI', answer: 'WILD', circles: [0, 2] },
            { jumble: 'EMAL', answer: 'MALE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WALL" }
    }
  },
  {
    id: 364,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'LNOE', answer: 'LONE', circles: [2, 3] },
            { jumble: 'UDMB', answer: 'DUMB', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MENU" }
    }
  },
  {
    id: 365,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'ROEV', answer: 'OVER', circles: [0, 2] },
            { jumble: 'EGDA', answer: 'AGED', circles: [1, 3] },
            { jumble: 'ENDA', answer: 'DEAN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DODGE" }
    }
  },
  {
    id: 366,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'RETM', answer: 'TERM', circles: [1, 2] },
            { jumble: 'ONDB', answer: 'BOND', circles: [0, 1] },
            { jumble: 'MEPO', answer: 'POEM', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PROBE" }
    }
  },
  {
    id: 367,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'HSIT', answer: 'THIS', circles: [2, 3] },
            { jumble: 'VDBL', answer: 'BLVD', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VIDS" }
    }
  },
  {
    id: 368,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'OESL', answer: 'LOSE', circles: [0, 1] },
            { jumble: 'ILDM', answer: 'MILD', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOLD" }
    }
  },
  {
    id: 369,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'SUNR', answer: 'RUNS', circles: [0, 3] },
            { jumble: 'ARMF', answer: 'FARM', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ARMS" }
    }
  },
  {
    id: 370,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'CPSI', answer: 'PICS', circles: [0, 2] },
            { jumble: 'OSRE', answer: 'ROSE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORP" }
    }
  },
  {
    id: 371,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'ATPS', answer: 'PAST', circles: [2, 3] },
            { jumble: 'UTHR', answer: 'RUTH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THUS" }
    }
  },
  {
    id: 372,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'PUSL', answer: 'PLUS', circles: [2, 3] },
            { jumble: 'ARMF', answer: 'FARM', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SURF" }
    }
  },
  {
    id: 373,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'EADN', answer: 'DEAN', circles: [2, 3] },
            { jumble: 'BLGO', answer: 'BLOG', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BANG" }
    }
  },
  {
    id: 374,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'SADD', answer: 'ADDS', circles: [0, 1] },
            { jumble: 'LBUE', answer: 'BLUE', circles: [0, 2] },
            { jumble: 'IPER', answer: 'RIPE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DUBAI" }
    }
  },
  {
    id: 375,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'LFOW', answer: 'WOLF', circles: [1, 2] },
            { jumble: 'RADB', answer: 'BRAD', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LORD" }
    }
  },
  {
    id: 376,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'ATPE', answer: 'TAPE', circles: [1, 3] },
            { jumble: 'YAEH', answer: 'YEAH', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "YEAH" }
    }
  },
  {
    id: 377,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'FORM', answer: 'FROM', circles: [1, 2] },
            { jumble: 'LEOP', answer: 'POLE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROPE" }
    }
  },
  {
    id: 378,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'SNGI', answer: 'SIGN', circles: [0, 1] },
            { jumble: 'NNIE', answer: 'NINE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INNS" }
    }
  },
  {
    id: 379,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'ADLN', answer: 'LAND', circles: [1, 2] },
            { jumble: 'SDEU', answer: 'USED', circles: [1, 3] },
            { jumble: 'YABB', answer: 'BABY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BANDS" }
    }
  },
  {
    id: 380,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'HUTN', answer: 'HUNT', circles: [0, 1] },
            { jumble: 'IESR', answer: 'RISE', circles: [0, 2] },
            { jumble: 'ANBK', answer: 'BANK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BRUSH" }
    }
  },
  {
    id: 381,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'ITNY', answer: 'TINY', circles: [1, 2] },
            { jumble: 'EERD', answer: 'DEER', circles: [0, 1] },
            { jumble: 'TIAX', answer: 'TAXI', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INDEX" }
    }
  },
  {
    id: 382,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'ARMT', answer: 'MART', circles: [1, 2] },
            { jumble: 'RDEW', answer: 'DREW', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WARD" }
    }
  },
  {
    id: 383,
    countryId: 'spain',
    countryName: 'Spain',
    puzzle: {
        jumbles: [
            { jumble: 'TOFO', answer: 'FOTO', circles: [0, 2] },
            { jumble: 'RHIA', answer: 'HAIR', circles: [0, 2] },
            { jumble: 'IMLF', answer: 'FILM', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIFTH" }
    }
  },
  {
    id: 384,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'OTLS', answer: 'LOST', circles: [2, 3] },
            { jumble: 'BNAE', answer: 'BEAN', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEST" }
    }
  },
  {
    id: 385,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'DCLO', answer: 'COLD', circles: [0, 2] },
            { jumble: 'TAES', answer: 'EAST', circles: [1, 2] },
            { jumble: 'URFO', answer: 'FOUR', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LUCAS" }
    }
  },
  {
    id: 386,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'ESOG', answer: 'GOES', circles: [0, 1] },
            { jumble: 'RNHO', answer: 'HORN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HONG" }
    }
  },
  {
    id: 387,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'DSIC', answer: 'DISC', circles: [0, 1] },
            { jumble: 'UCAB', answer: 'CUBA', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AUDI" }
    }
  },
  {
    id: 388,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'BSSA', answer: 'BASS', circles: [2, 3] },
            { jumble: 'IRCH', answer: 'RICH', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SCSI" }
    }
  },
  {
    id: 389,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'INHC', answer: 'INCH', circles: [0, 1] },
            { jumble: 'HTAE', answer: 'HATE', circles: [0, 2] },
            { jumble: 'RGSA', answer: 'GRAS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NIGHT" }
    }
  },
  {
    id: 390,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'MNYA', answer: 'MANY', circles: [2, 3] },
            { jumble: 'KLBU', answer: 'BULK', circles: [1, 3] },
            { jumble: 'OEHR', answer: 'HERO', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "YUKON" }
    }
  },
  {
    id: 391,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'REUS', answer: 'SURE', circles: [0, 1] },
            { jumble: 'ELFT', answer: 'LEFT', circles: [0, 1] },
            { jumble: 'EEDR', answer: 'DEER', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RULES" }
    }
  },
  {
    id: 392,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'TOFN', answer: 'FONT', circles: [1, 2] },
            { jumble: 'BMDU', answer: 'DUMB', circles: [1, 2] },
            { jumble: 'YPTE', answer: 'TYPE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOUNT" }
    }
  },
  {
    id: 393,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'SEBT', answer: 'BEST', circles: [0, 1] },
            { jumble: 'SNGO', answer: 'SONG', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BONE" }
    }
  },
  {
    id: 394,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'EKSY', answer: 'KEYS', circles: [2, 3] },
            { jumble: 'LGUN', answer: 'LUNG', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GUYS" }
    }
  },
  {
    id: 395,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'CUEB', answer: 'CUBE', circles: [0, 3] },
            { jumble: 'MAPL', answer: 'LAMP', circles: [0, 1] },
            { jumble: 'OWSH', answer: 'SHOW', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SCALE" }
    }
  },
  {
    id: 396,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'TBOH', answer: 'BOTH', circles: [1, 2] },
            { jumble: 'ANSP', answer: 'SPAN', circles: [0, 1] },
            { jumble: 'STIH', answer: 'THIS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POSTS" }
    }
  },
  {
    id: 397,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'DENS', answer: 'ENDS', circles: [0, 2] },
            { jumble: 'OIAC', answer: 'CIAO', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OECD" }
    }
  },
  {
    id: 398,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'EIRT', answer: 'TIRE', circles: [2, 3] },
            { jumble: 'WYSA', answer: 'WAYS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WARE" }
    }
  },
  {
    id: 399,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'LREA', answer: 'REAL', circles: [0, 1] },
            { jumble: 'ERFE', answer: 'FREE', circles: [0, 2] },
            { jumble: 'VFIE', answer: 'FIVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FEVER" }
    }
  },
  {
    id: 400,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'TASY', answer: 'STAY', circles: [0, 2] },
            { jumble: 'TASY', answer: 'STAY', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAYS" }
    }
  },
  {
    id: 401,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'OWSH', answer: 'SHOW', circles: [0, 1] },
            { jumble: 'PELO', answer: 'POLE', circles: [1, 3] },
            { jumble: 'UDDE', answer: 'DUDE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOUSE" }
    }
  },
  {
    id: 402,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'EURS', answer: 'SURE', circles: [0, 3] },
            { jumble: 'OEJL', answer: 'JOEL', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOSE" }
    }
  },
  {
    id: 403,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'YAEB', answer: 'EBAY', circles: [0, 2] },
            { jumble: 'ESKE', answer: 'SEEK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAKE" }
    }
  },
  {
    id: 404,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'ILET', answer: 'LITE', circles: [0, 3] },
            { jumble: 'HIST', answer: 'HITS', circles: [0, 3] },
            { jumble: 'EFDR', answer: 'FRED', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FLESH" }
    }
  },
  {
    id: 405,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'ERAD', answer: 'DARE', circles: [1, 3] },
            { jumble: 'OEPC', answer: 'COPE', circles: [0, 1] },
            { jumble: 'UDON', answer: 'UNDO', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OCEAN" }
    }
  },
  {
    id: 406,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'MTAS', answer: 'MATS', circles: [2, 3] },
            { jumble: 'OMER', answer: 'MORE', circles: [1, 2] },
            { jumble: 'EEWR', answer: 'WERE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WORST" }
    }
  },
  {
    id: 407,
    countryId: 'italy',
    countryName: 'Italy',
    puzzle: {
        jumbles: [
            { jumble: 'FCTA', answer: 'FACT', circles: [1, 3] },
            { jumble: 'LJLI', answer: 'JILL', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAIL" }
    }
  },
  {
    id: 408,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'AETG', answer: 'GATE', circles: [1, 3] },
            { jumble: 'OEDS', answer: 'DOSE', circles: [0, 2] },
            { jumble: 'USBG', answer: 'BUGS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BASED" }
    }
  },
  {
    id: 409,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'UDYT', answer: 'DUTY', circles: [0, 1] },
            { jumble: 'UHRS', answer: 'RUSH', circles: [0, 2] },
            { jumble: 'EGMA', answer: 'GAME', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRUGS" }
    }
  },
  {
    id: 410,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'OWDO', answer: 'WOOD', circles: [1, 2] },
            { jumble: 'EZUM', answer: 'MUZE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ZOOM" }
    }
  },
  {
    id: 411,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'ERUP', answer: 'PURE', circles: [2, 3] },
            { jumble: 'SNEM', answer: 'MENS', circles: [1, 3] },
            { jumble: 'VCAE', answer: 'CAVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VERSE" }
    }
  },
  {
    id: 412,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'ESLO', answer: 'LOSE', circles: [1, 2] },
            { jumble: 'KAEC', answer: 'CAKE', circles: [0, 2] },
            { jumble: 'LSIM', answer: 'SLIM', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOCKS" }
    }
  },
  {
    id: 413,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'AETM', answer: 'MATE', circles: [2, 3] },
            { jumble: 'ENTX', answer: 'NEXT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEXT" }
    }
  },
  {
    id: 414,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'TNEC', answer: 'CNET', circles: [1, 2] },
            { jumble: 'PYCO', answer: 'COPY', circles: [2, 3] },
            { jumble: 'GNOL', answer: 'LONG', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PENNY" }
    }
  },
  {
    id: 415,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'UJAN', answer: 'JUAN', circles: [2, 3] },
            { jumble: 'LLBI', answer: 'BILL', circles: [1, 2] },
            { jumble: 'ENEG', answer: 'GENE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALIGN" }
    }
  },
  {
    id: 416,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'DEOM', answer: 'DEMO', circles: [0, 1] },
            { jumble: 'MEUN', answer: 'MENU', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDEN" }
    }
  },
  {
    id: 417,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'MIAN', answer: 'MAIN', circles: [0, 1] },
            { jumble: 'LAIF', answer: 'FAIL', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAIL" }
    }
  },
  {
    id: 418,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'NIRO', answer: 'IRON', circles: [1, 2] },
            { jumble: 'KFNU', answer: 'FUNK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FORK" }
    }
  },
  {
    id: 419,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'LLES', answer: 'SELL', circles: [0, 1] },
            { jumble: 'SDIH', answer: 'DISH', circles: [1, 2] },
            { jumble: 'STMU', answer: 'MUST', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ISSUE" }
    }
  },
  {
    id: 420,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'PTEA', answer: 'TAPE', circles: [0, 2] },
            { jumble: 'LOSW', answer: 'SLOW', circles: [0, 2] },
            { jumble: 'STPE', answer: 'PETS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POSTS" }
    }
  },
  {
    id: 421,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'RHEI', answer: 'HIRE', circles: [1, 3] },
            { jumble: 'LFOK', answer: 'FOLK', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LIKE" }
    }
  },
  {
    id: 422,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'TISE', answer: 'SITE', circles: [0, 2] },
            { jumble: 'ACLO', answer: 'COAL', circles: [0, 1] },
            { jumble: 'SREO', answer: 'ROSE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COSTS" }
    }
  },
  {
    id: 423,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'ATBE', answer: 'BEAT', circles: [1, 2] },
            { jumble: 'SHUT', answer: 'THUS', circles: [0, 1] },
            { jumble: 'ARTS', answer: 'STAR', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THETA" }
    }
  },
  {
    id: 424,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'KTAE', answer: 'TAKE', circles: [0, 3] },
            { jumble: 'SYBU', answer: 'BUYS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BYTE" }
    }
  },
  {
    id: 425,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'RLAE', answer: 'REAL', circles: [1, 2] },
            { jumble: 'ASMR', answer: 'ARMS', circles: [2, 3] },
            { jumble: 'EAMG', answer: 'GAME', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAGEM" }
    }
  },
  {
    id: 426,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'DLOR', answer: 'LORD', circles: [1, 2] },
            { jumble: 'APCK', answer: 'PACK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORP" }
    }
  },
  {
    id: 427,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'DSEK', answer: 'DESK', circles: [1, 2] },
            { jumble: 'TYIC', answer: 'CITY', circles: [0, 1] },
            { jumble: 'KNRA', answer: 'RANK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SINCE" }
    }
  },
  {
    id: 428,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'OFRO', answer: 'ROOF', circles: [1, 2] },
            { jumble: 'KACH', answer: 'HACK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOOK" }
    }
  },
  {
    id: 429,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'RCAM', answer: 'MARC', circles: [1, 2] },
            { jumble: 'WRDA', answer: 'DRAW', circles: [1, 2] },
            { jumble: 'CYOP', answer: 'COPY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ARRAY" }
    }
  },
  {
    id: 430,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'NAYR', answer: 'RYAN', circles: [0, 2] },
            { jumble: 'ZIUQ', answer: 'QUIZ', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IRAQ" }
    }
  },
  {
    id: 431,
    countryId: 'southafrica',
    countryName: 'South Africa',
    puzzle: {
        jumbles: [
            { jumble: 'CANL', answer: 'CLAN', circles: [0, 2] },
            { jumble: 'SOHE', answer: 'SHOE', circles: [0, 1] },
            { jumble: 'ONRM', answer: 'NORM', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRASH" }
    }
  },
  {
    id: 432,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'NBSI', answer: 'ISBN', circles: [0, 1] },
            { jumble: 'DEVA', answer: 'DAVE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VIDS" }
    }
  },
  {
    id: 433,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'SETM', answer: 'STEM', circles: [0, 3] },
            { jumble: 'TMOS', answer: 'MOST', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOMS" }
    }
  },
  {
    id: 434,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'ETGA', answer: 'GATE', circles: [2, 3] },
            { jumble: 'ODIL', answer: 'IDOL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIDE" }
    }
  },
  {
    id: 435,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'ARPW', answer: 'WRAP', circles: [1, 2] },
            { jumble: 'WIGN', answer: 'WING', circles: [2, 3] },
            { jumble: 'YASS', answer: 'SAYS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANGRY" }
    }
  },
  {
    id: 436,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'TNIO', answer: 'INTO', circles: [1, 2] },
            { jumble: 'BCKA', answer: 'BACK', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TANK" }
    }
  },
  {
    id: 437,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'GTOO', answer: 'GOTO', circles: [1, 2] },
            { jumble: 'YSOB', answer: 'BOYS', circles: [0, 1] },
            { jumble: 'YDAR', answer: 'YARD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOOTY" }
    }
  },
  {
    id: 438,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'WETN', answer: 'WENT', circles: [1, 2] },
            { jumble: 'TEAL', answer: 'LATE', circles: [0, 3] },
            { jumble: 'EALX', answer: 'ALEX', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ELLEN" }
    }
  },
  {
    id: 439,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'EKCA', answer: 'CAKE', circles: [0, 3] },
            { jumble: 'NAUJ', answer: 'JUAN', circles: [1, 3] },
            { jumble: 'ATLE', answer: 'LATE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "UNCLE" }
    }
  },
  {
    id: 440,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'ITON', answer: 'INTO', circles: [2, 3] },
            { jumble: 'ETSL', answer: 'LETS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOTS" }
    }
  },
  {
    id: 441,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'LIBL', answer: 'BILL', circles: [1, 2] },
            { jumble: 'ONPU', answer: 'UPON', circles: [0, 3] },
            { jumble: 'UITS', answer: 'SUIT', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "UNTIL" }
    }
  },
  {
    id: 442,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'AASN', answer: 'NASA', circles: [0, 1] },
            { jumble: 'CLAO', answer: 'COAL', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOAN" }
    }
  },
  {
    id: 443,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'LOST', answer: 'SLOT', circles: [2, 3] },
            { jumble: 'OHER', answer: 'HERO', circles: [0, 2] },
            { jumble: 'DEFR', answer: 'FRED', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FORTH" }
    }
  },
  {
    id: 444,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'HSEO', answer: 'SHOE', circles: [0, 3] },
            { jumble: 'SBIL', answer: 'LIBS', circles: [1, 3] },
            { jumble: 'OADR', answer: 'ROAD', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SIDES" }
    }
  },
  {
    id: 445,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'OMCE', answer: 'COME', circles: [1, 3] },
            { jumble: 'SUGN', answer: 'GUNS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GOES" }
    }
  },
  {
    id: 446,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'JIAL', answer: 'JAIL', circles: [1, 3] },
            { jumble: 'WSIN', answer: 'WINS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LAWN" }
    }
  },
  {
    id: 447,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'QIAR', answer: 'IRAQ', circles: [1, 2] },
            { jumble: 'BDNE', answer: 'BEND', circles: [1, 3] },
            { jumble: 'SGIN', answer: 'SING', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDGAR" }
    }
  },
  {
    id: 448,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'ILES', answer: 'LIES', circles: [2, 3] },
            { jumble: 'THAS', answer: 'HATS', circles: [0, 3] },
            { jumble: 'UDOG', answer: 'DOUG', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOES" }
    }
  },
  {
    id: 449,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'SONE', answer: 'ONES', circles: [2, 3] },
            { jumble: 'MTIE', answer: 'TIME', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STEM" }
    }
  },
  {
    id: 450,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'SSNA', answer: 'SANS', circles: [0, 1] },
            { jumble: 'BOIL', answer: 'BIOL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LABS" }
    }
  },
  {
    id: 451,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'ERVE', answer: 'EVER', circles: [0, 3] },
            { jumble: 'PMAL', answer: 'PALM', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EARL" }
    }
  },
  {
    id: 452,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'INSP', answer: 'PINS', circles: [1, 3] },
            { jumble: 'TVDH', answer: 'HDTV', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DISH" }
    }
  },
  {
    id: 453,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'FRDE', answer: 'FRED', circles: [0, 2] },
            { jumble: 'IBLO', answer: 'BIOL', circles: [1, 3] },
            { jumble: 'EOSR', answer: 'ROSE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FILES" }
    }
  },
  {
    id: 454,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'NAWT', answer: 'WANT', circles: [0, 2] },
            { jumble: 'FKAE', answer: 'FAKE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KNEW" }
    }
  },
  {
    id: 455,
    countryId: 'malaysia',
    countryName: 'Malaysia',
    puzzle: {
        jumbles: [
            { jumble: 'OOTF', answer: 'FOOT', circles: [1, 3] },
            { jumble: 'EUNJ', answer: 'JUNE', circles: [1, 2] },
            { jumble: 'ACKH', answer: 'HACK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COUNT" }
    }
  },
  {
    id: 456,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'INOR', answer: 'IRON', circles: [0, 3] },
            { jumble: 'LYNO', answer: 'ONLY', circles: [2, 3] },
            { jumble: 'VSIA', answer: 'VISA', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VINYL" }
    }
  },
  {
    id: 457,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'NKLI', answer: 'LINK', circles: [0, 1] },
            { jumble: 'RETE', answer: 'TREE', circles: [0, 2] },
            { jumble: 'AHTU', answer: 'UTAH', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TITLE" }
    }
  },
  {
    id: 458,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'NOIJ', answer: 'JOIN', circles: [1, 3] },
            { jumble: 'ADNH', answer: 'HAND', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NANO" }
    }
  },
  {
    id: 459,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'CTSA', answer: 'CAST', circles: [1, 3] },
            { jumble: 'IREH', answer: 'HIRE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HEAT" }
    }
  },
  {
    id: 460,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'OICR', answer: 'RICO', circles: [0, 3] },
            { jumble: 'HUTS', answer: 'SHUT', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOUR" }
    }
  },
  {
    id: 461,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'GNAG', answer: 'GANG', circles: [0, 2] },
            { jumble: 'UHCM', answer: 'MUCH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HUNG" }
    }
  },
  {
    id: 462,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'MOTA', answer: 'ATOM', circles: [1, 2] },
            { jumble: 'TLBE', answer: 'BELT', circles: [1, 2] },
            { jumble: 'MEHS', answer: 'MESH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOTEL" }
    }
  },
  {
    id: 463,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'MONO', answer: 'MOON', circles: [0, 3] },
            { jumble: 'GEST', answer: 'GETS', circles: [1, 3] },
            { jumble: 'USRE', answer: 'USER', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MENUS" }
    }
  },
  {
    id: 464,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'USRO', answer: 'OURS', circles: [0, 2] },
            { jumble: 'RNIA', answer: 'IRAN', circles: [0, 2] },
            { jumble: 'UTMS', answer: 'MUST', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RATIO" }
    }
  },
  {
    id: 465,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'MAHT', answer: 'MATH', circles: [1, 2] },
            { jumble: 'KELI', answer: 'LIKE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KATE" }
    }
  },
  {
    id: 466,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'OURY', answer: 'YOUR', circles: [1, 3] },
            { jumble: 'ETHY', answer: 'THEY', circles: [0, 1] },
            { jumble: 'RWCE', answer: 'CREW', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WORTH" }
    }
  },
  {
    id: 467,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'FEIR', answer: 'FIRE', circles: [0, 3] },
            { jumble: 'GUPL', answer: 'PLUG', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FUEL" }
    }
  },
  {
    id: 468,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'OYLN', answer: 'ONLY', circles: [0, 3] },
            { jumble: 'LSTI', answer: 'LIST', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOYS" }
    }
  },
  {
    id: 469,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'EMIS', answer: 'MSIE', circles: [0, 2] },
            { jumble: 'FTLE', answer: 'FELT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FILM" }
    }
  },
  {
    id: 470,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'BGRA', answer: 'GRAB', circles: [1, 2] },
            { jumble: 'ETDA', answer: 'DATE', circles: [2, 3] },
            { jumble: 'LNSE', answer: 'LENS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALTER" }
    }
  },
  {
    id: 471,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'ASID', answer: 'SAID', circles: [2, 3] },
            { jumble: 'IFLM', answer: 'FILM', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MILD" }
    }
  },
  {
    id: 472,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'ALEN', answer: 'LEAN', circles: [1, 2] },
            { jumble: 'ISOB', answer: 'BIOS', circles: [0, 3] },
            { jumble: 'HTUR', answer: 'HURT', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEAST" }
    }
  },
  {
    id: 473,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'AVNO', answer: 'AVON', circles: [0, 2] },
            { jumble: 'IWMS', answer: 'SWIM', circles: [1, 3] },
            { jumble: 'DNBO', answer: 'BOND', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WOMAN" }
    }
  },
  {
    id: 474,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'SYEA', answer: 'EASY', circles: [0, 2] },
            { jumble: 'NHET', answer: 'THEN', circles: [0, 3] },
            { jumble: 'ADVE', answer: 'DAVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VSNET" }
    }
  },
  {
    id: 475,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'TBSE', answer: 'BEST', circles: [2, 3] },
            { jumble: 'YOBS', answer: 'BOYS', circles: [1, 3] },
            { jumble: 'EHTN', answer: 'THEN', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOTS" }
    }
  },
  {
    id: 476,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'LPSU', answer: 'PLUS', circles: [0, 2] },
            { jumble: 'MODO', answer: 'MOOD', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DUMP" }
    }
  },
  {
    id: 477,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'OMRE', answer: 'ROME', circles: [1, 2] },
            { jumble: 'ABBY', answer: 'BABY', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOMB" }
    }
  },
  {
    id: 478,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'TPES', answer: 'SEPT', circles: [0, 1] },
            { jumble: 'LLNU', answer: 'NULL', circles: [2, 3] },
            { jumble: 'AWEV', answer: 'WAVE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WELLS" }
    }
  },
  {
    id: 479,
    countryId: 'vietnam',
    countryName: 'Vietnam',
    puzzle: {
        jumbles: [
            { jumble: 'NKIE', answer: 'NIKE', circles: [1, 2] },
            { jumble: 'THSU', answer: 'SHUT', circles: [0, 3] },
            { jumble: 'COIR', answer: 'RICO', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SKIRT" }
    }
  },
  {
    id: 480,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'EODS', answer: 'DOES', circles: [0, 3] },
            { jumble: 'ISLO', answer: 'SOIL', circles: [0, 2] },
            { jumble: 'ECKA', answer: 'CAKE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DISCS" }
    }
  },
  {
    id: 481,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'FAEK', answer: 'FAKE', circles: [1, 3] },
            { jumble: 'TSLI', answer: 'LIST', circles: [2, 3] },
            { jumble: 'WOBL', answer: 'BOWL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEAST" }
    }
  },
  {
    id: 482,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'PTRO', answer: 'PORT', circles: [1, 2] },
            { jumble: 'NIEM', answer: 'MINE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MORE" }
    }
  },
  {
    id: 483,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'LGAF', answer: 'FLAG', circles: [1, 2] },
            { jumble: 'LFAG', answer: 'FLAG', circles: [1, 2] },
            { jumble: 'LDNA', answer: 'LAND', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALLAN" }
    }
  },
  {
    id: 484,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'ISSM', answer: 'SIMS', circles: [1, 2] },
            { jumble: 'LSIE', answer: 'ISLE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LIME" }
    }
  },
  {
    id: 485,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'OEDS', answer: 'DOES', circles: [0, 1] },
            { jumble: 'EODM', answer: 'MODE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DOOM" }
    }
  },
  {
    id: 486,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'ATEB', answer: 'BETA', circles: [0, 3] },
            { jumble: 'RDCA', answer: 'CARD', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BRAD" }
    }
  },
  {
    id: 487,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'YULJ', answer: 'JULY', circles: [2, 3] },
            { jumble: 'BEUL', answer: 'BLUE', circles: [0, 1] },
            { jumble: 'SIUT', answer: 'SUIT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BILLY" }
    }
  },
  {
    id: 488,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'NETT', answer: 'TENT', circles: [0, 1] },
            { jumble: 'EDRF', answer: 'FRED', circles: [0, 2] },
            { jumble: 'FOGL', answer: 'GOLF', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FLEET" }
    }
  },
  {
    id: 489,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'IONT', answer: 'INTO', circles: [0, 1] },
            { jumble: 'NDWI', answer: 'WIND', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WIND" }
    }
  },
  {
    id: 490,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'DEAM', answer: 'MADE', circles: [1, 3] },
            { jumble: 'AILR', answer: 'RAIL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EARL" }
    }
  },
  {
    id: 491,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'TUSI', answer: 'SUIT', circles: [0, 2] },
            { jumble: 'BDAN', answer: 'BAND', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BIDS" }
    }
  },
  {
    id: 492,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'RNIA', answer: 'RAIN', circles: [1, 2] },
            { jumble: 'ISNP', answer: 'SPIN', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PAIN" }
    }
  },
  {
    id: 493,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'SEEA', answer: 'EASE', circles: [0, 2] },
            { jumble: 'STUM', answer: 'MUST', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STEM" }
    }
  },
  {
    id: 494,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'SVTA', answer: 'VAST', circles: [2, 3] },
            { jumble: 'HUTS', answer: 'THUS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THUS" }
    }
  },
  {
    id: 495,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'ADIE', answer: 'IDEA', circles: [0, 2] },
            { jumble: 'EFER', answer: 'REEF', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIRE" }
    }
  },
  {
    id: 496,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'FAMR', answer: 'FARM', circles: [0, 2] },
            { jumble: 'NGEE', answer: 'GENE', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "REEF" }
    }
  },
  {
    id: 497,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'NOOS', answer: 'SOON', circles: [0, 1] },
            { jumble: 'EMLA', answer: 'MALE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOME" }
    }
  },
  {
    id: 498,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'EHYT', answer: 'THEY', circles: [0, 2] },
            { jumble: 'IVLE', answer: 'LIVE', circles: [2, 3] },
            { jumble: 'NTUI', answer: 'UNIT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EVENT" }
    }
  },
  {
    id: 499,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'NSCY', answer: 'SYNC', circles: [1, 3] },
            { jumble: 'OTPR', answer: 'PORT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COPY" }
    }
  },
  {
    id: 500,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'EIVF', answer: 'FIVE', circles: [1, 2] },
            { jumble: 'IWFI', answer: 'WIFI', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VIII" }
    }
  },
  {
    id: 501,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'INTW', answer: 'TWIN', circles: [1, 3] },
            { jumble: 'EEYS', answer: 'EYES', circles: [0, 2] },
            { jumble: 'FSUR', answer: 'SURF', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RENEW" }
    }
  },
  {
    id: 502,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'ENBE', answer: 'BEEN', circles: [1, 2] },
            { jumble: 'REDA', answer: 'READ', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEER" }
    }
  },
  {
    id: 503,
    countryId: 'thailand',
    countryName: 'Thailand',
    puzzle: {
        jumbles: [
            { jumble: 'DSEO', answer: 'DOSE', circles: [0, 2] },
            { jumble: 'SCDI', answer: 'DISC', circles: [1, 2] },
            { jumble: 'KEAW', answer: 'WEAK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DISKS" }
    }
  },
  {
    id: 504,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'CDOR', answer: 'CORD', circles: [0, 1] },
            { jumble: 'TLSA', answer: 'SALT', circles: [0, 2] },
            { jumble: 'SUGY', answer: 'GUYS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LYCOS" }
    }
  },
  {
    id: 505,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'SIDB', answer: 'BIDS', circles: [1, 2] },
            { jumble: 'NGLE', answer: 'GLEN', circles: [1, 2] },
            { jumble: 'VTOL', answer: 'VOLT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEVIL" }
    }
  },
  {
    id: 506,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'NLAI', answer: 'NAIL', circles: [1, 3] },
            { jumble: 'STPO', answer: 'SPOT', circles: [2, 3] },
            { jumble: 'ELAT', answer: 'LATE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOTAL" }
    }
  },
  {
    id: 507,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'UDTY', answer: 'DUTY', circles: [0, 1] },
            { jumble: 'PEEJ', answer: 'JEEP', circles: [0, 1] },
            { jumble: 'GKON', answer: 'KONG', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JUDGE" }
    }
  },
  {
    id: 508,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'EERH', answer: 'HERE', circles: [1, 3] },
            { jumble: 'NTHA', answer: 'THAN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEEN" }
    }
  },
  {
    id: 509,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'OLPO', answer: 'LOOP', circles: [1, 2] },
            { jumble: 'ROPC', answer: 'CORP', circles: [2, 3] },
            { jumble: 'EDRF', answer: 'FRED', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PROOF" }
    }
  },
  {
    id: 510,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'ITCY', answer: 'CITY', circles: [1, 2] },
            { jumble: 'SAIL', answer: 'LISA', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAIL" }
    }
  },
  {
    id: 511,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'DSEB', answer: 'BEDS', circles: [1, 2] },
            { jumble: 'NHAT', answer: 'THAN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HEAD" }
    }
  },
  {
    id: 512,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'RHNO', answer: 'HORN', circles: [0, 2] },
            { jumble: 'AEDM', answer: 'MADE', circles: [0, 1] },
            { jumble: 'CSAT', answer: 'CAST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHARM" }
    }
  },
  {
    id: 513,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'HADN', answer: 'HAND', circles: [0, 1] },
            { jumble: 'HTEN', answer: 'THEN', circles: [0, 2] },
            { jumble: 'DMUP', answer: 'DUMP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEATH" }
    }
  },
  {
    id: 514,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'SKSA', answer: 'ASKS', circles: [0, 1] },
            { jumble: 'ASKT', answer: 'TASK', circles: [0, 2] },
            { jumble: 'OSCT', answer: 'COST', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STATS" }
    }
  },
  {
    id: 515,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'AHCS', answer: 'CASH', circles: [0, 1] },
            { jumble: 'ITER', answer: 'TIRE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CART" }
    }
  },
  {
    id: 516,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'ULLP', answer: 'PULL', circles: [2, 3] },
            { jumble: 'STEW', answer: 'WEST', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SELL" }
    }
  },
  {
    id: 517,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'IKME', answer: 'MIKE', circles: [1, 3] },
            { jumble: 'RTNE', answer: 'RENT', circles: [0, 2] },
            { jumble: 'TNRE', answer: 'RENT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INNER" }
    }
  },
  {
    id: 518,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'EMOS', answer: 'SOME', circles: [0, 3] },
            { jumble: 'LPMA', answer: 'PALM', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PEAS" }
    }
  },
  {
    id: 519,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'EERD', answer: 'REED', circles: [0, 1] },
            { jumble: 'CHPI', answer: 'CHIP', circles: [2, 3] },
            { jumble: 'YLZA', answer: 'LAZY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PRIZE" }
    }
  },
  {
    id: 520,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'OBDN', answer: 'BOND', circles: [1, 3] },
            { jumble: 'UBLL', answer: 'BULL', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DOLL" }
    }
  },
  {
    id: 521,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'VDAE', answer: 'DAVE', circles: [0, 1] },
            { jumble: 'TOYN', answer: 'TONY', circles: [2, 3] },
            { jumble: 'NESL', answer: 'LENS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DANNY" }
    }
  },
  {
    id: 522,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'OOGL', answer: 'LOGO', circles: [0, 1] },
            { jumble: 'TASG', answer: 'TAGS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALOT" }
    }
  },
  {
    id: 523,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'NMEU', answer: 'MENU', circles: [0, 1] },
            { jumble: 'LOAR', answer: 'ORAL', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MEAL" }
    }
  },
  {
    id: 524,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'ISHW', answer: 'WISH', circles: [0, 1] },
            { jumble: 'TEFA', answer: 'FATE', circles: [2, 3] },
            { jumble: 'UPER', answer: 'PURE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WRITE" }
    }
  },
  {
    id: 525,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'AYSW', answer: 'WAYS', circles: [0, 1] },
            { jumble: 'TCAN', answer: 'CANT', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WANT" }
    }
  },
  {
    id: 526,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'EORC', answer: 'CORE', circles: [1, 3] },
            { jumble: 'GNOL', answer: 'LONG', circles: [1, 2] },
            { jumble: 'IQZU', answer: 'QUIZ', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OZONE" }
    }
  },
  {
    id: 527,
    countryId: 'saudiarabia',
    countryName: 'Saudi Arabia',
    puzzle: {
        jumbles: [
            { jumble: 'DEKC', answer: 'DECK', circles: [1, 3] },
            { jumble: 'OWNS', answer: 'SNOW', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KNEW" }
    }
  },
  {
    id: 528,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'WKEN', answer: 'KNEW', circles: [1, 2] },
            { jumble: 'DSEN', answer: 'SEND', circles: [0, 3] },
            { jumble: 'ROPC', answer: 'CROP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPEND" }
    }
  },
  {
    id: 529,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'IARF', answer: 'FAIR', circles: [1, 3] },
            { jumble: 'ETME', answer: 'MEET', circles: [1, 3] },
            { jumble: 'LXFE', answer: 'FLEX', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EXTRA" }
    }
  },
  {
    id: 530,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'SLTE', answer: 'LETS', circles: [0, 1] },
            { jumble: 'LSEE', answer: 'ELSE', circles: [0, 1] },
            { jumble: 'SNCT', answer: 'NTSC', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ELLEN" }
    }
  },
  {
    id: 531,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'ENMA', answer: 'NAME', circles: [0, 3] },
            { jumble: 'EDER', answer: 'DEER', circles: [1, 3] },
            { jumble: 'STWE', answer: 'WEST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEWER" }
    }
  },
  {
    id: 532,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'TSOC', answer: 'COST', circles: [1, 2] },
            { jumble: 'AFTC', answer: 'FACT', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOFT" }
    }
  },
  {
    id: 533,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'DRFE', answer: 'FRED', circles: [1, 2] },
            { jumble: 'QRAI', answer: 'IRAQ', circles: [0, 1] },
            { jumble: 'ODOM', answer: 'MOOD', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RIDER" }
    }
  },
  {
    id: 534,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'SIOL', answer: 'SOIL', circles: [1, 2] },
            { jumble: 'ODLH', answer: 'HOLD', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OHIO" }
    }
  },
  {
    id: 535,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'ENCT', answer: 'CNET', circles: [1, 3] },
            { jumble: 'EWTS', answer: 'WEST', circles: [0, 2] },
            { jumble: 'AJAV', answer: 'JAVA', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WANTS" }
    }
  },
  {
    id: 536,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'BTOO', answer: 'BOOT', circles: [0, 3] },
            { jumble: 'SNEP', answer: 'ESPN', circles: [0, 1] },
            { jumble: 'YTPE', answer: 'TYPE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BYTES" }
    }
  },
  {
    id: 537,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'HVEA', answer: 'HAVE', circles: [0, 3] },
            { jumble: 'RAEN', answer: 'EARN', circles: [2, 3] },
            { jumble: 'TYIC', answer: 'CITY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HENRY" }
    }
  },
  {
    id: 538,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'LECL', answer: 'CELL', circles: [0, 1] },
            { jumble: 'KINP', answer: 'PINK', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EPIC" }
    }
  },
  {
    id: 539,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'SHYP', answer: 'PHYS', circles: [1, 2] },
            { jumble: 'ZNEB', answer: 'BENZ', circles: [1, 2] },
            { jumble: 'UOSR', answer: 'OURS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HENRY" }
    }
  },
  {
    id: 540,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'ERGA', answer: 'GEAR', circles: [1, 3] },
            { jumble: 'EEFR', answer: 'REEF', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "REEF" }
    }
  },
  {
    id: 541,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'STER', answer: 'REST', circles: [1, 3] },
            { jumble: 'UIXN', answer: 'UNIX', circles: [0, 2] },
            { jumble: 'IQPA', answer: 'IPAQ', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUITE" }
    }
  },
  {
    id: 542,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'EWTN', answer: 'WENT', circles: [2, 3] },
            { jumble: 'RSUE', answer: 'SURE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TURN" }
    }
  },
  {
    id: 543,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'EMAT', answer: 'TEAM', circles: [0, 1] },
            { jumble: 'GNUH', answer: 'HUNG', circles: [2, 3] },
            { jumble: 'WTAI', answer: 'WAIT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AGENT" }
    }
  },
  {
    id: 544,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'RTOP', answer: 'PORT', circles: [0, 3] },
            { jumble: 'IWSE', answer: 'WISE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PETS" }
    }
  },
  {
    id: 545,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'ATCS', answer: 'CATS', circles: [1, 3] },
            { jumble: 'ALPM', answer: 'PALM', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPAM" }
    }
  },
  {
    id: 546,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'SDDV', answer: 'DVDS', circles: [0, 1] },
            { jumble: 'TIED', answer: 'TIDE', circles: [1, 3] },
            { jumble: 'ELHE', answer: 'HEEL', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEVIL" }
    }
  },
  {
    id: 547,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'STEI', answer: 'SITE', circles: [0, 1] },
            { jumble: 'NGAG', answer: 'GANG', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SING" }
    }
  },
  {
    id: 548,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'TAST', answer: 'STAT', circles: [0, 1] },
            { jumble: 'ERNA', answer: 'NEAR', circles: [0, 1] },
            { jumble: 'BKOO', answer: 'BOOK', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STONE" }
    }
  },
  {
    id: 549,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'YBAE', answer: 'EBAY', circles: [0, 2] },
            { jumble: 'LEFT', answer: 'FELT', circles: [2, 3] },
            { jumble: 'BSUP', answer: 'PUBS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PLATE" }
    }
  },
  {
    id: 550,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'AHRT', answer: 'HART', circles: [1, 2] },
            { jumble: 'EDKC', answer: 'DECK', circles: [1, 3] },
            { jumble: 'ABGS', answer: 'BAGS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BAKER" }
    }
  },
  {
    id: 551,
    countryId: 'uae',
    countryName: 'UAE',
    puzzle: {
        jumbles: [
            { jumble: 'EEDP', answer: 'DEEP', circles: [0, 1] },
            { jumble: 'AEYR', answer: 'YEAR', circles: [0, 3] },
            { jumble: 'SCRA', answer: 'CARS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRYER" }
    }
  },
  {
    id: 552,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'IWLL', answer: 'WILL', circles: [1, 2] },
            { jumble: 'SCNO', answer: 'CONS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INCL" }
    }
  },
  {
    id: 553,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'EMAD', answer: 'MADE', circles: [0, 1] },
            { jumble: 'THAM', answer: 'MATH', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MATH" }
    }
  },
  {
    id: 554,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'MOFR', answer: 'FORM', circles: [1, 2] },
            { jumble: 'FLAL', answer: 'FALL', circles: [1, 2] },
            { jumble: 'TEBU', answer: 'TUBE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LABOR" }
    }
  },
  {
    id: 555,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'AEDM', answer: 'DAME', circles: [0, 1] },
            { jumble: 'LTLE', answer: 'TELL', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEAL" }
    }
  },
  {
    id: 556,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'SLSO', answer: 'LOSS', circles: [1, 2] },
            { jumble: 'BCKA', answer: 'BACK', circles: [2, 3] },
            { jumble: 'DLOT', answer: 'TOLD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STOCK" }
    }
  },
  {
    id: 557,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'LSSO', answer: 'LOSS', circles: [0, 1] },
            { jumble: 'ADHE', answer: 'HEAD', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOLE" }
    }
  },
  {
    id: 558,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'NETO', answer: 'NOTE', circles: [2, 3] },
            { jumble: 'TSPE', answer: 'PEST', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PETE" }
    }
  },
  {
    id: 559,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'KSED', answer: 'DESK', circles: [1, 2] },
            { jumble: 'HEAC', answer: 'EACH', circles: [0, 3] },
            { jumble: 'PLCI', answer: 'CLIP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHEEP" }
    }
  },
  {
    id: 560,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'META', answer: 'MATE', circles: [1, 2] },
            { jumble: 'HLEP', answer: 'HELP', circles: [0, 1] },
            { jumble: 'CRAH', answer: 'ARCH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEACH" }
    }
  },
  {
    id: 561,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'PTOS', answer: 'TOPS', circles: [0, 3] },
            { jumble: 'EUGH', answer: 'HUGE', circles: [1, 3] },
            { jumble: 'UZIQ', answer: 'QUIZ', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUEST" }
    }
  },
  {
    id: 562,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'ETIL', answer: 'LITE', circles: [1, 2] },
            { jumble: 'ETUC', answer: 'CUTE', circles: [1, 3] },
            { jumble: 'QAUA', answer: 'AQUA', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUITE" }
    }
  },
  {
    id: 563,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'EITC', answer: 'CITE', circles: [0, 1] },
            { jumble: 'ESPT', answer: 'PETS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PICS" }
    }
  },
  {
    id: 564,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'ESTA', answer: 'EAST', circles: [0, 1] },
            { jumble: 'SNIP', answer: 'SPIN', circles: [0, 3] },
            { jumble: 'NMII', answer: 'MINI', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MEANS" }
    }
  },
  {
    id: 565,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'OCPR', answer: 'PROC', circles: [2, 3] },
            { jumble: 'SEID', answer: 'SIDE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CODE" }
    }
  },
  {
    id: 566,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'EAGM', answer: 'GAME', circles: [1, 3] },
            { jumble: 'OGLS', answer: 'LOGS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEAL" }
    }
  },
  {
    id: 567,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'WNEK', answer: 'KNEW', circles: [0, 1] },
            { jumble: 'ESRO', answer: 'ROSE', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KENO" }
    }
  },
  {
    id: 568,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'LOPO', answer: 'POOL', circles: [1, 2] },
            { jumble: 'BAST', answer: 'TABS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOOT" }
    }
  },
  {
    id: 569,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'WTES', answer: 'WEST', circles: [1, 2] },
            { jumble: 'ZNOE', answer: 'ZONE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ONES" }
    }
  },
  {
    id: 570,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'LSEN', answer: 'LENS', circles: [1, 3] },
            { jumble: 'DSEI', answer: 'SIDE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEES" }
    }
  },
  {
    id: 571,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'HUOR', answer: 'HOUR', circles: [1, 3] },
            { jumble: 'ODLS', answer: 'SOLD', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LORD" }
    }
  },
  {
    id: 572,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'LIEF', answer: 'FILE', circles: [1, 2] },
            { jumble: 'LKIM', answer: 'MILK', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KILL" }
    }
  },
  {
    id: 573,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'DAJE', answer: 'JADE', circles: [1, 3] },
            { jumble: 'ACFE', answer: 'FACE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CAFE" }
    }
  },
  {
    id: 574,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'AWIO', answer: 'IOWA', circles: [1, 2] },
            { jumble: 'NEAB', answer: 'BEAN', circles: [0, 3] },
            { jumble: 'KORW', answer: 'WORK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BROWN" }
    }
  },
  {
    id: 575,
    countryId: 'qatar',
    countryName: 'Qatar',
    puzzle: {
        jumbles: [
            { jumble: 'REYG', answer: 'GREY', circles: [2, 3] },
            { jumble: 'ATSE', answer: 'SEAT', circles: [0, 2] },
            { jumble: 'EWSJ', answer: 'JEWS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ESSAY" }
    }
  },
  {
    id: 576,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'EWRC', answer: 'CREW', circles: [0, 1] },
            { jumble: 'UILS', answer: 'LUIS', circles: [2, 3] },
            { jumble: 'SOHJ', answer: 'JOSH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHRIS" }
    }
  },
  {
    id: 577,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'PKRA', answer: 'PARK', circles: [0, 3] },
            { jumble: 'CIKP', answer: 'PICK', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PICK" }
    }
  },
  {
    id: 578,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'EPDE', answer: 'DEEP', circles: [0, 1] },
            { jumble: 'YBSO', answer: 'BOYS', circles: [0, 1] },
            { jumble: 'LFEX', answer: 'FLEX', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOXED" }
    }
  },
  {
    id: 579,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'NODU', answer: 'UNDO', circles: [0, 2] },
            { jumble: 'DOFR', answer: 'FORD', circles: [1, 2] },
            { jumble: 'MIDP', answer: 'PMID', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PROUD" }
    }
  },
  {
    id: 580,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'ARRE', answer: 'REAR', circles: [0, 1] },
            { jumble: 'IUTS', answer: 'SUIT', circles: [0, 1] },
            { jumble: 'PADS', answer: 'PDAS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PURSE" }
    }
  },
  {
    id: 581,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'LADN', answer: 'LAND', circles: [0, 1] },
            { jumble: 'SDOC', answer: 'DOCS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOAD" }
    }
  },
  {
    id: 582,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'SETP', answer: 'SEPT', circles: [0, 1] },
            { jumble: 'MANE', answer: 'NAME', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEEN" }
    }
  },
  {
    id: 583,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'TREA', answer: 'TEAR', circles: [0, 2] },
            { jumble: 'PTUS', answer: 'PUTS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STAT" }
    }
  },
  {
    id: 584,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'YTIN', answer: 'TINY', circles: [1, 2] },
            { jumble: 'HPCI', answer: 'CHIP', circles: [0, 1] },
            { jumble: 'PSAS', answer: 'PASS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHAIN" }
    }
  },
  {
    id: 585,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'TSRE', answer: 'REST', circles: [0, 1] },
            { jumble: 'ESDB', answer: 'BEDS', circles: [1, 3] },
            { jumble: 'VEYR', answer: 'VERY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SERVE" }
    }
  },
  {
    id: 586,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'IFRA', answer: 'FAIR', circles: [0, 2] },
            { jumble: 'OTER', answer: 'TREO', circles: [1, 2] },
            { jumble: 'OBSJ', answer: 'JOBS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIBRE" }
    }
  },
  {
    id: 587,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'AEMN', answer: 'NAME', circles: [1, 2] },
            { jumble: 'OMRF', answer: 'FORM', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FOAM" }
    }
  },
  {
    id: 588,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'LOSE', answer: 'SOLE', circles: [0, 2] },
            { jumble: 'AYEB', answer: 'EBAY', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LABS" }
    }
  },
  {
    id: 589,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'UOGD', answer: 'DOUG', circles: [1, 3] },
            { jumble: 'TBAH', answer: 'BATH', circles: [2, 3] },
            { jumble: 'GSYA', answer: 'GAYS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GHOST" }
    }
  },
  {
    id: 590,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'UFOR', answer: 'FOUR', circles: [2, 3] },
            { jumble: 'KTAL', answer: 'TALK', circles: [0, 3] },
            { jumble: 'ENGE', answer: 'GENE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRUNK" }
    }
  },
  {
    id: 591,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'SOEM', answer: 'SOME', circles: [1, 3] },
            { jumble: 'SLTI', answer: 'LIST', circles: [0, 3] },
            { jumble: 'HNGO', answer: 'HONG', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOTEL" }
    }
  },
  {
    id: 592,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'GKNI', answer: 'KING', circles: [1, 2] },
            { jumble: 'OGFL', answer: 'GOLF', circles: [0, 2] },
            { jumble: 'ADSY', answer: 'DAYS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LYING" }
    }
  },
  {
    id: 593,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'KROY', answer: 'YORK', circles: [1, 2] },
            { jumble: 'REOC', answer: 'CORE', circles: [2, 3] },
            { jumble: 'DBET', answer: 'DEBT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ORDER" }
    }
  },
  {
    id: 594,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'BTSE', answer: 'BEST', circles: [0, 1] },
            { jumble: 'ULPS', answer: 'PLUS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLUE" }
    }
  },
  {
    id: 595,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'SDTI', answer: 'DIST', circles: [0, 1] },
            { jumble: 'NLAA', answer: 'ALAN', circles: [0, 1] },
            { jumble: 'YVAN', answer: 'NAVY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VALID" }
    }
  },
  {
    id: 596,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'FIAR', answer: 'FAIR', circles: [1, 2] },
            { jumble: 'SEIM', answer: 'SEMI', circles: [2, 3] },
            { jumble: 'AEMF', answer: 'FAME', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MIAMI" }
    }
  },
  {
    id: 597,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'OWNS', answer: 'SNOW', circles: [1, 2] },
            { jumble: 'NEOD', answer: 'DONE', circles: [0, 2] },
            { jumble: 'OLSA', answer: 'ALSO', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DONNA" }
    }
  },
  {
    id: 598,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'INDF', answer: 'FIND', circles: [0, 3] },
            { jumble: 'LOKO', answer: 'LOOK', circles: [0, 1] },
            { jumble: 'PHSY', answer: 'PHYS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FLOYD" }
    }
  },
  {
    id: 599,
    countryId: 'poland',
    countryName: 'Poland',
    puzzle: {
        jumbles: [
            { jumble: 'CMEI', answer: 'MICE', circles: [1, 3] },
            { jumble: 'EGNE', answer: 'GENE', circles: [0, 2] },
            { jumble: 'VTSA', answer: 'VAST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GIVEN" }
    }
  },
  {
    id: 600,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'SETN', answer: 'SENT', circles: [0, 1] },
            { jumble: 'OTMA', answer: 'ATOM', circles: [0, 1] },
            { jumble: 'ATEK', answer: 'TAKE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAKES" }
    }
  },
  {
    id: 601,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'HTBA', answer: 'BATH', circles: [1, 2] },
            { jumble: 'GUOD', answer: 'DOUG', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GOAT" }
    }
  },
  {
    id: 602,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'FSEL', answer: 'SELF', circles: [0, 1] },
            { jumble: 'NKAT', answer: 'TANK', circles: [0, 1] },
            { jumble: 'GUFL', answer: 'GULF', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STAGE" }
    }
  },
  {
    id: 603,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'SABT', answer: 'TABS', circles: [0, 1] },
            { jumble: 'OFGR', answer: 'FROG', circles: [1, 3] },
            { jumble: 'IEDS', answer: 'DIES', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GREAT" }
    }
  },
  {
    id: 604,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'POOS', answer: 'OOPS', circles: [0, 1] },
            { jumble: 'TDBE', answer: 'DEBT', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOOT" }
    }
  },
  {
    id: 605,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'ITSL', answer: 'LIST', circles: [2, 3] },
            { jumble: 'UBAC', answer: 'CUBA', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CUTS" }
    }
  },
  {
    id: 606,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'SIRE', answer: 'RISE', circles: [2, 3] },
            { jumble: 'ASCN', answer: 'SCAN', circles: [1, 2] },
            { jumble: 'ATEM', answer: 'TEAM', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EMACS" }
    }
  },
  {
    id: 607,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'GNIS', answer: 'SING', circles: [0, 1] },
            { jumble: 'NALG', answer: 'LANG', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SING" }
    }
  },
  {
    id: 608,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'REOM', answer: 'MORE', circles: [2, 3] },
            { jumble: 'FIMR', answer: 'FIRM', circles: [0, 1] },
            { jumble: 'DIBS', answer: 'BIDS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIBER" }
    }
  },
  {
    id: 609,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'ADYL', answer: 'LADY', circles: [0, 1] },
            { jumble: 'ADRC', answer: 'CARD', circles: [0, 2] },
            { jumble: 'ESPT', answer: 'SEPT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CLEAR" }
    }
  },
  {
    id: 610,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'LETI', answer: 'TILE', circles: [0, 1] },
            { jumble: 'DOME', answer: 'MODE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ITEM" }
    }
  },
  {
    id: 611,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'DYUT', answer: 'DUTY', circles: [1, 2] },
            { jumble: 'SPTO', answer: 'STOP', circles: [0, 1] },
            { jumble: 'CLBU', answer: 'CLUB', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUTTS" }
    }
  },
  {
    id: 612,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'DLAI', answer: 'DIAL', circles: [1, 2] },
            { jumble: 'IMFR', answer: 'FIRM', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FAIR" }
    }
  },
  {
    id: 613,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'IOHO', answer: 'OHIO', circles: [1, 2] },
            { jumble: 'CAEH', answer: 'EACH', circles: [2, 3] },
            { jumble: 'WNSI', answer: 'WINS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHICH" }
    }
  },
  {
    id: 614,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'CNSA', answer: 'SCAN', circles: [1, 3] },
            { jumble: 'HTOU', answer: 'THOU', circles: [1, 3] },
            { jumble: 'HOEP', answer: 'HOPE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PUNCH" }
    }
  },
  {
    id: 615,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'HEBR', answer: 'HERB', circles: [1, 2] },
            { jumble: 'EIVC', answer: 'VICE', circles: [0, 3] },
            { jumble: 'NDAC', answer: 'CDNA', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEVER" }
    }
  },
  {
    id: 616,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'IUST', answer: 'SUIT', circles: [0, 2] },
            { jumble: 'MNEA', answer: 'NAME', circles: [1, 3] },
            { jumble: 'DOSC', answer: 'DOCS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IDEAS" }
    }
  },
  {
    id: 617,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'TSPM', answer: 'SMTP', circles: [0, 1] },
            { jumble: 'TINU', answer: 'UNIT', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MINS" }
    }
  },
  {
    id: 618,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'REFD', answer: 'FRED', circles: [1, 2] },
            { jumble: 'WTHA', answer: 'WHAT', circles: [0, 2] },
            { jumble: 'BKCA', answer: 'BACK', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AWARE" }
    }
  },
  {
    id: 619,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'OASK', answer: 'OAKS', circles: [1, 3] },
            { jumble: 'JLIL', answer: 'JILL', circles: [1, 2] },
            { jumble: 'SFTO', answer: 'SOFT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FAILS" }
    }
  },
  {
    id: 620,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'STAE', answer: 'EAST', circles: [0, 2] },
            { jumble: 'LVIE', answer: 'LIVE', circles: [2, 3] },
            { jumble: 'TVDH', answer: 'HDTV', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STEVE" }
    }
  },
  {
    id: 621,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'OLBD', answer: 'BOLD', circles: [1, 2] },
            { jumble: 'NSPA', answer: 'SPAN', circles: [0, 1] },
            { jumble: 'PLFI', answer: 'FLIP', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POLLS" }
    }
  },
  {
    id: 622,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'SLEA', answer: 'SALE', circles: [0, 1] },
            { jumble: 'SSKI', answer: 'KISS', circles: [0, 2] },
            { jumble: 'TNUO', answer: 'UNTO', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TASKS" }
    }
  },
  {
    id: 623,
    countryId: 'brazil',
    countryName: 'Brazil',
    puzzle: {
        jumbles: [
            { jumble: 'TLSA', answer: 'SALT', circles: [0, 2] },
            { jumble: 'LWLI', answer: 'WILL', circles: [1, 2] },
            { jumble: 'HYTE', answer: 'THEY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SILLY" }
    }
  },
  {
    id: 624,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'TOSP', answer: 'STOP', circles: [0, 1] },
            { jumble: 'OURY', answer: 'YOUR', circles: [1, 2] },
            { jumble: 'FODR', answer: 'FORD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOURS" }
    }
  },
  {
    id: 625,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'AEYR', answer: 'YEAR', circles: [0, 1] },
            { jumble: 'OKWR', answer: 'WORK', circles: [2, 3] },
            { jumble: 'PROD', answer: 'DROP', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KERRY" }
    }
  },
  {
    id: 626,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'HSAC', answer: 'CASH', circles: [1, 2] },
            { jumble: 'RIBD', answer: 'BIRD', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAID" }
    }
  },
  {
    id: 627,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'RNOE', answer: 'RENO', circles: [1, 2] },
            { jumble: 'GAEV', answer: 'GAVE', circles: [0, 2] },
            { jumble: 'TECI', answer: 'CITE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GIVEN" }
    }
  },
  {
    id: 628,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'ACRH', answer: 'ARCH', circles: [0, 1] },
            { jumble: 'DRFE', answer: 'FRED', circles: [0, 3] },
            { jumble: 'UTSI', answer: 'SUIT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FRAUD" }
    }
  },
  {
    id: 629,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'ARDC', answer: 'CARD', circles: [2, 3] },
            { jumble: 'ULLB', answer: 'BULL', circles: [2, 3] },
            { jumble: 'ESMI', answer: 'SEMI', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRILL" }
    }
  },
  {
    id: 630,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'ARGE', answer: 'RAGE', circles: [1, 3] },
            { jumble: 'OYBD', answer: 'BODY', circles: [0, 3] },
            { jumble: 'MOES', answer: 'SOME', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAYBE" }
    }
  },
  {
    id: 631,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'ODCS', answer: 'DOCS', circles: [0, 3] },
            { jumble: 'EVSA', answer: 'SAVE', circles: [0, 3] },
            { jumble: 'NSWE', answer: 'NEWS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEEDS" }
    }
  },
  {
    id: 632,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'TNUO', answer: 'UNTO', circles: [0, 2] },
            { jumble: 'PQAI', answer: 'IPAQ', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUIT" }
    }
  },
  {
    id: 633,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'PSTA', answer: 'PAST', circles: [0, 1] },
            { jumble: 'FREH', answer: 'HREF', circles: [1, 2] },
            { jumble: 'LAWT', answer: 'WALT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PEARL" }
    }
  },
  {
    id: 634,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'IOLS', answer: 'SOIL', circles: [2, 3] },
            { jumble: 'PKCA', answer: 'PACK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CLIP" }
    }
  },
  {
    id: 635,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'JNAE', answer: 'JANE', circles: [1, 3] },
            { jumble: 'BMOB', answer: 'BOMB', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BABE" }
    }
  },
  {
    id: 636,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'LLDE', answer: 'DELL', circles: [0, 2] },
            { jumble: 'EISM', answer: 'SEMI', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MILD" }
    }
  },
  {
    id: 637,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'OOPL', answer: 'POOL', circles: [0, 1] },
            { jumble: 'IVSD', answer: 'VIDS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VOIP" }
    }
  },
  {
    id: 638,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'EUBT', answer: 'TUBE', circles: [0, 2] },
            { jumble: 'OSON', answer: 'SOON', circles: [1, 2] },
            { jumble: 'TEHN', answer: 'THEN', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOOTH" }
    }
  },
  {
    id: 639,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'ZREO', answer: 'ZERO', circles: [1, 2] },
            { jumble: 'UIMA', answer: 'MAUI', circles: [0, 3] },
            { jumble: 'EXFL', answer: 'FLEX', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MIXER" }
    }
  },
  {
    id: 640,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'NUTE', answer: 'TUNE', circles: [0, 3] },
            { jumble: 'TTEX', answer: 'TEXT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEXT" }
    }
  },
  {
    id: 641,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'KRPA', answer: 'PARK', circles: [0, 2] },
            { jumble: 'ODTN', answer: 'DONT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DROP" }
    }
  },
  {
    id: 642,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'EPPI', answer: 'PIPE', circles: [1, 3] },
            { jumble: 'ASRM', answer: 'ARMS', circles: [1, 2] },
            { jumble: 'HEAC', answer: 'EACH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRIME" }
    }
  },
  {
    id: 643,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'MTIE', answer: 'ITEM', circles: [0, 1] },
            { jumble: 'FIEW', answer: 'WIFE', circles: [0, 2] },
            { jumble: 'IFST', answer: 'FIST', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SWIFT" }
    }
  },
  {
    id: 644,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'ADSI', answer: 'SAID', circles: [1, 3] },
            { jumble: 'ENSW', answer: 'NEWS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DAWN" }
    }
  },
  {
    id: 645,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'MUEN', answer: 'MENU', circles: [1, 2] },
            { jumble: 'IALM', answer: 'MALI', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEAN" }
    }
  },
  {
    id: 646,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'OPDI', answer: 'IPOD', circles: [0, 2] },
            { jumble: 'SART', answer: 'STAR', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRIO" }
    }
  },
  {
    id: 647,
    countryId: 'argentina',
    countryName: 'Argentina',
    puzzle: {
        jumbles: [
            { jumble: 'OCAT', answer: 'COAT', circles: [2, 3] },
            { jumble: 'HTNI', answer: 'THIN', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THAT" }
    }
  },
  {
    id: 648,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'NOES', answer: 'ONES', circles: [0, 2] },
            { jumble: 'ERYV', answer: 'VERY', circles: [0, 2] },
            { jumble: 'URYO', answer: 'YOUR', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROVER" }
    }
  },
  {
    id: 649,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'ENDT', answer: 'TEND', circles: [1, 2] },
            { jumble: 'OGEN', answer: 'GONE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NONE" }
    }
  },
  {
    id: 650,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'ETAM', answer: 'MEAT', circles: [1, 2] },
            { jumble: 'YHTE', answer: 'THEY', circles: [1, 3] },
            { jumble: 'NSHA', answer: 'HANS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HAYES" }
    }
  },
  {
    id: 651,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'AEPC', answer: 'CAPE', circles: [0, 1] },
            { jumble: 'TANW', answer: 'WANT', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CANT" }
    }
  },
  {
    id: 652,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'ABRA', answer: 'ARAB', circles: [0, 1] },
            { jumble: 'JNIO', answer: 'JOIN', circles: [0, 1] },
            { jumble: 'MAKS', answer: 'MASK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAJOR" }
    }
  },
  {
    id: 653,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'KIDN', answer: 'KIND', circles: [1, 2] },
            { jumble: 'PETY', answer: 'TYPE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TINY" }
    }
  },
  {
    id: 654,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'AAER', answer: 'AREA', circles: [1, 2] },
            { jumble: 'TYIC', answer: 'CITY', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIRE" }
    }
  },
  {
    id: 655,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'TSAT', answer: 'STAT', circles: [0, 1] },
            { jumble: 'CREU', answer: 'CURE', circles: [1, 3] },
            { jumble: 'QITU', answer: 'QUIT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUEST" }
    }
  },
  {
    id: 656,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'NITL', answer: 'INTL', circles: [0, 3] },
            { jumble: 'ARCE', answer: 'CARE', circles: [1, 2] },
            { jumble: 'MPPU', answer: 'PUMP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "APRIL" }
    }
  },
  {
    id: 657,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'TENR', answer: 'RENT', circles: [2, 3] },
            { jumble: 'SCTA', answer: 'CAST', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NTSC" }
    }
  },
  {
    id: 658,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'ESBA', answer: 'BASE', circles: [2, 3] },
            { jumble: 'WEKA', answer: 'WEAK', circles: [1, 3] },
            { jumble: 'CAAS', answer: 'CASA', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEEKS" }
    }
  },
  {
    id: 659,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'EESL', answer: 'ELSE', circles: [1, 2] },
            { jumble: 'EOND', answer: 'DONE', circles: [0, 1] },
            { jumble: 'YVAR', answer: 'VARY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOADS" }
    }
  },
  {
    id: 660,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'ABCU', answer: 'CUBA', circles: [0, 3] },
            { jumble: 'PSET', answer: 'STEP', circles: [1, 2] },
            { jumble: 'MHAR', answer: 'HARM', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEACH" }
    }
  },
  {
    id: 661,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'ERWG', answer: 'GREW', circles: [0, 2] },
            { jumble: 'OUTA', answer: 'AUTO', circles: [0, 1] },
            { jumble: 'GKNI', answer: 'KING', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GAUGE" }
    }
  },
  {
    id: 662,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'SDOC', answer: 'DOCS', circles: [1, 3] },
            { jumble: 'NOUP', answer: 'UPON', circles: [1, 2] },
            { jumble: 'LIEM', answer: 'MILE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOOPS" }
    }
  },
  {
    id: 663,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'DIRE', answer: 'RIDE', circles: [0, 2] },
            { jumble: 'HOER', answer: 'HERO', circles: [1, 3] },
            { jumble: 'IECV', answer: 'VICE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DROVE" }
    }
  },
  {
    id: 664,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'HAEC', answer: 'EACH', circles: [1, 2] },
            { jumble: 'NIDF', answer: 'FIND', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CDNA" }
    }
  },
  {
    id: 665,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'TNEH', answer: 'THEN', circles: [2, 3] },
            { jumble: 'TSAC', answer: 'CATS', circles: [0, 3] },
            { jumble: 'EFRE', answer: 'FREE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SCENE" }
    }
  },
  {
    id: 666,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'SAOP', answer: 'PASO', circles: [1, 2] },
            { jumble: 'ITEL', answer: 'TILE', circles: [1, 2] },
            { jumble: 'ONBD', answer: 'BOND', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NAILS" }
    }
  },
  {
    id: 667,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'EOSL', answer: 'SOLE', circles: [0, 2] },
            { jumble: 'QIRA', answer: 'IRAQ', circles: [0, 2] },
            { jumble: 'NMEA', answer: 'NAME', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NAILS" }
    }
  },
  {
    id: 668,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'SDCO', answer: 'DOCS', circles: [1, 3] },
            { jumble: 'RATC', answer: 'CART', circles: [1, 2] },
            { jumble: 'ULEK', answer: 'LUKE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOLAR" }
    }
  },
  {
    id: 669,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'AOLS', answer: 'ALSO', circles: [0, 2] },
            { jumble: 'TCIE', answer: 'CITE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CATS" }
    }
  },
  {
    id: 670,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'ELAD', answer: 'DEAL', circles: [0, 2] },
            { jumble: 'EDDA', answer: 'DEAD', circles: [0, 3] },
            { jumble: 'DYEE', answer: 'EYED', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DADDY" }
    }
  },
  {
    id: 671,
    countryId: 'chile',
    countryName: 'Chile',
    puzzle: {
        jumbles: [
            { jumble: 'ASTL', answer: 'LAST', circles: [2, 3] },
            { jumble: 'NUOP', answer: 'UPON', circles: [1, 2] },
            { jumble: 'UTDS', answer: 'DUST', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STOPS" }
    }
  },
  {
    id: 672,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'IPSK', answer: 'SKIP', circles: [0, 2] },
            { jumble: 'OUGD', answer: 'DOUG', circles: [0, 1] },
            { jumble: 'ELFI', answer: 'LIFE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOLID" }
    }
  },
  {
    id: 673,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'SBUG', answer: 'BUGS', circles: [0, 2] },
            { jumble: 'OHWM', answer: 'WHOM', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GMBH" }
    }
  },
  {
    id: 674,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'OGOL', answer: 'LOGO', circles: [0, 1] },
            { jumble: 'LWFO', answer: 'FLOW', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FOOL" }
    }
  },
  {
    id: 675,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'RESA', answer: 'EARS', circles: [0, 3] },
            { jumble: 'LWLI', answer: 'WILL', circles: [2, 3] },
            { jumble: 'EEMT', answer: 'MEET', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SMELL" }
    }
  },
  {
    id: 676,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'EGLS', answer: 'LEGS', circles: [0, 3] },
            { jumble: 'IRNO', answer: 'IRON', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OILS" }
    }
  },
  {
    id: 677,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'TLEB', answer: 'BELT', circles: [0, 1] },
            { jumble: 'YRAN', answer: 'RYAN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EBAY" }
    }
  },
  {
    id: 678,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'EONG', answer: 'GONE', circles: [1, 2] },
            { jumble: 'FEIN', answer: 'FINE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INFO" }
    }
  },
  {
    id: 679,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'NSWO', answer: 'OWNS', circles: [0, 3] },
            { jumble: 'OREM', answer: 'MORE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROSE" }
    }
  },
  {
    id: 680,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'NROI', answer: 'IRON', circles: [0, 1] },
            { jumble: 'ACNL', answer: 'CLAN', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RAIN" }
    }
  },
  {
    id: 681,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'SGEA', answer: 'AGES', circles: [2, 3] },
            { jumble: 'ONAM', answer: 'OMAN', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MENS" }
    }
  },
  {
    id: 682,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'EBLU', answer: 'BLUE', circles: [2, 3] },
            { jumble: 'PSIN', answer: 'PINS', circles: [0, 3] },
            { jumble: 'TNYO', answer: 'TONY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SETUP" }
    }
  },
  {
    id: 683,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'TSUP', answer: 'PUTS', circles: [1, 3] },
            { jumble: 'LSBA', answer: 'LABS', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ASUS" }
    }
  },
  {
    id: 684,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'ITDR', answer: 'DIRT', circles: [1, 3] },
            { jumble: 'ONNE', answer: 'NONE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INTO" }
    }
  },
  {
    id: 685,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'OTNE', answer: 'NOTE', circles: [0, 3] },
            { jumble: 'KECA', answer: 'CAKE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NECK" }
    }
  },
  {
    id: 686,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'SRAT', answer: 'RATS', circles: [1, 2] },
            { jumble: 'NROB', answer: 'BORN', circles: [0, 1] },
            { jumble: 'LEUF', answer: 'FUEL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ABOUT" }
    }
  },
  {
    id: 687,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'NCLI', answer: 'INCL', circles: [0, 3] },
            { jumble: 'DDSA', answer: 'ADDS', circles: [0, 3] },
            { jumble: 'CMAE', answer: 'CAME', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAILS" }
    }
  },
  {
    id: 688,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'OEZN', answer: 'ZONE', circles: [1, 2] },
            { jumble: 'KNIE', answer: 'NIKE', circles: [0, 2] },
            { jumble: 'RDWE', answer: 'DREW', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KNOWN" }
    }
  },
  {
    id: 689,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'ELIK', answer: 'LIKE', circles: [0, 3] },
            { jumble: 'NATW', answer: 'WANT', circles: [0, 1] },
            { jumble: 'ATWH', answer: 'WHAT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHALE" }
    }
  },
  {
    id: 690,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'NASS', answer: 'SANS', circles: [0, 2] },
            { jumble: 'SYGU', answer: 'GUYS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GUNS" }
    }
  },
  {
    id: 691,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'ROET', answer: 'TREO', circles: [0, 2] },
            { jumble: 'DBIS', answer: 'BIDS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIET" }
    }
  },
  {
    id: 692,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'SEUR', answer: 'USER', circles: [1, 2] },
            { jumble: 'TFAC', answer: 'FACT', circles: [1, 3] },
            { jumble: 'OPDI', answer: 'IPOD', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAPES" }
    }
  },
  {
    id: 693,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'HATB', answer: 'BATH', circles: [2, 3] },
            { jumble: 'NFIE', answer: 'FINE', circles: [0, 1] },
            { jumble: 'OMRF', answer: 'FORM', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIFTH" }
    }
  },
  {
    id: 694,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'ACHE', answer: 'EACH', circles: [1, 2] },
            { jumble: 'ARYG', answer: 'GRAY', circles: [1, 3] },
            { jumble: 'ZJZA', answer: 'JAZZ', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRAZY" }
    }
  },
  {
    id: 695,
    countryId: 'peru',
    countryName: 'Peru',
    puzzle: {
        jumbles: [
            { jumble: 'ANED', answer: 'DEAN', circles: [0, 2] },
            { jumble: 'RESA', answer: 'EARS', circles: [2, 3] },
            { jumble: 'PYOC', answer: 'COPY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CARDS" }
    }
  },
  {
    id: 696,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'DAJE', answer: 'JADE', circles: [2, 3] },
            { jumble: 'ILLW', answer: 'WILL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WIDE" }
    }
  },
  {
    id: 697,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'EVHA', answer: 'HAVE', circles: [0, 1] },
            { jumble: 'EASC', answer: 'CASE', circles: [0, 3] },
            { jumble: 'RCOP', answer: 'PROC', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CACHE" }
    }
  },
  {
    id: 698,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'ALTK', answer: 'TALK', circles: [0, 2] },
            { jumble: 'WSIH', answer: 'WISH', circles: [1, 3] },
            { jumble: 'KIGN', answer: 'KING', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LIGHT" }
    }
  },
  {
    id: 699,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'EEFL', answer: 'FEEL', circles: [1, 3] },
            { jumble: 'NSYO', answer: 'SONY', circles: [0, 1] },
            { jumble: 'LIPH', answer: 'PHIL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOLES" }
    }
  },
  {
    id: 700,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'SAFQ', answer: 'FAQS', circles: [1, 3] },
            { jumble: 'OWNK', answer: 'KNOW', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OAKS" }
    }
  },
  {
    id: 701,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'PYHS', answer: 'PHYS', circles: [0, 3] },
            { jumble: 'EADL', answer: 'DEAL', circles: [2, 3] },
            { jumble: 'USTM', answer: 'MUST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LAMPS" }
    }
  },
  {
    id: 702,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'ARST', answer: 'STAR', circles: [0, 2] },
            { jumble: 'RFOO', answer: 'ROOF', circles: [0, 3] },
            { jumble: 'UIAM', answer: 'MAUI', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FARMS" }
    }
  },
  {
    id: 703,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'EKIL', answer: 'LIKE', circles: [2, 3] },
            { jumble: 'WKEE', answer: 'WEEK', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WEEK" }
    }
  },
  {
    id: 704,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'PAKC', answer: 'PACK', circles: [0, 1] },
            { jumble: 'LASW', answer: 'LAWS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SWAP" }
    }
  },
  {
    id: 705,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'DNAB', answer: 'BAND', circles: [1, 3] },
            { jumble: 'HCEM', answer: 'CHEM', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHAD" }
    }
  },
  {
    id: 706,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'ATFS', answer: 'FAST', circles: [1, 2] },
            { jumble: 'NRUB', answer: 'BURN', circles: [0, 1] },
            { jumble: 'DAIC', answer: 'ACID', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SCUBA" }
    }
  },
  {
    id: 707,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'EDON', answer: 'DONE', circles: [1, 2] },
            { jumble: 'AGNH', answer: 'HANG', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HONG" }
    }
  },
  {
    id: 708,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'FLEI', answer: 'LIFE', circles: [1, 3] },
            { jumble: 'TVHD', answer: 'HDTV', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIVE" }
    }
  },
  {
    id: 709,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'HETN', answer: 'THEN', circles: [0, 2] },
            { jumble: 'VIWE', answer: 'VIEW', circles: [0, 2] },
            { jumble: 'NIOT', answer: 'INTO', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EVENT" }
    }
  },
  {
    id: 710,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'GERA', answer: 'RAGE', circles: [1, 3] },
            { jumble: 'SOTH', answer: 'HOST', circles: [0, 2] },
            { jumble: 'HSIP', answer: 'SHIP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHAPE" }
    }
  },
  {
    id: 711,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'NOKG', answer: 'KONG', circles: [2, 3] },
            { jumble: 'RCIA', answer: 'RICA', circles: [0, 3] },
            { jumble: 'VANY', answer: 'NAVY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANGRY" }
    }
  },
  {
    id: 712,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'LIEF', answer: 'LIFE', circles: [0, 3] },
            { jumble: 'LOCC', answer: 'OCLC', circles: [1, 3] },
            { jumble: 'YRJU', answer: 'JURY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CYCLE" }
    }
  },
  {
    id: 713,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'ESDN', answer: 'SEND', circles: [1, 3] },
            { jumble: 'TFLE', answer: 'LEFT', circles: [0, 1] },
            { jumble: 'RFEE', answer: 'REEF', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ELDER" }
    }
  },
  {
    id: 714,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'SENT', answer: 'NEST', circles: [1, 2] },
            { jumble: 'IPNA', answer: 'PAIN', circles: [0, 2] },
            { jumble: 'TICE', answer: 'CITE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPICE" }
    }
  },
  {
    id: 715,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'SSLE', answer: 'LESS', circles: [2, 3] },
            { jumble: 'GBSU', answer: 'BUGS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "USGS" }
    }
  },
  {
    id: 716,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'AFRE', answer: 'FEAR', circles: [1, 2] },
            { jumble: 'NPAL', answer: 'PLAN', circles: [0, 1] },
            { jumble: 'DSOM', answer: 'MODS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAPLE" }
    }
  },
  {
    id: 717,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'SUDT', answer: 'DUST', circles: [2, 3] },
            { jumble: 'XEEC', answer: 'EXEC', circles: [0, 1] },
            { jumble: 'LTOS', answer: 'LOST', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEXTS" }
    }
  },
  {
    id: 718,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'FSOA', answer: 'SOFA', circles: [0, 3] },
            { jumble: 'NEGL', answer: 'GLEN', circles: [1, 2] },
            { jumble: 'WNAL', answer: 'LAWN', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WALES" }
    }
  },
  {
    id: 719,
    countryId: 'colombia',
    countryName: 'Colombia',
    puzzle: {
        jumbles: [
            { jumble: 'LSAD', answer: 'ADSL', circles: [1, 3] },
            { jumble: 'TDOD', answer: 'TODD', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOLD" }
    }
  },
  {
    id: 720,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'RHUS', answer: 'RUSH', circles: [1, 2] },
            { jumble: 'EASL', answer: 'SALE', circles: [2, 3] },
            { jumble: 'XEPO', answer: 'EXPO', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEXUS" }
    }
  },
  {
    id: 721,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'ISHT', answer: 'THIS', circles: [2, 3] },
            { jumble: 'AKRN', answer: 'RANK', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SINK" }
    }
  },
  {
    id: 722,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'AISX', answer: 'AXIS', circles: [0, 2] },
            { jumble: 'PEED', answer: 'DEEP', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PAID" }
    }
  },
  {
    id: 723,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'YOSN', answer: 'SONY', circles: [2, 3] },
            { jumble: 'INLK', answer: 'LINK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LYNN" }
    }
  },
  {
    id: 724,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'ASAN', answer: 'NASA', circles: [0, 1] },
            { jumble: 'EMIL', answer: 'MILE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MEAN" }
    }
  },
  {
    id: 725,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'ITAN', answer: 'ANTI', circles: [0, 2] },
            { jumble: 'TBHE', answer: 'BETH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HATE" }
    }
  },
  {
    id: 726,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'NDAW', answer: 'DAWN', circles: [0, 1] },
            { jumble: 'URES', answer: 'SURE', circles: [2, 3] },
            { jumble: 'NGOE', answer: 'GONE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDGAR" }
    }
  },
  {
    id: 727,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'TREN', answer: 'RENT', circles: [1, 2] },
            { jumble: 'LBWO', answer: 'BLOW', circles: [1, 3] },
            { jumble: 'YPTE', answer: 'TYPE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEWLY" }
    }
  },
  {
    id: 728,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'LOFD', answer: 'FOLD', circles: [0, 1] },
            { jumble: 'LADG', answer: 'GLAD', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GOLF" }
    }
  },
  {
    id: 729,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'PUOR', answer: 'POUR', circles: [0, 1] },
            { jumble: 'ATHR', answer: 'HART', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PORT" }
    }
  },
  {
    id: 730,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'UGUR', answer: 'GURU', circles: [1, 2] },
            { jumble: 'IERD', answer: 'RIDE', circles: [2, 3] },
            { jumble: 'LLDE', answer: 'DELL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RULED" }
    }
  },
  {
    id: 731,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'HCAS', answer: 'CASH', circles: [1, 2] },
            { jumble: 'OTVE', answer: 'VOTE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VAST" }
    }
  },
  {
    id: 732,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'TARC', answer: 'CART', circles: [1, 3] },
            { jumble: 'SPHY', answer: 'PHYS', circles: [1, 2] },
            { jumble: 'KNEE', answer: 'KEEN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KATHY" }
    }
  },
  {
    id: 733,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'KOOT', answer: 'TOOK', circles: [0, 1] },
            { jumble: 'STPE', answer: 'PETS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POET" }
    }
  },
  {
    id: 734,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'LTFE', answer: 'LEFT', circles: [0, 1] },
            { jumble: 'ASPN', answer: 'SPAN', circles: [0, 1] },
            { jumble: 'MASE', answer: 'SAME', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SLEEP" }
    }
  },
  {
    id: 735,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'SLWA', answer: 'LAWS', circles: [0, 3] },
            { jumble: 'TPES', answer: 'SEPT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LESS" }
    }
  },
  {
    id: 736,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'ITES', answer: 'SITE', circles: [1, 3] },
            { jumble: 'ISDV', answer: 'VIDS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIVE" }
    }
  },
  {
    id: 737,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'LWLI', answer: 'WILL', circles: [1, 2] },
            { jumble: 'PECA', answer: 'CAPE', circles: [0, 1] },
            { jumble: 'PULG', answer: 'PLUG', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LUCIA" }
    }
  },
  {
    id: 738,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'FJFE', answer: 'JEFF', circles: [1, 2] },
            { jumble: 'CIDE', answer: 'DICE', circles: [1, 2] },
            { jumble: 'TRUH', answer: 'HURT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHIEF" }
    }
  },
  {
    id: 739,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'GSRA', answer: 'GRAS', circles: [1, 3] },
            { jumble: 'REHE', answer: 'HERE', circles: [1, 3] },
            { jumble: 'TATH', answer: 'THAT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TREES" }
    }
  },
  {
    id: 740,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'HBET', answer: 'BETH', circles: [0, 1] },
            { jumble: 'LEUB', answer: 'BLUE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLUE" }
    }
  },
  {
    id: 741,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'EUNK', answer: 'NUKE', circles: [1, 3] },
            { jumble: 'BISD', answer: 'BIDS', circles: [0, 2] },
            { jumble: 'NAGG', answer: 'GANG', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEBUG" }
    }
  },
  {
    id: 742,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'ETPK', answer: 'KEPT', circles: [0, 2] },
            { jumble: 'OUER', answer: 'EURO', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PORK" }
    }
  },
  {
    id: 743,
    countryId: 'venezuela',
    countryName: 'Venezuela',
    puzzle: {
        jumbles: [
            { jumble: 'ELIN', answer: 'LINE', circles: [2, 3] },
            { jumble: 'REVE', answer: 'EVER', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EVEN" }
    }
  },
  {
    id: 744,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'NSEE', answer: 'SEEN', circles: [0, 1] },
            { jumble: 'ODLS', answer: 'SOLD', circles: [1, 3] },
            { jumble: 'YMAN', answer: 'MANY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MODES" }
    }
  },
  {
    id: 745,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'TNOW', answer: 'TOWN', circles: [0, 3] },
            { jumble: 'ARCE', answer: 'RACE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CENT" }
    }
  },
  {
    id: 746,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'DALE', answer: 'DEAL', circles: [0, 1] },
            { jumble: 'EFTL', answer: 'FELT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FEED" }
    }
  },
  {
    id: 747,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'KSDI', answer: 'KIDS', circles: [1, 3] },
            { jumble: 'SGOD', answer: 'DOGS', circles: [1, 3] },
            { jumble: 'CKJA', answer: 'JACK', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OASIS" }
    }
  },
  {
    id: 748,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'LAPY', answer: 'PLAY', circles: [1, 2] },
            { jumble: 'IWIK', answer: 'WIKI', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WALK" }
    }
  },
  {
    id: 749,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'ODCK', answer: 'DOCK', circles: [0, 1] },
            { jumble: 'NRAB', answer: 'BARN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROAD" }
    }
  },
  {
    id: 750,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'ENDT', answer: 'TEND', circles: [0, 1] },
            { jumble: 'UBEL', answer: 'BLUE', circles: [0, 2] },
            { jumble: 'YODB', answer: 'BODY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEBUT" }
    }
  },
  {
    id: 751,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'MIAN', answer: 'MAIN', circles: [2, 3] },
            { jumble: 'MORO', answer: 'ROOM', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IRON" }
    }
  },
  {
    id: 752,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'OTLS', answer: 'SLOT', circles: [0, 3] },
            { jumble: 'AJAV', answer: 'JAVA', circles: [1, 3] },
            { jumble: 'MTIN', answer: 'MINT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SANTA" }
    }
  },
  {
    id: 753,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'LYRE', answer: 'RELY', circles: [0, 3] },
            { jumble: 'RLDO', answer: 'LORD', circles: [1, 2] },
            { jumble: 'LOGW', answer: 'GLOW', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WORRY" }
    }
  },
  {
    id: 754,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'BDOL', answer: 'BOLD', circles: [0, 2] },
            { jumble: 'ASYE', answer: 'EASY', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ABLE" }
    }
  },
  {
    id: 755,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'IDLA', answer: 'DIAL', circles: [2, 3] },
            { jumble: 'SFOA', answer: 'SOFA', circles: [0, 1] },
            { jumble: 'ENAL', answer: 'LANE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOANS" }
    }
  },
  {
    id: 756,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'IPRE', answer: 'RIPE', circles: [0, 1] },
            { jumble: 'EOWN', answer: 'OWEN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WIRE" }
    }
  },
  {
    id: 757,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'IDSA', answer: 'AIDS', circles: [1, 3] },
            { jumble: 'ISKL', answer: 'SILK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KISS" }
    }
  },
  {
    id: 758,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'REPE', answer: 'PEER', circles: [1, 2] },
            { jumble: 'EFER', answer: 'FREE', circles: [0, 1] },
            { jumble: 'DVAE', answer: 'DAVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FEVER" }
    }
  },
  {
    id: 759,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'EARA', answer: 'AREA', circles: [0, 1] },
            { jumble: 'OMST', answer: 'MOST', circles: [2, 3] },
            { jumble: 'FIHS', answer: 'FISH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRASH" }
    }
  },
  {
    id: 760,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'WSOH', answer: 'SHOW', circles: [0, 1] },
            { jumble: 'META', answer: 'MEAT', circles: [1, 2] },
            { jumble: 'KSPI', answer: 'SKIP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PHASE" }
    }
  },
  {
    id: 761,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'OESM', answer: 'SOME', circles: [1, 3] },
            { jumble: 'JUKN', answer: 'JUNK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JOKE" }
    }
  },
  {
    id: 762,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'OARD', answer: 'ROAD', circles: [0, 1] },
            { jumble: 'BNAD', answer: 'BAND', circles: [0, 2] },
            { jumble: 'LOFW', answer: 'FLOW', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BROWN" }
    }
  },
  {
    id: 763,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'ARMH', answer: 'HARM', circles: [1, 3] },
            { jumble: 'DHAN', answer: 'HAND', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ADAM" }
    }
  },
  {
    id: 764,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'DIAE', answer: 'IDEA', circles: [0, 3] },
            { jumble: 'OSIB', answer: 'BIOS', circles: [1, 3] },
            { jumble: 'OECN', answer: 'ONCE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ASCII" }
    }
  },
  {
    id: 765,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'IKEL', answer: 'LIKE', circles: [0, 3] },
            { jumble: 'SAIX', answer: 'AXIS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALEX" }
    }
  },
  {
    id: 766,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'GNHO', answer: 'HONG', circles: [1, 2] },
            { jumble: 'KCLA', answer: 'LACK', circles: [0, 2] },
            { jumble: 'ETNO', answer: 'NOTE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COLON" }
    }
  },
  {
    id: 767,
    countryId: 'morocco',
    countryName: 'Morocco',
    puzzle: {
        jumbles: [
            { jumble: 'GERA', answer: 'GEAR', circles: [0, 1] },
            { jumble: 'EDIT', answer: 'TIDE', circles: [1, 2] },
            { jumble: 'VYAR', answer: 'VARY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RIDGE" }
    }
  },
  {
    id: 768,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'ESEY', answer: 'EYES', circles: [0, 2] },
            { jumble: 'WISN', answer: 'WINS', circles: [0, 2] },
            { jumble: 'EROV', answer: 'OVER', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RENEW" }
    }
  },
  {
    id: 769,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'GTSE', answer: 'GETS', circles: [2, 3] },
            { jumble: 'TSKA', answer: 'TASK', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TASK" }
    }
  },
  {
    id: 770,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'AIRQ', answer: 'IRAQ', circles: [0, 1] },
            { jumble: 'NHAC', answer: 'CHAN', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RICH" }
    }
  },
  {
    id: 771,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'MELI', answer: 'LIME', circles: [0, 1] },
            { jumble: 'DSTU', answer: 'STUD', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LUIS" }
    }
  },
  {
    id: 772,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'ESLO', answer: 'SOLE', circles: [0, 1] },
            { jumble: 'EKTP', answer: 'KEPT', circles: [1, 2] },
            { jumble: 'MEAF', answer: 'FAME', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POEMS" }
    }
  },
  {
    id: 773,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'DOWR', answer: 'WORD', circles: [0, 1] },
            { jumble: 'NBZE', answer: 'BENZ', circles: [0, 1] },
            { jumble: 'LAEM', answer: 'MALE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BELOW" }
    }
  },
  {
    id: 774,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'PYOC', answer: 'COPY', circles: [1, 2] },
            { jumble: 'TSJU', answer: 'JUST', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOUP" }
    }
  },
  {
    id: 775,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'OXBX', answer: 'XBOX', circles: [1, 2] },
            { jumble: 'SSMI', answer: 'MISS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOSS" }
    }
  },
  {
    id: 776,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'RSNU', answer: 'RUNS', circles: [0, 1] },
            { jumble: 'DNAW', answer: 'DAWN', circles: [0, 1] },
            { jumble: 'TFOO', answer: 'FOTO', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FRAUD" }
    }
  },
  {
    id: 777,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'CHAR', answer: 'ARCH', circles: [0, 1] },
            { jumble: 'IIJF', answer: 'FIJI', circles: [1, 3] },
            { jumble: 'UDAQ', answer: 'QUAD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IRAQI" }
    }
  },
  {
    id: 778,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'TICY', answer: 'CITY', circles: [1, 2] },
            { jumble: 'OEDM', answer: 'MODE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIED" }
    }
  },
  {
    id: 779,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'MOED', answer: 'MODE', circles: [1, 2] },
            { jumble: 'OPNU', answer: 'UPON', circles: [2, 3] },
            { jumble: 'ACRD', answer: 'CARD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CONDO" }
    }
  },
  {
    id: 780,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'CPIK', answer: 'PICK', circles: [0, 1] },
            { jumble: 'BSUH', answer: 'BUSH', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHIP" }
    }
  },
  {
    id: 781,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'ECMH', answer: 'CHEM', circles: [0, 2] },
            { jumble: 'RBAC', answer: 'CARB', circles: [1, 2] },
            { jumble: 'ORDF', answer: 'FORD', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CEDAR" }
    }
  },
  {
    id: 782,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'SASB', answer: 'BASS', circles: [1, 2] },
            { jumble: 'RTME', answer: 'TERM', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EAST" }
    }
  },
  {
    id: 783,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'TOFO', answer: 'FOOT', circles: [1, 2] },
            { jumble: 'TINL', answer: 'INTL', circles: [0, 1] },
            { jumble: 'NAGG', answer: 'GANG', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ONION" }
    }
  },
  {
    id: 784,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'EICV', answer: 'VICE', circles: [1, 3] },
            { jumble: 'TADA', answer: 'DATA', circles: [0, 1] },
            { jumble: 'LNCA', answer: 'CLAN', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIANE" }
    }
  },
  {
    id: 785,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'LTEA', answer: 'LATE', circles: [0, 1] },
            { jumble: 'LMBA', answer: 'LAMB', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MALL" }
    }
  },
  {
    id: 786,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'TISU', answer: 'SUIT', circles: [0, 2] },
            { jumble: 'LALF', answer: 'FALL', circles: [2, 3] },
            { jumble: 'HBUS', answer: 'BUSH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HILLS" }
    }
  },
  {
    id: 787,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'SUDT', answer: 'DUST', circles: [2, 3] },
            { jumble: 'STIB', answer: 'BITS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BITS" }
    }
  },
  {
    id: 788,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'ORCK', answer: 'ROCK', circles: [0, 1] },
            { jumble: 'THUR', answer: 'HURT', circles: [1, 3] },
            { jumble: 'MIEN', answer: 'MINE', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROUTE" }
    }
  },
  {
    id: 789,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'ATFE', answer: 'FEAT', circles: [2, 3] },
            { jumble: 'LSOG', answer: 'LOGS', circles: [0, 3] },
            { jumble: 'TBAH', answer: 'BATH', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLAST" }
    }
  },
  {
    id: 790,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'GUNL', answer: 'LUNG', circles: [1, 3] },
            { jumble: 'LREA', answer: 'REAL', circles: [0, 1] },
            { jumble: 'HSME', answer: 'MESH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SURGE" }
    }
  },
  {
    id: 791,
    countryId: 'kenya',
    countryName: 'Kenya',
    puzzle: {
        jumbles: [
            { jumble: 'DYLA', answer: 'LADY', circles: [1, 3] },
            { jumble: 'IVNU', answer: 'UNIV', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NAVY" }
    }
  },
  {
    id: 792,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'AETB', answer: 'BEAT', circles: [0, 2] },
            { jumble: 'UTSI', answer: 'SUIT', circles: [0, 2] },
            { jumble: 'MHES', answer: 'MESH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BASIS" }
    }
  },
  {
    id: 793,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'LFEL', answer: 'FELL', circles: [1, 2] },
            { jumble: 'EAYB', answer: 'EBAY', circles: [2, 3] },
            { jumble: 'AERN', answer: 'NEAR', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LAYER" }
    }
  },
  {
    id: 794,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'NYED', answer: 'DENY', circles: [1, 2] },
            { jumble: 'ROTP', answer: 'PORT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OPEN" }
    }
  },
  {
    id: 795,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'KNIP', answer: 'PINK', circles: [1, 2] },
            { jumble: 'WREG', answer: 'GREW', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RING" }
    }
  },
  {
    id: 796,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'ESKD', answer: 'DESK', circles: [1, 2] },
            { jumble: 'DFRE', answer: 'FRED', circles: [1, 2] },
            { jumble: 'VIDE', answer: 'DIVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VERSE" }
    }
  },
  {
    id: 797,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'SOIL', answer: 'OILS', circles: [2, 3] },
            { jumble: 'EKWA', answer: 'WEAK', circles: [0, 2] },
            { jumble: 'EDKS', answer: 'DESK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WALKS" }
    }
  },
  {
    id: 798,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'EDFR', answer: 'FRED', circles: [1, 3] },
            { jumble: 'CMIE', answer: 'MICE', circles: [0, 1] },
            { jumble: 'EBYA', answer: 'EBAY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MARDI" }
    }
  },
  {
    id: 799,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'SHCA', answer: 'CASH', circles: [1, 2] },
            { jumble: 'HHSA', answer: 'HASH', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HASH" }
    }
  },
  {
    id: 800,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'EMLI', answer: 'MILE', circles: [0, 1] },
            { jumble: 'PTKE', answer: 'KEPT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MIKE" }
    }
  },
  {
    id: 801,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'SOGD', answer: 'GODS', circles: [2, 3] },
            { jumble: 'ANPS', answer: 'SPAN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PDAS" }
    }
  },
  {
    id: 802,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'AEYB', answer: 'EBAY', circles: [1, 3] },
            { jumble: 'DUSE', answer: 'USED', circles: [0, 3] },
            { jumble: 'ODCK', answer: 'DOCK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUDDY" }
    }
  },
  {
    id: 803,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'ACLE', answer: 'LACE', circles: [0, 3] },
            { jumble: 'NTIO', answer: 'INTO', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LONE" }
    }
  },
  {
    id: 804,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'PSIT', answer: 'TIPS', circles: [1, 2] },
            { jumble: 'ULEK', answer: 'LUKE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PIKE" }
    }
  },
  {
    id: 805,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'FTAE', answer: 'FATE', circles: [1, 2] },
            { jumble: 'MGHB', answer: 'GMBH', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BATH" }
    }
  },
  {
    id: 806,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'ESTR', answer: 'REST', circles: [1, 2] },
            { jumble: 'EABT', answer: 'BEAT', circles: [1, 3] },
            { jumble: 'VAIS', answer: 'VISA', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STEVE" }
    }
  },
  {
    id: 807,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'IENM', answer: 'MINE', circles: [2, 3] },
            { jumble: 'KCLO', answer: 'LOCK', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ONCE" }
    }
  },
  {
    id: 808,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'ODNB', answer: 'BOND', circles: [1, 2] },
            { jumble: 'ETNC', answer: 'CNET', circles: [2, 3] },
            { jumble: 'EOKJ', answer: 'JOKE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOKEN" }
    }
  },
  {
    id: 809,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'STIH', answer: 'HITS', circles: [0, 2] },
            { jumble: 'WSOH', answer: 'SHOW', circles: [2, 3] },
            { jumble: 'LUOS', answer: 'SOUL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOWTO" }
    }
  },
  {
    id: 810,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'AHCS', answer: 'CASH', circles: [1, 2] },
            { jumble: 'ITEL', answer: 'LITE', circles: [1, 2] },
            { jumble: 'TNEU', answer: 'TUNE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAINT" }
    }
  },
  {
    id: 811,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'ESOH', answer: 'HOSE', circles: [1, 2] },
            { jumble: 'NICL', answer: 'INCL', circles: [0, 2] },
            { jumble: 'LELD', answer: 'DELL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DISCO" }
    }
  },
  {
    id: 812,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'HPLE', answer: 'HELP', circles: [1, 3] },
            { jumble: 'ODEN', answer: 'DONE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEEP" }
    }
  },
  {
    id: 813,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'OFUR', answer: 'FOUR', circles: [0, 2] },
            { jumble: 'LZAY', answer: 'LAZY', circles: [2, 3] },
            { jumble: 'AZZJ', answer: 'JAZZ', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FUZZY" }
    }
  },
  {
    id: 814,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'ASGT', answer: 'TAGS', circles: [1, 3] },
            { jumble: 'RAST', answer: 'STAR', circles: [0, 3] },
            { jumble: 'BCUE', answer: 'CUBE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BRASS" }
    }
  },
  {
    id: 815,
    countryId: 'nigeria',
    countryName: 'Nigeria',
    puzzle: {
        jumbles: [
            { jumble: 'IELT', answer: 'LITE', circles: [0, 3] },
            { jumble: 'AENJ', answer: 'JANE', circles: [1, 2] },
            { jumble: 'RIAP', answer: 'PAIR', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PANEL" }
    }
  },
  {
    id: 816,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'LXEA', answer: 'ALEX', circles: [1, 2] },
            { jumble: 'IBST', answer: 'BITS', circles: [1, 3] },
            { jumble: 'OODF', answer: 'FOOD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FILES" }
    }
  },
  {
    id: 817,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'OPID', answer: 'IPOD', circles: [0, 1] },
            { jumble: 'LWLE', answer: 'WELL', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PILL" }
    }
  },
  {
    id: 818,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'LSOA', answer: 'LAOS', circles: [1, 3] },
            { jumble: 'IDAL', answer: 'LAID', circles: [2, 3] },
            { jumble: 'VYEL', answer: 'LEVY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IDEAS" }
    }
  },
  {
    id: 819,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'SRAT', answer: 'STAR', circles: [0, 2] },
            { jumble: 'SETP', answer: 'SEPT', circles: [1, 2] },
            { jumble: 'OTBH', answer: 'BOTH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PHASE" }
    }
  },
  {
    id: 820,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'SNEE', answer: 'SEEN', circles: [1, 2] },
            { jumble: 'BLUC', answer: 'CLUB', circles: [0, 1] },
            { jumble: 'TXEI', answer: 'EXIT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EXCEL" }
    }
  },
  {
    id: 821,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'ILDA', answer: 'LAID', circles: [1, 2] },
            { jumble: 'ETXT', answer: 'TEXT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAXI" }
    }
  },
  {
    id: 822,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'OFOD', answer: 'FOOD', circles: [1, 3] },
            { jumble: 'ENIM', answer: 'MINE', circles: [1, 3] },
            { jumble: 'RGID', answer: 'GRID', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIEGO" }
    }
  },
  {
    id: 823,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'ERGG', answer: 'GREG', circles: [0, 2] },
            { jumble: 'MPST', answer: 'SMTP', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MPEG" }
    }
  },
  {
    id: 824,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'BWLO', answer: 'BLOW', circles: [2, 3] },
            { jumble: 'RNTU', answer: 'TURN', circles: [1, 3] },
            { jumble: 'DGSO', answer: 'DOGS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WOUND" }
    }
  },
  {
    id: 825,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'EATM', answer: 'TEAM', circles: [0, 1] },
            { jumble: 'FMOR', answer: 'FROM', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TERM" }
    }
  },
  {
    id: 826,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'LELD', answer: 'DELL', circles: [2, 3] },
            { jumble: 'IONJ', answer: 'JOIN', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JILL" }
    }
  },
  {
    id: 827,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'EROM', answer: 'MORE', circles: [0, 2] },
            { jumble: 'TXTE', answer: 'TEXT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TERM" }
    }
  },
  {
    id: 828,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'TESR', answer: 'REST', circles: [0, 3] },
            { jumble: 'ECAH', answer: 'EACH', circles: [1, 2] },
            { jumble: 'ATSY', answer: 'STAY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRACY" }
    }
  },
  {
    id: 829,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'MTNE', answer: 'MENT', circles: [1, 3] },
            { jumble: 'DOYB', answer: 'BODY', circles: [0, 3] },
            { jumble: 'DNAS', answer: 'DANS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BYTES" }
    }
  },
  {
    id: 830,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'DNBO', answer: 'BOND', circles: [1, 3] },
            { jumble: 'EOHS', answer: 'HOSE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOOD" }
    }
  },
  {
    id: 831,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'CERA', answer: 'RACE', circles: [1, 3] },
            { jumble: 'EFLE', answer: 'FEEL', circles: [1, 3] },
            { jumble: 'VEER', answer: 'EVER', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEAVE" }
    }
  },
  {
    id: 832,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'TKPE', answer: 'KEPT', circles: [1, 2] },
            { jumble: 'IPST', answer: 'TIPS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PIPE" }
    }
  },
  {
    id: 833,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'KPEA', answer: 'PEAK', circles: [0, 2] },
            { jumble: 'SBID', answer: 'BIDS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PAID" }
    }
  },
  {
    id: 834,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'AFTC', answer: 'FACT', circles: [1, 3] },
            { jumble: 'ESUS', answer: 'USES', circles: [1, 3] },
            { jumble: 'NEKT', answer: 'KENT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TASKS" }
    }
  },
  {
    id: 835,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'EESA', answer: 'EASE', circles: [0, 1] },
            { jumble: 'TMER', answer: 'TERM', circles: [0, 3] },
            { jumble: 'SEYE', answer: 'EYES', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STEAM" }
    }
  },
  {
    id: 836,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'DYOB', answer: 'BODY', circles: [1, 2] },
            { jumble: 'TNUS', answer: 'NUTS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DONT" }
    }
  },
  {
    id: 837,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'ATSG', answer: 'TAGS', circles: [0, 1] },
            { jumble: 'UERS', answer: 'USER', circles: [2, 3] },
            { jumble: 'THWI', answer: 'WITH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HEART" }
    }
  },
  {
    id: 838,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'LITS', answer: 'LIST', circles: [0, 1] },
            { jumble: 'LIBL', answer: 'BILL', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BILL" }
    }
  },
  {
    id: 839,
    countryId: 'ethiopia',
    countryName: 'Ethiopia',
    puzzle: {
        jumbles: [
            { jumble: 'IUSL', answer: 'LUIS', circles: [0, 2] },
            { jumble: 'PSIN', answer: 'PINS', circles: [0, 3] },
            { jumble: 'ALKR', answer: 'KARL', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PILLS" }
    }
  },
  {
    id: 840,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'OOFD', answer: 'FOOD', circles: [1, 2] },
            { jumble: 'ERWD', answer: 'DREW', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DOOR" }
    }
  },
  {
    id: 841,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'RDEA', answer: 'READ', circles: [1, 3] },
            { jumble: 'SHTI', answer: 'HITS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDIT" }
    }
  },
  {
    id: 842,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'EEKP', answer: 'KEEP', circles: [1, 2] },
            { jumble: 'LEPR', answer: 'PERL', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PEER" }
    }
  },
  {
    id: 843,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'RFED', answer: 'FRED', circles: [1, 2] },
            { jumble: 'GTES', answer: 'GETS', circles: [1, 2] },
            { jumble: 'MEPT', answer: 'TEMP', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PETER" }
    }
  },
  {
    id: 844,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'IDET', answer: 'DIET', circles: [2, 3] },
            { jumble: 'RMIF', answer: 'FIRM', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TERM" }
    }
  },
  {
    id: 845,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'ONYT', answer: 'TONY', circles: [0, 3] },
            { jumble: 'USTD', answer: 'DUST', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DUTY" }
    }
  },
  {
    id: 846,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'JUEN', answer: 'JUNE', circles: [2, 3] },
            { jumble: 'BLLA', answer: 'BALL', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LANE" }
    }
  },
  {
    id: 847,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'DNWO', answer: 'DOWN', circles: [1, 3] },
            { jumble: 'FIFD', answer: 'DIFF', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INFO" }
    }
  },
  {
    id: 848,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'NGIR', answer: 'RING', circles: [0, 2] },
            { jumble: 'IXET', answer: 'EXIT', circles: [0, 3] },
            { jumble: 'FDFI', answer: 'DIFF', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TREND" }
    }
  },
  {
    id: 849,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'EDIW', answer: 'WIDE', circles: [2, 3] },
            { jumble: 'USYB', answer: 'BUSY', circles: [0, 2] },
            { jumble: 'ERRA', answer: 'REAR', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BASED" }
    }
  },
  {
    id: 850,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'EAKW', answer: 'WEAK', circles: [1, 2] },
            { jumble: 'ELRO', answer: 'ROLE', circles: [0, 2] },
            { jumble: 'ARMS', answer: 'MARS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "REALM" }
    }
  },
  {
    id: 851,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'AUNJ', answer: 'JUAN', circles: [1, 3] },
            { jumble: 'HRIA', answer: 'HAIR', circles: [0, 2] },
            { jumble: 'OLDL', answer: 'DOLL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HINDU" }
    }
  },
  {
    id: 852,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'EICN', answer: 'NICE', circles: [0, 1] },
            { jumble: 'CEDO', answer: 'CODE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COIN" }
    }
  },
  {
    id: 853,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'EEFR', answer: 'FREE', circles: [2, 3] },
            { jumble: 'CPES', answer: 'SPEC', circles: [0, 3] },
            { jumble: 'TNCE', answer: 'CNET', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SCENE" }
    }
  },
  {
    id: 854,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'SLSO', answer: 'LOSS', circles: [1, 2] },
            { jumble: 'DESN', answer: 'ENDS', circles: [0, 1] },
            { jumble: 'STLE', answer: 'LETS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TONES" }
    }
  },
  {
    id: 855,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'THCA', answer: 'CHAT', circles: [0, 2] },
            { jumble: 'NWRO', answer: 'WORN', circles: [1, 2] },
            { jumble: 'OGDL', answer: 'GOLD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CARGO" }
    }
  },
  {
    id: 856,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'WOTN', answer: 'TOWN', circles: [0, 1] },
            { jumble: 'STSE', answer: 'SETS', circles: [0, 2] },
            { jumble: 'ECMI', answer: 'MICE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SCOTT" }
    }
  },
  {
    id: 857,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'ESFL', answer: 'SELF', circles: [0, 2] },
            { jumble: 'DNKI', answer: 'KIND', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SILK" }
    }
  },
  {
    id: 858,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'HNTE', answer: 'THEN', circles: [0, 1] },
            { jumble: 'WDAR', answer: 'WARD', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HART" }
    }
  },
  {
    id: 859,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'OLDI', answer: 'IDOL', circles: [0, 2] },
            { jumble: 'OHJN', answer: 'JOHN', circles: [0, 3] },
            { jumble: 'PRTA', answer: 'PART', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JOINT" }
    }
  },
  {
    id: 860,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'EYDE', answer: 'EYED', circles: [0, 2] },
            { jumble: 'SLEF', answer: 'SELF', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FEEL" }
    }
  },
  {
    id: 861,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'WNEI', answer: 'WINE', circles: [1, 2] },
            { jumble: 'PTTH', answer: 'HTTP', circles: [0, 1] },
            { jumble: 'SUYG', answer: 'GUYS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NIGHT" }
    }
  },
  {
    id: 862,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'RTOP', answer: 'PROT', circles: [0, 1] },
            { jumble: 'YPOC', answer: 'COPY', circles: [1, 3] },
            { jumble: 'UXNI', answer: 'UNIX', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PROXY" }
    }
  },
  {
    id: 863,
    countryId: 'tanzania',
    countryName: 'Tanzania',
    puzzle: {
        jumbles: [
            { jumble: 'APKR', answer: 'PARK', circles: [0, 2] },
            { jumble: 'ORCE', answer: 'CORE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORP" }
    }
  },
  {
    id: 864,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'REOS', answer: 'ROSE', circles: [2, 3] },
            { jumble: 'ECDO', answer: 'CODE', circles: [2, 3] },
            { jumble: 'KAPE', answer: 'PEAK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPEED" }
    }
  },
  {
    id: 865,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'APET', answer: 'TAPE', circles: [0, 3] },
            { jumble: 'IPCL', answer: 'CLIP', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CITE" }
    }
  },
  {
    id: 866,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'TEKR', answer: 'TREK', circles: [0, 2] },
            { jumble: 'TEIS', answer: 'TIES', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEST" }
    }
  },
  {
    id: 867,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'RSTE', answer: 'REST', circles: [0, 1] },
            { jumble: 'NEVE', answer: 'EVEN', circles: [0, 3] },
            { jumble: 'LILW', answer: 'WILL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RENEW" }
    }
  },
  {
    id: 868,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'ATPR', answer: 'TRAP', circles: [0, 3] },
            { jumble: 'IEST', answer: 'SITE', circles: [0, 3] },
            { jumble: 'LFLU', answer: 'FULL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SETUP" }
    }
  },
  {
    id: 869,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'NTUS', answer: 'NUTS', circles: [2, 3] },
            { jumble: 'PEGA', answer: 'PAGE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GETS" }
    }
  },
  {
    id: 870,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'LEOC', answer: 'COLE', circles: [2, 3] },
            { jumble: 'LUFX', answer: 'FLUX', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FUEL" }
    }
  },
  {
    id: 871,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'SEAE', answer: 'EASE', circles: [0, 2] },
            { jumble: 'NJOH', answer: 'JOHN', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JOSE" }
    }
  },
  {
    id: 872,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'NRAI', answer: 'IRAN', circles: [0, 2] },
            { jumble: 'NNEA', answer: 'ANNE', circles: [0, 1] },
            { jumble: 'KDIS', answer: 'DISK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ASIAN" }
    }
  },
  {
    id: 873,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'XLEF', answer: 'FLEX', circles: [1, 2] },
            { jumble: 'KEIM', answer: 'MIKE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MILE" }
    }
  },
  {
    id: 874,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'TRNE', answer: 'RENT', circles: [1, 2] },
            { jumble: 'ETIS', answer: 'SITE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SENT" }
    }
  },
  {
    id: 875,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'EDLA', answer: 'DEAL', circles: [1, 2] },
            { jumble: 'MFLI', answer: 'FILM', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MALE" }
    }
  },
  {
    id: 876,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'EOND', answer: 'NODE', circles: [0, 3] },
            { jumble: 'HTBE', answer: 'BETH', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEEN" }
    }
  },
  {
    id: 877,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'IDSA', answer: 'SAID', circles: [0, 1] },
            { jumble: 'ERBE', answer: 'BEER', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BARS" }
    }
  },
  {
    id: 878,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'IQRA', answer: 'IRAQ', circles: [0, 3] },
            { jumble: 'ORCK', answer: 'ROCK', circles: [2, 3] },
            { jumble: 'URSN', answer: 'RUNS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUICK" }
    }
  },
  {
    id: 879,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'ECRW', answer: 'CREW', circles: [0, 2] },
            { jumble: 'ENAL', answer: 'LANE', circles: [0, 3] },
            { jumble: 'AISX', answer: 'AXIS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EXCEL" }
    }
  },
  {
    id: 880,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'AEHR', answer: 'HEAR', circles: [1, 2] },
            { jumble: 'TFOS', answer: 'SOFT', circles: [0, 3] },
            { jumble: 'HLAF', answer: 'HALF', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STEAL" }
    }
  },
  {
    id: 881,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'GWAE', answer: 'WAGE', circles: [1, 3] },
            { jumble: 'USBY', answer: 'BUSY', circles: [0, 2] },
            { jumble: 'KEBI', answer: 'BIKE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BABES" }
    }
  },
  {
    id: 882,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'RYGA', answer: 'GARY', circles: [0, 2] },
            { jumble: 'WSEN', answer: 'NEWS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GREW" }
    }
  },
  {
    id: 883,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'HOTS', answer: 'HOST', circles: [1, 2] },
            { jumble: 'PTOS', answer: 'SPOT', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STOP" }
    }
  },
  {
    id: 884,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'RECI', answer: 'ERIC', circles: [0, 1] },
            { jumble: 'LCYA', answer: 'CLAY', circles: [1, 2] },
            { jumble: 'MEAD', answer: 'DAME', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "REALM" }
    }
  },
  {
    id: 885,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'HNCI', answer: 'INCH', circles: [0, 1] },
            { jumble: 'LGBO', answer: 'BLOG', circles: [1, 3] },
            { jumble: 'OYSN', answer: 'SONY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LYING" }
    }
  },
  {
    id: 886,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'KSIT', answer: 'KITS', circles: [1, 2] },
            { jumble: 'RDEW', answer: 'DREW', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIRT" }
    }
  },
  {
    id: 887,
    countryId: 'sweden',
    countryName: 'Sweden',
    puzzle: {
        jumbles: [
            { jumble: 'SKIL', answer: 'SILK', circles: [0, 1] },
            { jumble: 'NTAK', answer: 'TANK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KITS" }
    }
  },
  {
    id: 888,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'WASL', answer: 'LAWS', circles: [0, 1] },
            { jumble: 'SZEI', answer: 'SIZE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEAL" }
    }
  },
  {
    id: 889,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'MODL', answer: 'MOLD', circles: [2, 3] },
            { jumble: 'IVLE', answer: 'LIVE', circles: [0, 1] },
            { jumble: 'HRAI', answer: 'HAIR', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRILL" }
    }
  },
  {
    id: 890,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'CTUS', answer: 'CUTS', circles: [2, 3] },
            { jumble: 'FODO', answer: 'FOOD', circles: [1, 2] },
            { jumble: 'LHLI', answer: 'HILL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOOT" }
    }
  },
  {
    id: 891,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'WORS', answer: 'ROWS', circles: [0, 1] },
            { jumble: 'LPOL', answer: 'POLL', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROLL" }
    }
  },
  {
    id: 892,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'NLAO', answer: 'LOAN', circles: [0, 2] },
            { jumble: 'STIB', answer: 'BITS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LABS" }
    }
  },
  {
    id: 893,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'CTHA', answer: 'CHAT', circles: [1, 2] },
            { jumble: 'MAOS', answer: 'SOMA', circles: [0, 2] },
            { jumble: 'EREL', answer: 'REEL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MARSH" }
    }
  },
  {
    id: 894,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'SWRA', answer: 'WARS', circles: [0, 3] },
            { jumble: 'NAJO', answer: 'JOAN', circles: [1, 3] },
            { jumble: 'EHAR', answer: 'HEAR', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOWN" }
    }
  },
  {
    id: 895,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'SLAO', answer: 'LAOS', circles: [0, 1] },
            { jumble: 'AEBR', answer: 'BEAR', circles: [1, 3] },
            { jumble: 'RTPA', answer: 'TRAP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LATER" }
    }
  },
  {
    id: 896,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'IVDO', answer: 'VOID', circles: [1, 2] },
            { jumble: 'NOOM', answer: 'MOON', circles: [1, 3] },
            { jumble: 'INFD', answer: 'FIND', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ONION" }
    }
  },
  {
    id: 897,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'IVSA', answer: 'VISA', circles: [0, 1] },
            { jumble: 'IDSB', answer: 'BIDS', circles: [1, 3] },
            { jumble: 'EHAT', answer: 'HATE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VISIT" }
    }
  },
  {
    id: 898,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'SNAA', answer: 'NASA', circles: [1, 2] },
            { jumble: 'EPGA', answer: 'PAGE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GAPS" }
    }
  },
  {
    id: 899,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'KAME', answer: 'MAKE', circles: [1, 2] },
            { jumble: 'EHCO', answer: 'ECHO', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HACK" }
    }
  },
  {
    id: 900,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'RBUN', answer: 'BURN', circles: [1, 2] },
            { jumble: 'TKEA', answer: 'TAKE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KURT" }
    }
  },
  {
    id: 901,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'GWLO', answer: 'GLOW', circles: [1, 2] },
            { jumble: 'LDUA', answer: 'DUAL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOUD" }
    }
  },
  {
    id: 902,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'SBRA', answer: 'BARS', circles: [1, 2] },
            { jumble: 'DHSI', answer: 'DISH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HAIR" }
    }
  },
  {
    id: 903,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'UEFL', answer: 'FUEL', circles: [1, 3] },
            { jumble: 'RKCA', answer: 'RACK', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LUCK" }
    }
  },
  {
    id: 904,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'HTIW', answer: 'WITH', circles: [2, 3] },
            { jumble: 'ETMA', answer: 'MEAT', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HATE" }
    }
  },
  {
    id: 905,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'EKIM', answer: 'MIKE', circles: [1, 2] },
            { jumble: 'SSLO', answer: 'LOSS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SILK" }
    }
  },
  {
    id: 906,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'ELAR', answer: 'REAL', circles: [0, 1] },
            { jumble: 'RIOC', answer: 'RICO', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ERIC" }
    }
  },
  {
    id: 907,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'LTAE', answer: 'LATE', circles: [1, 3] },
            { jumble: 'BSAR', answer: 'BARS', circles: [2, 3] },
            { jumble: 'VANY', answer: 'NAVY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAVER" }
    }
  },
  {
    id: 908,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'LLAB', answer: 'BALL', circles: [0, 1] },
            { jumble: 'GIAN', answer: 'GAIN', circles: [2, 3] },
            { jumble: 'ASLE', answer: 'SEAL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BASIN" }
    }
  },
  {
    id: 909,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'AKWE', answer: 'WEAK', circles: [1, 2] },
            { jumble: 'OBJS', answer: 'JOBS', circles: [0, 3] },
            { jumble: 'NEMA', answer: 'NAME', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JAMES" }
    }
  },
  {
    id: 910,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'LDAN', answer: 'LAND', circles: [2, 3] },
            { jumble: 'EEPK', answer: 'KEEP', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDEN" }
    }
  },
  {
    id: 911,
    countryId: 'norway',
    countryName: 'Norway',
    puzzle: {
        jumbles: [
            { jumble: 'DGLA', answer: 'GLAD', circles: [1, 2] },
            { jumble: 'SOEL', answer: 'LOSE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LAOS" }
    }
  },
  {
    id: 912,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'VEOR', answer: 'OVER', circles: [2, 3] },
            { jumble: 'IDRA', answer: 'RAID', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RIDE" }
    }
  },
  {
    id: 913,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'ROZE', answer: 'ZERO', circles: [2, 3] },
            { jumble: 'IIMN', answer: 'MINI', circles: [1, 2] },
            { jumble: 'ASEB', answer: 'BASE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROBIN" }
    }
  },
  {
    id: 914,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'AFER', answer: 'FEAR', circles: [1, 2] },
            { jumble: 'DIOV', answer: 'VOID', circles: [0, 2] },
            { jumble: 'ESSL', answer: 'LESS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALIVE" }
    }
  },
  {
    id: 915,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'ENGE', answer: 'GENE', circles: [1, 2] },
            { jumble: 'ZJZA', answer: 'JAZZ', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JANE" }
    }
  },
  {
    id: 916,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'REGA', answer: 'RAGE', circles: [2, 3] },
            { jumble: 'STWE', answer: 'WEST', circles: [1, 2] },
            { jumble: 'SHDI', answer: 'DISH', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDGES" }
    }
  },
  {
    id: 917,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'ONNE', answer: 'NONE', circles: [0, 3] },
            { jumble: 'EYRL', answer: 'RELY', circles: [0, 1] },
            { jumble: 'YVAN', answer: 'NAVY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NERVE" }
    }
  },
  {
    id: 918,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'OLOB', answer: 'BOOL', circles: [0, 3] },
            { jumble: 'TAHM', answer: 'MATH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLAH" }
    }
  },
  {
    id: 919,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'KOWR', answer: 'WORK', circles: [2, 3] },
            { jumble: 'SWNI', answer: 'WINS', circles: [1, 3] },
            { jumble: 'LLIT', answer: 'TILL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SKIRT" }
    }
  },
  {
    id: 920,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'ERAR', answer: 'REAR', circles: [0, 2] },
            { jumble: 'PQAI', answer: 'IPAQ', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IRAQ" }
    }
  },
  {
    id: 921,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'EBKI', answer: 'BIKE', circles: [1, 3] },
            { jumble: 'SDDO', answer: 'ODDS', circles: [1, 3] },
            { jumble: 'QIZU', answer: 'QUIZ', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SIZED" }
    }
  },
  {
    id: 922,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'ESDN', answer: 'ENDS', circles: [2, 3] },
            { jumble: 'LLTI', answer: 'TILL', circles: [1, 2] },
            { jumble: 'OHLY', answer: 'HOLY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOLID" }
    }
  },
  {
    id: 923,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'LKIS', answer: 'SILK', circles: [0, 1] },
            { jumble: 'GANB', answer: 'BANG', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ISBN" }
    }
  },
  {
    id: 924,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'FLIE', answer: 'LIFE', circles: [1, 3] },
            { jumble: 'HEYT', answer: 'THEY', circles: [0, 1] },
            { jumble: 'EAKW', answer: 'WEAK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHITE" }
    }
  },
  {
    id: 925,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'PETS', answer: 'STEP', circles: [0, 1] },
            { jumble: 'PGJE', answer: 'JPEG', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JETS" }
    }
  },
  {
    id: 926,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'IERT', answer: 'TIER', circles: [0, 2] },
            { jumble: 'HCMU', answer: 'MUCH', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THEM" }
    }
  },
  {
    id: 927,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'MOCE', answer: 'COME', circles: [0, 1] },
            { jumble: 'EDNO', answer: 'NODE', circles: [2, 3] },
            { jumble: 'TACR', answer: 'CART', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DECOR" }
    }
  },
  {
    id: 928,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'YURO', answer: 'YOUR', circles: [1, 2] },
            { jumble: 'DREF', answer: 'FRED', circles: [0, 1] },
            { jumble: 'LEOC', answer: 'COLE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FLOUR" }
    }
  },
  {
    id: 929,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'KEES', answer: 'SEEK', circles: [0, 1] },
            { jumble: 'NMOA', answer: 'OMAN', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MENS" }
    }
  },
  {
    id: 930,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'LASO', answer: 'ALSO', circles: [0, 1] },
            { jumble: 'TLFI', answer: 'LIFT', circles: [2, 3] },
            { jumble: 'DUNF', answer: 'FUND', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FAULT" }
    }
  },
  {
    id: 931,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'SEOL', answer: 'LOSE', circles: [1, 2] },
            { jumble: 'ATKN', answer: 'TANK', circles: [0, 2] },
            { jumble: 'CEWR', answer: 'CREW', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CONST" }
    }
  },
  {
    id: 932,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'SFAE', answer: 'SAFE', circles: [2, 3] },
            { jumble: 'VDXI', answer: 'DIVX', circles: [0, 1] },
            { jumble: 'IVDX', answer: 'DIVX', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIXED" }
    }
  },
  {
    id: 933,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'ARCD', answer: 'CARD', circles: [0, 3] },
            { jumble: 'PEHL', answer: 'HELP', circles: [0, 2] },
            { jumble: 'HSTI', answer: 'THIS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHILD" }
    }
  },
  {
    id: 934,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'ACBK', answer: 'BACK', circles: [2, 3] },
            { jumble: 'AWIT', answer: 'WAIT', circles: [2, 3] },
            { jumble: 'RDEW', answer: 'DREW', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRICK" }
    }
  },
  {
    id: 935,
    countryId: 'denmark',
    countryName: 'Denmark',
    puzzle: {
        jumbles: [
            { jumble: 'IWLL', answer: 'WILL', circles: [1, 2] },
            { jumble: 'EMAN', answer: 'NAME', circles: [2, 3] },
            { jumble: 'AFLG', answer: 'FLAG', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FILME" }
    }
  },
  {
    id: 936,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'NEKE', answer: 'KEEN', circles: [0, 3] },
            { jumble: 'OODG', answer: 'GOOD', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KONG" }
    }
  },
  {
    id: 937,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'EUMN', answer: 'MENU', circles: [2, 3] },
            { jumble: 'AKJC', answer: 'JACK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JUNK" }
    }
  },
  {
    id: 938,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'ETAL', answer: 'LATE', circles: [0, 3] },
            { jumble: 'VDHT', answer: 'HDTV', circles: [1, 3] },
            { jumble: 'IREK', answer: 'ERIK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEVIL" }
    }
  },
  {
    id: 939,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'SHUP', answer: 'PUSH', circles: [2, 3] },
            { jumble: 'OTSY', answer: 'TOYS', circles: [0, 1] },
            { jumble: 'SEDK', answer: 'DESK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOTS" }
    }
  },
  {
    id: 940,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'IMSL', answer: 'SLIM', circles: [1, 2] },
            { jumble: 'RPTA', answer: 'TRAP', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RAIL" }
    }
  },
  {
    id: 941,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'SIKT', answer: 'KITS', circles: [1, 3] },
            { jumble: 'DLOR', answer: 'LORD', circles: [2, 3] },
            { jumble: 'SEWN', answer: 'NEWS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RIDES" }
    }
  },
  {
    id: 942,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'ESEN', answer: 'SEEN', circles: [1, 3] },
            { jumble: 'NIAM', answer: 'MAIN', circles: [1, 2] },
            { jumble: 'THNI', answer: 'THIN', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANNIE" }
    }
  },
  {
    id: 943,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'TMNI', answer: 'MINT', circles: [1, 3] },
            { jumble: 'PSIK', answer: 'SKIP', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KITS" }
    }
  },
  {
    id: 944,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'TONI', answer: 'INTO', circles: [1, 3] },
            { jumble: 'OCDE', answer: 'CODE', circles: [0, 1] },
            { jumble: 'GOKN', answer: 'KONG', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CONGO" }
    }
  },
  {
    id: 945,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'AYNR', answer: 'RYAN', circles: [0, 2] },
            { jumble: 'WSLA', answer: 'LAWS', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SARA" }
    }
  },
  {
    id: 946,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'WARE', answer: 'WEAR', circles: [1, 2] },
            { jumble: 'EBAM', answer: 'BEAM', circles: [0, 3] },
            { jumble: 'OLYH', answer: 'HOLY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAYBE" }
    }
  },
  {
    id: 947,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'ACER', answer: 'CARE', circles: [1, 3] },
            { jumble: 'ELFE', answer: 'FEEL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEAF" }
    }
  },
  {
    id: 948,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'MRFO', answer: 'FORM', circles: [0, 3] },
            { jumble: 'EFSL', answer: 'SELF', circles: [0, 2] },
            { jumble: 'ASXI', answer: 'AXIS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FILMS" }
    }
  },
  {
    id: 949,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'LKIE', answer: 'LIKE', circles: [1, 3] },
            { jumble: 'DDVS', answer: 'DVDS', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIVE" }
    }
  },
  {
    id: 950,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'XUNI', answer: 'UNIX', circles: [1, 2] },
            { jumble: 'ESDB', answer: 'BEDS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BIND" }
    }
  },
  {
    id: 951,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'CMHU', answer: 'MUCH', circles: [2, 3] },
            { jumble: 'ESAK', answer: 'SAKE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HACK" }
    }
  },
  {
    id: 952,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'DRCA', answer: 'CARD', circles: [2, 3] },
            { jumble: 'VEIC', answer: 'VICE', circles: [1, 3] },
            { jumble: 'EWGA', answer: 'WAGE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WIRED" }
    }
  },
  {
    id: 953,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'ELAX', answer: 'ALEX', circles: [1, 2] },
            { jumble: 'NOHR', answer: 'HORN', circles: [1, 3] },
            { jumble: 'KCAL', answer: 'LACK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CLONE" }
    }
  },
  {
    id: 954,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'ARIL', answer: 'RAIL', circles: [1, 2] },
            { jumble: 'DAEL', answer: 'DEAL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIAL" }
    }
  },
  {
    id: 955,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'ORNB', answer: 'BORN', circles: [0, 1] },
            { jumble: 'DALG', answer: 'GLAD', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOLD" }
    }
  },
  {
    id: 956,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'HOSP', answer: 'SHOP', circles: [1, 2] },
            { jumble: 'PALN', answer: 'PLAN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HALO" }
    }
  },
  {
    id: 957,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'ISEM', answer: 'SEMI', circles: [1, 3] },
            { jumble: 'VNOE', answer: 'OVEN', circles: [0, 1] },
            { jumble: 'LILJ', answer: 'JILL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OLIVE" }
    }
  },
  {
    id: 958,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'GHON', answer: 'HONG', circles: [1, 3] },
            { jumble: 'SWLO', answer: 'SLOW', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GLOW" }
    }
  },
  {
    id: 959,
    countryId: 'finland',
    countryName: 'Finland',
    puzzle: {
        jumbles: [
            { jumble: 'INPG', answer: 'PING', circles: [0, 3] },
            { jumble: 'HRON', answer: 'HORN', circles: [0, 2] },
            { jumble: 'RTAP', answer: 'TRAP', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GRAPH" }
    }
  },
  {
    id: 960,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'SIHD', answer: 'DISH', circles: [1, 2] },
            { jumble: 'NOOS', answer: 'SOON', circles: [1, 3] },
            { jumble: 'TEHA', answer: 'HEAT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NOISE" }
    }
  },
  {
    id: 961,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'REED', answer: 'DEER', circles: [0, 1] },
            { jumble: 'NOLY', answer: 'ONLY', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DENY" }
    }
  },
  {
    id: 962,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'PATE', answer: 'TAPE', circles: [0, 1] },
            { jumble: 'KPEA', answer: 'PEAK', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAKE" }
    }
  },
  {
    id: 963,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'EANL', answer: 'LANE', circles: [0, 1] },
            { jumble: 'MCPO', answer: 'COMP', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LAMP" }
    }
  },
  {
    id: 964,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'OTEN', answer: 'TONE', circles: [0, 3] },
            { jumble: 'DEPE', answer: 'DEEP', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PETE" }
    }
  },
  {
    id: 965,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'AMEL', answer: 'MALE', circles: [1, 3] },
            { jumble: 'DITE', answer: 'TIDE', circles: [0, 2] },
            { jumble: 'SOED', answer: 'DOSE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DATED" }
    }
  },
  {
    id: 966,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'EIDT', answer: 'DIET', circles: [0, 2] },
            { jumble: 'CKJA', answer: 'JACK', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JADE" }
    }
  },
  {
    id: 967,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'SBAE', answer: 'BASE', circles: [1, 3] },
            { jumble: 'EMRT', answer: 'TERM', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEAM" }
    }
  },
  {
    id: 968,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'PNLA', answer: 'PLAN', circles: [2, 3] },
            { jumble: 'DYSA', answer: 'DAYS', circles: [0, 2] },
            { jumble: 'LAFH', answer: 'HALF', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HANDY" }
    }
  },
  {
    id: 969,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'AMRY', answer: 'MARY', circles: [0, 2] },
            { jumble: 'UBET', answer: 'TUBE', circles: [0, 1] },
            { jumble: 'OROM', answer: 'ROOM', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TUMOR" }
    }
  },
  {
    id: 970,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'CAPK', answer: 'PACK', circles: [1, 2] },
            { jumble: 'NLNY', answer: 'LYNN', circles: [1, 2] },
            { jumble: 'FLEA', answer: 'LEAF', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FANCY" }
    }
  },
  {
    id: 971,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'ADHN', answer: 'HAND', circles: [0, 2] },
            { jumble: 'ERNA', answer: 'NEAR', circles: [1, 3] },
            { jumble: 'COYP', answer: 'COPY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HENRY" }
    }
  },
  {
    id: 972,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'RFED', answer: 'FRED', circles: [0, 1] },
            { jumble: 'REGA', answer: 'GEAR', circles: [1, 3] },
            { jumble: 'YODB', answer: 'BODY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FERRY" }
    }
  },
  {
    id: 973,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'GARE', answer: 'GEAR', circles: [2, 3] },
            { jumble: 'DELA', answer: 'DEAL', circles: [0, 2] },
            { jumble: 'EAHR', answer: 'HEAR', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RADAR" }
    }
  },
  {
    id: 974,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'YHMT', answer: 'MYTH', circles: [1, 2] },
            { jumble: 'DOGU', answer: 'DOUG', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DUTY" }
    }
  },
  {
    id: 975,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'YABE', answer: 'EBAY', circles: [2, 3] },
            { jumble: 'BDVL', answer: 'BLVD', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LADY" }
    }
  },
  {
    id: 976,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'DSEK', answer: 'DESK', circles: [0, 1] },
            { jumble: 'SYRA', answer: 'RAYS', circles: [0, 2] },
            { jumble: 'ROKC', answer: 'CORK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRYER" }
    }
  },
  {
    id: 977,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'LELT', answer: 'TELL', circles: [0, 1] },
            { jumble: 'BOLI', answer: 'BIOL', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BITE" }
    }
  },
  {
    id: 978,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'DASI', answer: 'SAID', circles: [0, 1] },
            { jumble: 'HSTU', answer: 'SHUT', circles: [0, 3] },
            { jumble: 'RAEL', answer: 'EARL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STARS" }
    }
  },
  {
    id: 979,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'NILE', answer: 'NEIL', circles: [0, 1] },
            { jumble: 'HWNE', answer: 'WHEN', circles: [1, 2] },
            { jumble: 'PASC', answer: 'CAPS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HENCE" }
    }
  },
  {
    id: 980,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'FONI', answer: 'INFO', circles: [1, 2] },
            { jumble: 'TEON', answer: 'TONE', circles: [0, 1] },
            { jumble: 'ICOR', answer: 'RICO', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FRONT" }
    }
  },
  {
    id: 981,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'ESNE', answer: 'SEEN', circles: [0, 3] },
            { jumble: 'NASP', answer: 'SPAN', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SNAP" }
    }
  },
  {
    id: 982,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'AECP', answer: 'CAPE', circles: [1, 2] },
            { jumble: 'DKSE', answer: 'DESK', circles: [1, 2] },
            { jumble: 'OTPE', answer: 'POET', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PASTE" }
    }
  },
  {
    id: 983,
    countryId: 'netherlands',
    countryName: 'Netherlands',
    puzzle: {
        jumbles: [
            { jumble: 'OEPC', answer: 'COPE', circles: [1, 3] },
            { jumble: 'TMRE', answer: 'TERM', circles: [0, 2] },
            { jumble: 'NTEE', answer: 'TEEN', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TONER" }
    }
  },
  {
    id: 984,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'EETM', answer: 'MEET', circles: [1, 3] },
            { jumble: 'NAHC', answer: 'CHAN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CNET" }
    }
  },
  {
    id: 985,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'AJAV', answer: 'JAVA', circles: [1, 2] },
            { jumble: 'CRWE', answer: 'CREW', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WAVE" }
    }
  },
  {
    id: 986,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'ISFH', answer: 'FISH', circles: [1, 2] },
            { jumble: 'MALP', answer: 'LAMP', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SLIM" }
    }
  },
  {
    id: 987,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'ILTS', answer: 'LIST', circles: [2, 3] },
            { jumble: 'NSRU', answer: 'RUNS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NUTS" }
    }
  },
  {
    id: 988,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'STAC', answer: 'CAST', circles: [1, 2] },
            { jumble: 'GTOO', answer: 'GOTO', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAGS" }
    }
  },
  {
    id: 989,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'HILP', answer: 'PHIL', circles: [2, 3] },
            { jumble: 'FEEB', answer: 'BEEF', circles: [0, 1] },
            { jumble: 'LBSA', answer: 'LABS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BIBLE" }
    }
  },
  {
    id: 990,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'IADS', answer: 'AIDS', circles: [0, 3] },
            { jumble: 'KALT', answer: 'TALK', circles: [0, 2] },
            { jumble: 'EUSS', answer: 'USES', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TULSA" }
    }
  },
  {
    id: 991,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'PSOT', answer: 'STOP', circles: [0, 1] },
            { jumble: 'AIHT', answer: 'THAI', circles: [1, 3] },
            { jumble: 'FGLA', answer: 'FLAG', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SIGHT" }
    }
  },
  {
    id: 992,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'IALM', answer: 'MALI', circles: [1, 2] },
            { jumble: 'CNEO', answer: 'ONCE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COAL" }
    }
  },
  {
    id: 993,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'SMEO', answer: 'SOME', circles: [0, 3] },
            { jumble: 'CREA', answer: 'CARE', circles: [0, 1] },
            { jumble: 'CUEB', answer: 'CUBE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAUCE" }
    }
  },
  {
    id: 994,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'LIEV', answer: 'LIVE', circles: [0, 1] },
            { jumble: 'SEPC', answer: 'SPEC', circles: [1, 2] },
            { jumble: 'XIPR', answer: 'PRIX', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PIXEL" }
    }
  },
  {
    id: 995,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'MKAE', answer: 'MAKE', circles: [1, 3] },
            { jumble: 'LYAP', answer: 'PLAY', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "YALE" }
    }
  },
  {
    id: 996,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'DLEH', answer: 'HELD', circles: [2, 3] },
            { jumble: 'IDBS', answer: 'BIDS', circles: [0, 1] },
            { jumble: 'GLNU', answer: 'LUNG', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUILD" }
    }
  },
  {
    id: 997,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'RSOE', answer: 'ROSE', circles: [2, 3] },
            { jumble: 'ETPS', answer: 'PEST', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PEST" }
    }
  },
  {
    id: 998,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'UBET', answer: 'TUBE', circles: [0, 3] },
            { jumble: 'ALFT', answer: 'FLAT', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LATE" }
    }
  },
  {
    id: 999,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'LHAL', answer: 'HALL', circles: [0, 2] },
            { jumble: 'EILF', answer: 'FILE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HILL" }
    }
  },
  {
    id: 1000,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'ONRH', answer: 'HORN', circles: [1, 2] },
            { jumble: 'REEW', answer: 'WERE', circles: [1, 2] },
            { jumble: 'RSOE', answer: 'ROSE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ERROR" }
    }
  },
  {
    id: 1001,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'LECO', answer: 'COLE', circles: [0, 3] },
            { jumble: 'BBAE', answer: 'BABE', circles: [0, 1] },
            { jumble: 'HEAT', answer: 'HATE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEACH" }
    }
  },
  {
    id: 1002,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'AMEX', answer: 'EXAM', circles: [0, 3] },
            { jumble: 'LSWO', answer: 'LOWS', circles: [0, 1] },
            { jumble: 'NLIK', answer: 'LINK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEMON" }
    }
  },
  {
    id: 1003,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'ROZE', answer: 'ZERO', circles: [0, 1] },
            { jumble: 'IUMA', answer: 'MAUI', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MUZE" }
    }
  },
  {
    id: 1004,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'GCEA', answer: 'CAGE', circles: [0, 3] },
            { jumble: 'WLIL', answer: 'WILL', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CELL" }
    }
  },
  {
    id: 1005,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'AYSP', answer: 'PAYS', circles: [0, 1] },
            { jumble: 'LEIS', answer: 'ISLE', circles: [1, 3] },
            { jumble: 'SAWH', answer: 'WASH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHAPE" }
    }
  },
  {
    id: 1006,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'LLOD', answer: 'DOLL', circles: [1, 2] },
            { jumble: 'URPO', answer: 'POUR', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOOP" }
    }
  },
  {
    id: 1007,
    countryId: 'belgium',
    countryName: 'Belgium',
    puzzle: {
        jumbles: [
            { jumble: 'ELCO', answer: 'COLE', circles: [0, 1] },
            { jumble: 'TKRE', answer: 'TREK', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORK" }
    }
  },
  {
    id: 1008,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'RMEO', answer: 'MORE', circles: [1, 3] },
            { jumble: 'HNCA', answer: 'CHAN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ONCE" }
    }
  },
  {
    id: 1009,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'CIRK', answer: 'RICK', circles: [0, 2] },
            { jumble: 'TATS', answer: 'STAT', circles: [1, 2] },
            { jumble: 'TEHY', answer: 'THEY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRACY" }
    }
  },
  {
    id: 1010,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'YBAE', answer: 'EBAY', circles: [1, 2] },
            { jumble: 'PAAR', answer: 'PARA', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ARAB" }
    }
  },
  {
    id: 1011,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'CAKL', answer: 'LACK', circles: [0, 1] },
            { jumble: 'SRUF', answer: 'SURF', circles: [1, 3] },
            { jumble: 'HOWS', answer: 'SHOW', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AWFUL" }
    }
  },
  {
    id: 1012,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'TEER', answer: 'TREE', circles: [2, 3] },
            { jumble: 'ODPN', answer: 'POND', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEEP" }
    }
  },
  {
    id: 1013,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'EXNT', answer: 'NEXT', circles: [0, 3] },
            { jumble: 'SIFH', answer: 'FISH', circles: [1, 3] },
            { jumble: 'KNIC', answer: 'NICK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THINK" }
    }
  },
  {
    id: 1014,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'AAIS', answer: 'ASIA', circles: [0, 3] },
            { jumble: 'JVAA', answer: 'JAVA', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JAVA" }
    }
  },
  {
    id: 1015,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'EXTI', answer: 'EXIT', circles: [2, 3] },
            { jumble: 'LOBG', answer: 'BLOG', circles: [1, 3] },
            { jumble: 'HDIS', answer: 'DISH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LIGHT" }
    }
  },
  {
    id: 1016,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'ULPS', answer: 'PLUS', circles: [0, 3] },
            { jumble: 'KNAT', answer: 'TANK', circles: [1, 3] },
            { jumble: 'ARCS', answer: 'CARS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PACKS" }
    }
  },
  {
    id: 1017,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'ALWS', answer: 'LAWS', circles: [1, 3] },
            { jumble: 'IRHC', answer: 'RICH', circles: [0, 2] },
            { jumble: 'ADEG', answer: 'AGED', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RACES" }
    }
  },
  {
    id: 1018,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'YLON', answer: 'ONLY', circles: [0, 1] },
            { jumble: 'JYLU', answer: 'JULY', circles: [1, 3] },
            { jumble: 'TEAK', answer: 'TAKE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "YUKON" }
    }
  },
  {
    id: 1019,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'CRSA', answer: 'CARS', circles: [0, 1] },
            { jumble: 'REEH', answer: 'HERE', circles: [0, 2] },
            { jumble: 'MLLI', answer: 'MILL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHAIR" }
    }
  },
  {
    id: 1020,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'ROHN', answer: 'HORN', circles: [1, 2] },
            { jumble: 'DYUT', answer: 'DUTY', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "YOUR" }
    }
  },
  {
    id: 1021,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'TNEC', answer: 'CENT', circles: [1, 3] },
            { jumble: 'DSVD', answer: 'DVDS', circles: [0, 2] },
            { jumble: 'YRGA', answer: 'GRAY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEDDY" }
    }
  },
  {
    id: 1022,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'MOOR', answer: 'ROOM', circles: [1, 2] },
            { jumble: 'LALF', answer: 'FALL', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FOOL" }
    }
  },
  {
    id: 1023,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'REON', answer: 'RENO', circles: [0, 3] },
            { jumble: 'IPSC', answer: 'PICS', circles: [1, 2] },
            { jumble: 'OFRM', answer: 'FORM', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MICRO" }
    }
  },
  {
    id: 1024,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'ORUS', answer: 'OURS', circles: [0, 1] },
            { jumble: 'REEH', answer: 'HERE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOUR" }
    }
  },
  {
    id: 1025,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'OEPL', answer: 'POLE', circles: [1, 3] },
            { jumble: 'VRYA', answer: 'VARY', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OVER" }
    }
  },
  {
    id: 1026,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'GUDO', answer: 'DOUG', circles: [0, 1] },
            { jumble: 'OZOM', answer: 'ZOOM', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DOOM" }
    }
  },
  {
    id: 1027,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'ROSW', answer: 'ROWS', circles: [0, 1] },
            { jumble: 'PMAL', answer: 'PALM', circles: [0, 3] },
            { jumble: 'KROW', answer: 'WORK', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PROMO" }
    }
  },
  {
    id: 1028,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'NWHE', answer: 'WHEN', circles: [1, 2] },
            { jumble: 'ULSO', answer: 'SOUL', circles: [0, 3] },
            { jumble: 'FDRE', answer: 'FRED', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FLESH" }
    }
  },
  {
    id: 1029,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'RGEG', answer: 'GREG', circles: [1, 2] },
            { jumble: 'BSUY', answer: 'BUYS', circles: [1, 3] },
            { jumble: 'WNID', answer: 'WIND', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NURSE" }
    }
  },
  {
    id: 1030,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'OREM', answer: 'MORE', circles: [2, 3] },
            { jumble: 'IAWT', answer: 'WAIT', circles: [2, 3] },
            { jumble: 'STGE', answer: 'GETS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIGER" }
    }
  },
  {
    id: 1031,
    countryId: 'switzerland',
    countryName: 'Switzerland',
    puzzle: {
        jumbles: [
            { jumble: 'SOAM', answer: 'SOMA', circles: [2, 3] },
            { jumble: 'YTRA', answer: 'TRAY', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MART" }
    }
  },
  {
    id: 1032,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'PCRO', answer: 'CORP', circles: [0, 1] },
            { jumble: 'CLBU', answer: 'CLUB', circles: [0, 1] },
            { jumble: 'AKEP', answer: 'PEAK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CLOCK" }
    }
  },
  {
    id: 1033,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'KEAC', answer: 'CAKE', circles: [0, 3] },
            { jumble: 'ESMH', answer: 'MESH', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHEM" }
    }
  },
  {
    id: 1034,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'SUED', answer: 'USED', circles: [0, 1] },
            { jumble: 'GSLE', answer: 'LEGS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "USGS" }
    }
  },
  {
    id: 1035,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'ASPD', answer: 'PADS', circles: [1, 3] },
            { jumble: 'CTNE', answer: 'CNET', circles: [0, 2] },
            { jumble: 'RSOT', answer: 'SORT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ACRES" }
    }
  },
  {
    id: 1036,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'ATEK', answer: 'TAKE', circles: [1, 2] },
            { jumble: 'EDON', answer: 'DONE', circles: [0, 1] },
            { jumble: 'DSIK', answer: 'KIDS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KODAK" }
    }
  },
  {
    id: 1037,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'KKIC', answer: 'KICK', circles: [0, 1] },
            { jumble: 'DTSU', answer: 'DUST', circles: [0, 2] },
            { jumble: 'NCKI', answer: 'NICK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KINDS" }
    }
  },
  {
    id: 1038,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'OELN', answer: 'LEON', circles: [0, 1] },
            { jumble: 'DKES', answer: 'DESK', circles: [2, 3] },
            { jumble: 'WSIH', answer: 'WISH', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LIKES" }
    }
  },
  {
    id: 1039,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'CAEK', answer: 'CAKE', circles: [1, 3] },
            { jumble: 'PJUM', answer: 'JUMP', circles: [0, 2] },
            { jumble: 'IKST', answer: 'KITS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JAMES" }
    }
  },
  {
    id: 1040,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'KOYA', answer: 'OKAY', circles: [0, 2] },
            { jumble: 'OUSL', answer: 'SOUL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALSO" }
    }
  },
  {
    id: 1041,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'TEAL', answer: 'LATE', circles: [2, 3] },
            { jumble: 'IKSC', answer: 'SICK', circles: [1, 2] },
            { jumble: 'ILLW', answer: 'WILL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TWICE" }
    }
  },
  {
    id: 1042,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'SONE', answer: 'NOSE', circles: [0, 1] },
            { jumble: 'KEWA', answer: 'WEAK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KNOW" }
    }
  },
  {
    id: 1043,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'EUDS', answer: 'USED', circles: [0, 1] },
            { jumble: 'NYRA', answer: 'RYAN', circles: [1, 3] },
            { jumble: 'NEAJ', answer: 'JEAN', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SUNNY" }
    }
  },
  {
    id: 1044,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'TSAT', answer: 'STAT', circles: [0, 2] },
            { jumble: 'SYAP', answer: 'PAYS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PAYS" }
    }
  },
  {
    id: 1045,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'ATRC', answer: 'CART', circles: [1, 3] },
            { jumble: 'AMRH', answer: 'HARM', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MATH" }
    }
  },
  {
    id: 1046,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'IONT', answer: 'INTO', circles: [0, 1] },
            { jumble: 'DOWO', answer: 'WOOD', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WIND" }
    }
  },
  {
    id: 1047,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'LSOT', answer: 'LOTS', circles: [1, 2] },
            { jumble: 'BOIL', answer: 'BIOL', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOOT" }
    }
  },
  {
    id: 1048,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'NBOE', answer: 'BONE', circles: [1, 2] },
            { jumble: 'RADW', answer: 'WARD', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WORN" }
    }
  },
  {
    id: 1049,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'SFAT', answer: 'FAST', circles: [1, 2] },
            { jumble: 'EPJG', answer: 'JPEG', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AGES" }
    }
  },
  {
    id: 1050,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'CIHP', answer: 'CHIP', circles: [2, 3] },
            { jumble: 'ELLD', answer: 'DELL', circles: [2, 3] },
            { jumble: 'SATT', answer: 'STAT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PILLS" }
    }
  },
  {
    id: 1051,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'EABS', answer: 'BASE', circles: [0, 2] },
            { jumble: 'TSEI', answer: 'TIES', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BITS" }
    }
  },
  {
    id: 1052,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'IDWN', answer: 'WIND', circles: [1, 2] },
            { jumble: 'RGFO', answer: 'FROG', circles: [1, 3] },
            { jumble: 'KEES', answer: 'SEEK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RINGS" }
    }
  },
  {
    id: 1053,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'OTOF', answer: 'FOOT', circles: [1, 2] },
            { jumble: 'UETN', answer: 'TUNE', circles: [2, 3] },
            { jumble: 'UBZZ', answer: 'BUZZ', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OZONE" }
    }
  },
  {
    id: 1054,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'ICEV', answer: 'VICE', circles: [1, 2] },
            { jumble: 'LANA', answer: 'ALAN', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INCL" }
    }
  },
  {
    id: 1055,
    countryId: 'austria',
    countryName: 'Austria',
    puzzle: {
        jumbles: [
            { jumble: 'ARFI', answer: 'FAIR', circles: [1, 3] },
            { jumble: 'SAEC', answer: 'CASE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RACE" }
    }
  },
  {
    id: 1056,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'SACT', answer: 'CATS', circles: [2, 3] },
            { jumble: 'DBSE', answer: 'BEDS', circles: [0, 1] },
            { jumble: 'UHHG', answer: 'HUGH', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TUBES" }
    }
  },
  {
    id: 1057,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'IXPR', answer: 'PRIX', circles: [1, 2] },
            { jumble: 'DINF', answer: 'FIND', circles: [2, 3] },
            { jumble: 'IKPC', answer: 'PICK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRINK" }
    }
  },
  {
    id: 1058,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'BOMO', answer: 'BOOM', circles: [1, 3] },
            { jumble: 'MCMO', answer: 'COMM', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COMM" }
    }
  },
  {
    id: 1059,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'RLAO', answer: 'ORAL', circles: [1, 2] },
            { jumble: 'NMTI', answer: 'MINT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MRNA" }
    }
  },
  {
    id: 1060,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'STOF', answer: 'SOFT', circles: [1, 2] },
            { jumble: 'ROMO', answer: 'ROOM', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FORM" }
    }
  },
  {
    id: 1061,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'CSTA', answer: 'CATS', circles: [0, 1] },
            { jumble: 'RUBN', answer: 'BURN', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CARB" }
    }
  },
  {
    id: 1062,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'ICEM', answer: 'MICE', circles: [0, 3] },
            { jumble: 'EMOD', answer: 'DEMO', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEMO" }
    }
  },
  {
    id: 1063,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'SPIK', answer: 'SKIP', circles: [0, 2] },
            { jumble: 'EBUL', answer: 'BLUE', circles: [0, 1] },
            { jumble: 'YLCU', answer: 'LUCY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BILLS" }
    }
  },
  {
    id: 1064,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'TOSF', answer: 'SOFT', circles: [1, 3] },
            { jumble: 'SYOB', answer: 'BOYS', circles: [0, 1] },
            { jumble: 'NADH', answer: 'HAND', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOOTH" }
    }
  },
  {
    id: 1065,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'RAOD', answer: 'ROAD', circles: [0, 2] },
            { jumble: 'ASPW', answer: 'SWAP', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WRAP" }
    }
  },
  {
    id: 1066,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'GVEA', answer: 'GAVE', circles: [0, 1] },
            { jumble: 'YRNA', answer: 'RYAN', circles: [0, 1] },
            { jumble: 'PDNO', answer: 'POND', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANGRY" }
    }
  },
  {
    id: 1067,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'OTPS', answer: 'POST', circles: [0, 1] },
            { jumble: 'EALS', answer: 'SALE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PASO" }
    }
  },
  {
    id: 1068,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'GELS', answer: 'LEGS', circles: [0, 1] },
            { jumble: 'ICKK', answer: 'KICK', circles: [0, 1] },
            { jumble: 'SIRK', answer: 'RISK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LIKES" }
    }
  },
  {
    id: 1069,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'NODE', answer: 'DONE', circles: [1, 3] },
            { jumble: 'ACTS', answer: 'CAST', circles: [0, 2] },
            { jumble: 'SIAM', answer: 'AIMS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COMES" }
    }
  },
  {
    id: 1070,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'HETY', answer: 'THEY', circles: [0, 2] },
            { jumble: 'NESA', answer: 'SEAN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SENT" }
    }
  },
  {
    id: 1071,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'MREO', answer: 'MORE', circles: [0, 2] },
            { jumble: 'ACRS', answer: 'CARS', circles: [1, 3] },
            { jumble: 'EKEP', answer: 'KEEP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MARKS" }
    }
  },
  {
    id: 1072,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'HSWA', answer: 'WASH', circles: [0, 2] },
            { jumble: 'OAGY', answer: 'YOGA', circles: [1, 2] },
            { jumble: 'BASR', answer: 'BARS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GROWS" }
    }
  },
  {
    id: 1073,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'TSAK', answer: 'TASK', circles: [1, 2] },
            { jumble: 'CEOH', answer: 'ECHO', circles: [0, 2] },
            { jumble: 'NIMI', answer: 'MINI', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHAME" }
    }
  },
  {
    id: 1074,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'PAML', answer: 'PALM', circles: [1, 2] },
            { jumble: 'SSIK', answer: 'KISS', circles: [0, 2] },
            { jumble: 'DWOO', answer: 'WOOD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WALKS" }
    }
  },
  {
    id: 1075,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'EAVS', answer: 'SAVE', circles: [0, 1] },
            { jumble: 'YTSO', answer: 'TOYS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAYS" }
    }
  },
  {
    id: 1076,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'OEVL', answer: 'LOVE', circles: [0, 3] },
            { jumble: 'DSVD', answer: 'DVDS', circles: [0, 3] },
            { jumble: 'DRAO', answer: 'ROAD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEADS" }
    }
  },
  {
    id: 1077,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'SPIL', answer: 'SLIP', circles: [1, 3] },
            { jumble: 'FORO', answer: 'ROOF', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POOL" }
    }
  },
  {
    id: 1078,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'PUSS', answer: 'USPS', circles: [1, 3] },
            { jumble: 'GRYE', answer: 'GREY', circles: [2, 3] },
            { jumble: 'YAMN', answer: 'MANY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ESSAY" }
    }
  },
  {
    id: 1079,
    countryId: 'greece',
    countryName: 'Greece',
    puzzle: {
        jumbles: [
            { jumble: 'RDEI', answer: 'RIDE', circles: [0, 3] },
            { jumble: 'HGNO', answer: 'HONG', circles: [1, 3] },
            { jumble: 'EOVM', answer: 'MOVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GROVE" }
    }
  },
  {
    id: 1080,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'CEAR', answer: 'ACER', circles: [0, 2] },
            { jumble: 'EHSD', answer: 'SHED', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HEAD" }
    }
  },
  {
    id: 1081,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'NTIM', answer: 'MINT', circles: [1, 2] },
            { jumble: 'SSAB', answer: 'BASS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ISSN" }
    }
  },
  {
    id: 1082,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'TLES', answer: 'LETS', circles: [1, 2] },
            { jumble: 'OINL', answer: 'LION', circles: [2, 3] },
            { jumble: 'MSEI', answer: 'MSIE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STONE" }
    }
  },
  {
    id: 1083,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'NEOC', answer: 'ONCE', circles: [0, 1] },
            { jumble: 'KTEA', answer: 'TAKE', circles: [0, 3] },
            { jumble: 'ODPR', answer: 'DROP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NOTED" }
    }
  },
  {
    id: 1084,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'GASR', answer: 'GRAS', circles: [2, 3] },
            { jumble: 'DNAS', answer: 'DANS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DANS" }
    }
  },
  {
    id: 1085,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'ANCA', answer: 'NCAA', circles: [0, 2] },
            { jumble: 'NDWI', answer: 'WIND', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DAWN" }
    }
  },
  {
    id: 1086,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'NEOD', answer: 'NODE', circles: [0, 2] },
            { jumble: 'ILAD', answer: 'DIAL', circles: [1, 2] },
            { jumble: 'SSAP', answer: 'PASS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIANA" }
    }
  },
  {
    id: 1087,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'APKE', answer: 'PEAK', circles: [0, 3] },
            { jumble: 'OERN', answer: 'RENO', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PORK" }
    }
  },
  {
    id: 1088,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'IEDT', answer: 'DIET', circles: [1, 3] },
            { jumble: 'SROT', answer: 'SORT', circles: [0, 2] },
            { jumble: 'THUR', answer: 'THRU', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHIRT" }
    }
  },
  {
    id: 1089,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'LCOK', answer: 'LOCK', circles: [0, 1] },
            { jumble: 'TROU', answer: 'TOUR', circles: [1, 3] },
            { jumble: 'DERF', answer: 'FRED', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FLOOR" }
    }
  },
  {
    id: 1090,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'MIET', answer: 'ITEM', circles: [2, 3] },
            { jumble: 'RLOA', answer: 'ORAL', circles: [1, 2] },
            { jumble: 'JFFE', answer: 'JEFF', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FRAME" }
    }
  },
  {
    id: 1091,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'SYBO', answer: 'BOYS', circles: [0, 1] },
            { jumble: 'ANLG', answer: 'LANG', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLOG" }
    }
  },
  {
    id: 1092,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'NIRA', answer: 'RAIN', circles: [1, 2] },
            { jumble: 'STRA', answer: 'ARTS', circles: [2, 3] },
            { jumble: 'WEVI', answer: 'VIEW', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VISTA" }
    }
  },
  {
    id: 1093,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'LOST', answer: 'LOTS', circles: [0, 3] },
            { jumble: 'FLIE', answer: 'LIFE', circles: [0, 1] },
            { jumble: 'KBLU', answer: 'BULK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BILLS" }
    }
  },
  {
    id: 1094,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'RAES', answer: 'EARS', circles: [0, 2] },
            { jumble: 'MPUD', answer: 'DUMP', circles: [0, 1] },
            { jumble: 'LCIN', answer: 'INCL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRUDE" }
    }
  },
  {
    id: 1095,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'SEWN', answer: 'NEWS', circles: [1, 3] },
            { jumble: 'TEPY', answer: 'TYPE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PEST" }
    }
  },
  {
    id: 1096,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'OWOL', answer: 'WOOL', circles: [0, 1] },
            { jumble: 'DOAR', answer: 'ROAD', circles: [0, 3] },
            { jumble: 'ATCS', answer: 'CAST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CROWD" }
    }
  },
  {
    id: 1097,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'AREF', answer: 'FEAR', circles: [1, 2] },
            { jumble: 'EBRE', answer: 'BEER', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEAR" }
    }
  },
  {
    id: 1098,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'SCUH', answer: 'SUCH', circles: [2, 3] },
            { jumble: 'IWHT', answer: 'WITH', circles: [0, 1] },
            { jumble: 'GNHA', answer: 'HANG', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHICH" }
    }
  },
  {
    id: 1099,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'ORNE', answer: 'RENO', circles: [1, 3] },
            { jumble: 'EISL', answer: 'LIES', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOSE" }
    }
  },
  {
    id: 1100,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'HCRA', answer: 'CHAR', circles: [2, 3] },
            { jumble: 'MENI', answer: 'MINE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EARN" }
    }
  },
  {
    id: 1101,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'IRAP', answer: 'PAIR', circles: [0, 3] },
            { jumble: 'EMKA', answer: 'MAKE', circles: [2, 3] },
            { jumble: 'RODL', answer: 'LORD', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POKER" }
    }
  },
  {
    id: 1102,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'NPOD', answer: 'POND', circles: [1, 2] },
            { jumble: 'HCIR', answer: 'RICH', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORN" }
    }
  },
  {
    id: 1103,
    countryId: 'turkey',
    countryName: 'Turkey',
    puzzle: {
        jumbles: [
            { jumble: 'OWLO', answer: 'WOOL', circles: [1, 2] },
            { jumble: 'SBNI', answer: 'ISBN', circles: [1, 2] },
            { jumble: 'KESD', answer: 'DESK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOOKS" }
    }
  },
  {
    id: 1104,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'KEAL', answer: 'LAKE', circles: [0, 3] },
            { jumble: 'BLSA', answer: 'LABS', circles: [0, 3] },
            { jumble: 'HWSI', answer: 'WISH', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ELLIS" }
    }
  },
  {
    id: 1105,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'NHTI', answer: 'THIN', circles: [1, 2] },
            { jumble: 'ARAP', answer: 'PARA', circles: [1, 2] },
            { jumble: 'YNLN', answer: 'LYNN', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HAIRY" }
    }
  },
  {
    id: 1106,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'LILH', answer: 'HILL', circles: [1, 2] },
            { jumble: 'ARDC', answer: 'CARD', circles: [2, 3] },
            { jumble: 'STLI', answer: 'LIST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRILL" }
    }
  },
  {
    id: 1107,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'OTEP', answer: 'POET', circles: [1, 3] },
            { jumble: 'FEAR', answer: 'FARE', circles: [1, 2] },
            { jumble: 'SRIK', answer: 'RISK', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RATIO" }
    }
  },
  {
    id: 1108,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'NUGS', answer: 'GUNS', circles: [0, 1] },
            { jumble: 'AHDN', answer: 'HAND', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HUNG" }
    }
  },
  {
    id: 1109,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'AERN', answer: 'NEAR', circles: [0, 2] },
            { jumble: 'NAWT', answer: 'WANT', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANNA" }
    }
  },
  {
    id: 1110,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'AEVH', answer: 'HAVE', circles: [1, 3] },
            { jumble: 'ABBY', answer: 'BABY', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EBAY" }
    }
  },
  {
    id: 1111,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'OTFO', answer: 'FOOT', circles: [0, 1] },
            { jumble: 'REMT', answer: 'TERM', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FROM" }
    }
  },
  {
    id: 1112,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'RSET', answer: 'REST', circles: [0, 2] },
            { jumble: 'LDOS', answer: 'SOLD', circles: [0, 1] },
            { jumble: 'OHEC', answer: 'ECHO', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CROSS" }
    }
  },
  {
    id: 1113,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'DSBE', answer: 'BEDS', circles: [1, 2] },
            { jumble: 'AODL', answer: 'LOAD', circles: [0, 2] },
            { jumble: 'MAHT', answer: 'MATH', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MEDAL" }
    }
  },
  {
    id: 1114,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'RIAC', answer: 'RICA', circles: [0, 1] },
            { jumble: 'ETPD', answer: 'DEPT', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRIP" }
    }
  },
  {
    id: 1115,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'SSAN', answer: 'SANS', circles: [0, 2] },
            { jumble: 'RMEO', answer: 'ROME', circles: [1, 3] },
            { jumble: 'NAEJ', answer: 'JEAN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JONES" }
    }
  },
  {
    id: 1116,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'AETP', answer: 'TAPE', circles: [2, 3] },
            { jumble: 'HPYS', answer: 'PHYS', circles: [2, 3] },
            { jumble: 'AKDR', answer: 'DARK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SKYPE" }
    }
  },
  {
    id: 1117,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'SPUL', answer: 'PLUS', circles: [0, 2] },
            { jumble: 'CKIS', answer: 'SICK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CUPS" }
    }
  },
  {
    id: 1118,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'DUES', answer: 'USED', circles: [0, 2] },
            { jumble: 'BRAA', answer: 'ARAB', circles: [1, 3] },
            { jumble: 'HMUC', answer: 'MUCH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BRUCE" }
    }
  },
  {
    id: 1119,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'SNPI', answer: 'SPIN', circles: [0, 2] },
            { jumble: 'KINS', answer: 'SINK', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SKIN" }
    }
  },
  {
    id: 1120,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'KRAN', answer: 'RANK', circles: [0, 1] },
            { jumble: 'CDRA', answer: 'CARD', circles: [0, 2] },
            { jumble: 'YITC', answer: 'CITY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CARRY" }
    }
  },
  {
    id: 1121,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'LTIA', answer: 'TAIL', circles: [1, 2] },
            { jumble: 'YOLN', answer: 'ONLY', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NAIL" }
    }
  },
  {
    id: 1122,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'DASI', answer: 'SAID', circles: [0, 2] },
            { jumble: 'LTMH', answer: 'HTML', circles: [2, 3] },
            { jumble: 'ENSD', answer: 'SEND', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MILES" }
    }
  },
  {
    id: 1123,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'ERFD', answer: 'FRED', circles: [0, 1] },
            { jumble: 'ERMO', answer: 'MORE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FROM" }
    }
  },
  {
    id: 1124,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'SNAF', answer: 'FANS', circles: [1, 3] },
            { jumble: 'ADTE', answer: 'DATE', circles: [0, 3] },
            { jumble: 'RTIP', answer: 'TRIP', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IDEAS" }
    }
  },
  {
    id: 1125,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'KEAC', answer: 'CAKE', circles: [0, 3] },
            { jumble: 'GITF', answer: 'GIFT', circles: [1, 3] },
            { jumble: 'SDEU', answer: 'USED', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CITED" }
    }
  },
  {
    id: 1126,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'OGNS', answer: 'SONG', circles: [1, 2] },
            { jumble: 'YUJL', answer: 'JULY', circles: [1, 3] },
            { jumble: 'CAKL', answer: 'LACK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "YUKON" }
    }
  },
  {
    id: 1127,
    countryId: 'portugal',
    countryName: 'Portugal',
    puzzle: {
        jumbles: [
            { jumble: 'RHAI', answer: 'HAIR', circles: [0, 2] },
            { jumble: 'AEMG', answer: 'GAME', circles: [0, 2] },
            { jumble: 'ETHC', answer: 'TECH', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MIGHT" }
    }
  },
  {
    id: 1128,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'TEAB', answer: 'BETA', circles: [1, 3] },
            { jumble: 'KRWO', answer: 'WORK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WEAR" }
    }
  },
  {
    id: 1129,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'RHIA', answer: 'HAIR', circles: [1, 2] },
            { jumble: 'AQIP', answer: 'IPAQ', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IPAQ" }
    }
  },
  {
    id: 1130,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'SAXI', answer: 'AXIS', circles: [0, 3] },
            { jumble: 'MTHY', answer: 'MYTH', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STAY" }
    }
  },
  {
    id: 1131,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'RUSE', answer: 'SURE', circles: [0, 1] },
            { jumble: 'MSTU', answer: 'MUST', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MUST" }
    }
  },
  {
    id: 1132,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'SBOS', answer: 'BOSS', circles: [2, 3] },
            { jumble: 'OMPE', answer: 'POEM', circles: [2, 3] },
            { jumble: 'LEWL', answer: 'WELL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SEEMS" }
    }
  },
  {
    id: 1133,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'ESOG', answer: 'GOES', circles: [2, 3] },
            { jumble: 'ECAN', answer: 'ACNE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EASE" }
    }
  },
  {
    id: 1134,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'RDPO', answer: 'DROP', circles: [0, 2] },
            { jumble: 'NBEE', answer: 'BEEN', circles: [0, 1] },
            { jumble: 'XITE', answer: 'EXIT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOXED" }
    }
  },
  {
    id: 1135,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'LBTE', answer: 'BELT', circles: [1, 3] },
            { jumble: 'NDAB', answer: 'BAND', circles: [2, 3] },
            { jumble: 'OOZM', answer: 'ZOOM', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ZDNET" }
    }
  },
  {
    id: 1136,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'AKJE', answer: 'JAKE', circles: [0, 1] },
            { jumble: 'ZUBZ', answer: 'BUZZ', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JAZZ" }
    }
  },
  {
    id: 1137,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'EURS', answer: 'SURE', circles: [0, 2] },
            { jumble: 'SGAE', answer: 'AGES', circles: [0, 2] },
            { jumble: 'HNCI', answer: 'INCH', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RAISE" }
    }
  },
  {
    id: 1138,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'MNIS', answer: 'MINS', circles: [1, 2] },
            { jumble: 'HRCI', answer: 'RICH', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INCH" }
    }
  },
  {
    id: 1139,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'ZUIQ', answer: 'QUIZ', circles: [0, 1] },
            { jumble: 'BRAA', answer: 'ARAB', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AQUA" }
    }
  },
  {
    id: 1140,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'ONSC', answer: 'CONS', circles: [1, 2] },
            { jumble: 'EHDA', answer: 'HEAD', circles: [1, 2] },
            { jumble: 'LFOG', answer: 'GOLF', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALONE" }
    }
  },
  {
    id: 1141,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'CHTE', answer: 'TECH', circles: [0, 2] },
            { jumble: 'ATFS', answer: 'FAST', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FACT" }
    }
  },
  {
    id: 1142,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'ASFQ', answer: 'FAQS', circles: [1, 3] },
            { jumble: 'PASD', answer: 'PADS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PDAS" }
    }
  },
  {
    id: 1143,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'TWAH', answer: 'WHAT', circles: [2, 3] },
            { jumble: 'LSUP', answer: 'PLUS', circles: [1, 2] },
            { jumble: 'HLAF', answer: 'HALF', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FAULT" }
    }
  },
  {
    id: 1144,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'RSYA', answer: 'RAYS', circles: [0, 3] },
            { jumble: 'ONEN', answer: 'NEON', circles: [1, 2] },
            { jumble: 'BUYS', answer: 'BUSY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EUROS" }
    }
  },
  {
    id: 1145,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'OFTR', answer: 'FORT', circles: [1, 2] },
            { jumble: 'TERS', answer: 'REST', circles: [1, 3] },
            { jumble: 'THCA', answer: 'CHAT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OTHER" }
    }
  },
  {
    id: 1146,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'HITS', answer: 'THIS', circles: [1, 2] },
            { jumble: 'ETCN', answer: 'CENT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INCH" }
    }
  },
  {
    id: 1147,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'TAME', answer: 'MEAT', circles: [1, 2] },
            { jumble: 'DSTU', answer: 'DUST', circles: [0, 2] },
            { jumble: 'ECVI', answer: 'VICE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAVED" }
    }
  },
  {
    id: 1148,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'EPED', answer: 'DEEP', circles: [1, 2] },
            { jumble: 'ALSW', answer: 'LAWS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ELSE" }
    }
  },
  {
    id: 1149,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'DAIL', answer: 'DIAL', circles: [1, 3] },
            { jumble: 'SITH', answer: 'THIS', circles: [0, 3] },
            { jumble: 'EJST', answer: 'JETS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LISTS" }
    }
  },
  {
    id: 1150,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'OERZ', answer: 'ZERO', circles: [2, 3] },
            { jumble: 'DIOP', answer: 'IPOD', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DROP" }
    }
  },
  {
    id: 1151,
    countryId: 'ireland',
    countryName: 'Ireland',
    puzzle: {
        jumbles: [
            { jumble: 'GSLO', answer: 'LOGS', circles: [1, 2] },
            { jumble: 'SCUH', answer: 'SUCH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HUGO" }
    }
  },
  {
    id: 1152,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'ATEF', answer: 'FEAT', circles: [2, 3] },
            { jumble: 'SCHA', answer: 'CASH', circles: [0, 3] },
            { jumble: 'OLPO', answer: 'POLO', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PATCH" }
    }
  },
  {
    id: 1153,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'EWNK', answer: 'KNEW', circles: [0, 2] },
            { jumble: 'PGAE', answer: 'PAGE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KEEP" }
    }
  },
  {
    id: 1154,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'ORPO', answer: 'POOR', circles: [0, 3] },
            { jumble: 'LIAS', answer: 'LISA', circles: [2, 3] },
            { jumble: 'IEHR', answer: 'HIRE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHARP" }
    }
  },
  {
    id: 1155,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'LTEI', answer: 'LITE', circles: [2, 3] },
            { jumble: 'STAE', answer: 'SEAT', circles: [0, 2] },
            { jumble: 'PTSE', answer: 'SEPT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ASSET" }
    }
  },
  {
    id: 1156,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'PACE', answer: 'CAPE', circles: [0, 1] },
            { jumble: 'ERHB', answer: 'HERB', circles: [0, 2] },
            { jumble: 'MHET', answer: 'THEM', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MARCH" }
    }
  },
  {
    id: 1157,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'DSEE', answer: 'SEED', circles: [0, 1] },
            { jumble: 'EHMT', answer: 'THEM', circles: [0, 2] },
            { jumble: 'NOWD', answer: 'DOWN', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SWEET" }
    }
  },
  {
    id: 1158,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'OCER', answer: 'CORE', circles: [1, 2] },
            { jumble: 'APSD', answer: 'PADS', circles: [1, 2] },
            { jumble: 'SDEN', answer: 'ENDS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROADS" }
    }
  },
  {
    id: 1159,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'IFSH', answer: 'FISH', circles: [1, 3] },
            { jumble: 'KSED', answer: 'DESK', circles: [0, 1] },
            { jumble: 'ELSA', answer: 'SALE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DELHI" }
    }
  },
  {
    id: 1160,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'RAKM', answer: 'MARK', circles: [1, 2] },
            { jumble: 'EDHL', answer: 'HELD', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HARD" }
    }
  },
  {
    id: 1161,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'TOSL', answer: 'LOTS', circles: [1, 3] },
            { jumble: 'ROWD', answer: 'WORD', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROWS" }
    }
  },
  {
    id: 1162,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'WDOO', answer: 'WOOD', circles: [1, 2] },
            { jumble: 'MLCA', answer: 'CALM', circles: [0, 3] },
            { jumble: 'LUBE', answer: 'BLUE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COMBO" }
    }
  },
  {
    id: 1163,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'ASNC', answer: 'SCAN', circles: [2, 3] },
            { jumble: 'HHUG', answer: 'HUGH', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HANG" }
    }
  },
  {
    id: 1164,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'UORP', answer: 'POUR', circles: [1, 3] },
            { jumble: 'AKEC', answer: 'CAKE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORK" }
    }
  },
  {
    id: 1165,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'KCIR', answer: 'RICK', circles: [1, 2] },
            { jumble: 'UQZI', answer: 'QUIZ', circles: [0, 1] },
            { jumble: 'KAEP', answer: 'PEAK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUICK" }
    }
  },
  {
    id: 1166,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'LMAI', answer: 'MAIL', circles: [1, 3] },
            { jumble: 'LEBU', answer: 'BLUE', circles: [0, 3] },
            { jumble: 'OKCR', answer: 'CORK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLAKE" }
    }
  },
  {
    id: 1167,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'EVLI', answer: 'LIVE', circles: [1, 3] },
            { jumble: 'ROMF', answer: 'FORM', circles: [2, 3] },
            { jumble: 'VIDX', answer: 'DIVX', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "REMIX" }
    }
  },
  {
    id: 1168,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'LFIT', answer: 'LIFT', circles: [1, 3] },
            { jumble: 'ESYE', answer: 'EYES', circles: [0, 3] },
            { jumble: 'RECA', answer: 'RACE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIRES" }
    }
  },
  {
    id: 1169,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'SHJO', answer: 'JOSH', circles: [1, 2] },
            { jumble: 'PTEE', answer: 'PETE', circles: [0, 2] },
            { jumble: 'DDAS', answer: 'ADDS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POSTS" }
    }
  },
  {
    id: 1170,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'DAED', answer: 'DEAD', circles: [0, 1] },
            { jumble: 'AKCE', answer: 'CAKE', circles: [0, 2] },
            { jumble: 'SWIH', answer: 'WISH', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DICKE" }
    }
  },
  {
    id: 1171,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'DEON', answer: 'NODE', circles: [0, 2] },
            { jumble: 'SARM', answer: 'MARS', circles: [1, 2] },
            { jumble: 'YPOC', answer: 'COPY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RANDY" }
    }
  },
  {
    id: 1172,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'ERSO', answer: 'ROSE', circles: [0, 1] },
            { jumble: 'CNTE', answer: 'CNET', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORN" }
    }
  },
  {
    id: 1173,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'NOTI', answer: 'INTO', circles: [0, 2] },
            { jumble: 'ULJY', answer: 'JULY', circles: [1, 2] },
            { jumble: 'MADA', answer: 'ADAM', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MULTI" }
    }
  },
  {
    id: 1174,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'ONIJ', answer: 'JOIN', circles: [1, 2] },
            { jumble: 'ISMC', answer: 'MISC', circles: [2, 3] },
            { jumble: 'SADH', answer: 'DASH', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CASIO" }
    }
  },
  {
    id: 1175,
    countryId: 'newzealand',
    countryName: 'New Zealand',
    puzzle: {
        jumbles: [
            { jumble: 'NATI', answer: 'ANTI', circles: [2, 3] },
            { jumble: 'EDAM', answer: 'MADE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ITEM" }
    }
  },
  {
    id: 1176,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'SLES', answer: 'LESS', circles: [1, 2] },
            { jumble: 'MEDO', answer: 'MODE', circles: [0, 1] },
            { jumble: 'QITU', answer: 'QUIT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOUSE" }
    }
  },
  {
    id: 1177,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'RDHA', answer: 'HARD', circles: [0, 1] },
            { jumble: 'NSOS', answer: 'SONS', circles: [1, 2] },
            { jumble: 'EPDE', answer: 'DEEP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HONDA" }
    }
  },
  {
    id: 1178,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'EIFW', answer: 'WIFE', circles: [0, 1] },
            { jumble: 'EADM', answer: 'MADE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WIDE" }
    }
  },
  {
    id: 1179,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'IETL', answer: 'LITE', circles: [1, 2] },
            { jumble: 'RCPO', answer: 'CROP', circles: [0, 2] },
            { jumble: 'XECE', answer: 'EXEC', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOXIC" }
    }
  },
  {
    id: 1180,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'EADR', answer: 'READ', circles: [1, 2] },
            { jumble: 'TBOO', answer: 'BOOT', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEAT" }
    }
  },
  {
    id: 1181,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'NKET', answer: 'KENT', circles: [1, 3] },
            { jumble: 'GAER', answer: 'GEAR', circles: [0, 2] },
            { jumble: 'SBIN', answer: 'ISBN', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STAGE" }
    }
  },
  {
    id: 1182,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'NNLY', answer: 'LYNN', circles: [0, 1] },
            { jumble: 'LAEK', answer: 'LAKE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KYLE" }
    }
  },
  {
    id: 1183,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'TDAE', answer: 'DATE', circles: [2, 3] },
            { jumble: 'CHNI', answer: 'INCH', circles: [0, 3] },
            { jumble: 'EIWR', answer: 'WIRE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THEIR" }
    }
  },
  {
    id: 1184,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'NSDE', answer: 'ENDS', circles: [1, 2] },
            { jumble: 'RUFS', answer: 'SURF', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FUND" }
    }
  },
  {
    id: 1185,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'AMNE', answer: 'MEAN', circles: [2, 3] },
            { jumble: 'OAMN', answer: 'OMAN', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANNA" }
    }
  },
  {
    id: 1186,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'KBAN', answer: 'BANK', circles: [0, 2] },
            { jumble: 'FEDR', answer: 'FRED', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEND" }
    }
  },
  {
    id: 1187,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'ETAR', answer: 'RATE', circles: [0, 3] },
            { jumble: 'ISDA', answer: 'AIDS', circles: [2, 3] },
            { jumble: 'SSAN', answer: 'SANS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRESS" }
    }
  },
  {
    id: 1188,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'IKND', answer: 'KIND', circles: [1, 2] },
            { jumble: 'BNOR', answer: 'BORN', circles: [1, 2] },
            { jumble: 'CMAL', answer: 'CALM', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MINOR" }
    }
  },
  {
    id: 1189,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'LOWB', answer: 'BLOW', circles: [1, 2] },
            { jumble: 'OLTO', answer: 'TOOL', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOLL" }
    }
  },
  {
    id: 1190,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'RSTA', answer: 'ARTS', circles: [2, 3] },
            { jumble: 'BDNI', answer: 'BIND', circles: [1, 2] },
            { jumble: 'NJUE', answer: 'JUNE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "UNITS" }
    }
  },
  {
    id: 1191,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'SMAR', answer: 'ARMS', circles: [0, 1] },
            { jumble: 'YBUR', answer: 'RUBY', circles: [0, 3] },
            { jumble: 'AMCR', answer: 'MARC', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CARRY" }
    }
  },
  {
    id: 1192,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'SATT', answer: 'STAT', circles: [0, 2] },
            { jumble: 'NDAH', answer: 'HAND', circles: [2, 3] },
            { jumble: 'CKLA', answer: 'LACK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LANDS" }
    }
  },
  {
    id: 1193,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'IIFW', answer: 'WIFI', circles: [0, 1] },
            { jumble: 'ILEN', answer: 'LINE', circles: [0, 3] },
            { jumble: 'TSLO', answer: 'SLOT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEWIS" }
    }
  },
  {
    id: 1194,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'MOZO', answer: 'ZOOM', circles: [1, 2] },
            { jumble: 'BAER', answer: 'BARE', circles: [0, 3] },
            { jumble: 'ACKP', answer: 'PACK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EBOOK" }
    }
  },
  {
    id: 1195,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'TOBL', answer: 'BOLT', circles: [1, 3] },
            { jumble: 'TNUI', answer: 'UNIT', circles: [1, 2] },
            { jumble: 'LPLO', answer: 'POLL', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POINT" }
    }
  },
  {
    id: 1196,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'OUSP', answer: 'SOUP', circles: [0, 2] },
            { jumble: 'NNAE', answer: 'ANNE', circles: [0, 3] },
            { jumble: 'BHSU', answer: 'BUSH', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ABUSE" }
    }
  },
  {
    id: 1197,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'TKLA', answer: 'TALK', circles: [1, 2] },
            { jumble: 'VREY', answer: 'VERY', circles: [2, 3] },
            { jumble: 'VLYE', answer: 'LEVY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RALLY" }
    }
  },
  {
    id: 1198,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'LADG', answer: 'GLAD', circles: [0, 2] },
            { jumble: 'DKIN', answer: 'KIND', circles: [2, 3] },
            { jumble: 'GAYR', answer: 'GRAY', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GRAND" }
    }
  },
  {
    id: 1199,
    countryId: 'fiji',
    countryName: 'Fiji',
    puzzle: {
        jumbles: [
            { jumble: 'APMC', answer: 'CAMP', circles: [1, 2] },
            { jumble: 'BSAL', answer: 'LABS', circles: [0, 3] },
            { jumble: 'TEIS', answer: 'TIES', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SALEM" }
    }
  },
  {
    id: 1200,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'ASMS', answer: 'MASS', circles: [0, 1] },
            { jumble: 'RZEO', answer: 'ZERO', circles: [2, 3] },
            { jumble: 'KCNE', answer: 'NECK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROMAN" }
    }
  },
  {
    id: 1201,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'REOL', answer: 'ROLE', circles: [0, 3] },
            { jumble: 'KNPU', answer: 'PUNK', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PERU" }
    }
  },
  {
    id: 1202,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'LAES', answer: 'SALE', circles: [0, 1] },
            { jumble: 'LEAT', answer: 'LATE', circles: [0, 2] },
            { jumble: 'KNWE', answer: 'KNEW', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STEAL" }
    }
  },
  {
    id: 1203,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'HISP', answer: 'SHIP', circles: [2, 3] },
            { jumble: 'IPRX', answer: 'PRIX', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PRIX" }
    }
  },
  {
    id: 1204,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'EPSN', answer: 'ESPN', circles: [0, 1] },
            { jumble: 'IAPN', answer: 'PAIN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PENS" }
    }
  },
  {
    id: 1205,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'EANJ', answer: 'JEAN', circles: [1, 2] },
            { jumble: 'ISGN', answer: 'SIGN', circles: [0, 2] },
            { jumble: 'VEAS', answer: 'SAVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VEGAS" }
    }
  },
  {
    id: 1206,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'EPOZ', answer: 'ZOPE', circles: [1, 3] },
            { jumble: 'LBVD', answer: 'BLVD', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOVE" }
    }
  },
  {
    id: 1207,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'ATOB', answer: 'BOAT', circles: [0, 3] },
            { jumble: 'BELU', answer: 'BLUE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TUBE" }
    }
  },
  {
    id: 1208,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'ONVA', answer: 'NOVA', circles: [0, 3] },
            { jumble: 'TISH', answer: 'THIS', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HANS" }
    }
  },
  {
    id: 1209,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'REEH', answer: 'HERE', circles: [1, 3] },
            { jumble: 'NUGS', answer: 'GUNS', circles: [2, 3] },
            { jumble: 'YEHT', answer: 'THEY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TEENS" }
    }
  },
  {
    id: 1210,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'LREO', answer: 'ROLE', circles: [1, 3] },
            { jumble: 'EVOC', answer: 'COVE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COVE" }
    }
  },
  {
    id: 1211,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'AVEG', answer: 'GAVE', circles: [1, 2] },
            { jumble: 'IENC', answer: 'NICE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CAVE" }
    }
  },
  {
    id: 1212,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'AGRB', answer: 'GRAB', circles: [1, 2] },
            { jumble: 'FHEC', answer: 'CHEF', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHAR" }
    }
  },
  {
    id: 1213,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'EOLS', answer: 'SOLE', circles: [0, 1] },
            { jumble: 'IYCT', answer: 'CITY', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOYS" }
    }
  },
  {
    id: 1214,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'TSAH', answer: 'HATS', circles: [1, 3] },
            { jumble: 'RPWA', answer: 'WRAP', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SWAP" }
    }
  },
  {
    id: 1215,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'LTLE', answer: 'TELL', circles: [0, 2] },
            { jumble: 'WTAH', answer: 'WHAT', circles: [2, 3] },
            { jumble: 'GENO', answer: 'GONE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOTAL" }
    }
  },
  {
    id: 1216,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'ADDE', answer: 'DEAD', circles: [1, 2] },
            { jumble: 'ALME', answer: 'MALE', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MEAL" }
    }
  },
  {
    id: 1217,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'THAW', answer: 'WHAT', circles: [0, 2] },
            { jumble: 'YABB', answer: 'BABY', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AWAY" }
    }
  },
  {
    id: 1218,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'ARER', answer: 'RARE', circles: [0, 1] },
            { jumble: 'DRIG', answer: 'GRID', circles: [0, 3] },
            { jumble: 'EURS', answer: 'SURE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GUARD" }
    }
  },
  {
    id: 1219,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'IMSA', answer: 'AIMS', circles: [0, 1] },
            { jumble: 'ECMI', answer: 'MICE', circles: [0, 3] },
            { jumble: 'BLLI', answer: 'BILL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EMAIL" }
    }
  },
  {
    id: 1220,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'TMHA', answer: 'MATH', circles: [0, 1] },
            { jumble: 'FTRO', answer: 'FORT', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FOAM" }
    }
  },
  {
    id: 1221,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'OWFL', answer: 'FLOW', circles: [1, 3] },
            { jumble: 'ENKE', answer: 'KNEE', circles: [2, 3] },
            { jumble: 'NOHJ', answer: 'JOHN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JEWEL" }
    }
  },
  {
    id: 1222,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'NETR', answer: 'RENT', circles: [2, 3] },
            { jumble: 'LUBE', answer: 'BLUE', circles: [1, 2] },
            { jumble: 'ONRI', answer: 'IRON', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "UNTIL" }
    }
  },
  {
    id: 1223,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'ADIR', answer: 'RAID', circles: [0, 1] },
            { jumble: 'FTOS', answer: 'SOFT', circles: [0, 1] },
            { jumble: 'LPHE', answer: 'HELP', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOLAR" }
    }
  },
  {
    id: 1224,
    countryId: 'philippines',
    countryName: 'Philippines',
    puzzle: {
        jumbles: [
            { jumble: 'IFSH', answer: 'FISH', circles: [0, 2] },
            { jumble: 'EVRY', answer: 'VERY', circles: [1, 2] },
            { jumble: 'MASP', answer: 'MAPS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAFER" }
    }
  },
  {
    id: 1225,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'ASLE', answer: 'SALE', circles: [0, 1] },
            { jumble: 'CMOE', answer: 'COME', circles: [0, 1] },
            { jumble: 'ENHT', answer: 'THEN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COSTA" }
    }
  },
  {
    id: 1226,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'DLGA', answer: 'GLAD', circles: [2, 3] },
            { jumble: 'IRTP', answer: 'TRIP', circles: [1, 2] },
            { jumble: 'HTYE', answer: 'THEY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DAIRY" }
    }
  },
  {
    id: 1227,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'DANH', answer: 'HAND', circles: [1, 3] },
            { jumble: 'PNIK', answer: 'PINK', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PAID" }
    }
  },
  {
    id: 1228,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'YCOP', answer: 'COPY', circles: [0, 1] },
            { jumble: 'OCLO', answer: 'COOL', circles: [0, 3] },
            { jumble: 'KNDI', answer: 'KIND', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CLOCK" }
    }
  },
  {
    id: 1229,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'TAER', answer: 'RATE', circles: [1, 2] },
            { jumble: 'SNCT', answer: 'NTSC', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STAN" }
    }
  },
  {
    id: 1230,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'OSBJ', answer: 'JOBS', circles: [1, 2] },
            { jumble: 'AIDL', answer: 'LAID', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOLD" }
    }
  },
  {
    id: 1231,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'OCSN', answer: 'CONS', circles: [1, 2] },
            { jumble: 'KAEW', answer: 'WAKE', circles: [0, 1] },
            { jumble: 'GINS', answer: 'SING', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WAGON" }
    }
  },
  {
    id: 1232,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'JHNO', answer: 'JOHN', circles: [2, 3] },
            { jumble: 'DHNA', answer: 'HAND', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HAND" }
    }
  },
  {
    id: 1233,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'SCEA', answer: 'CASE', circles: [2, 3] },
            { jumble: 'EISR', answer: 'RISE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RISE" }
    }
  },
  {
    id: 1234,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'SBLA', answer: 'LABS', circles: [0, 1] },
            { jumble: 'EHLP', answer: 'HELP', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HALL" }
    }
  },
  {
    id: 1235,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'AATD', answer: 'DATA', circles: [0, 1] },
            { jumble: 'NSDA', answer: 'SAND', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ADDS" }
    }
  },
  {
    id: 1236,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'ISRE', answer: 'RISE', circles: [0, 3] },
            { jumble: 'ACSN', answer: 'SCAN', circles: [1, 2] },
            { jumble: 'OGTO', answer: 'GOTO', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRACE" }
    }
  },
  {
    id: 1237,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'TOPS', answer: 'STOP', circles: [1, 2] },
            { jumble: 'AMNE', answer: 'NAME', circles: [0, 3] },
            { jumble: 'ELIF', answer: 'LIFE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OFTEN" }
    }
  },
  {
    id: 1238,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'ESAY', answer: 'EASY', circles: [1, 2] },
            { jumble: 'KSMA', answer: 'MASK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MASK" }
    }
  },
  {
    id: 1239,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'UTRO', answer: 'TOUR', circles: [1, 3] },
            { jumble: 'TLEF', answer: 'LEFT', circles: [0, 1] },
            { jumble: 'VDSD', answer: 'DVDS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOVER" }
    }
  },
  {
    id: 1240,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'HCAK', answer: 'HACK', circles: [1, 2] },
            { jumble: 'KRPO', answer: 'PORK', circles: [2, 3] },
            { jumble: 'EURS', answer: 'USER', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RACKS" }
    }
  },
  {
    id: 1241,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'CARE', answer: 'RACE', circles: [0, 2] },
            { jumble: 'CUZR', answer: 'CRUZ', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRUZ" }
    }
  },
  {
    id: 1242,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'TALS', answer: 'LAST', circles: [0, 1] },
            { jumble: 'NBEE', answer: 'BEEN', circles: [0, 3] },
            { jumble: 'NRAK', answer: 'RANK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLANK" }
    }
  },
  {
    id: 1243,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'KMRA', answer: 'MARK', circles: [0, 1] },
            { jumble: 'DEMA', answer: 'MADE', circles: [1, 2] },
            { jumble: 'ICZN', answer: 'ZINC', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAZDA" }
    }
  },
  {
    id: 1244,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'PAOS', answer: 'SOAP', circles: [0, 2] },
            { jumble: 'LBDV', answer: 'BLVD', circles: [0, 3] },
            { jumble: 'NMOO', answer: 'MOON', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BANDS" }
    }
  },
  {
    id: 1245,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'STOP', answer: 'TOPS', circles: [1, 2] },
            { jumble: 'KIDS', answer: 'DISK', circles: [2, 3] },
            { jumble: 'LDEL', answer: 'DELL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPOKE" }
    }
  },
  {
    id: 1246,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'LFOD', answer: 'FOLD', circles: [0, 1] },
            { jumble: 'DEMO', answer: 'MODE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FOOD" }
    }
  },
  {
    id: 1247,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'EPOR', answer: 'ROPE', circles: [0, 1] },
            { jumble: 'EIRP', answer: 'RIPE', circles: [0, 3] },
            { jumble: 'NUVI', answer: 'UNIV', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROVER" }
    }
  },
  {
    id: 1248,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'ODEN', answer: 'NODE', circles: [2, 3] },
            { jumble: 'ACRM', answer: 'MARC', circles: [2, 3] },
            { jumble: 'PSLU', answer: 'PLUS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRUDE" }
    }
  },
  {
    id: 1249,
    countryId: 'pakistan',
    countryName: 'Pakistan',
    puzzle: {
        jumbles: [
            { jumble: 'CUHM', answer: 'MUCH', circles: [1, 3] },
            { jumble: 'ETNE', answer: 'TEEN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HUNT" }
    }
  },
  {
    id: 1250,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'TNIL', answer: 'INTL', circles: [0, 2] },
            { jumble: 'YBTE', answer: 'BYTE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BITE" }
    }
  },
  {
    id: 1251,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'ELAR', answer: 'REAL', circles: [0, 1] },
            { jumble: 'TNES', answer: 'NEST', circles: [0, 1] },
            { jumble: 'VREE', answer: 'EVER', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NERVE" }
    }
  },
  {
    id: 1252,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'TFAS', answer: 'FAST', circles: [1, 2] },
            { jumble: 'MTIE', answer: 'ITEM', circles: [1, 3] },
            { jumble: 'PTSE', answer: 'SEPT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STAMP" }
    }
  },
  {
    id: 1253,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'KNIL', answer: 'LINK', circles: [0, 3] },
            { jumble: 'RYBU', answer: 'RUBY', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BULK" }
    }
  },
  {
    id: 1254,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'NGWI', answer: 'WING', circles: [2, 3] },
            { jumble: 'TAHU', answer: 'UTAH', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HUNG" }
    }
  },
  {
    id: 1255,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'NIEL', answer: 'LINE', circles: [1, 2] },
            { jumble: 'LUGP', answer: 'PLUG', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PING" }
    }
  },
  {
    id: 1256,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'HDIE', answer: 'HIDE', circles: [0, 1] },
            { jumble: 'TSRA', answer: 'STAR', circles: [0, 3] },
            { jumble: 'LIFL', answer: 'FILL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IRISH" }
    }
  },
  {
    id: 1257,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'STEA', answer: 'EAST', circles: [2, 3] },
            { jumble: 'HNRO', answer: 'HORN', circles: [2, 3] },
            { jumble: 'BSUY', answer: 'BUYS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TURNS" }
    }
  },
  {
    id: 1258,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'NRAY', answer: 'RYAN', circles: [1, 2] },
            { jumble: 'SMAP', answer: 'SPAM', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PAYS" }
    }
  },
  {
    id: 1259,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'DRWA', answer: 'WARD', circles: [0, 2] },
            { jumble: 'ROME', answer: 'MORE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WORM" }
    }
  },
  {
    id: 1260,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'HATT', answer: 'THAT', circles: [0, 2] },
            { jumble: 'ETPS', answer: 'PETS', circles: [0, 1] },
            { jumble: 'AAIS', answer: 'ASIA', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TAPES" }
    }
  },
  {
    id: 1261,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'EHTE', answer: 'THEE', circles: [0, 1] },
            { jumble: 'YSTO', answer: 'TOYS', circles: [1, 3] },
            { jumble: 'LLOT', answer: 'TOLL', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOOT" }
    }
  },
  {
    id: 1262,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'SENL', answer: 'LENS', circles: [2, 3] },
            { jumble: 'IGRD', answer: 'GRID', circles: [0, 2] },
            { jumble: 'HWAT', answer: 'WHAT', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SWING" }
    }
  },
  {
    id: 1263,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'TIUS', answer: 'SUIT', circles: [1, 2] },
            { jumble: 'XENT', answer: 'NEXT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "UNIX" }
    }
  },
  {
    id: 1264,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'TNIY', answer: 'TINY', circles: [0, 1] },
            { jumble: 'JNOH', answer: 'JOHN', circles: [1, 3] },
            { jumble: 'VROE', answer: 'OVER', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INTRO" }
    }
  },
  {
    id: 1265,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'WIHS', answer: 'WISH', circles: [1, 3] },
            { jumble: 'OECN', answer: 'ONCE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "INCH" }
    }
  },
  {
    id: 1266,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'NORW', answer: 'WORN', circles: [1, 2] },
            { jumble: 'AMYR', answer: 'ARMY', circles: [0, 2] },
            { jumble: 'WLLE', answer: 'WELL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MORAL" }
    }
  },
  {
    id: 1267,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'AGIN', answer: 'GAIN', circles: [0, 3] },
            { jumble: 'UHCS', answer: 'SUCH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HUNG" }
    }
  },
  {
    id: 1268,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'IWLL', answer: 'WILL', circles: [2, 3] },
            { jumble: 'ETEH', answer: 'THEE', circles: [2, 3] },
            { jumble: 'GVEI', answer: 'GIVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEVEL" }
    }
  },
  {
    id: 1269,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'LESO', answer: 'LOSE', circles: [0, 1] },
            { jumble: 'FUGL', answer: 'GULF', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GOLF" }
    }
  },
  {
    id: 1270,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'EGSO', answer: 'GOES', circles: [1, 2] },
            { jumble: 'DCEK', answer: 'DECK', circles: [0, 2] },
            { jumble: 'CTOS', answer: 'COST', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CODES" }
    }
  },
  {
    id: 1271,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'MFAE', answer: 'FAME', circles: [1, 3] },
            { jumble: 'LITS', answer: 'LIST', circles: [0, 1] },
            { jumble: 'AVWE', answer: 'WAVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALIVE" }
    }
  },
  {
    id: 1272,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'SNIW', answer: 'WINS', circles: [0, 3] },
            { jumble: 'SOHW', answer: 'SHOW', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOW" }
    }
  },
  {
    id: 1273,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'AWEV', answer: 'WAVE', circles: [1, 3] },
            { jumble: 'DFRE', answer: 'FRED', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEAR" }
    }
  },
  {
    id: 1274,
    countryId: 'bangladesh',
    countryName: 'Bangladesh',
    puzzle: {
        jumbles: [
            { jumble: 'RUJY', answer: 'JURY', circles: [2, 3] },
            { jumble: 'EDEP', answer: 'DEEP', circles: [1, 2] },
            { jumble: 'YVNA', answer: 'NAVY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EVERY" }
    }
  },
  {
    id: 1275,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'EREF', answer: 'FREE', circles: [1, 2] },
            { jumble: 'ELTA', answer: 'LATE', circles: [1, 2] },
            { jumble: 'IXAT', answer: 'TAXI', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EXTRA" }
    }
  },
  {
    id: 1276,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'FSIH', answer: 'FISH', circles: [0, 1] },
            { jumble: 'MRFO', answer: 'FORM', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIRM" }
    }
  },
  {
    id: 1277,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'IALT', answer: 'TAIL', circles: [2, 3] },
            { jumble: 'THBO', answer: 'BOTH', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BIOL" }
    }
  },
  {
    id: 1278,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'OSLT', answer: 'LOTS', circles: [0, 1] },
            { jumble: 'YALP', answer: 'PLAY', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POLY" }
    }
  },
  {
    id: 1279,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'SPMA', answer: 'MAPS', circles: [0, 1] },
            { jumble: 'CPKA', answer: 'PACK', circles: [1, 3] },
            { jumble: 'ERAA', answer: 'AREA', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KARMA" }
    }
  },
  {
    id: 1280,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'SAPY', answer: 'PAYS', circles: [0, 1] },
            { jumble: 'AMPS', answer: 'MAPS', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MAPS" }
    }
  },
  {
    id: 1281,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'FTLE', answer: 'LEFT', circles: [1, 3] },
            { jumble: 'QAFS', answer: 'FAQS', circles: [1, 3] },
            { jumble: 'OWFL', answer: 'FLOW', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WASTE" }
    }
  },
  {
    id: 1282,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'PREO', answer: 'ROPE', circles: [1, 2] },
            { jumble: 'AESF', answer: 'SAFE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PASO" }
    }
  },
  {
    id: 1283,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'IALD', answer: 'LAID', circles: [1, 3] },
            { jumble: 'REUS', answer: 'USER', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEAR" }
    }
  },
  {
    id: 1284,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'AMDE', answer: 'MADE', circles: [1, 3] },
            { jumble: 'IWKI', answer: 'WIKI', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WAKE" }
    }
  },
  {
    id: 1285,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'ERVE', answer: 'EVER', circles: [0, 1] },
            { jumble: 'NISP', answer: 'SPIN', circles: [2, 3] },
            { jumble: 'GOSN', answer: 'SONG', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GIVEN" }
    }
  },
  {
    id: 1286,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'ARMN', answer: 'MRNA', circles: [1, 3] },
            { jumble: 'YSAP', answer: 'PAYS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RAYS" }
    }
  },
  {
    id: 1287,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'KISN', answer: 'SKIN', circles: [0, 2] },
            { jumble: 'HFEC', answer: 'CHEF', circles: [0, 1] },
            { jumble: 'TRAS', answer: 'STAR', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHRIS" }
    }
  },
  {
    id: 1288,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'EILM', answer: 'LIME', circles: [1, 2] },
            { jumble: 'KWEE', answer: 'WEEK', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MIKE" }
    }
  },
  {
    id: 1289,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'HTAP', answer: 'PATH', circles: [1, 2] },
            { jumble: 'ALTE', answer: 'LATE', circles: [2, 3] },
            { jumble: 'TEEH', answer: 'THEE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "THETA" }
    }
  },
  {
    id: 1290,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'TFIS', answer: 'FITS', circles: [0, 3] },
            { jumble: 'SCUH', answer: 'SUCH', circles: [1, 3] },
            { jumble: 'LILH', answer: 'HILL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FLUSH" }
    }
  },
  {
    id: 1291,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'PLSI', answer: 'LIPS', circles: [0, 3] },
            { jumble: 'DMOO', answer: 'DOOM', circles: [1, 2] },
            { jumble: 'FLOK', answer: 'FOLK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOOKS" }
    }
  },
  {
    id: 1292,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'PSEA', answer: 'PEAS', circles: [1, 3] },
            { jumble: 'IMIN', answer: 'MINI', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MSIE" }
    }
  },
  {
    id: 1293,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'NALP', answer: 'PLAN', circles: [2, 3] },
            { jumble: 'SETL', answer: 'LETS', circles: [2, 3] },
            { jumble: 'RDIB', answer: 'BIRD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRANS" }
    }
  },
  {
    id: 1294,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'EOMR', answer: 'MORE', circles: [1, 2] },
            { jumble: 'LNPA', answer: 'PLAN', circles: [1, 2] },
            { jumble: 'YPCO', answer: 'COPY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CAROL" }
    }
  },
  {
    id: 1295,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'DGIR', answer: 'GRID', circles: [1, 3] },
            { jumble: 'GEMP', answer: 'MPEG', circles: [0, 2] },
            { jumble: 'ACNH', answer: 'CHAN', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ARMED" }
    }
  },
  {
    id: 1296,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'XFLE', answer: 'FLEX', circles: [0, 1] },
            { jumble: 'ASID', answer: 'AIDS', circles: [1, 2] },
            { jumble: 'EVNE', answer: 'EVEN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIELD" }
    }
  },
  {
    id: 1297,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'RSHU', answer: 'RUSH', circles: [2, 3] },
            { jumble: 'LOES', answer: 'LOSE', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOE" }
    }
  },
  {
    id: 1298,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'TATH', answer: 'THAT', circles: [1, 2] },
            { jumble: 'ERNO', answer: 'RENO', circles: [0, 2] },
            { jumble: 'HUCM', answer: 'MUCH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RANCH" }
    }
  },
  {
    id: 1299,
    countryId: 'srilanka',
    countryName: 'Sri Lanka',
    puzzle: {
        jumbles: [
            { jumble: 'NEDO', answer: 'DONE', circles: [2, 3] },
            { jumble: 'NDIF', answer: 'FIND', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NINE" }
    }
  },
  {
    id: 1300,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'RDIE', answer: 'RIDE', circles: [0, 1] },
            { jumble: 'CKED', answer: 'DECK', circles: [2, 3] },
            { jumble: 'SHYP', answer: 'PHYS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RICKY" }
    }
  },
  {
    id: 1301,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'WSTE', answer: 'WEST', circles: [1, 3] },
            { jumble: 'VDLB', answer: 'BLVD', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEBT" }
    }
  },
  {
    id: 1302,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'RNYA', answer: 'RYAN', circles: [2, 3] },
            { jumble: 'DTLO', answer: 'TOLD', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LAND" }
    }
  },
  {
    id: 1303,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'OENS', answer: 'ONES', circles: [2, 3] },
            { jumble: 'HLOE', answer: 'HOLE', circles: [2, 3] },
            { jumble: 'ATSP', answer: 'PAST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SLEEP" }
    }
  },
  {
    id: 1304,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'DTEN', answer: 'TEND', circles: [0, 1] },
            { jumble: 'BNIS', answer: 'ISBN', circles: [0, 1] },
            { jumble: 'LPIS', answer: 'LIPS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SITES" }
    }
  },
  {
    id: 1305,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'DTUS', answer: 'DUST', circles: [0, 1] },
            { jumble: 'URYJ', answer: 'JURY', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JUDY" }
    }
  },
  {
    id: 1306,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'REUP', answer: 'PURE', circles: [0, 3] },
            { jumble: 'XEPO', answer: 'EXPO', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EXPO" }
    }
  },
  {
    id: 1307,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'PTES', answer: 'PETS', circles: [1, 3] },
            { jumble: 'LTKA', answer: 'TALK', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SALE" }
    }
  },
  {
    id: 1308,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'SUSA', answer: 'ASUS', circles: [0, 2] },
            { jumble: 'IALR', answer: 'RAIL', circles: [0, 1] },
            { jumble: 'BMBO', answer: 'BOMB', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ARUBA" }
    }
  },
  {
    id: 1309,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'ALLF', answer: 'FALL', circles: [1, 2] },
            { jumble: 'LBVD', answer: 'BLVD', circles: [2, 3] },
            { jumble: 'KELI', answer: 'LIKE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VALID" }
    }
  },
  {
    id: 1310,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'BRUN', answer: 'BURN', circles: [0, 3] },
            { jumble: 'SKID', answer: 'KIDS', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ISBN" }
    }
  },
  {
    id: 1311,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'ANGH', answer: 'HANG', circles: [0, 2] },
            { jumble: 'RBEA', answer: 'BARE', circles: [0, 3] },
            { jumble: 'DACR', answer: 'CARD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BENCH" }
    }
  },
  {
    id: 1312,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'IETC', answer: 'CITE', circles: [2, 3] },
            { jumble: 'STIP', answer: 'TIPS', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STEP" }
    }
  },
  {
    id: 1313,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'AENM', answer: 'MEAN', circles: [2, 3] },
            { jumble: 'AKRD', answer: 'DARK', circles: [0, 3] },
            { jumble: 'LOSI', answer: 'SOIL', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KINDA" }
    }
  },
  {
    id: 1314,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'LPAE', answer: 'PALE', circles: [1, 3] },
            { jumble: 'NOHR', answer: 'HORN', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NEAR" }
    }
  },
  {
    id: 1315,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'HEID', answer: 'HIDE', circles: [0, 3] },
            { jumble: 'AECM', answer: 'CAME', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHEM" }
    }
  },
  {
    id: 1316,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'ASRT', answer: 'STAR', circles: [0, 2] },
            { jumble: 'BDTE', answer: 'DEBT', circles: [0, 1] },
            { jumble: 'ASLB', answer: 'LABS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEADS" }
    }
  },
  {
    id: 1317,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'OLDA', answer: 'LOAD', circles: [0, 2] },
            { jumble: 'IXNU', answer: 'UNIX', circles: [0, 2] },
            { jumble: 'TACF', answer: 'FACT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LUCIA" }
    }
  },
  {
    id: 1318,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'ANPS', answer: 'SNAP', circles: [1, 3] },
            { jumble: 'KCUL', answer: 'LUCK', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PUNK" }
    }
  },
  {
    id: 1319,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'CNRO', answer: 'CORN', circles: [1, 2] },
            { jumble: 'ESTM', answer: 'STEM', circles: [0, 1] },
            { jumble: 'RSSO', answer: 'ROSS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SORTS" }
    }
  },
  {
    id: 1320,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'IMNA', answer: 'MAIN', circles: [1, 2] },
            { jumble: 'RYVE', answer: 'VERY', circles: [2, 3] },
            { jumble: 'REOH', answer: 'HERO', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HAIRY" }
    }
  },
  {
    id: 1321,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'LSAB', answer: 'LABS', circles: [0, 2] },
            { jumble: 'ISDE', answer: 'SIDE', circles: [1, 2] },
            { jumble: 'OPUS', answer: 'SOUP', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUILD" }
    }
  },
  {
    id: 1322,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'EERT', answer: 'TREE', circles: [0, 2] },
            { jumble: 'NAWD', answer: 'DAWN', circles: [1, 2] },
            { jumble: 'HOES', answer: 'SHOE', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WHEAT" }
    }
  },
  {
    id: 1323,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'NFID', answer: 'FIND', circles: [1, 2] },
            { jumble: 'YART', answer: 'TRAY', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RAIN" }
    }
  },
  {
    id: 1324,
    countryId: 'nepal',
    countryName: 'Nepal',
    puzzle: {
        jumbles: [
            { jumble: 'ARER', answer: 'REAR', circles: [1, 2] },
            { jumble: 'IMDN', answer: 'MIND', circles: [0, 1] },
            { jumble: 'ASSN', answer: 'SANS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANIME" }
    }
  },
  {
    id: 1325,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'LADI', answer: 'LAID', circles: [0, 3] },
            { jumble: 'LNYO', answer: 'ONLY', circles: [0, 2] },
            { jumble: 'ISNG', answer: 'SING', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DOLLS" }
    }
  },
  {
    id: 1326,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'ECLA', answer: 'LACE', circles: [0, 1] },
            { jumble: 'PCSU', answer: 'CUPS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PAUL" }
    }
  },
  {
    id: 1327,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'THOS', answer: 'SHOT', circles: [0, 2] },
            { jumble: 'TSAP', answer: 'PAST', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOAP" }
    }
  },
  {
    id: 1328,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'NKBA', answer: 'BANK', circles: [1, 2] },
            { jumble: 'KRLA', answer: 'KARL', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RANK" }
    }
  },
  {
    id: 1329,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'ELLF', answer: 'FELL', circles: [1, 2] },
            { jumble: 'NDES', answer: 'SEND', circles: [0, 1] },
            { jumble: 'AKPR', answer: 'PARK', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SLEEP" }
    }
  },
  {
    id: 1330,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'TFON', answer: 'FONT', circles: [1, 3] },
            { jumble: 'REIS', answer: 'RISE', circles: [0, 2] },
            { jumble: 'HIPC', answer: 'CHIP', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHORT" }
    }
  },
  {
    id: 1331,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'YHLO', answer: 'HOLY', circles: [0, 1] },
            { jumble: 'UJNA', answer: 'JUAN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JOHN" }
    }
  },
  {
    id: 1332,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'POCY', answer: 'COPY', circles: [1, 3] },
            { jumble: 'HSBU', answer: 'BUSH', circles: [0, 3] },
            { jumble: 'MBOB', answer: 'BOMB', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOBBY" }
    }
  },
  {
    id: 1333,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'EROL', answer: 'ROLE', circles: [0, 3] },
            { jumble: 'SDAD', answer: 'ADDS', circles: [0, 1] },
            { jumble: 'MOSM', answer: 'MOMS', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "READS" }
    }
  },
  {
    id: 1334,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'LOSA', answer: 'ALSO', circles: [0, 1] },
            { jumble: 'KAWL', answer: 'WALK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WALK" }
    }
  },
  {
    id: 1335,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'GMAE', answer: 'GAME', circles: [0, 1] },
            { jumble: 'OMRE', answer: 'MORE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GAME" }
    }
  },
  {
    id: 1336,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'FLEL', answer: 'FELL', circles: [1, 2] },
            { jumble: 'DLOA', answer: 'LOAD', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DELL" }
    }
  },
  {
    id: 1337,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'ALDI', answer: 'LAID', circles: [2, 3] },
            { jumble: 'AEVS', answer: 'SAVE', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIVE" }
    }
  },
  {
    id: 1338,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'NOCR', answer: 'CORN', circles: [0, 2] },
            { jumble: 'AIQR', answer: 'IRAQ', circles: [1, 2] },
            { jumble: 'YEBA', answer: 'EBAY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CARRY" }
    }
  },
  {
    id: 1339,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'ASBT', answer: 'TABS', circles: [1, 3] },
            { jumble: 'LEIM', answer: 'MILE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MESA" }
    }
  },
  {
    id: 1340,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'ESEM', answer: 'SEEM', circles: [0, 1] },
            { jumble: 'ITFL', answer: 'LIFT', circles: [1, 2] },
            { jumble: 'XEPO', answer: 'EXPO', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FIXES" }
    }
  },
  {
    id: 1341,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'MEOR', answer: 'MORE', circles: [2, 3] },
            { jumble: 'YSGU', answer: 'GUYS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GREY" }
    }
  },
  {
    id: 1342,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'RETE', answer: 'TREE', circles: [0, 2] },
            { jumble: 'VYER', answer: 'VERY', circles: [0, 1] },
            { jumble: 'UNSR', answer: 'RUNS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EVENT" }
    }
  },
  {
    id: 1343,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'ERAN', answer: 'EARN', circles: [0, 2] },
            { jumble: 'LDAE', answer: 'LEAD', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "REEL" }
    }
  },
  {
    id: 1344,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'ROST', answer: 'SORT', circles: [0, 1] },
            { jumble: 'LFLU', answer: 'FULL', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOUL" }
    }
  },
  {
    id: 1345,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'RTOE', answer: 'TREO', circles: [0, 2] },
            { jumble: 'PASD', answer: 'PADS', circles: [0, 3] },
            { jumble: 'ITYN', answer: 'TINY', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SPENT" }
    }
  },
  {
    id: 1346,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'KIST', answer: 'KITS', circles: [0, 1] },
            { jumble: 'HSID', answer: 'DISH', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KIDS" }
    }
  },
  {
    id: 1347,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'DLIA', answer: 'DIAL', circles: [0, 2] },
            { jumble: 'ECLL', answer: 'CELL', circles: [0, 1] },
            { jumble: 'STFA', answer: 'FAST', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FACED" }
    }
  },
  {
    id: 1348,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'ERGA', answer: 'GEAR', circles: [1, 2] },
            { jumble: 'PTAH', answer: 'PATH', circles: [0, 3] },
            { jumble: 'EMCA', answer: 'CAME', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHEAP" }
    }
  },
  {
    id: 1349,
    countryId: 'myanmar',
    countryName: 'Myanmar',
    puzzle: {
        jumbles: [
            { jumble: 'EACP', answer: 'CAPE', circles: [0, 3] },
            { jumble: 'ORFM', answer: 'FROM', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COME" }
    }
  },
  {
    id: 1350,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'QARI', answer: 'IRAQ', circles: [0, 1] },
            { jumble: 'SATM', answer: 'MATS', circles: [2, 3] },
            { jumble: 'TEID', answer: 'DIET', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRIES" }
    }
  },
  {
    id: 1351,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'SUED', answer: 'USED', circles: [0, 3] },
            { jumble: 'BMOO', answer: 'BOOM', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DUMB" }
    }
  },
  {
    id: 1352,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'GJEP', answer: 'JPEG', circles: [1, 3] },
            { jumble: 'SLUP', answer: 'PLUS', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PLUG" }
    }
  },
  {
    id: 1353,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'IRTP', answer: 'TRIP', circles: [2, 3] },
            { jumble: 'LEBU', answer: 'BLUE', circles: [1, 3] },
            { jumble: 'TTXE', answer: 'TEXT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PIXEL" }
    }
  },
  {
    id: 1354,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'GSTE', answer: 'GETS', circles: [1, 3] },
            { jumble: 'LABM', answer: 'LAMB', circles: [0, 3] },
            { jumble: 'FROU', answer: 'FOUR', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLUES" }
    }
  },
  {
    id: 1355,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'BEAS', answer: 'BASE', circles: [1, 2] },
            { jumble: 'NXIU', answer: 'UNIX', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AXIS" }
    }
  },
  {
    id: 1356,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'OLST', answer: 'LOST', circles: [1, 2] },
            { jumble: 'EIMS', answer: 'MSIE', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOSS" }
    }
  },
  {
    id: 1357,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'IDSA', answer: 'AIDS', circles: [2, 3] },
            { jumble: 'URPE', answer: 'PURE', circles: [1, 2] },
            { jumble: 'GNEO', answer: 'GONE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DRUGS" }
    }
  },
  {
    id: 1358,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'ATMH', answer: 'MATH', circles: [2, 3] },
            { jumble: 'SEST', answer: 'SETS', circles: [0, 1] },
            { jumble: 'CKDU', answer: 'DUCK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CHEST" }
    }
  },
  {
    id: 1359,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'YOTS', answer: 'TOYS', circles: [1, 3] },
            { jumble: 'NGUL', answer: 'LUNG', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOGS" }
    }
  },
  {
    id: 1360,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'OKJE', answer: 'JOKE', circles: [1, 2] },
            { jumble: 'ORNE', answer: 'RENO', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KENO" }
    }
  },
  {
    id: 1361,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'PRIE', answer: 'RIPE', circles: [1, 3] },
            { jumble: 'OEMD', answer: 'MODE', circles: [2, 3] },
            { jumble: 'DCRA', answer: 'CARD', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDDIE" }
    }
  },
  {
    id: 1362,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'IEST', answer: 'SITE', circles: [0, 3] },
            { jumble: 'OYRU', answer: 'YOUR', circles: [1, 2] },
            { jumble: 'SOSM', answer: 'MOSS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOUSE" }
    }
  },
  {
    id: 1363,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'NLIO', answer: 'LION', circles: [1, 3] },
            { jumble: 'GEKE', answer: 'GEEK', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KING" }
    }
  },
  {
    id: 1364,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'EATG', answer: 'GATE', circles: [1, 3] },
            { jumble: 'LYOP', answer: 'POLY', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "YALE" }
    }
  },
  {
    id: 1365,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'QSAF', answer: 'FAQS', circles: [1, 3] },
            { jumble: 'DMUP', answer: 'DUMP', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "USDA" }
    }
  },
  {
    id: 1366,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'NESW', answer: 'NEWS', circles: [1, 3] },
            { jumble: 'AHTM', answer: 'MATH', circles: [1, 3] },
            { jumble: 'YTUD', answer: 'DUTY', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HAYES" }
    }
  },
  {
    id: 1367,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'YBAB', answer: 'BABY', circles: [1, 3] },
            { jumble: 'USTP', answer: 'PUTS', circles: [2, 3] },
            { jumble: 'PSIK', answer: 'SKIP', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "STAYS" }
    }
  },
  {
    id: 1368,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'ATRP', answer: 'TRAP', circles: [1, 2] },
            { jumble: 'STFA', answer: 'FAST', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SARA" }
    }
  },
  {
    id: 1369,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'EOLH', answer: 'HOLE', circles: [1, 2] },
            { jumble: 'RMOE', answer: 'MORE', circles: [2, 3] },
            { jumble: 'EOVR', answer: 'OVER', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOVER" }
    }
  },
  {
    id: 1370,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'OMDS', answer: 'MODS', circles: [1, 3] },
            { jumble: 'OAPS', answer: 'SOAP', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SOAP" }
    }
  },
  {
    id: 1371,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'NBOD', answer: 'BOND', circles: [1, 3] },
            { jumble: 'DISE', answer: 'SIDE', circles: [0, 3] },
            { jumble: 'ENCH', answer: 'CHEN', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CODES" }
    }
  },
  {
    id: 1372,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'PSLU', answer: 'PLUS', circles: [1, 3] },
            { jumble: 'OBOT', answer: 'BOOT', circles: [1, 2] },
            { jumble: 'NCKI', answer: 'NICK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOOKS" }
    }
  },
  {
    id: 1373,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'ENDB', answer: 'BEND', circles: [1, 3] },
            { jumble: 'DLFO', answer: 'FOLD', circles: [1, 2] },
            { jumble: 'OERV', answer: 'OVER', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LOVED" }
    }
  },
  {
    id: 1374,
    countryId: 'cambodia',
    countryName: 'Cambodia',
    puzzle: {
        jumbles: [
            { jumble: 'APSD', answer: 'PDAS', circles: [2, 3] },
            { jumble: 'ARKM', answer: 'MARK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ARMS" }
    }
  },
  {
    id: 1375,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'ANIR', answer: 'IRAN', circles: [1, 2] },
            { jumble: 'LIKS', answer: 'SILK', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KARL" }
    }
  },
  {
    id: 1376,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'REET', answer: 'TREE', circles: [0, 2] },
            { jumble: 'ELRO', answer: 'ROLE', circles: [1, 2] },
            { jumble: 'EMAL', answer: 'MALE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOTEL" }
    }
  },
  {
    id: 1377,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'EXOP', answer: 'EXPO', circles: [0, 3] },
            { jumble: 'MOES', answer: 'SOME', circles: [0, 2] },
            { jumble: 'EAVH', answer: 'HAVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOVES" }
    }
  },
  {
    id: 1378,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'EOSL', answer: 'SOLE', circles: [1, 2] },
            { jumble: 'DSUE', answer: 'USED', circles: [0, 3] },
            { jumble: 'RCAS', answer: 'CARS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COULD" }
    }
  },
  {
    id: 1379,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'HAUT', answer: 'UTAH', circles: [0, 1] },
            { jumble: 'HURT', answer: 'THRU', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HURT" }
    }
  },
  {
    id: 1380,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'LADS', answer: 'ADSL', circles: [1, 2] },
            { jumble: 'IOVD', answer: 'VOID', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DVDS" }
    }
  },
  {
    id: 1381,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'IASD', answer: 'SAID', circles: [1, 3] },
            { jumble: 'GNEO', answer: 'GONE', circles: [1, 2] },
            { jumble: 'LENI', answer: 'LINE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DONNA" }
    }
  },
  {
    id: 1382,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'ILES', answer: 'LIES', circles: [2, 3] },
            { jumble: 'EPSO', answer: 'POSE', circles: [2, 3] },
            { jumble: 'TETX', answer: 'TEXT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ESSEX" }
    }
  },
  {
    id: 1383,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'ACER', answer: 'RACE', circles: [0, 1] },
            { jumble: 'NIZC', answer: 'ZINC', circles: [0, 3] },
            { jumble: 'ANYR', answer: 'RYAN', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRAZY" }
    }
  },
  {
    id: 1384,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'ARHC', answer: 'CHAR', circles: [1, 2] },
            { jumble: 'MOOR', answer: 'ROOM', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HARM" }
    }
  },
  {
    id: 1385,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'PMTS', answer: 'SMTP', circles: [0, 1] },
            { jumble: 'IALN', answer: 'NAIL', circles: [2, 3] },
            { jumble: 'FEAC', answer: 'CAFE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FILMS" }
    }
  },
  {
    id: 1386,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'NADS', answer: 'SAND', circles: [1, 3] },
            { jumble: 'LLES', answer: 'SELL', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LEAD" }
    }
  },
  {
    id: 1387,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'IQRA', answer: 'IRAQ', circles: [0, 2] },
            { jumble: 'LDAI', answer: 'LAID', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIAL" }
    }
  },
  {
    id: 1388,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'ESTP', answer: 'PETS', circles: [1, 3] },
            { jumble: 'WSEJ', answer: 'JEWS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "JEWS" }
    }
  },
  {
    id: 1389,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'SHPU', answer: 'PUSH', circles: [1, 2] },
            { jumble: 'EAYB', answer: 'EBAY', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUYS" }
    }
  },
  {
    id: 1390,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'OSNY', answer: 'SONY', circles: [0, 2] },
            { jumble: 'HATB', answer: 'BATH', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HANS" }
    }
  },
  {
    id: 1391,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'VOTL', answer: 'VOLT', circles: [1, 2] },
            { jumble: 'HPOS', answer: 'SHOP', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POOL" }
    }
  },
  {
    id: 1392,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'RLDO', answer: 'LORD', circles: [1, 2] },
            { jumble: 'ELAT', answer: 'LATE', circles: [1, 3] },
            { jumble: 'KHAW', answer: 'HAWK', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "KOREA" }
    }
  },
  {
    id: 1393,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'AKPE', answer: 'PEAK', circles: [2, 3] },
            { jumble: 'OLCK', answer: 'LOCK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "LACK" }
    }
  },
  {
    id: 1394,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'ARCD', answer: 'CARD', circles: [0, 2] },
            { jumble: 'ONEB', answer: 'BONE', circles: [0, 3] },
            { jumble: 'AEYR', answer: 'YEAR', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CYBER" }
    }
  },
  {
    id: 1395,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'STHU', answer: 'SHUT', circles: [0, 2] },
            { jumble: 'DYOB', answer: 'BODY', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUSY" }
    }
  },
  {
    id: 1396,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'GESG', answer: 'EGGS', circles: [0, 3] },
            { jumble: 'SEOM', answer: 'SOME', circles: [0, 3] },
            { jumble: 'TENX', answer: 'NEXT', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ESSEX" }
    }
  },
  {
    id: 1397,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'GDOU', answer: 'DOUG', circles: [0, 1] },
            { jumble: 'ENTU', answer: 'TUNE', circles: [1, 2] },
            { jumble: 'BEAB', answer: 'BABE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BOUND" }
    }
  },
  {
    id: 1398,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'INOT', answer: 'INTO', circles: [0, 2] },
            { jumble: 'LCYU', answer: 'LUCY', circles: [0, 1] },
            { jumble: 'EUMZ', answer: 'MUZE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MULTI" }
    }
  },
  {
    id: 1399,
    countryId: 'laos',
    countryName: 'Laos',
    puzzle: {
        jumbles: [
            { jumble: 'FLEU', answer: 'FUEL', circles: [0, 2] },
            { jumble: 'RCDA', answer: 'CARD', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEAF" }
    }
  },
  {
    id: 1400,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'EALK', answer: 'LAKE', circles: [2, 3] },
            { jumble: 'UMEN', answer: 'MENU', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "NUKE" }
    }
  },
  {
    id: 1401,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'TLSO', answer: 'LOTS', circles: [2, 3] },
            { jumble: 'AISV', answer: 'VISA', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "VAST" }
    }
  },
  {
    id: 1402,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'FITS', answer: 'FIST', circles: [1, 3] },
            { jumble: 'PUSL', answer: 'PLUS', circles: [1, 2] },
            { jumble: 'BULE', answer: 'BLUE', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BUILT" }
    }
  },
  {
    id: 1403,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'OTWN', answer: 'TOWN', circles: [0, 3] },
            { jumble: 'ANKR', answer: 'RANK', circles: [0, 1] },
            { jumble: 'PIGZ', answer: 'GZIP', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TRAIN" }
    }
  },
  {
    id: 1404,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'GNSI', answer: 'SIGN', circles: [1, 2] },
            { jumble: 'APDI', answer: 'PAID', circles: [2, 3] },
            { jumble: 'ESTS', answer: 'SETS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIGIT" }
    }
  },
  {
    id: 1405,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'GARD', answer: 'DRAG', circles: [0, 3] },
            { jumble: 'UOSP', answer: 'SOUP', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DOUG" }
    }
  },
  {
    id: 1406,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'TDUY', answer: 'DUTY', circles: [1, 2] },
            { jumble: 'NIOT', answer: 'INTO', circles: [1, 3] },
            { jumble: 'NKEC', answer: 'NECK', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COUNT" }
    }
  },
  {
    id: 1407,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'IRNA', answer: 'IRAN', circles: [0, 1] },
            { jumble: 'CLCO', answer: 'OCLC', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "RICO" }
    }
  },
  {
    id: 1408,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'HCKA', answer: 'HACK', circles: [0, 1] },
            { jumble: 'SAMR', answer: 'MARS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HARM" }
    }
  },
  {
    id: 1409,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'RHEI', answer: 'HIRE', circles: [0, 2] },
            { jumble: 'SABL', answer: 'LABS', circles: [1, 3] },
            { jumble: 'CSUH', answer: 'SUCH', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CRASH" }
    }
  },
  {
    id: 1410,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'TIEC', answer: 'CITE', circles: [1, 3] },
            { jumble: 'DONB', answer: 'BOND', circles: [0, 2] },
            { jumble: 'SGUY', answer: 'GUYS', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BEGIN" }
    }
  },
  {
    id: 1411,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'DOME', answer: 'MODE', circles: [2, 3] },
            { jumble: 'GNAG', answer: 'GANG', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "AGED" }
    }
  },
  {
    id: 1412,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'SIAL', answer: 'LISA', circles: [0, 1] },
            { jumble: 'KRAC', answer: 'RACK', circles: [2, 3] },
            { jumble: 'OCYP', answer: 'COPY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CLICK" }
    }
  },
  {
    id: 1413,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'FITL', answer: 'LIFT', circles: [1, 2] },
            { jumble: 'TSTA', answer: 'STAT', circles: [0, 1] },
            { jumble: 'SEGG', answer: 'EGGS', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GIFTS" }
    }
  },
  {
    id: 1414,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'OINJ', answer: 'JOIN', circles: [2, 3] },
            { jumble: 'EOGS', answer: 'GOES', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SING" }
    }
  },
  {
    id: 1415,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'OSEL', answer: 'SOLE', circles: [1, 2] },
            { jumble: 'BTAE', answer: 'BETA', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ALOT" }
    }
  },
  {
    id: 1416,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'ALVO', answer: 'OVAL', circles: [0, 2] },
            { jumble: 'SISM', answer: 'MISS', circles: [0, 1] },
            { jumble: 'URSH', answer: 'RUSH', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MARIO" }
    }
  },
  {
    id: 1417,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'CIPH', answer: 'CHIP', circles: [2, 3] },
            { jumble: 'ROMO', answer: 'ROOM', circles: [0, 3] },
            { jumble: 'DEFR', answer: 'FRED', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PRIME" }
    }
  },
  {
    id: 1418,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'IREC', answer: 'RICE', circles: [0, 3] },
            { jumble: 'SRUO', answer: 'OURS', circles: [0, 2] },
            { jumble: 'GINS', answer: 'SIGN', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROGER" }
    }
  },
  {
    id: 1419,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'LSRU', answer: 'URLS', circles: [0, 1] },
            { jumble: 'IOOH', answer: 'OHIO', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "HOUR" }
    }
  },
  {
    id: 1420,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'SKEE', answer: 'SEEK', circles: [1, 2] },
            { jumble: 'WNID', answer: 'WIND', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EDEN" }
    }
  },
  {
    id: 1421,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'SAEL', answer: 'SEAL', circles: [2, 3] },
            { jumble: 'WIIF', answer: 'WIFI', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FAIL" }
    }
  },
  {
    id: 1422,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'SEUD', answer: 'USED', circles: [2, 3] },
            { jumble: 'EOMC', answer: 'COME', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DOME" }
    }
  },
  {
    id: 1423,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'GUDR', answer: 'DRUG', circles: [1, 2] },
            { jumble: 'EFSE', answer: 'FEES', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SURE" }
    }
  },
  {
    id: 1424,
    countryId: 'mongolia',
    countryName: 'Mongolia',
    puzzle: {
        jumbles: [
            { jumble: 'ETPS', answer: 'SEPT', circles: [0, 3] },
            { jumble: 'AFRE', answer: 'FEAR', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ARTS" }
    }
  },
  {
    id: 1425,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'EILF', answer: 'FILE', circles: [1, 3] },
            { jumble: 'ATRS', answer: 'RATS', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TIRE" }
    }
  },
  {
    id: 1426,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'LOST', answer: 'LOTS', circles: [1, 3] },
            { jumble: 'RWON', answer: 'WORN', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ROWS" }
    }
  },
  {
    id: 1427,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'TINW', answer: 'TWIN', circles: [0, 3] },
            { jumble: 'DOES', answer: 'DOSE', circles: [1, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TONS" }
    }
  },
  {
    id: 1428,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'ESGA', answer: 'AGES', circles: [2, 3] },
            { jumble: 'ORFG', answer: 'FROG', circles: [0, 1] },
            { jumble: 'CSUH', answer: 'SUCH', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "FRESH" }
    }
  },
  {
    id: 1429,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'DAIL', answer: 'DIAL', circles: [1, 2] },
            { jumble: 'RTEN', answer: 'RENT', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "IRAN" }
    }
  },
  {
    id: 1430,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'LITE', answer: 'TILE', circles: [1, 3] },
            { jumble: 'ASPM', answer: 'MAPS', circles: [0, 1] },
            { jumble: 'RNAE', answer: 'NEAR', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ANIME" }
    }
  },
  {
    id: 1431,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'OSNE', answer: 'ONES', circles: [0, 1] },
            { jumble: 'AWSH', answer: 'WASH', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "OWNS" }
    }
  },
  {
    id: 1432,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'ASMO', answer: 'SOMA', circles: [1, 2] },
            { jumble: 'AKPC', answer: 'PACK', circles: [0, 2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "COMP" }
    }
  },
  {
    id: 1433,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'LOOT', answer: 'TOOL', circles: [1, 2] },
            { jumble: 'SLDO', answer: 'SOLD', circles: [0, 3] },
            { jumble: 'FGLO', answer: 'GOLF', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "GOODS" }
    }
  },
  {
    id: 1434,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'ODEN', answer: 'DONE', circles: [0, 3] },
            { jumble: 'KNID', answer: 'KIND', circles: [1, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DIED" }
    }
  },
  {
    id: 1435,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'HREO', answer: 'HERO', circles: [1, 2] },
            { jumble: 'ATMO', answer: 'ATOM', circles: [0, 1] },
            { jumble: 'ETXI', answer: 'EXIT', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EXTRA" }
    }
  },
  {
    id: 1436,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'ATON', answer: 'NATO', circles: [1, 2] },
            { jumble: 'ASHW', answer: 'WASH', circles: [0, 2] },
            { jumble: 'SIME', answer: 'MSIE', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "WASTE" }
    }
  },
  {
    id: 1437,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'MEHS', answer: 'MESH', circles: [0, 1] },
            { jumble: 'AVLO', answer: 'OVAL', circles: [0, 1] },
            { jumble: 'SLIA', answer: 'LISA', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MOVIE" }
    }
  },
  {
    id: 1438,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'TSWE', answer: 'WEST', circles: [2, 3] },
            { jumble: 'SBOY', answer: 'BOYS', circles: [1, 3] },
            { jumble: 'HETM', answer: 'THEM', circles: [1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SHOTS" }
    }
  },
  {
    id: 1439,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'TAEB', answer: 'BEAT', circles: [1, 2] },
            { jumble: 'RNYA', answer: 'RYAN', circles: [0, 1] },
            { jumble: 'SUOL', answer: 'SOUL', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "EARLY" }
    }
  },
  {
    id: 1440,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'BUET', answer: 'TUBE', circles: [2, 3] },
            { jumble: 'SSEU', answer: 'SUSE', circles: [0, 2] },
            { jumble: 'MDLO', answer: 'MOLD', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "BLESS" }
    }
  },
  {
    id: 1441,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'DAIL', answer: 'LAID', circles: [1, 3] },
            { jumble: 'EILF', answer: 'FILE', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "DEAF" }
    }
  },
  {
    id: 1442,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'WONT', answer: 'TOWN', circles: [0, 1] },
            { jumble: 'OLKO', answer: 'LOOK', circles: [1, 3] },
            { jumble: 'AWSY', answer: 'WAYS', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "TOKYO" }
    }
  },
  {
    id: 1443,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'LLNU', answer: 'NULL', circles: [2, 3] },
            { jumble: 'OBSJ', answer: 'JOBS', circles: [1, 3] },
            { jumble: 'PETA', answer: 'TAPE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "POLLS" }
    }
  },
  {
    id: 1444,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'ICYT', answer: 'CITY', circles: [0, 1] },
            { jumble: 'ITCE', answer: 'CITE', circles: [0, 1] },
            { jumble: 'VDEA', answer: 'DAVE', circles: [2] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CIVIC" }
    }
  },
  {
    id: 1445,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'FMOR', answer: 'FROM', circles: [1, 2] },
            { jumble: 'KCOR', answer: 'ROCK', circles: [2, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "CORK" }
    }
  },
  {
    id: 1446,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'ETAB', answer: 'BEAT', circles: [1, 3] },
            { jumble: 'ITRE', answer: 'TIRE', circles: [1, 2] },
            { jumble: 'DOOM', answer: 'MOOD', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "MERIT" }
    }
  },
  {
    id: 1447,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'SHTI', answer: 'HITS', circles: [1, 3] },
            { jumble: 'RKDA', answer: 'DARK', circles: [0, 1] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "SAID" }
    }
  },
  {
    id: 1448,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'ITSU', answer: 'SUIT', circles: [1, 2] },
            { jumble: 'AECK', answer: 'CAKE', circles: [0, 2] },
            { jumble: 'IAQP', answer: 'IPAQ', circles: [3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "QUICK" }
    }
  },
  {
    id: 1449,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'ILTE', answer: 'TILE', circles: [1, 3] },
            { jumble: 'NPIA', answer: 'PAIN', circles: [0, 3] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "PINE" }
    }
  },
  {
    id: 1450,
    countryId: 'kazakhstan',
    countryName: 'Kazakhstan',
    puzzle: {
        jumbles: [
            { jumble: 'RUTE', answer: 'TRUE', circles: [0, 2] },
            { jumble: 'VELA', answer: 'EVAL', circles: [2, 3] },
            { jumble: 'TYDU', answer: 'DUTY', circles: [0] }
        ],
        meta: { quote: "Unscramble the secret word!", answer: "ADULT" }
    }
  },
];

// import.meta.env is undefined when plain Node scripts (blog generator) read this file
const MODE = import.meta.env ? import.meta.env.MODE : '';
export const campaignData = cleanLevels(allLevels, hints);
export { hints };

// Builds before 1.0.6 used the full 1,451-level list. Move a saved level onto the cleaned list once,
// and always keep it inside the list so an old save can never point past the last level.
if (typeof localStorage !== 'undefined') {
  try {
    const saved = localStorage.getItem('scrambl_level');
    if (saved !== null) {
      let idx = parseInt(saved, 10) || 0;
      if (MODE !== 'crazygames' && localStorage.getItem('scrambl_levelset') !== '2') {
        idx = campaignData.filter((l) => l.orig < idx).length;
      }
      localStorage.setItem('scrambl_level', String(Math.max(0, Math.min(idx, campaignData.length - 1))));
    }
    localStorage.setItem('scrambl_levelset', '2');
  } catch { /* storage blocked */ }
}
