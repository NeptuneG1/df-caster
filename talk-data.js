// Scripts for the Talking points page, in show order. [CUT HERE IF SHORT] marks where the short version stops.
const TALK_SLIDES = [
 {
  "id": "prize-pool",
  "size": [1600, 899],
  "no": "1",
  "title": "Prize pool",
  "script": "Alright, let's talk about what these squads are actually playing for. Ten thousand US dollars in the cash prize pool, and half of that goes to one team. Five thousand dollars for the champions, and they're taking home AOC monitors on top of it.\n\nSecond place gets twenty-five hundred. So the difference between lifting the trophy and watching somebody else lift it? Half the money. That's one fight. Maybe one bad decision.\n\n[CUT HERE IF SHORT]\n\nBut here's the part I want you to watch tonight. Look at third, and then look at fourth. Third place gets fifteen hundred. Fourth drops all the way down to five hundred. That is a painful step to miss.\n\nSo even when a squad is out of the race for first, they are not done. They still have every reason to fight for that last kill, protect that last bag of loot, and get out alive.\n\nAll six squads here get paid something tonight. They earned that by making it this far. But nobody in this lobby came to the Grand Final for sixth place. They came for the one at the very top.",
  "lines": [
   "Ten thousand US dollars on the line, and half of it goes straight to the champions."
  ],
  "points": [
   "First place doubles second: 5,000 against 2,500 USD.",
   "The big gap is third to fourth: 1,500 drops to 500. Watch that fight late.",
   "Fifth gets 300, sixth gets 200. All six finalists get paid."
  ],
  "check": "Confirm the number of monitors with production before saying it."
 },
 {
  "id": "level-5-early-exchange",
  "size": [1600, 899],
  "no": "2",
  "title": "Level 5 early exchange",
  "script": "Let's start with something sneaky. Normally, level five armor only goes on sale after round three. But what if you don't want to wait? Well, there's another way in, and it starts with these little guys right here. The lucky wood sculptures.\n\nAfter round one, squads can trade them in. One sculpture and three helmet vouchers gets you a level five helmet. Two sculptures and four vest vouchers gets you the vest. So you could be wearing the good stuff two rounds before it hits the shop.\n\n[CUT HERE IF SHORT]\n\nSo where do you find them? They come from the bosses and the operations inside the match. And that means somebody has to go and do the dirty work.\n\nSo if you see a squad going after a boss early, and you're thinking, why are they over there, the fight is on the other side of the map? That's why. They're not lost. They're shopping.\n\nBut here's the catch. You can't hide a sculpture in your safe box. If you go down, you could lose it. So finding one is only half the job. You still have to walk out of there with it, while other squads would love to take it from you.\n\nBig risk, but imagine being the only player in the lobby with level five armor. That's a good day at work.",
  "lines": [
   "Want Level 5 armor before everyone else? Go find the lucky wood sculptures."
  ],
  "points": [
   "Opens after R1, two rounds before the normal Lv.5 purchase.",
   "Helmet: 1 sculpture + 3 helmet vouchers.",
   "Vest: 2 sculptures + 4 vest vouchers.",
   "Sculptures come from bosses and operations, so a squad hunting a boss early may be buying its armor."
  ],
  "check": "Sculptures can't go in the safe box, so a squad has to get out alive with them."
 },
 {
  "id": "gear-purchase",
  "size": [1600, 899],
  "no": "3",
  "title": "Gear purchase",
  "script": "So that's the shortcut. Now here's the regular shop, and just like real life, the good stuff is not available right away.\n\nBefore the match, squads can buy level three ammo and level four armor. That's enough to fight, but nobody is walking around feeling invincible. After round one, level four ammo opens up, and you'll notice the fights start ending faster.\n\nThen after round three, the big one. Level five ammo, level five helmets, level five vests. That's the moment this match gets serious.\n\n[CUT HERE IF SHORT]\n\nBut there's a limit. One level five helmet pack and one vest pack for each player, for the entire match. So when do you buy? If you use it early and lose it, that's it. You have to live with that.\n\nAnd if you're dreaming about level six armor, keep dreaming. The shop won't sell it to you at any point tonight.\n\nNow for our sniper fans. The AWM and the M82 are still here, but you can't buy the ammo. It only comes from airdrops, and you can't keep it in your safe box either. So if you see somebody holding one of those big snipers, every single bullet matters. Make it count, because you don't know when you're getting more.",
  "lines": [
   "The longer this goes, the harder everybody hits."
  ],
  "points": [
   "After R1: Lv.4 ammo opens.",
   "After R3: Lv.5 ammo, helmets and vests open, just as we move to Space City. New map, new gear.",
   "AWM and M82 ammo comes from airdrops only. Space City has none, so no fresh supply in R4 to R6.",
   "Lv.6 helmets and vests are never for sale."
  ],
  "check": "Lv.5 limits are per account: 240 ammo, 1 helmet pack, 1 vest pack. AWM and M82 ammo can't go in the safe box."
 },
 {
  "id": "match-point-system",
  "size": [1600, 899],
  "no": "4",
  "title": "Match point system",
  "script": "Okay, if you're new to this format, stay with me, because this is the most important thing you'll hear all night. Points do not win you this tournament. Points give you the chance to win it.\n\nHere's how it works. Every operator you eliminate is one point. Every two million in your stash is another point. And if you decode a MandelBrick, that's fifteen points in one go.\n\nGet to forty by the end of a round, and you are on match point. Then, in a later round, you have to decode one more brick. Do that, and it's over. You're the champions.\n\n[CUT HERE IF SHORT]\n\nNow think about what that does to the lobby. The moment a squad hits match point, everybody knows it. And when that squad picks up a brick, the whole server gets a red alert. So there's no sneaking your way to this title. You have to win it while everyone is running straight at you.\n\nAnd what if nobody on match point can finish the job? Then we go to squad points. So every kill, every bit of loot, all of it still counts.\n\nSo that's the question for tonight. Getting to forty is hard enough. Who can take that last step when everybody is trying to stop them?",
  "lines": [
   "Forty points opens the door. One brick walks you through it."
  ],
  "points": [
   "1 elimination = 1 point. Every full 2M in stash assets = 1 point. A decode = 15 points.",
   "One brick is worth 15 kills, or 30M in assets. That is why squads risk everything for it.",
   "No decode points in Round 1. From Round 2 on, it is always 15.",
   "If no match point squad decodes, squad points decide the ranking."
  ],
  "check": "A squad must settle at 40+ first, then decode in a LATER round. Reaching 40 and decoding in the same round does not win."
 },
 {
  "id": "operators-and-spawns",
  "size": [1600, 899],
  "no": "5–6",
  "title": "Operators and spawns",
  "script": "Now let's talk about who they can actually bring into the match. In a normal game, you find your favorite operator and you never let go. Not tonight. Each squad can only use the same operator twice, and then that operator is gone until the reset in round seven.\n\nSo you can't just lean on one comfortable lineup. With three players on the field for six rounds, a squad needs at least nine different operators to get through it.\n\n[CUT HERE IF SHORT]\n\nAnd that gives us a great little mind game. Do you bring your best lineup early and build a lead? Or do you save it for later, when somebody is on match point and the title is on the line? Keep an eye on that, because you'll see some teams run out of good options before others do.\n\nOne name you will not see at all is N-Two. Banned. Don't even ask.\n\nAs for where they start, every map has six fixed spawns, split into three tiers. The good news is that no squad gets the same tier two rounds in a row. So if your favorite team gets a rough start, relax. They'll get a different one next round. If they get a good one, they'd better use it, because it isn't staying.",
  "lines": [
   "You can't ride your favorite operator all day. Two picks each, then you need a new plan."
  ],
  "points": [
   "Three players over six rounds means at least nine different operators. Deep rosters get rewarded.",
   "Ask on air: who is saving their best operators, and who has already spent them?",
   "N-Two is banned.",
   "Six fixed spawns in three tiers. No squad gets the same tier twice in a row."
  ],
  "check": "This slide is shown twice. Operator limits reset in R7. The overtime slide says they also reset before each overtime round."
 },
 {
  "id": "overtime-grand-final-only",
  "size": [1600, 899],
  "no": "7",
  "title": "Overtime (Grand Final only)",
  "script": "So we have seven rounds to find a champion. But what if we get to the end of round seven, and nobody on match point has decoded that brick? Then we go to overtime.\n\nWe play round eight, and if we need it, round nine. The rule stays the same. If you're on match point, decode a MandelBrick and you are the champion. But after round nine, there's no more waiting. If nobody has done it, we go to squad points, and that decides everything.\n\n[CUT HERE IF SHORT]\n\nThere's a nice twist here too. In overtime, squads get to choose their spawn tier, and the order starts with total kills. Not who's leading. Who has been fighting the most. So if you've been aggressive all night, this is where it pays you back. You pick first.\n\nThe operator limits reset, so everybody can bring their favorites again. If we get there, expect to see the best lineups these teams have.\n\nBut the level five gear does not reset. If you spent it all earlier, you don't get more. And that's going to hurt somebody. The decisions you make early tonight can follow you all the way into overtime.\n\nSo we might not need these rounds at all. But if we do, clear your schedule, because nobody is going to bed early.",
  "lines": [
   "Before the match: Seven rounds to find a champion. If nobody can close it, we go to overtime.",
   "If it happens live: Seven rounds, and nobody could close. Now we go to overtime."
  ],
  "points": [
   "R8 and R9 only. If nobody closes by the end of R9, squad points decide it.",
   "Squads pick their spawn tier in draft order, then get a random spawn inside it.",
   "Draft order starts with total kills, so the most aggressive squad picks first even if it isn't leading."
  ],
  "check": "Operators reset. Lv.5 ammo, helmet and vest limits do not. Anyone who spent early feels it here."
 },
 {
  "id": "maps",
  "size": [1600, 899],
  "no": "8",
  "title": "Maps",
  "script": "So now you know the rules. Let's look at where all of this is going to happen, because every map asks these squads a different question.\n\nWe open on Zero Dam. There's no brick to decode here, so round one is all about the setup. Get your kills, get your loot, catch that airdrop, and get out with something to build on.\n\nThen we go to Brakkesh for two rounds, and this is where it gets messy. Now you have an airdrop and a MandelBrick on the same map. You probably can't have everything, so what do you want more?\n\n[CUT HERE IF SHORT]\n\nAfter that, three straight rounds in Space City. Remember that level five gear? It opens up right as we get there. And there are no airdrops, so there's no fresh sniper ammo coming in. The brick is the main event. And if somebody is already on match point, any one of these rounds could end the whole tournament.\n\nIf we're still playing in round seven, the map is a random draw. Brakkesh or Space City, nobody gets to choose. You'd better be ready for both.\n\nSo that's the road. Six squads, one trophy, and it all starts at the Dam.",
  "lines": [
   "We start at the Dam, we fight through Brakkesh, and then it's three straight rounds in Space City."
  ],
  "points": [
   "R1 Zero Dam: airdrop, no brick. Kills, loot and money.",
   "R2 and R3 Brakkesh: airdrop and brick, pulling squads two ways.",
   "R4 to R6 Space City: brick only, so the brick is the main event.",
   "R7: random draw, Brakkesh or Space City."
  ],
  "check": "Overtime: R8 is the map R7 did not use. R9 is a random draw."
 },
 {
  "id": "lower-third-overtime",
  "size": [439, 113],
  "no": "9",
  "title": "Lower third: overtime",
  "script": "So let me tell you where we are. If nobody on match point decodes a brick by the end of round seven, we go to overtime. Round eight, and then round nine if we need it.\n\n[CUT HERE IF SHORT]\n\nAnd round nine is the end of the road. If we still don't have a winning decode, we stop and we count the points. So for the squads on match point, time is running out. And for the squad leading on points? They might be very happy to make sure nobody touches that brick.",
  "lines": [
   "Last round. Decode it, or we count the points."
  ],
  "points": [
   "Use the line above at the start of R9.",
   "At the end of R7 with no winner: \"The championship is still open. We keep playing.\""
  ],
  "check": "Wait for the officials to confirm the result before calling a champion."
 },
 {
  "id": "lower-third-match-point",
  "size": [439, 113],
  "no": "10",
  "title": "Lower third: match point",
  "script": "And there it is! We have a squad on match point! Forty points on the board, and the door is now open.\n\nBut they haven't won anything yet. From the next round, they need to decode one MandelBrick, and this tournament is theirs.\n\n[CUT HERE IF SHORT]\n\nNow put yourself in the shoes of the other teams. You know exactly what they want. You know they have to go to that brick. So do you race them to it, or do you wait for them at the station? Because if you let them decode in peace, we all go home.",
  "lines": [
   "The door is open. Now they need the brick."
  ],
  "points": [
   "Use when a squad settles at 40+.",
   "When they start decoding: \"This is for the whole tournament! Somebody has to stop them!\""
  ],
  "check": "The winning decode has to come in a later round than the one where they reached 40."
 }
];
// Quick lines for moments in the match.
const TALK_LIVE = [
 [
  "A squad is close to 40",
  "One good round and they're on match point."
 ],
 [
  "A squad reaches 40",
  "The door is open. Now they need the brick."
 ],
 [
  "A match point squad starts decoding",
  "This is for the whole tournament! Somebody has to stop them!"
 ],
 [
  "Another squad decodes",
  "It doesn't win it, but that's fifteen points, and that changes the table."
 ],
 [
  "A match point squad gets wiped",
  "They had the key in their hand, and the lobby took it away."
 ],
 [
  "Round 3 ends",
  "Level 5 is on the shelf. Let's see who can afford to go shopping."
 ],
 [
  "Round 7 starts",
  "Operators are reset. Everybody gets their favorites back."
 ],
 [
  "Round 7 ends with no winner",
  "Seven rounds, and nobody could close. Now we go to overtime."
 ],
 [
  "Round 9 starts",
  "Last round. Decode it, or we count the points."
 ]
];
// What to say when a squad wins the title: by decode, on points after round 9, then their story.
const TALK_CHAMPIONS = [
 {"tag": "521", "name": "521 Esports", "names": "Aleo, HaiSak1, Ting2k5_1, wNwtr_2",
  "brick": "The decode is done! 521 Esports are your AOC Masters champions!",
  "points": "Nine rounds, and the points say it all! 521 Esports are your AOC Masters champions!",
  "story": ["They came into this final with the fewest qualifier points of all six squads. Twenty-two points in their first lobby. Nobody was picking them.", "And now nobody is above them. From the bottom of the list to the top of the podium, 521 are the champions!"]},
 {"tag": "EZQ", "name": "EZQ E-sport", "names": "Envyx, Aim2hit, HAWKEZ, Imserr",
  "brick": "They've got the brick, and they've got the title! EZQ are your AOC Masters champions!",
  "points": "We count the points, and it's EZQ! EZQ are your AOC Masters champions!",
  "story": ["Second place in the first qualifier. Second place again in the next one, even with more points than the winner.", "Always one step away. Well, not tonight. Tonight, EZQ finally finish first, and they picked the best possible day to do it!"]},
 {"tag": "LP", "name": "Little Pig", "names": "Lasthope, MaryJane, qeap, Zeliansy",
  "brick": "They close it again! Little Pig are your AOC Masters champions!",
  "points": "All nine rounds, and they are still on top! Little Pig are your AOC Masters champions!",
  "story": ["Two qualifiers, two lobby wins, and both of them finished early. Everybody in this lobby knew what Little Pig could do.", "Knowing it is one thing. Stopping it is another. Three lobbies, three wins, and the biggest one of all is theirs!"]},
 {"tag": "ROG", "name": "ROG Community ID", "names": "Array RED, Krekko, Ndawg, Zhavia",
  "brick": "The brick is decoded, and it's all over! ROG Community are your AOC Masters champions!",
  "points": "It goes to points, and nobody has more! ROG Community are your AOC Masters champions!",
  "story": ["In the first qualifier they won with the brick. In the second, they fought their way through with kills.", "We asked which ROG would show up tonight. Now we know. The one that lifts the trophy!"]},
 {"tag": "RXT", "name": "RXT", "names": "Erina, Na1Cha, Zhan",
  "brick": "That's the decode, and that's the tournament! RXT are your AOC Masters champions!",
  "points": "Count them up, and it's RXT! RXT are your AOC Masters champions!",
  "story": ["They lost their first qualifier lobby to Onic. Then they walked into a lobby full of qualifier winners, and beat every one of them.", "So maybe we should have seen this coming. The giant slayers had one more lobby to take, and they took it!"]},
 {"tag": "UC", "name": "UNDERCOVER", "names": "Mfy.webp, MRY.webp, PizzaBOYY, Xavy",
  "brick": "No more hiding now! UNDERCOVER decode it, and they are your AOC Masters champions!",
  "points": "Nine rounds, and they finish on top! UNDERCOVER are your AOC Masters champions!",
  "story": ["They won their first qualifier. They won their second qualifier. No finalist scored more on the way here.", "Everybody had a target on them, and it still wasn't enough. The frontrunners started in front, and they finish in front!"]}
];
