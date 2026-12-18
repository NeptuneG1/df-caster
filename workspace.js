// Squads shared by the Squad board and the Rotation plotter, so tags and colours match.
const SQUAD_KEY = 'df-caster-squads';
const SQUAD_COLORS = ['#d9d9df', '#c9b41f', '#2f86d6', '#9a4fb5', '#27a84a', '#cf2f4a', '#e0782a', '#2bb5b0'];
const DEFAULT_SQUADS = ['521', 'EZQ', 'LP', 'ROG', 'RXT', 'UC'];
const OLD_SQUADS = ['ALL', 'FL', 'FNC', 'IBG', 'RSG', 'SSG'];

const newSquadId = () => `sq-${crypto.randomUUID()}`;
// Squads nobody has changed yet still need ids, the same ones on every page.
const defaultSquads = () => DEFAULT_SQUADS.map((tag, index) => ({id: `default-${index}`, tag, color: SQUAD_COLORS[index], players: []}));

function savedSquads() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(SQUAD_KEY) || 'null'); } catch {}
  return Array.isArray(saved) ? saved : defaultSquads();
}

function readSquadTeams() {
  return savedSquads().map((squad, index) => ({
    squadId: squad?.id || `default-${index}`,
    name: String(squad?.tag || '').trim().slice(0, 24) || `Squad ${index + 1}`,
    color: /^#[0-9a-f]{6}$/i.test(squad?.color) ? squad.color : SQUAD_COLORS[index % SQUAD_COLORS.length]
  }));
}

// A tag or colour changed on the map pages is written back to its squad.
function saveSquad(squadId, changes) {
  try {
    const squads = savedSquads();
    const squad = squads.find(item => item.id === squadId);
    if (!squad) return;
    Object.assign(squad, changes);
    localStorage.setItem(SQUAD_KEY, JSON.stringify(squads));
  } catch {}
}

// Links routes saved before squads had ids, so a later rename keeps its routes.
(function linkSquads() {
  try {
    const squads = JSON.parse(localStorage.getItem(SQUAD_KEY) || 'null');
    if (Array.isArray(squads) && squads.some(squad => squad && !squad.id)) {
      squads.forEach(squad => { if (squad) squad.id ||= newSquadId(); });
      localStorage.setItem(SQUAD_KEY, JSON.stringify(squads));
    }
    // The example squads this site started with become the AOC Master teams, in the same order.
    const examples = !Array.isArray(squads) || (squads.length === OLD_SQUADS.length && squads.every((squad, index) => squad?.tag === OLD_SQUADS[index]));
    const oldName = index => examples ? OLD_SQUADS[index]?.toLowerCase() : undefined;
    const maps = JSON.parse(localStorage.getItem('df-rotation-v1') || 'null');
    const list = readSquadTeams();
    let changed = false;
    Object.values(maps || {}).forEach(map => (map?.teams || []).forEach(team => {
      if (list.some(squad => squad.squadId === team.squadId)) return;
      const name = String(team.name || '').trim().toLowerCase();
      const squad = list.find((item, index) => item.name.toLowerCase() === name || oldName(index) === name);
      if (squad && !map.teams.some(other => other.squadId === squad.squadId)) { team.squadId = squad.squadId; changed = true; }
    }));
    if (changed) localStorage.setItem('df-rotation-v1', JSON.stringify(maps));
    if (examples && Array.isArray(squads)) {
      squads.forEach((squad, index) => { squad.tag = DEFAULT_SQUADS[index]; });
      localStorage.setItem(SQUAD_KEY, JSON.stringify(squads));
    }
  } catch {}
})();

// Going back to a page the browser kept in memory must not show old squads.
window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });

// A portrait that fails to load is tried again before the initials are left showing.
function retryPortrait(img) {
  const tries = Number(img.dataset.tries || 0) + 1;
  img.dataset.tries = tries;
  img.style.visibility = 'hidden';
  if (tries > 5) {
    if (img.previousElementSibling?.textContent === '') img.previousElementSibling.textContent = 'No picture';
    return img.remove();
  }
  const src = img.src.split('?')[0];
  setTimeout(() => { img.src = `${src}?retry=${tries}`; }, 600 * tries);
}

const escapeText = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));

// Weapon tile and stat sheet, used by the Home and Weapons pages (needs weapons-data.js).
function weaponPicture(weapon, large = false) {
  const src = weaponImage(weapon, large);
  return `<span>${src ? '' : 'No picture'}</span>${src ? `<img src="${src}" alt="${large ? escapeText(weapon.full) : ''}" onload="this.style.visibility=''" onerror="retryPortrait(this)">` : ''}`;
}

function weaponTile(weapon, active = false, note = '') {
  return `<button type="button" class="weapon-tile${active ? ' active' : ''}" data-weapon="${weapon.id}" aria-pressed="${active}" style="--type:${WEAPON_COLORS[weapon.type]}" title="${escapeText(weapon.name)} · ${WEAPON_TYPES[weapon.type]}"><span class="weapon-img">${weaponPicture(weapon)}</span><span class="weapon-tile-name">${escapeText(weapon.name)}</span>${note ? `<small>${escapeText(note)}</small>` : ''}</button>`;
}

// Switch between weapon photos and white silhouettes. The choice is shared by every page on this browser.
function setupSilhouettes(button) {
  const KEY = 'df-caster-silhouettes';
  const show = on => { document.documentElement.classList.toggle('silhouettes', on); button.setAttribute('aria-pressed', on); };
  let on = false;
  try { on = localStorage.getItem(KEY) === 'on'; } catch {}
  show(on);
  button.addEventListener('click', () => {
    on = !on;
    show(on);
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch {}
  });
}
// Type buttons with their colours, which also work as the colour legend.
const weaponTypeChips = current => ['All', ...Object.keys(WEAPON_TYPES)].map(type => `<button type="button" data-type="${type}" aria-pressed="${type === current}"${WEAPON_TYPES[type] ? ` title="${WEAPON_TYPES[type]}"` : ''}>${WEAPON_COLORS[type] ? `<i style="background:${WEAPON_COLORS[type]}"></i>` : ''}${type}</button>`).join('');
// Tiles under a heading for each type. The list must already be in type order.
const weaponGroups = (list, tile) => list.map((weapon, index) => `${weapon.type === list[index - 1]?.type ? '' : `<h3 class="weapon-group" style="--type:${WEAPON_COLORS[weapon.type]}">${WEAPON_TYPES[weapon.type]} <span>${list.filter(item => item.type === weapon.type).length}</span></h3>`}${tile(weapon)}`).join('');
function weaponSheet(weapon) {
  const pellet = weapon.type === 'Shotgun' ? ' per pellet' : '';
  const war = weapon.war || [];
  const cell = (value, unit = '') => value === undefined ? '<td class="none">No data</td>' : `<td>${value}${unit}</td>`;
  const row = (label, ops, warfare) => `<tr><th scope="row">${label}</th>${ops}${warfare}</tr>`;
  return `<div class="weapon-sheet">
    <div class="weapon-img">${weaponPicture(weapon, true)}</div>
    <div><h2>${escapeText(weapon.name)}</h2><p><b style="color:${WEAPON_COLORS[weapon.type]}">${WEAPON_TYPES[weapon.type]}</b>${weapon.ammo ? ` · ${escapeText(weapon.ammo)}` : ''} · ${escapeText(weapon.modes)}</p></div>
    <table><thead><tr><td></td><th scope="col">Operations</th><th scope="col">Warfare</th></tr></thead><tbody>
      ${row('Damage' + pellet, cell(weapon.ops[0]), cell(war[0]))}
      ${row('Armor damage' + pellet, cell(weapon.ops[1]), '<td class="none">–</td>')}
      ${row('Fire rate', cell(weapon.ops[2], ' rpm'), cell(war[2], ' rpm'))}
      ${row('Magazine', cell(weapon.ops[3]), cell(war[3]))}
      ${row('Effective range', '<td class="none">–</td>', cell(war[1], ' m'))}
    </tbody></table>
    <div class="weapon-feel">${weapon.feel ? ['Control', 'Handling', 'Stability', 'Accuracy'].map((label, i) => `<div><span>${label}</span><span class="bar"><i style="width:${weapon.feel[i]}%"></i></span><b>${weapon.feel[i]}</b></div>`).join('') : '<p>Control, handling, stability and accuracy are not available for this weapon yet.</p>'}</div>
  </div>`;
}

const WEAPON_SOURCE = 'Base stats without attachments, checked 18 Dec 2026. Operations: <a href="https://deltaforce.th.gl/db/weapons" target="_blank" rel="noopener">TH.GL database</a>. Warfare and handling: <a href="https://delta-force.fandom.com/wiki/Firearms" target="_blank" rel="noopener">Delta Force Wiki</a>. Pictures and skill icons: <a href="https://df.qq.com/" target="_blank" rel="noopener">official Delta Force site</a>. Check the latest patch before quoting a number on air.';
