// Qualifier results and storylines for the six Grand Finals squads. Q1 and Q2 are the two qualifier rounds.
const TEAM_HISTORY = {
 "opening": "Six squads, one lobby. Reach 40 points, decode a MandelBrick in a later round, and the $5,000 title is yours.",
 "teams": [
  {
   "tag": "UC",
   "players": ["Mfy.webp", "MRY.webp", "PizzaBOYY", "Xavy"],
   "past": [],
   "name": "UNDERCOVER",
   "rounds": [
    {
     "lobby": 3,
     "place": "1st",
     "total": 90,
     "kills": 23,
     "stash": 41.47,
     "assets": 20,
     "decode": 47,
     "played": 5
    },
    {
     "lobby": 3,
     "place": "1st",
     "total": 62,
     "kills": 27,
     "stash": 39.19,
     "assets": 19,
     "decode": 16,
     "played": 7
    }
   ],
   "nick": "The Frontrunners",
   "story": [
    "Won both lobbies: Q1 closed early in 5 rounds (90 pts), Q2 won on points over all 7 rounds (62 pts).",
    "Most combined points (152), kill points (50) and stash value (80.66M) of the six finalists, across 12 rounds.",
    "Pace: 18.0 per round in Q1, 8.9 in Q2."
   ],
   "checks": [],
   "rule": "The overtime spawn-tier draft is kills first (§5.2), using Finals numbers, so they must earn it again.",
   "air": "UNDERCOVER banked about 40M of stash value in each lobby they won. In this lobby, 40 points is Match Point."
  },
  {
   "tag": "LP",
   "players": ["Lasthope", "MaryJane", "qeap", "Zeliansy"],
   "past": [],
   "name": "Little Pig",
   "rounds": [
    {
     "lobby": 4,
     "place": "1st",
     "total": 76,
     "kills": 25,
     "stash": 43.94,
     "assets": 21,
     "decode": 30,
     "played": 3
    },
    {
     "lobby": 2,
     "place": "1st",
     "total": 62,
     "kills": 22,
     "stash": 18.17,
     "assets": 9,
     "decode": 31,
     "played": 6
    }
   ],
   "nick": "The Closers",
   "story": [
    "Q1: closed their lobby in just 3 rounds with 76 pts, 30 from decodes. Q2: won again in 6 rounds with 62 pts.",
    "Stash fell from 43.94M to 18.17M between rounds, yet they still won. Less loot, same two decodes.",
    "EZQ scored 63 to their 62 in Q2 and finished second, which fits the instant-win rule (§2.2)."
   ],
   "checks": [],
   "rule": "A Match Point squad starting a decode triggers a global red alert (§3), and they still ended both lobbies early.",
   "air": "When Little Pig light up the red alert, everyone is warned. In qualifiers, it didn't matter."
  },
  {
   "tag": "ROG",
   "players": ["Array RED", "Krekko", "Ndawg", "Zhavia"],
   "past": [["Array RED, Krekko, Ndawg, Zhavia", "Runners-up at Indonesia's National Championship Season 3 (August to September 2026), which sent them to the Pan-Pacific Operations Cup in October.", "https://liquipedia.net/deltaforce/Delta_Force_National_Championship/2026/Season_3/PC/Operations"]],
   "name": "ROG Community ID",
   "rounds": [
    {
     "lobby": 2,
     "place": "1st",
     "total": 75,
     "kills": 15,
     "stash": 27.17,
     "assets": 13,
     "decode": 47,
     "played": 4
    },
    {
     "lobby": 1,
     "place": "2nd",
     "total": 60,
     "kills": 31,
     "stash": 27.27,
     "assets": 13,
     "decode": 16,
     "played": 7
    }
   ],
   "nick": "The Shapeshifters",
   "story": [
    "Q1: won in 4 rounds with 75 pts, 47 from decodes and only 15 from kills.",
    "Q2: 31 kill points, the most of any finalist that round, finishing 2nd with 60 behind RXT.",
    "Their Q2 lobby held five of the eight Q1 lobby winners, and they got through it."
   ],
   "checks": [],
   "rule": "Each kill pays 0.8M and Lv.5 gear unlocks after round 3 of the final (§4.3, §4.5), so kills fund upgrades fast.",
   "air": "They won Qualifier Round 1 off the MandelBrick, then got through Round 2 on gunfights. Which ROG shows up tonight?"
  },
  {
   "tag": "RXT",
   "players": ["Erina", "Na1Cha", "Zhan"],
   "past": [["Na1Cha, Zhan", "On the team that placed 3rd at Taiwan's Major Six 2026 and qualified for the Pan-Pacific Operations Cup in October.", "https://liquipedia.net/deltaforce/Pan-Pacific_Operations_Cup/2026/S2"]],
   "name": "RXT",
   "rounds": [
    {
     "lobby": 7,
     "place": "2nd",
     "total": 48,
     "kills": 15,
     "stash": 36.4,
     "assets": 18,
     "decode": 15,
     "played": 5
    },
    {
     "lobby": 1,
     "place": "1st",
     "total": 71,
     "kills": 21,
     "stash": 37.44,
     "assets": 18,
     "decode": 32,
     "played": 7
    }
   ],
   "nick": "The Giant Slayers",
   "story": [
    "Q1: 2nd to Onic (48 pts) in a lobby that ended after 5 rounds.",
    "Q2: won a lobby with five Q1 lobby winners, 71 pts over all 7 rounds, the top Q2 score of any team.",
    "Pace barely moved (9.6 to 10.1 per round); the change was winning the lobby. Onic, who beat them in Q1, finished 6th."
   ],
   "checks": [],
   "rule": "If no Match Point squad decodes by the end of overtime in round 9, total points decide (§2.3). Operator limits reset in round 7 and overtime (§4.1).",
   "air": "RXT lost to Onic in Qualifier Round 1, then finished 58 points ahead of them in Qualifier Round 2."
  },
  {
   "tag": "EZQ",
   "players": ["Envyx", "Aim2hit", "HAWKEZ", "Imserr"],
   "past": [["Envyx", "4th at the first Delta Force Operations World Championship (Hangzhou, September 2025).", "https://liquipedia.net/deltaforce/Bonnieeeee"], ["Envyx", "Won the Delta Force Invitational Thailand in July 2025.", "https://liquipedia.net/deltaforce/Delta_Force_Invitational_Thailand"], ["HAWKEZ, Imserr", "Played the Pan-Pacific Operations Cup in May 2026, on the roster that qualified as Thailand's Operations Showdown champions.", "https://liquipedia.net/deltaforce/Pan-Pacific_Operations_Cup/2026"], ["Aim2hit, Envyx", "Both on a Pan-Pacific Warfare Cup 2026 roster.", "https://liquipedia.net/deltaforce/Pan-Pacific_Warfare_Cup/2026"]],
   "name": "EZQ E-sport",
   "rounds": [
    {
     "lobby": 6,
     "place": "2nd",
     "total": 63,
     "kills": 20,
     "stash": 25.36,
     "assets": 12,
     "decode": 31,
     "played": 7
    },
    {
     "lobby": 2,
     "place": "2nd",
     "total": 63,
     "kills": 18,
     "stash": 26.41,
     "assets": 13,
     "decode": 32,
     "played": 6
    }
   ],
   "nick": "The Team That Out-Scored the Winner",
   "story": [
    "63 pts in both rounds, 2nd in their lobby both times, with two decodes each round (31 and 32 decode pts).",
    "Q1 went all 7 rounds; Q2 ended after 6. Pace 9.0 to 10.5 per round.",
    "In Q2 they had one more point than Little Pig and still came second."
   ],
   "checks": [],
   "rule": "Ties go Total > Kills > Earliest Kill Time > Asset Pts > Stash value (§2.3), so one kill can decide a tie.",
   "air": "EZQ outscored the winner in Qualifier Round 2 and still came second. That is what Match Point does."
  },
  {
   "tag": "521",
   "players": ["Aleo", "HaiSak1", "Ting2k5_1", "wNwtr_2"],
   "past": [["Aleo, HaiSak1, wNwtr_2", "5th with 521 at the Ultimate Tournament Winter 2026 (PC). HaiSak1 and wNwtr_2 took one MVP each.", "https://liquipedia.net/deltaforce/Delta_Force_Ultimate_Tournament/2026/Winter/PC"], ["Ting2k5_1", "Won the Ultimate Tournament Winter 2026 PC qualifier with CLW10, and took an MVP at the main event.", "https://liquipedia.net/deltaforce/Ting2k5"]],
   "name": "521 Esports",
   "rounds": [
    {
     "lobby": 4,
     "place": "2nd",
     "total": 22,
     "kills": 12,
     "stash": 18.04,
     "assets": 9,
     "decode": 1,
     "played": 3
    },
    {
     "lobby": 3,
     "place": "2nd",
     "total": 56,
     "kills": 16,
     "stash": 16.58,
     "assets": 8,
     "decode": 32,
     "played": 7
    }
   ],
   "nick": "The Decoders",
   "story": [
    "Q1: 22 pts looks low only because Little Pig ended that lobby after 3 rounds (7.3 per round). Q2: 56 pts in 7 (8.0).",
    "The real change is decoding: 1 decode pt in Q1 (no brick in Round 1, §5.1), then 32 in Q2."
   ],
   "checks": [],
   "rule": "An interrupted decode loses 30 sec, down to a 1:30 floor (§3), which favors teams that contest bricks.",
   "air": "521 learned to decode. In a final with 15 points on every brick, that skill is worth more."
  }
 ],
 "lobbies": [
  {
   "1": [
    [
     "จักรพรรดิมารโลหิต",
     65,
     14,
     20,
     31,
     "40.01M"
    ],
    [
     "DRC",
     31,
     9,
     6,
     16,
     "13.90M"
    ],
    [
     "RX",
     10,
     7,
     3,
     0,
     "7.93M"
    ],
    [
     "原點電競",
     10,
     7,
     3,
     0,
     "7.38M"
    ],
    [
     "The Expendables",
     10,
     6,
     3,
     1,
     "7.97M"
    ]
   ],
   "2": [
    [
     "ROG Community ID",
     75,
     15,
     13,
     47,
     "27.17M"
    ],
    [
     "ANL",
     18,
     8,
     10,
     0,
     "20.26M"
    ],
    [
     "XG",
     16,
     6,
     9,
     1,
     "18.34M"
    ],
    [
     "BY Team",
     6,
     3,
     3,
     0,
     "6.26M"
    ]
   ],
   "4": [
    [
     "Little Pig",
     76,
     25,
     21,
     30,
     "43.94M"
    ],
    [
     "521 Esports",
     22,
     12,
     9,
     1,
     "18.04M"
    ],
    [
     "R1",
     7,
     3,
     3,
     1,
     "6.96M"
    ],
    [
     "TARUNK X VALHALLA",
     4,
     1,
     3,
     0,
     "6.75M"
    ],
    [
     "ARC",
     3,
     1,
     2,
     0,
     "5.13M"
    ],
    [
     "90 slupp gaming",
     3,
     1,
     2,
     0,
     "5.24M"
    ]
   ],
   "5": [
    [
     "JFD",
     67,
     15,
     6,
     46,
     "13.75M"
    ],
    [
     "SamoAgoFans",
     36,
     12,
     9,
     15,
     "18.39M"
    ],
    [
     "6663",
     24,
     12,
     10,
     2,
     "21.12M"
    ],
    [
     "Jamal And Friends",
     14,
     7,
     6,
     1,
     "13.46M"
    ]
   ],
   "6": [
    [
     "NIG",
     78,
     31,
     16,
     31,
     "33.01M"
    ],
    [
     "EZQ E-sport",
     63,
     20,
     12,
     31,
     "25.36M"
    ],
    [
     "Free Agent",
     56,
     29,
     9,
     18,
     "19.66M"
    ],
    [
     "Very Good",
     42,
     18,
     9,
     15,
     "18.11M"
    ],
    [
     "Turkey King",
     6,
     3,
     2,
     1,
     "4.17M"
    ]
   ],
   "7": [
    [
     "Onic",
     62,
     26,
     20,
     16,
     "40.10M"
    ],
    [
     "RXT",
     48,
     15,
     18,
     15,
     "36.40M"
    ],
    [
     "GS",
     41,
     13,
     11,
     17,
     "22.00M"
    ],
    [
     "最後的男同戰士",
     27,
     7,
     4,
     16,
     "8.21M"
    ],
    [
     "Aurora Mellifluous",
     6,
     4,
     2,
     0,
     "5.49M"
    ],
    [
     "英俊電競",
     6,
     4,
     2,
     0,
     "5.53M"
    ]
   ],
   "8": [
    [
     "MooGrob Gang",
     93,
     25,
     22,
     46,
     "44.68M"
    ],
    [
     "les",
     59,
     18,
     9,
     32,
     "19.57M"
    ],
    [
     "NJTEAM",
     46,
     20,
     11,
     15,
     "22.81M"
    ],
    [
     "QUANTUM",
     13,
     8,
     3,
     2,
     "6.35M"
    ]
   ],
   "3": [
    [
     "UNDERCOVER",
     90,
     23,
     20,
     3,
     47,
     "41.47M"
    ],
    [
     "火辣菇頭",
     35,
     13,
     6,
     1,
     16,
     "13.75M"
    ],
    [
     "ACELGaming",
     25,
     18,
     6,
     0,
     1,
     "12.16M"
    ],
    [
     "ZERO",
     4,
     2,
     2,
     0,
     0,
     "5.96M"
    ],
    [
     "HeartBreak",
     3,
     0,
     3,
     0,
     0,
     "7.61M"
    ]
   ]
  },
  {
   "1": [
    [
     "RXT",
     71,
     21,
     18,
     2,
     32,
     "37.44M"
    ],
    [
     "ROG Community ID",
     60,
     31,
     13,
     1,
     16,
     "27.27M"
    ],
    [
     "NIK",
     44,
     30,
     14,
     0,
     0,
     "29.68M"
    ],
    [
     "MooGrob Gang",
     29,
     8,
     4,
     1,
     17,
     "8.98M"
    ],
    [
     "จักรพรรดิมารโลหิต",
     17,
     13,
     4,
     0,
     0,
     "9.35M"
    ],
    [
     "Onic",
     13,
     9,
     3,
     0,
     1,
     "6.95M"
    ]
   ],
   "2": [
    [
     "Little Pig",
     62,
     22,
     9,
     2,
     31,
     "18.17M"
    ],
    [
     "EZQ E-sport",
     63,
     18,
     13,
     2,
     32,
     "26.41M"
    ],
    [
     "NJTEAM",
     33,
     15,
     3,
     1,
     15,
     "7.85M"
    ],
    [
     "SamoAgoFans",
     28,
     20,
     7,
     0,
     1,
     "15.56M"
    ],
    [
     "火辣菇頭",
     21,
     13,
     7,
     0,
     1,
     "14.87M"
    ],
    [
     "DRC",
     7,
     4,
     3,
     0,
     0,
     "6.95M"
    ]
   ],
   "3": [
    [
     "UNDERCOVER",
     62,
     27,
     19,
     1,
     16,
     "39.19M"
    ],
    [
     "521 Esports",
     56,
     16,
     8,
     2,
     32,
     "16.58M"
    ],
    [
     "FA",
     52,
     27,
     9,
     1,
     16,
     "18.46M"
    ],
    [
     "LES",
     47,
     16,
     15,
     1,
     16,
     "31.39M"
    ],
    [
     "JFD",
     34,
     15,
     3,
     1,
     16,
     "7.44M"
    ],
    [
     "ANL",
     20,
     15,
     5,
     0,
     0,
     "11.29M"
    ]
   ]
  }
 ],
 "noData": {
  "1": [
   "NiGou(泥狗)"
  ],
  "2": [],
  "4": [],
  "5": [],
  "6": [
   "KAZOKU ESPORT"
  ],
  "7": [],
  "8": [
   "E3 Esports"
  ]
 }
};
