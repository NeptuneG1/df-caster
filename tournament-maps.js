// AOC Master map details, shared by the Mechanics page and the Match board.
// Positions are fractions of the 2048 px Operations maps.
const TOURNAMENT_POINTS = {"zero": {"spawn": [["T1", 0.4096, 0.2585], ["T1", 0.6515, 0.3602], ["T2", 0.2763, 0.2381], ["T2", 0.7629, 0.467], ["T3", 0.3499, 0.4085], ["T3", 0.5662, 0.4888]], "air1": [[0.5499, 0.2312], [0.4643, 0.4125], [0.6017, 0.4871]], "air2": [[0.4521, 0.2437], [0.6042, 0.3338], [0.5249, 0.4233]]}, "brakkesh": {"spawn": [["T1", 0.5239, 0.3898], ["T1", 0.4174, 0.5163], ["T2", 0.4624, 0.655], ["T2", 0.5683, 0.655], ["T3", 0.3242, 0.2995], ["T3", 0.6181, 0.3068]], "air1": [[0.5354, 0.4344], [0.4769, 0.4904]], "air2": [[0.4875, 0.5341], [0.5408, 0.5286]], "brick": [[0.4955, 0.4903]], "station": [["1", 0.5262, 0.3721, "Bazaar", -1], ["2", 0.629, 0.3898, "Ahsarah Camp", -1], ["3", 0.6137, 0.6132, "Reservoir", 1], ["4", 0.4009, 0.4667, "Ruins", -1], ["5", 0.4813, 0.4631, "Museum", -1]]}, "space": {"spawn": [["T1", 0.5792, 0.3394], ["T1", 0.2908, 0.439], ["T2", 0.4691, 0.2464], ["T2", 0.6703, 0.5098], ["T3", 0.6513, 0.2392], ["T3", 0.2896, 0.3008]], "brick": [[0.4958, 0.4576]], "station": [["1", 0.4538, 0.4442, "Centrifuge", -1], ["2", 0.5426, 0.4662, "Black Chamber", -1], ["4", 0.5793, 0.2854, "Sand area", -1], ["5", 0.3456, 0.3479, "Dormitory", -1], ["6", 0.5597, 0.596, "Greenbelt", -1]]}};
const TOURNAMENT_LAYERS = {brick:['Mandelbrick', '#ffd633'], station:['Decoding stations', '#59f28c'], air1:['First airdrop', '#ff801f'], air2:['Second airdrop', '#33d9f2'], spawn:['Spawns', '#b7c7ca']};
const TOURNAMENT_TIERS = {T1:'#ed4047', T2:'#facc40', T3:'#5c9eff'};
const TOURNAMENT_MAPS = {
  'zero-dam': {
    key: 'zero',
    time: [['0:00','Lever exit can be pulled'],['2:00','Break Operation starts. Its mission room always has Lucky Wood Sculptures'],['3:00','First airdrop: a fully kitted AWM or M82 with 5 rounds'],['5:00','Paid, Maintenance Tunnel and Dam Top exits open'],['6:00','Second airdrop: high-value supplies and a Lucky Wood Sculpture'],['15:00','Round ends']],
    exits: [['Lever','0:00','1 lever, 3-minute wait, no cooldown'],['Paid','5:00','20,000 Tekniq Alloy earned in the round, 3 slots'],['Maintenance Tunnel','5:00','Dam East spawns only, drop your backpack, 1 slot'],['Dam Top','5:00','Dam West spawns only, carry 30 kg or less, 1 slot']],
    boss: "Guard Captain Saeed. Always spawns."
  },
  'brakkesh': {
    key: 'brakkesh',
    time: [['0:00','Lever exit can be pulled'],['1:00','Mandelbrick unlocks'],['5:00','First airdrop: a fully kitted AWM or M82 with 5 rounds'],['6:00','Operation Asylum exit opens (escort the doctor)'],['8:00','Valley Road and Tower of Babel exits open'],['9:00','Second airdrop: high-value supplies and a Lucky Wood Sculpture'],['18:00','Round ends']],
    exits: [['Lever','0:00','1 lever, 4-minute wait'],['Escort the doctor','6:00','Finish Operation Asylum'],['Valley Road','8:00','Drop your backpack, 1 slot'],['Tower of Babel rooftop','8:00','Hand in 2 Operator Dog Tags, 1 slot']],
    boss: "Armed Helicopter. Always spawns and always gives a Lucky Wood Sculpture."
  },
  'space-city': {
    key: 'space',
    time: [['0:00','Blue Room and Centrifuge Room levers can be pulled'],['1:00','Mandelbrick unlocks'],['8:00','Test Range exit opens'],['9:20','Black Chamber and Buoyancy Lab random levers and the Operation Ascended exit open'],['18:00','Round ends']],
    exits: [['Levers','0:00','2 levers needed, 4-minute wait'],['Test Range','8:00','Drop your backpack, 1 slot'],['Operation Ascended','9:20','Finish the mission']],
    boss: "Desmoulins always spawns, in the Core Area or the Launch Area. Hudson does not spawn. Broken Bridge and Operation Ascended always happen."
  }
};
