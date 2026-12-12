'use strict';
const DATA = {
  "powerups": {
    "Nitro": {
      "color": "#39e07a",
      "desc": "speed boost above top speed; invulnerable"
    },
    "Barge": {
      "color": "#ff5533",
      "desc": "short-range AoE ring, knocks cars sideways"
    },
    "Shunt": {
      "color": "#ff2244",
      "desc": "homing projectile, flips target"
    },
    "Shock": {
      "color": "#3399ff",
      "desc": "dome AoE ahead of race leader, slows"
    },
    "Mine": {
      "color": "#ffaa22",
      "desc": "dropped hazard, explodes on contact"
    },
    "Bolt": {
      "color": "#aaddff",
      "desc": "straight-line projectile x3"
    },
    "Repair": {
      "color": "#55ff88",
      "desc": "restores 3 health bars"
    },
    "Shield": {
      "color": "#ffffff",
      "desc": "10s invulnerable, double mass"
    }
  },
  "classes": {
    "C": {
      "name": "Class C",
      "speed": 1.0,
      "health": 5,
      "mass": 1.0
    },
    "B": {
      "name": "Class B",
      "speed": 1.12,
      "health": 6,
      "mass": 1.1
    },
    "A": {
      "name": "Class A",
      "speed": 1.25,
      "health": 7,
      "mass": 1.2
    },
    "S": {
      "name": "Supercar",
      "speed": 1.4,
      "health": 8,
      "mass": 1.3
    }
  },
  "cars": [
    {
      "name": "Corvane M9 Tuned",
      "cls": "A",
      "color": "#3366cc"
    },
    {
      "name": "Corvane M9 Drift",
      "cls": "B",
      "color": "#cc3333"
    },
    {
      "name": "Tarn Orbit RS Race",
      "cls": "B",
      "color": "#44aa55"
    },
    {
      "name": "Bison Charger-8",
      "cls": "S",
      "color": "#ddaa22"
    }
  ],
  "events": [
    {
      "name": "URBAN BELT CHALLENGE",
      "track": "Hackney Urban Belt",
      "diff": "Easy",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 3"
    },
    {
      "name": "FAN AWARD: SHOREDITCH",
      "track": "Hackney Shoreditch Sweep",
      "diff": "Easy",
      "laps": 2,
      "cars": 10,
      "goal": "Earn 250 Fans"
    }
  ],
  "tracks": {
    "Hackney Urban Belt": [
      [
        100,
        700
      ],
      [
        100,
        300
      ],
      [
        300,
        180
      ],
      [
        560,
        140
      ],
      [
        780,
        220
      ],
      [
        860,
        420
      ],
      [
        720,
        560
      ],
      [
        480,
        620
      ],
      [
        240,
        600
      ],
      [
        80,
        560
      ]
    ],
    "Hackney Shoreditch Sweep": [
      [
        120,
        650
      ],
      [
        160,
        380
      ],
      [
        340,
        240
      ],
      [
        620,
        220
      ],
      [
        820,
        360
      ],
      [
        840,
        560
      ],
      [
        600,
        660
      ],
      [
        300,
        680
      ],
      [
        140,
        640
      ]
    ]
  },
  "physics": {
    "accel": 60,
    "brake": 140,
    "maxSpeed": 190,
    "reverse": 60,
    "turnRate": 2.6,
    "grip": 6.0,
    "offroadMul": 0.45,
    "nitroMul": 1.8,
    "nitroTime": 1.6,
    "shieldTime": 10,
    "mineLife": 12,
    "shuntLife": 8,
    "bargeRange": 46
  },
  "fans": {
    "hit": 6,
    "shunt": 6,
    "shock": 5,
    "nitroOvertake": 8,
    "finishBase": 50,
    "winBonus": 200,
    "goalBonus": 300
  },
  "lapsDefault": 2
};
if (typeof module !== 'undefined') module.exports = DATA;
