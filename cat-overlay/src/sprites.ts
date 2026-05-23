import { StateConfig } from './types';

// 12 columns × 12 rows pixel art. Each char = one pixel.
// Color key: . transparent  k outline  g body  l belly
//            p pink  y eye-iris  d pupil  s stripe  - closed-eye

const SIT: StateConfig = {
  label: 'Sitting',
  emoji: '🐱',
  frameDurationMs: 600,
  frames: [
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..k...',
        '.k......k...',
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kgsgsgsggk..',
        'kkggggggkk..',
        '.kp....pk...',
        '.kk....kk...',
      ],
    },
    // Frame 2: blink
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.k-k-.k...',  // eyes closed
        '.k..kp..k...',
        '.k......k...',
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kgsgsgsggk..',
        'kkggggggkk..',
        '.kp....pk...',
        '.kk....kk...',
      ],
    },
  ],
};

const LOAF: StateConfig = {
  label: 'Loafing',
  emoji: '🍞',
  frameDurationMs: 900,
  frames: [
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..k...',
        '.kllllllk...',
        'kkggggggkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kggggggggk..',
        'kggggggggk..',
        'kkkkkkkkkk..',
        '............',
      ],
    },
    // Frame 2: sleepy half-lidded eyes
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.kk-kk-kkk..',  // half-lidded
        '.k..kp..k...',
        '.kllllllk...',
        'kkggggggkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kggggggggk..',
        'kggggggggk..',
        'kkkkkkkkkk..',
        '............',
      ],
    },
  ],
};

const SLEEP: StateConfig = {
  label: 'Sleeping',
  emoji: '💤',
  frameDurationMs: 800,
  frames: [
    // Frame 1: exhale (smaller curl)
    {
      rows: [
        '............',
        '............',
        '....kkkk....',
        '...k....k...',
        '...k.--..k..',
        '...k.....k..',
        '...kklllkk..',
        '..kgggggggk.',
        '..kgsgsgssk.',
        '..kgggggggk.',
        '...kkkkkkkk.',
        '............',
      ],
    },
    // Frame 2: inhale (slightly bigger - just a subtle shift)
    {
      rows: [
        '............',
        '............',
        '....kkkk....',
        '...k....k...',
        '..k..--...k.',
        '..k.......k.',
        '..kkklllkkk.',
        '.kggggggggk.',
        '.kgsgsgssgk.',
        '.kggggggggk.',
        '..kkkkkkkkk.',
        '............',
      ],
    },
  ],
};

const BISCUITS: StateConfig = {
  label: 'Making Biscuits',
  emoji: '🫳',
  frameDurationMs: 350,
  frames: [
    // Frame 1: neutral
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..k...',
        '.k......k...',
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kggggggggk..',
        'kkggggggkk..',
        '.kp....pk...',
        '.kk....kk...',
      ],
    },
    // Frame 2: left paw raised
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..k...',
        '.k......k...',
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kkggggggkk..',
        '.kp.ggggk...',
        '.k..ggggk...',
        '.k..kk..kk..',
      ],
    },
    // Frame 3: both down again
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..k...',
        '.k......k...',
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kggggggggk..',
        'kkggggggkk..',
        '.kp....pk...',
        '.kk....kk...',
      ],
    },
    // Frame 4: right paw raised
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..k...',
        '.k......k...',
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kkggggggkk..',
        '.kgggg.pk...',
        '.kgggg..k...',
        'kk..kk..k...',
      ],
    },
  ],
};

const GROOM: StateConfig = {
  label: 'Grooming',
  emoji: '🧼',
  frameDurationMs: 500,
  frames: [
    // Frame 1: paw raised to face
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..k...',
        '.k....kpk...',  // paw raised near face
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kgsgsgsggk..',
        'kkggggggkk..',
        '.k......pk..',
        '.kk.....kk..',
      ],
    },
    // Frame 2: licking paw (paw at mouth level)
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..kpk.',  // paw at side of face
        '.k......kgk.',
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kgsgsgsggk..',
        'kkggggggkk..',
        '.k......pk..',
        '.kk.....kk..',
      ],
    },
    // Frame 3: paw back down
    {
      rows: [
        '..kk..kk....',
        '.k..kk..k...',
        '.k.ydyd.k...',
        '.k..kp..k...',
        '.k......k...',
        'kklllllkkk..',
        'kggggggggk..',
        'kggggggggk..',
        'kgsgsgsggk..',
        'kkggggggkk..',
        '.kp....pk...',
        '.kk....kk...',
      ],
    },
  ],
};

export const CAT_STATES: Record<string, StateConfig> = {
  sit: SIT,
  loaf: LOAF,
  sleep: SLEEP,
  biscuits: BISCUITS,
  groom: GROOM,
};

// Auto-transition intervals (ms). null = stay in state until user changes.
export const STATE_DURATIONS: Record<string, number> = {
  sit: 8000,
  loaf: 12000,
  sleep: 20000,
  biscuits: 6000,
  groom: 7000,
};

export const STATE_ORDER: string[] = ['sit', 'loaf', 'sleep', 'biscuits', 'groom'];
