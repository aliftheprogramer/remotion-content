import { SongScript } from './types';
// Approximate source-relative timings from docs/december-timing.json.
export const MAIN_SONG: SongScript = {
  "id": "main",
  "title": "December \u2014 Crimson Crash",
  "songCredit": "",
  "defaultStylePreset": "crimson-crash",
  "defaultLanguage": "rust",
  "defaultTheme": "crimson-heartbreak",
  "defaultFileName": "december.rs",
  "defaultSecondaryTab": "heart.rs",
  "functionBreadcrumb": "match heart",
  "durationSec": 42.466667,
  "defaultAudioStartSec": 0,
  "terminalRevealSec": 37.5,
  "wideZoomOutSec": 38,
  "lines": [
    {
      "id": "enum",
      "lineNumber": 1,
      "indent": 0,
      "startSec": 0,
      "endSec": 0.01,
      "preTyped": true,
      "cameraIgnore": true,
      "tokens": [
        {
          "text": "enum Heart { Whole, Shattered }",
          "kind": "keyword"
        }
      ],
      "camera": {
        "zoom": 1.65,
        "tiltX": 3,
        "tiltY": -3,
        "tiltZ": -0.4,
        "mode": "caret"
      }
    },
    {
      "id": "match",
      "lineNumber": 2,
      "indent": 0,
      "startSec": 0,
      "endSec": 0.01,
      "preTyped": true,
      "cameraIgnore": true,
      "tokens": [
        {
          "text": "match heart { Heart::Shattered => {",
          "kind": "keyword"
        }
      ],
      "camera": {
        "zoom": 1.65,
        "tiltX": 3,
        "tiltY": -3,
        "tiltZ": -0.4,
        "mode": "caret"
      }
    },
    {
      "id": "phrase-1",
      "lineNumber": 3,
      "indent": 2,
      "startSec": 5,
      "initialRevealChars": 19,
      "endSec": 7.239999999999999,
      "lyricSubtitle": "penis never permanent",
      "gitStatus": "added",
      "tokens": [
        {
          "text": "unreachable!",
          "kind": "macro"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"penis never permanent\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.65,
        "tiltX": 7,
        "tiltY": -9,
        "tiltZ": -1.3
      }
    },
    {
      "id": "phrase-2",
      "lineNumber": 4,
      "indent": 2,
      "startSec": 7.6,
      "endSec": 9.6,
      "lyricSubtitle": "but tonight it's killing me",
      "gitStatus": "error",
      "tokens": [
        {
          "text": "panic!",
          "kind": "macro"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"but tonight it's killing me\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.8,
        "tiltX": 7,
        "tiltY": 8,
        "tiltZ": 1.1
      }
    },
    {
      "id": "phrase-3",
      "lineNumber": 5,
      "indent": 2,
      "startSec": 9.96,
      "endSec": 13.6,
      "lyricSubtitle": "I hope you get your ballroom floor",
      "gitStatus": "added",
      "tokens": [
        {
          "text": "remember",
          "kind": "fn"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"I hope you get your ballroom floor\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.8,
        "tiltX": 7,
        "tiltY": -9,
        "tiltZ": -1.3
      },
      "autocomplete": {
        "anchorChar": 30,
        "prefixChars": 3,
        "completeLength": 8,
        "showFromSec": 12.1,
        "acceptAtSec": 12.8,
        "hideAtSec": 12.92,
        "selectedIndex": 0,
        "items": [
          {
            "badge": "m",
            "label": "ballroom",
            "detail": "-> floor"
          },
          {
            "badge": "m",
            "label": "bedroom",
            "detail": "-> memory"
          }
        ]
      }
    },
    {
      "id": "phrase-4",
      "lineNumber": 6,
      "indent": 2,
      "startSec": 13.96,
      "endSec": 16.6,
      "lyricSubtitle": "Your perfect house with rose red doors",
      "gitStatus": "added",
      "tokens": [
        {
          "text": "remember",
          "kind": "fn"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"Your perfect house with rose red doors\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.8,
        "tiltX": 7,
        "tiltY": 8,
        "tiltZ": 1.1
      }
    },
    {
      "id": "phrase-5",
      "lineNumber": 7,
      "indent": 2,
      "startSec": 16.96,
      "endSec": 19.39,
      "lyricSubtitle": "I'm the last thing you'd remember",
      "gitStatus": "added",
      "tokens": [
        {
          "text": "remember",
          "kind": "fn"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"I'm the last thing you'd remember\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.8,
        "tiltX": 7,
        "tiltY": -9,
        "tiltZ": -1.3
      }
    },
    {
      "id": "phrase-6",
      "lineNumber": 8,
      "indent": 2,
      "startSec": 19.75,
      "endSec": 22.6,
      "lyricSubtitle": "It's been a long, lonely December",
      "gitStatus": "added",
      "tokens": [
        {
          "text": "remember",
          "kind": "fn"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"It's been a long, lonely December\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.8,
        "tiltX": 7,
        "tiltY": 8,
        "tiltZ": 1.1
      }
    },
    {
      "id": "phrase-7",
      "lineNumber": 9,
      "indent": 2,
      "startSec": 22.96,
      "endSec": 26.110000000000003,
      "lyricSubtitle": "I wish I'd known that less is more",
      "gitStatus": "added",
      "tokens": [
        {
          "text": "remember",
          "kind": "fn"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"I wish I'd known that less is more\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.8,
        "tiltX": 7,
        "tiltY": -9,
        "tiltZ": -1.3
      }
    },
    {
      "id": "phrase-8",
      "lineNumber": 10,
      "indent": 2,
      "startSec": 26.470000000000002,
      "endSec": 29.6,
      "lyricSubtitle": "But I was passed out on the floor",
      "gitStatus": "added",
      "tokens": [
        {
          "text": "remember",
          "kind": "fn"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"But I was passed out on the floor\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.8,
        "tiltX": 7,
        "tiltY": 8,
        "tiltZ": 1.1
      }
    },
    {
      "id": "phrase-9",
      "lineNumber": 11,
      "indent": 2,
      "startSec": 29.96,
      "endSec": 33.6,
      "lyricSubtitle": "And that's the last thing I remember",
      "gitStatus": "added",
      "tokens": [
        {
          "text": "remember",
          "kind": "fn"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"And that's the last thing I remember\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.8,
        "tiltX": 7,
        "tiltY": -9,
        "tiltZ": -1.3
      }
    },
    {
      "id": "phrase-10",
      "lineNumber": 12,
      "indent": 2,
      "startSec": 33.96,
      "endSec": 36.6,
      "lyricSubtitle": "It's been a long, lonely December",
      "gitStatus": "error",
      "tokens": [
        {
          "text": "panic!",
          "kind": "macro"
        },
        {
          "text": "(",
          "kind": "punct"
        },
        {
          "text": "\"It's been a long, lonely December\"",
          "kind": "string"
        },
        {
          "text": ");",
          "kind": "punct"
        }
      ],
      "camera": {
        "zoom": 1.95,
        "tiltX": 7,
        "tiltY": 8,
        "tiltZ": 1.1,
        "flare": true,
        "shake": 0.45
      },
      "hoverTooltip": {
        "anchorChar": 8,
        "showFromSec": 36.35,
        "hideAtSec": 37.35,
        "severity": "error",
        "title": "rustc \u00b7 Heart::Shattered",
        "body": "December remains. The memory cannot be dropped."
      }
    },
    {
      "id": "close",
      "lineNumber": 13,
      "indent": 0,
      "startSec": 37.3,
      "endSec": 37.65,
      "preTyped": false,
      "cameraIgnore": false,
      "tokens": [
        {
          "text": "}, _ => {} }",
          "kind": "keyword"
        }
      ],
      "camera": {
        "zoom": 1,
        "tiltX": 3,
        "tiltY": -3,
        "tiltZ": -0.4,
        "mode": "wide"
      }
    },
    {
      "id": "drop",
      "lineNumber": 14,
      "indent": 0,
      "startSec": 38.1,
      "endSec": 39.6,
      "preTyped": false,
      "cameraIgnore": false,
      "tokens": [
        {
          "text": "drop(everything_we_built);",
          "kind": "keyword"
        }
      ],
      "camera": {
        "zoom": 1,
        "tiltX": 3,
        "tiltY": -3,
        "tiltZ": -0.4,
        "mode": "wide"
      }
    }
  ],
  "terminalLogs": [
    {
      "appearAtSec": 37.6,
      "kind": "error",
      "prefix": "Heart::Shattered",
      "text": "memory persists after December",
      "location": "december.rs:12"
    },
    {
      "appearAtSec": 39.5,
      "kind": "warn",
      "prefix": "drop",
      "text": "some things cannot be released",
      "location": "december.rs:14"
    }
  ]
};
export const ALT_SONG: SongScript = {...MAIN_SONG, id: 'alt'};
export function getSongScript(key: 'main' | 'alt'): SongScript { return key === 'alt' ? ALT_SONG : MAIN_SONG; }
