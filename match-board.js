// Match board: the Squad board and the Rotation plotter on one page (map.html#match).
// Squads come from the same saved list as the Squad board, routes from the same saved maps as the plotter.
const MATCH_ROLES = {Assault:'#ff3b63', Engineer:'#efcc61', Recon:'#21e6f5', Support:'#23e28f'};
const MATCH_OPS = OPERATOR_REFERENCE.map(ref => ({
  key: operatorKey(ref.operator), name: ref.operator, role: ref.role, image: ref.image_url, notes: ref.balance_notes,
  abilities: [['Tactical Gear', 'tactical_gear'], ['Gadget', 'gadget_1'], ['Gadget', 'gadget_2'], ['Trait', 'trait']]
    .filter(([, field]) => ref[field]).map(([type, field]) => ({type, title: ref[field], desc: ref[field + '_desc']}))
}));
const matchOp = value => MATCH_OPS.find(op => op.key === operatorKey(value));
let matchSlot = 0;
let matchCleared = null;
let matchTap = {id: '', time: 0};
let matchPickerOpened = 0;
let matchPick = null;
// Stays open or closed while moving between squads.
const MATCH_READ_KEY = 'df-caster-match-read';
let matchReadOpen = false;
try { matchReadOpen = localStorage.getItem(MATCH_READ_KEY) === 'open'; } catch {}

function readMatchSquads() {
  const teams = readSquadTeams();
  return savedSquads().map((squad, index) => ({
    ...squad, tag: String(squad?.tag || ''), squadId: teams[index].squadId, name: teams[index].name, color: teams[index].color,
    players: [0, 1, 2].map(slot => ({name: String(squad?.players?.[slot]?.name || ''), operator: String(squad?.players?.[slot]?.operator || '')}))
  }));
}

function saveMatchSquads(squads) {
  try {
    localStorage.setItem(SQUAD_KEY, JSON.stringify(squads.map(({name, squadId, ...squad}) => ({...squad, id: squadId}))));
    tell('Squads saved on this browser');
  } catch { tell('Browser storage is full. The squad change was not saved.'); }
}

const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
// Same squad, by its id. Names are only a fallback for teams that were never linked.
const sameSquad = (squad, item) => item.squadId ? item.squadId === squad.squadId : sameName(item.name, squad.name);
const matchTeam = squad => doc.teams.find(item => sameSquad(squad, item));
const matchPoints = item => (item?.segments || []).reduce((total, segment) => total + segment.length, 0);

function matchFace(op, className = 'mb-face') {
  const focus = op?.image && PORTRAIT_FOCUS[op.key];
  const style = focus ? ` style="object-position:${focus[0]}% 0;transform-origin:50% ${focus[1]}%;transform:scale(${focus[2]})"` : '';
  return `<span class="${className}">${op ? `${escapeText(op.name.slice(0, 3).toUpperCase())}<img src="${op.image || `assets/img/operators/${op.key}.png`}" alt=""${style} onload="this.style.visibility=''" onerror="retryPortrait(this)">${focus ? roleMark(op.role) : ''}` : '+'}</span>`;
}

function renderMatch() {
  if (!document.body.classList.contains('match-view') || !doc) return;
  const focusId = document.activeElement?.id;
  const squads = readMatchSquads();
  const current = squads.findIndex(squad => sameSquad(squad, team()));
  const others = doc.teams.filter(item => (matchPoints(item) || !/^Team \d+$/.test(item.name)) && !squads.some(squad => sameSquad(squad, item)));

  renderRounds(squads, current);
  const rounds = readRounds();
  $('matchSquads').innerHTML = squads.map((squad, row) => `
    <div class="mb-row${row === current ? ' selected' : ''}" data-row="${row}" style="--team:${squad.color}">
      <input type="color" id="mbColor-${row}" value="${squad.color}" aria-label="${escapeText(squad.name)} colour" title="Change colour">
      <button type="button" class="mb-tag" id="mbTag-${row}" data-squad aria-pressed="${row === current}"><strong>${escapeText(squad.name)}</strong><small>${matchPoints(matchTeam(squad)) || 'No'} point${matchPoints(matchTeam(squad)) === 1 ? '' : 's'}</small>${tierHint(rounds, squad) ? `<small class="mb-next" title="Spawn tier">${tierHint(rounds, squad)}</small>` : ''}</button>
      ${squad.players.map((player, slot) => { const op = matchOp(player.operator); return `<div class="mb-slot"><button type="button" class="mb-op" id="mbOp-${row}-${slot}" data-slot="${slot}" aria-pressed="${row === current && slot === matchSlot}" title="${escapeText(op ? `${op.name} · double-click to change` : 'Choose an operator')}" aria-label="${escapeText(`${squad.name}, ${op ? op.name : `choose operator ${slot + 1}`}`)}" style="--role:${MATCH_ROLES[op?.role] || '#31515b'}">${matchFace(op)}${useBadge(rounds, squad, slot)}</button><input class="mb-name" id="mbName-${row}-${slot}" data-name="${slot}" maxlength="60" autocomplete="off" spellcheck="false" placeholder="Player ${slot + 1}" title="${escapeText(player.name || 'Type the player name')}" aria-label="${escapeText(`${squad.name}, player ${slot + 1} name`)}" value="${escapeText(player.name)}"></div>`; }).join('')}
      ${squad.players.some(player => matchOp(player.operator)) ? `<button type="button" class="mb-clear" id="mbClear-${row}" data-clear title="Clear operators" aria-label="Clear ${escapeText(squad.name)} operators">×</button>` : ''}
      ${tierRow(rounds, squad, row)}
    </div>`).join('') + others.map(item => `
    <div class="mb-row other${item.id === doc.active ? ' selected' : ''}" style="--team:${item.color}"><button type="button" class="mb-tag" data-other="${escapeText(item.id)}" aria-pressed="${item.id === doc.active}"><strong>${escapeText(item.name)}</strong><small>${matchPoints(item)} points · only on this map</small></button><button type="button" class="mb-add" data-add="${escapeText(item.id)}">Add to squads</button></div>`).join('');

  $('matchClearAll').disabled = !squads.some(squad => squad.players.some(player => matchOp(player.operator)));
  $('matchCleared').hidden = !matchCleared;
  if (matchCleared) $('matchClearedText').textContent = `${matchCleared.label} cleared.`;

  renderMatchDetail(squads, current);
  if (focusId?.startsWith('mb')) document.getElementById(focusId)?.focus();
}

// Comp read and the chosen operator, below the squad list.
function renderMatchDetail(squads, current) {
  const squad = squads[current];
  const player = squad?.players[matchSlot];
  const op = matchOp(player?.operator);
  const job = op && COMP_PROFILES[op.key]?.job;
  $('matchRead').innerHTML = squad ? compReadHtml(squad, squads, matchReadOpen, 'mbRead', true) : '';
  $('matchDetail').innerHTML = !squad ? '<p class="help">Choose a squad to see its operators.</p>' : !op ? `
    <p class="help">${escapeText(squad.name)} has no operator in slot ${matchSlot + 1} yet.</p><button type="button" id="mbChange">Choose operator</button>` : `
    <div class="mb-detail-head" style="--role:${MATCH_ROLES[op.role]}"><div><h2>${escapeText(op.name)}</h2><p><b>${escapeText(op.role)}</b>${player.name ? ` · ${escapeText(player.name)}` : ''} · ${escapeText(squad.name)}</p></div><button type="button" id="mbChange">Change</button></div>
    ${job ? `<p class="mb-job">${escapeText(job.charAt(0).toUpperCase() + job.slice(1))}.</p>` : ''}
    ${op.abilities.map((ability, index) => `<div class="mb-skill">${skillIcon(op.key, skillSlot(op.key, op.abilities, index))}<div><strong>${escapeText(ability.title)}</strong><span>${escapeText(ability.type)}</span><p>${escapeText(ability.desc)}</p></div></div>`).join('')}
    ${op.notes ? `<details class="mb-notes"><summary>Latest balance changes</summary><p>${balanceHtml(op.notes)}</p></details>` : ''}`;
}

// Removes operators only. Tags, colours, player names and routes stay, and one Undo brings them back.
function clearMatchOperators(rows, label) {
  const squads = readMatchSquads();
  matchCleared = {label, squads: rows.map(row => ({row, name: squads[row].name, operators: squads[row].players.map(player => player.operator)}))};
  rows.forEach(row => squads[row].players.forEach(player => { player.operator = ''; }));
  saveMatchSquads(squads);
  renderMatch();
  $('matchUndo').focus();
}

// Makes a squad the one being plotted, adding it to this map if it is missing.
function selectMatchSquad(squad) {
  let item = matchTeam(squad);
  if (!item) {
    if (doc.teams.length >= 24) { tell('This map already has 24 teams. Remove one in the Rotation plotter first.'); return false; }
    item = {...makeTeam(doc.teams.length), squadId: squad.squadId, name: squad.name, color: squad.color};
    doc.teams.push(item);
  }
  doc.active = item.id;
  renderTeams(); renderRoutes(); persist();
  return true;
}

// Called whenever the page opens or the map changes: every squad is ready to plot.
function startMatch() {
  alignRoutes();
  matchSquads(true);
  const squads = readMatchSquads();
  if (squads.length && !squads.some(squad => sameSquad(squad, team()))) doc.active = (matchTeam(squads[0]) || team()).id;
  renderTeams(); renderRoutes();
}

function openMatchPicker(row, slot) {
  const squad = readMatchSquads()[row];
  matchPick = {row, slot, role: 'All', current: operatorKey(squad.players[slot].operator)};
  $('matchPickerTitle').textContent = `Round ${readRounds().round} · ${squad.name} · ${squad.players[slot].name || `Player ${slot + 1}`}`;
  $('matchPickerClear').hidden = !matchPick.current;
  $('matchPickerNote').textContent = '';
  renderMatchPicker();
  $('matchPicker').showModal();
  matchPickerOpened = performance.now();
}

function renderMatchPicker() {
  const squads = readMatchSquads();
  const squad = squads[matchPick.row];
  const rounds = syncRound(squads);
  $('matchPickerRoles').innerHTML = ['All', ...Object.keys(MATCH_ROLES)].map(role => `<button type="button" data-role="${role}" aria-pressed="${role === matchPick.role}">${role}</button>`).join('');
  $('matchPickerGrid').innerHTML = MATCH_OPS.filter(op => matchPick.role === 'All' || op.role === matchPick.role).map(op => {
    const state = pickerState(rounds, squad, matchPick.slot, op.key);
    return `<button type="button" class="mb-tile${state.blocked ? ' blocked' : ''}" data-key="${op.key}" aria-pressed="${op.key === matchPick.current}"${state.blocked ? ` aria-disabled="true" title="${escapeText(state.reason)}"` : ''} style="--role:${MATCH_ROLES[op.role]}">${matchFace(op, 'mb-tile-img')}<span>${escapeText(op.name)}</span><small class="${state.warn ? 'warn' : ''}">${state.text}</small></button>`;
  }).join('');
}

function setMatchOperator(key) {
  const squads = readMatchSquads();
  const player = squads[matchPick.row]?.players[matchPick.slot];
  const state = player && key ? pickerState(syncRound(squads), squads[matchPick.row], matchPick.slot, key) : {};
  if (state.blocked) { $('matchPickerNote').textContent = state.reason; return; }
  $('matchPicker').close();
  if (!player) return;
  player.operator = key;
  matchCleared = null;
  saveMatchSquads(squads);
  renderMatch();
}

$('matchSquads').addEventListener('click', event => {
  const add = event.target.closest('[data-add]');
  if (add) {
    const item = doc.teams.find(entry => entry.id === add.dataset.add);
    item.squadId = newSquadId();
    saveMatchSquads([...readMatchSquads(), {squadId: item.squadId, tag: item.name.trim().slice(0, 24), color: item.color, open: false, players: [0, 1, 2].map(() => ({name: '', operator: ''}))}]);
    doc.active = item.id;
    renderTeams(); renderRoutes(); persist();
    tell(`${item.name} added to the Squad board`);
    return;
  }
  const other = event.target.closest('[data-other]');
  if (other) { doc.active = other.dataset.other; renderTeams(); renderRoutes(); persist(); return; }
  const row = Number(event.target.closest('[data-row]')?.dataset.row);
  if (event.target.closest('[data-clear]')) { clearMatchOperators([row], readMatchSquads()[row].name); return; }
  const slot = event.target.closest('[data-slot]');
  if (!slot && !event.target.closest('[data-squad]')) return;
  const squad = readMatchSquads()[row];
  if (!squad) return;
  if (slot) matchSlot = Number(slot.dataset.slot);
  // Two quick clicks on an operator open the picker. Timed here because the list is redrawn after the first click.
  const again = slot && matchTap.id === slot.id && event.timeStamp - matchTap.time < 450;
  matchTap = slot && !again ? {id: slot.id, time: event.timeStamp} : {id: '', time: 0};
  Object.assign(matchTap, {x: event.clientX, y: event.clientY});
  if (selectMatchSquad(squad) && slot && (again || !matchOp(squad.players[matchSlot].operator))) openMatchPicker(row, matchSlot);
});
$('matchSquads').addEventListener('input', event => {
  const name = event.target.dataset.name;
  if (name !== undefined) {
    const squads = readMatchSquads();
    squads[Number(event.target.closest('[data-row]').dataset.row)].players[Number(name)].name = event.target.value;
    event.target.title = event.target.value || 'Type the player name';
    saveMatchSquads(squads);
    // The squad list is left alone so typing is not interrupted.
    renderMatchDetail(squads, squads.findIndex(squad => sameSquad(squad, team())));
    return;
  }
  if (event.target.type !== 'color') return;
  const row = event.target.closest('[data-row]');
  const squads = readMatchSquads();
  const squad = squads[Number(row.dataset.row)];
  squad.color = event.target.value;
  row.style.setProperty('--team', squad.color);
  saveMatchSquads(squads);
  const item = matchTeam(squad);
  if (item) { item.color = squad.color; renderRoutes(); persist(); }
});
$('matchDetail').addEventListener('click', event => {
  if (event.target.id === 'mbChange') openMatchPicker(readMatchSquads().findIndex(squad => sameSquad(squad, team())), matchSlot);
});
$('matchClearAll').addEventListener('click', () => clearMatchOperators(readMatchSquads().map((squad, row) => row), 'All operators'));
$('matchUndo').addEventListener('click', () => {
  const squads = readMatchSquads();
  matchCleared?.squads.forEach(({row, name, operators}) => {
    if (squads[row]?.name === name) squads[row].players.forEach((player, slot) => { player.operator = operators[slot]; });
  });
  matchCleared = null;
  saveMatchSquads(squads);
  renderMatch();
  $('matchClearAll').focus();
});
$('matchRead').addEventListener('click', event => {
  if (event.target.closest('summary')) {
    matchReadOpen = !$('matchRead').querySelector('details').open;
    try { localStorage.setItem(MATCH_READ_KEY, matchReadOpen ? 'open' : 'closed'); } catch {}
  }
  const copy = event.target.closest('[data-copy-read]');
  if (!copy) return;
  const squads = readMatchSquads();
  copyCompRead(copy, squads.find(squad => sameSquad(squad, team())), squads);
});
$('matchPicker').addEventListener('click', event => {
  // The second half of a double click must not pick or close anything.
  if (event.timeStamp - matchPickerOpened < 450 && Math.hypot(event.clientX - matchTap.x, event.clientY - matchTap.y) < 12) return;
  const role = event.target.closest('[data-role]');
  const tile = event.target.closest('[data-key]');
  if (role) {
    matchPick.role = role.dataset.role;
    renderMatchPicker();
    document.querySelector(`#matchPickerRoles [data-role="${matchPick.role}"]`).focus();
  } else if (tile) setMatchOperator(tile.dataset.key);
  else if (event.target.id === 'matchPickerClear') setMatchOperator('');
  else if (event.target === $('matchPicker') || event.target.id === 'matchPickerClose') $('matchPicker').close();
});
// Enter moves to the next player name.
$('matchSquads').addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.target.dataset.name === undefined) return;
  const names = [...document.querySelectorAll('.mb-name')];
  const next = names[names.indexOf(event.target) + 1];
  next ? next.select() : event.target.blur();
});
// Squads edited in another tab show up here straight away.
window.addEventListener('storage', event => {
  if (event.key !== SQUAD_KEY || !doc || gesture) return;
  matchCleared = null;
  if (document.body.classList.contains('match-view')) { if (readRounds().round === doc.routeRound) startMatch(); }
  else { matchSquads(false); renderTeams(); renderRoutes(); }
});
