// Caster's meta notes for the What to expect box on the Match board. Update these when the meta changes.
const META_WEAPONS = {popular: ['M7', 'M250'], rising: ['K437']};
// ops: operator names as they appear on the Match board. Keyed by map.
const META_MAPS = {
  'zero-dam': {ops: ['Nox', 'Raptor'], brick: 'No brick this round', say: 'Raptor finds the fight, and Nox makes it hard to heal and walk away from it.'},
  'brakkesh': {ops: ['Gizmo', 'Shepherd', 'Uluru', 'Morse'], brick: 'Museum, Bazaar', say: 'Engineers hold the station, and Morse listens for who is coming. This lineup is built to protect a brick.'},
  'space-city': {ops: ['Tempest', 'Stinger', 'Luna', 'Uluru'], brick: 'Centrifuge, Black Chamber', say: 'Luna finds them, Tempest goes in, and Stinger keeps everyone alive.'}
};
// Shown on every map where the brick is in play.
const META_BRICK_LINE = 'One squad needs cover. Everyone else just needs a delay.';
