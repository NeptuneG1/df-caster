// Show rundown for 19 December 2026. Times are Thailand time (GMT+7). you: true marks the casters' segments.
const RUNDOWN_DATE = '2026-12-19';
const RUNDOWN = [
  {start: '15:45', mins: 15, title: 'Countdown', scene: 'Waiting'},
  {start: '16:00', mins: 5, title: 'Opening ceremony', scene: 'Emcee'},
  {start: '16:05', mins: 5, title: 'AOC campaign and product showcase', scene: 'Emcee'},
  {start: '16:10', mins: 10, title: 'Tournament introduction', scene: 'Emcee'},
  {start: '16:20', mins: 15, title: 'Caster introduction and pre-match analysis', scene: 'Caster', you: true, note: 'All eight main scripts take about 11 minutes in full, or 5 in the short version. Save time for the squads.', links: [['talk.html#prize-pool', 'Talking points'], ['history.html#opening', 'History']]},
  {start: '16:35', mins: 30, title: 'Round 1', scene: 'In game', you: true, note: 'Zero Dam. No brick this round.', links: [['map.html#match', 'Match board']]},
  {start: '17:05', mins: 30, title: 'Round 2', scene: 'In game', you: true, note: 'Brakkesh. The brick and Lv.4 ammo are now in play.', links: [['map.html#match', 'Match board']]},
  {start: '17:35', mins: 30, title: 'Round 3', scene: 'In game', you: true, note: 'Brakkesh. Lv.5 gear unlocks when this round ends.', links: [['map.html#match', 'Match board']]},
  {start: '18:05', mins: 5, title: 'Product showcase', scene: 'Emcee'},
  {start: '18:10', mins: 30, title: 'Round 4', scene: 'Caster, then in game', you: true, note: 'Space City. No airdrops from here to Round 6.', links: [['map.html#match', 'Match board'], ['talk.html#live', 'Live lines']]},
  {start: '18:40', mins: 30, title: 'Round 5', scene: 'In game', you: true, note: 'Space City. Watch for squads on match point.', links: [['map.html#match', 'Match board'], ['talk.html#live', 'Live lines']]},
  {start: '19:10', mins: 30, title: 'Round 6', scene: 'In game', you: true, note: 'Space City.', links: [['map.html#match', 'Match board'], ['talk.html#live', 'Live lines']]},
  {start: '19:40', mins: 5, title: 'Break', scene: 'Waiting, TVC'},
  {start: '19:45', mins: 30, title: 'Round 7', scene: 'Caster, then in game', you: true, note: 'Random map: Brakkesh or Space City. Operator limits reset.', links: [['map.html#match', 'Match board'], ['talk.html#live', 'Live lines']]},
  {start: '20:15', mins: 30, title: 'Round 8, overtime', scene: 'In game', you: true, maybe: true, note: 'Only if there is no winner after Round 7. The map Round 7 did not use.', links: [['map.html#match', 'Match board'], ['talk.html#lower-third-overtime', 'Overtime script']]},
  {start: '20:45', mins: 30, title: 'Round 9, last round', scene: 'In game', you: true, maybe: true, note: 'Only if there is still no winner. If nobody closes, points decide it.', links: [['map.html#match', 'Match board'], ['talk.html#live', 'Live lines']]},
  {start: '21:15', mins: 5, title: 'Match recap', scene: 'Caster', you: true, note: 'Wait for the officials to confirm the result.'},
  {start: '21:20', mins: 10, title: 'Champion interview', scene: 'Discord, caster', you: true},
  {start: '21:30', mins: 10, title: 'Closing ceremony', scene: 'Emcee'},
  {start: '21:40', mins: 5, title: 'End of livestream', scene: 'Emcee'}
];
