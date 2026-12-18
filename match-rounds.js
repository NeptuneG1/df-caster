// Round tracker for the Match board: each squad's operators and spawn tier for rounds 1 to 9.
// The squads' saved operators are always the lineup of the open round, so every other page keeps working as before.
const ROUND_KEY = 'df-caster-rounds';
const ROUND_COUNT = 9;
const ROUND_MAP_KEY = 'df-caster-round-maps';
// AOC Master schedule. 'draw' is chosen live, 'other' is the draw map the round before did not use.
const DEFAULT_ROUND_MAPS = {auto: true, maps: ['zero-dam', 'brakkesh', 'brakkesh', 'space-city', 'space-city', 'space-city', 'draw', 'other', 'draw'], pool: ['brakkesh', 'space-city']};
const MAX_USES = 2;
const ROUND_TIERS = ['T1', 'T2', 'T3'];
// Blocked operators cannot be picked. The others only carry a warning.
const BLOCKED_OPS = {'n-two': 'Banned'};
const WARNED_OPS = {martelo: 'Newer than server'};
let resetArmed = 0;
let routesArmed = 0;
let roundShown = 0;

function readRounds() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(ROUND_KEY) || 'null'); } catch {}
  const round = Number(saved?.round);
  return {round: round >= 1 && round <= ROUND_COUNT ? Math.floor(round) : 1, rounds: saved?.rounds && typeof saved.rounds === 'object' ? saved.rounds : {}, picks: saved?.picks && typeof saved.picks === 'object' ? saved.picks : {}};
}
function saveRounds(data) {
  try { localStorage.setItem(ROUND_KEY, JSON.stringify(data)); return true; }
  catch { tell('Browser storage is full. The round was not saved.'); return false; }
}
const roundEntry = (data, round, id) => data.rounds[round]?.[id];
const roundOps = (data, round, id) => [0, 1, 2].map(slot => operatorKey(roundEntry(data, round, id)?.ops?.[slot] || ''));
function setRoundEntry(data, round, id, changes) {
  data.rounds[round] ||= {};
  data.rounds[round][id] = {...data.rounds[round][id], ...changes};
}
function readRoundMaps() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(ROUND_MAP_KEY) || 'null'); } catch {}
  return {
    auto: saved?.auto !== false,
    maps: DEFAULT_ROUND_MAPS.maps.map((value, index) => typeof saved?.maps?.[index] === 'string' ? saved.maps[index] : value),
    pool: Array.isArray(saved?.pool) ? saved.pool : DEFAULT_ROUND_MAPS.pool
  };
}
// Operations maps, with any screenshot maps added on this browser.
const roundMapList = () => [...mapPool('operations'), ...Object.keys(saved).filter(id => id.startsWith('operations/custom-')).map(id => [id.split('/')[1], saved[id].mapName || 'Screenshot map'])];
const roundMapName = id => roundMapList().find(item => item[0] === id)?.[1] || 'Map not found';
// The map for a round, or '' when it still has to be chosen.
function roundMap(data, settings, round) {
  const value = settings.maps[round - 1];
  if (value === 'other') {
    const before = round > 1 ? roundMap(data, settings, round - 1) : '';
    const rest = settings.pool.filter(id => id !== before);
    if (settings.pool.includes(before) && rest.length === 1) return rest[0];
  } else if (value !== 'draw') return value;
  return settings.pool.includes(data.picks[round]) ? data.picks[round] : '';
}
// Puts the open round's map on screen and keeps the same squad selected.
function showRoundMap() {
  const settings = readRoundMaps();
  const data = readRounds();
  const id = roundMap(data, settings, data.round);
  if (!settings.auto || !id || gesture || (mode === 'operations' && map === id)) return;
  if (!roundMapList().some(item => item[0] === id)) { tell(`Round ${data.round} uses a map that is no longer here. Change it in Round maps.`); return; }
  const squadId = team()?.squadId;
  persist();
  if (mode !== 'operations') { mode = 'operations'; $('mode').value = mode; populateMaps(); }
  if (map !== id) { map = id; $('map').value = id; load(); }
  const item = squadId && doc.teams.find(entry => entry.squadId === squadId);
  if (item) { doc.active = item.id; renderTeams(); renderRoutes(); }
}
// Each round keeps its own routes. The teams on a map always hold the routes of doc.routeRound;
// the other rounds wait in doc.routes. Returns true when the routes on screen changed.
function alignRoutes() {
  const data = readRounds();
  const round = data.round;
  if (!doc || doc.routeRound === round) return false;
  const drawn = doc.teams.filter(item => matchPoints(item));
  let from = doc.routeRound;
  if (!from) {
    // Routes drawn before rounds existed go to the open round if it uses this map, else to the first round that does.
    const settings = readRoundMaps();
    const uses = number => mode === 'operations' && roundMap(data, settings, number) === map;
    from = !drawn.length || uses(round) ? round : Array.from({length: ROUND_COUNT}, (_, index) => index + 1).find(uses) || round;
  }
  if (from !== round) {
    doc.routes ||= {};
    if (drawn.length) doc.routes[from] = drawn.map(({id, squadId, name, color, segments}) => ({id, squadId, name, color, segments}));
    else delete doc.routes[from];
    doc.teams.forEach(item => { item.segments = []; });
    const waiting = (doc.routes[round] || []).filter(entry => {
      const item = doc.teams.find(other => other.id === entry.id) || doc.teams.find(other => entry.squadId ? other.squadId === entry.squadId : sameName(other.name, entry.name));
      if (item) item.segments = entry.segments;
      else if (doc.teams.length < 24) doc.teams.push({...entry});
      else return true;
      return false;
    });
    if (waiting.length) doc.routes[round] = waiting; else delete doc.routes[round];
    history = [];
    future = [];
  }
  doc.routeRound = round;
  persist();
  return from !== round;
}
function showRoundRoutes() {
  if (!alignRoutes()) return;
  matchSquads(true);
  showMapTitle();
  renderTeams(); renderRoutes();
}
// An imported file replaces the routes of one round and leaves the other rounds alone.
function keepRoundRoutes(old, next) {
  if (!old?.routeRound) return;
  next.routes = {...old.routes};
  next.routeRound = document.body.classList.contains('match-view') ? readRounds().round : old.routeRound;
  if (next.routeRound !== old.routeRound) {
    const drawn = old.teams.filter(item => matchPoints(item));
    if (drawn.length) next.routes[old.routeRound] = drawn;
    delete next.routes[next.routeRound];
  }
}
// Copies the lineup on screen into the open round.
function syncRound(squads = readMatchSquads()) {
  const data = readRounds();
  const before = JSON.stringify(data);
  squads.forEach(squad => {
    const ops = squad.players.map(player => operatorKey(player.operator));
    if (ops.some(Boolean) || roundEntry(data, data.round, squad.squadId)) setRoundEntry(data, data.round, squad.squadId, {ops});
  });
  if (JSON.stringify(data) !== before) saveRounds(data);
  return data;
}
// The limit covers rounds 1 to 6 together. Round 7 and each overtime round start from zero.
const limitRounds = round => round < 7 ? [1, 2, 3, 4, 5, 6] : [round];
// Every round this operator was used in, once per player. One slot can be left out while it is being changed.
function operatorUses(data, id, key, round = data.round, skipSlot = -1) {
  return limitRounds(round).flatMap(number => roundOps(data, number, id).map((op, slot) => op === key && !(number === round && slot === skipSlot) ? number : 0).filter(Boolean));
}
const roundList = rounds => [...new Set(rounds)].map(round => `R${round}`).join(', ');

// Popular picks for the open round's map, with how many squads are running each one right now.
function renderExpect(squads, mapId) {
  const meta = META_MAPS[mapId];
  $('matchExpect').hidden = !meta;
  if (!meta) return;
  const running = key => squads.filter(squad => squad.players.some(player => operatorKey(player.operator) === key)).length;
  $('matchExpectBody').innerHTML = `<ul>${meta.ops.map(name => {
    const op = matchOp(name), count = running(operatorKey(name));
    return `<li class="${count ? 'seen' : ''}">${matchFace(op)}<div><strong>${escapeText(op.name)}</strong><span>${count ? `${count} ${count === 1 ? 'squad' : 'squads'}` : 'Not picked'}</span></div></li>`;
  }).join('')}</ul>
    <dl><div><dt>Decoding</dt><dd>${escapeText(meta.brick)}</dd></div><div><dt>Weapons</dt><dd>${escapeText(META_WEAPONS.popular.join(', '))}. On the rise: ${escapeText(META_WEAPONS.rising.join(', '))}</dd></div></dl>
    <p>${escapeText(meta.say)}</p>${mapId === 'zero-dam' ? '' : `<p>${escapeText(META_BRICK_LINE)}</p>`}`;
}
function renderRounds(squads, current) {
  const data = syncRound(squads);
  const filled = number => squads.some(squad => roundOps(data, number, squad.squadId).some(Boolean) || roundEntry(data, number, squad.squadId)?.tier);
  const canCopy = data.round > 1 && squads.some(squad => !roundOps(data, data.round, squad.squadId).some(Boolean) && roundOps(data, data.round - 1, squad.squadId).some(Boolean));
  const settings = readRoundMaps();
  const mapId = roundMap(data, settings, data.round);
  const choose = settings.maps[data.round - 1] === 'draw' || (settings.maps[data.round - 1] === 'other' && (!mapId || Boolean(data.picks[data.round])));
  $('matchRounds').innerHTML = `<div class="mr-tabs" role="group" aria-label="Round">${Array.from({length: ROUND_COUNT}, (_, index) => index + 1).map(number => `<button type="button" id="mbRound-${number}" data-round="${number}" aria-pressed="${number === data.round}" aria-label="Round ${number}${filled(number) ? ', has entries' : ''}"${filled(number) ? ' class="filled"' : ''}>R${number}</button>`).join('')}</div>
    <div class="mr-line"><p><b>Round ${data.round}</b> · ${mapId ? escapeText(roundMapName(mapId)) : 'choose the map'}</p><button type="button" id="mbRoundMaps">Round maps</button></div>${choose ? `<div class="mr-line mr-draw" role="group" aria-label="Map for round ${data.round}"><p>Map drawn</p>${settings.pool.map(id => `<button type="button" id="mbDraw-${escapeText(id)}" data-draw="${escapeText(id)}" aria-pressed="${id === mapId}">${escapeText(roundMapName(id))}</button>`).join('')}</div>` : ''}${canCopy ? `<button type="button" id="mbCopyRound">Copy R${data.round - 1} lineups</button>` : ''}`;
  renderExpect(squads, mapId);
  const squad = squads[current];
  roundShown = data.round;
  if (!squad) { $('matchUses').innerHTML = ''; return; }
  const used = MATCH_OPS.map(op => ({op, uses: operatorUses(data, squad.squadId, op.key)})).filter(item => item.uses.length).sort((a, b) => b.uses.length - a.uses.length || a.op.name.localeCompare(b.op.name));
  const scope = data.round < 7 ? 'rounds 1 to 6' : `round ${data.round}`;
  $('matchUses').innerHTML = `<h3>${escapeText(squad.name)} operator uses <span>${scope}</span></h3>${used.length ? `<ul>${used.map(({op, uses}) => {
    const left = MAX_USES - uses.length;
    return `<li class="${left < 0 ? 'over' : left ? '' : 'out'}">${matchFace(op)}<div><strong>${escapeText(op.name)}</strong><span>${left < 0 ? 'Over the limit' : left ? `${left} left` : 'Used up'} · ${roundList(uses)}</span></div></li>`;
  }).join('')}</ul>` : '<p>No operators entered yet.</p>'}<button type="button" id="mbNewMatch">${resetArmed ? 'Press again to clear every round' : 'Start a new match'}</button><button type="button" id="mbClearRoutes">${routesArmed ? 'Press again to clear routes' : 'Clear routes in all rounds'}</button>`;
}

// Use count on a picked operator, such as 2/2.
function useBadge(data, squad, slot) {
  const key = operatorKey(squad.players[slot].operator);
  if (!key) return '';
  if (BLOCKED_OPS[key]) return '<em class="mb-use over">BAN</em>';
  const count = operatorUses(data, squad.squadId, key).length;
  return `<em class="mb-use${count > MAX_USES ? ' over' : count === MAX_USES ? ' out' : ''}">${count}/${MAX_USES}</em>`;
}

// Spawn tier buttons. Last round's tier is crossed out through round 6, where a repeat is not allowed.
function tierHint(data, squad) {
  const tier = roundEntry(data, data.round, squad.squadId)?.tier;
  const last = roundEntry(data, data.round - 1, squad.squadId)?.tier;
  return tier && data.round < 6 ? `Next ${ROUND_TIERS.filter(item => item !== tier).join('/')}` : last ? `Last ${last}` : '';
}
function tierRow(data, squad, row) {
  const tier = roundEntry(data, data.round, squad.squadId)?.tier;
  const last = roundEntry(data, data.round - 1, squad.squadId)?.tier;
  return `<div class="mb-tiers" role="group" aria-label="${escapeText(squad.name)} spawn tier"><span>Spawn</span>${ROUND_TIERS.map(item => {
    const repeat = item === last && data.round < 7;
    return `<button type="button" id="mbTier-${row}-${item}" data-tier="${item}" aria-pressed="${item === tier}"${repeat ? ' class="repeat"' : ''} style="--tier:${TOURNAMENT_TIERS[item]}" aria-label="${escapeText(`${squad.name} spawn tier ${item[1]}${repeat ? ', same as last round' : ''}`)}" title="${repeat ? 'Same tier as last round' : `Spawn tier ${item[1]}`}">${item}</button>`;
  }).join('')}</div>`;
}

// What the picker shows on each operator for the slot being changed.
function pickerState(data, squad, slot, key) {
  if (BLOCKED_OPS[key]) return {text: BLOCKED_OPS[key], blocked: true, reason: `${matchOp(key).name} is banned in this tournament.`};
  const uses = operatorUses(data, squad.squadId, key, data.round, slot);
  const left = MAX_USES - uses.length;
  if (left <= 0) return {text: 'Used up', blocked: true, reason: `${squad.name} already used ${matchOp(key).name} twice (${roundList(uses)}).`};
  return {text: WARNED_OPS[key] || `${left} left`, warn: Boolean(WARNED_OPS[key])};
}

function setRoundLineups(squads, data) {
  squads.forEach(squad => roundOps(data, data.round, squad.squadId).forEach((op, slot) => { squad.players[slot].operator = op; }));
  matchCleared = null;
  saveMatchSquads(squads);
}

function openRound(round) {
  const squads = readMatchSquads();
  const data = syncRound(squads);
  if (round === data.round) { showRoundMap(); return; }
  data.round = round;
  if (!saveRounds(data)) return;
  setRoundLineups(squads, data);
  showRoundMap();
  showRoundRoutes();
  renderMatch();
  tell(`Round ${round} open`);
}

// Fills only squads with an empty lineup, and leaves out operators that have no uses left.
function copyLastRound() {
  const squads = readMatchSquads();
  const data = syncRound(squads);
  const skipped = [];
  squads.forEach(squad => {
    if (roundOps(data, data.round, squad.squadId).some(Boolean)) return;
    const ops = ['', '', ''];
    roundOps(data, data.round - 1, squad.squadId).forEach((key, slot) => {
      if (!key) return;
      setRoundEntry(data, data.round, squad.squadId, {ops});
      if (pickerState(data, squad, slot, key).blocked) skipped.push(`${squad.name} ${matchOp(key)?.name || key}`);
      else ops[slot] = key;
    });
    if (ops.some(Boolean)) setRoundEntry(data, data.round, squad.squadId, {ops});
  });
  if (!saveRounds(data)) return;
  setRoundLineups(squads, data);
  renderMatch();
  tell(skipped.length ? `Lineups copied. No uses left: ${skipped.join(', ')}` : `Lineups copied from round ${data.round - 1}`);
}

// Remembers whether the box is open.
try { $('matchExpect').open = localStorage.getItem('df-caster-expect') !== 'closed'; } catch {}
$('matchExpect').addEventListener('toggle', () => { try { localStorage.setItem('df-caster-expect', $('matchExpect').open ? 'open' : 'closed'); } catch {} });
$('matchRounds').addEventListener('click', event => {
  const tab = event.target.closest('[data-round]');
  if (tab) openRound(Number(tab.dataset.round));
  else if (event.target.id === 'mbCopyRound') copyLastRound();
  else if (event.target.id === 'mbRoundMaps') openRoundMaps();
  else if (event.target.dataset.draw) {
    const data = syncRound();
    data.picks[data.round] = event.target.dataset.draw;
    if (!saveRounds(data)) return;
    showRoundMap();
    renderMatch();
  }
});
$('matchSquads').addEventListener('click', event => {
  const button = event.target.closest('[data-tier]');
  if (!button) return;
  const squad = readMatchSquads()[Number(button.closest('[data-row]').dataset.row)];
  if (!squad) return;
  const data = syncRound();
  const tier = roundEntry(data, data.round, squad.squadId)?.tier === button.dataset.tier ? '' : button.dataset.tier;
  setRoundEntry(data, data.round, squad.squadId, {tier});
  if (!saveRounds(data)) return;
  renderMatch();
  tell(tier && button.classList.contains('repeat') ? `Check this: ${squad.name} had ${tier} last round too` : 'Spawn tier saved on this browser');
});
// Clearing takes two presses within five seconds.
$('matchUses').addEventListener('click', event => {
  if (event.target.id === 'mbClearRoutes') {
    clearTimeout(routesArmed);
    if (!routesArmed) {
      routesArmed = setTimeout(() => { routesArmed = 0; renderMatch(); }, 5000);
      renderMatch();
      return;
    }
    routesArmed = 0;
    persist();
    Object.keys(saved).filter(id => id.startsWith('operations/')).forEach(id => {
      saved[id].teams.forEach(item => { item.segments = []; });
      delete saved[id].routes;
    });
    history = [];
    future = [];
    persist();
    renderTeams(); renderRoutes();
    renderMatch();
    tell('Routes cleared in every round');
    return;
  }
  if (event.target.id !== 'mbNewMatch') return;
  if (!resetArmed) {
    resetArmed = setTimeout(() => { resetArmed = 0; renderMatch(); }, 5000);
    renderMatch();
    return;
  }
  clearTimeout(resetArmed);
  resetArmed = 0;
  const data = {round: 1, rounds: {}, picks: {}};
  if (!saveRounds(data)) return;
  setRoundLineups(readMatchSquads(), data);
  showRoundMap();
  showRoundRoutes();
  renderMatch();
  tell('New match started. Squads, player names and routes were kept.');
});
// Round maps settings.
function renderRoundMaps() {
  const settings = readRoundMaps();
  const maps = roundMapList();
  $('roundMapsBody').innerHTML = `<label class="rm-check"><input type="checkbox" id="rmAuto"${settings.auto ? ' checked' : ''}>Switch the map when I change round</label>
    <div class="rm-rounds">${settings.maps.map((value, index) => `<label>Round ${index + 1}${index > 6 ? ' (overtime)' : ''}<select id="rmRound-${index}" data-rm-round="${index}">${[...maps, ['draw', 'Random draw: I choose live'], ...(index ? [['other', `Draw map R${index} did not use`]] : [])].map(([id, name]) => `<option value="${escapeText(id)}"${id === value ? ' selected' : ''}>${escapeText(name)}</option>`).join('')}${['draw', 'other'].includes(value) || maps.some(item => item[0] === value) ? '' : '<option value="" selected>Map not found</option>'}</select></label>`).join('')}</div>
    <fieldset><legend>Maps in the random draw</legend>${maps.map(([id, name]) => `<label class="rm-check"><input type="checkbox" data-rm-pool="${escapeText(id)}" id="rmPool-${escapeText(id)}"${settings.pool.includes(id) ? ' checked' : ''}>${escapeText(name)}</label>`).join('')}</fieldset>`;
}
function saveRoundMaps(settings) {
  try { localStorage.setItem(ROUND_MAP_KEY, JSON.stringify(settings)); }
  catch { tell('Browser storage is full. The round maps were not saved.'); return; }
  const focusId = document.activeElement?.id;
  renderRoundMaps();
  if (focusId) document.getElementById(focusId)?.focus();
  showRoundMap();
  renderMatch();
  tell('Round maps saved on this browser');
}
function openRoundMaps() {
  $('roundMapsNote').textContent = '';
  renderRoundMaps();
  $('roundMaps').showModal();
}
$('roundMaps').addEventListener('change', event => {
  const settings = readRoundMaps();
  const {rmRound, rmPool} = event.target.dataset;
  $('roundMapsNote').textContent = '';
  if (event.target.id === 'rmAuto') settings.auto = event.target.checked;
  else if (rmRound !== undefined) { if (!event.target.value) return; settings.maps[Number(rmRound)] = event.target.value; }
  else if (rmPool) {
    const pool = roundMapList().map(item => item[0]).filter(id => id === rmPool ? event.target.checked : settings.pool.includes(id));
    if (pool.length < 2) { event.target.checked = true; $('roundMapsNote').textContent = 'The draw needs at least two maps. Add another one before removing this.'; return; }
    settings.pool = pool;
  }
  saveRoundMaps(settings);
});
$('roundMaps').addEventListener('click', event => {
  if (event.target === $('roundMaps') || event.target.id === 'roundMapsClose') $('roundMaps').close();
  else if (event.target.id === 'roundMapsReset') { $('roundMapsNote').textContent = ''; saveRoundMaps(DEFAULT_ROUND_MAPS); }
});
// Rounds changed in another tab show up here straight away.
window.addEventListener('storage', event => {
  if ([ROUND_KEY, ROUND_MAP_KEY].includes(event.key) && document.body.classList.contains('match-view')) {
    // Another round means other routes, so this tab starts again from what was saved.
    if (event.key === ROUND_KEY && roundShown && readRounds().round !== roundShown) setTimeout(() => location.reload(), 300);
    else renderMatch();
  }
});
