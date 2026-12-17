// Squads shared by the Squad board and the Rotation plotter, so tags and colours match.
const SQUAD_KEY = 'df-caster-squads';
const SQUAD_COLORS = ['#d9d9df', '#c9b41f', '#2f86d6', '#9a4fb5', '#27a84a', '#cf2f4a', '#e0782a', '#2bb5b0'];
const DEFAULT_SQUADS = ['ALL', 'FL', 'FNC', 'IBG', 'RSG', 'SSG'];

function readSquadTeams() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(SQUAD_KEY) || 'null'); } catch {}
  const list = Array.isArray(saved) ? saved : DEFAULT_SQUADS.map(tag => ({tag}));
  return list.map((squad, index) => ({
    name: String(squad?.tag || '').trim().slice(0, 24) || `Squad ${index + 1}`,
    color: /^#[0-9a-f]{6}$/i.test(squad?.color) ? squad.color : SQUAD_COLORS[index % SQUAD_COLORS.length]
  }));
}

// A colour changed in the plotter is written back to the squad with the same tag.
function saveSquadColor(name, color) {
  try {
    const saved = JSON.parse(localStorage.getItem(SQUAD_KEY) || 'null')
      || DEFAULT_SQUADS.map((tag, index) => ({tag, color: SQUAD_COLORS[index], players: []}));
    const squad = saved.find(item => String(item?.tag || '').trim().toLowerCase() === name.trim().toLowerCase());
    if (!squad) return;
    squad.color = color;
    localStorage.setItem(SQUAD_KEY, JSON.stringify(saved));
  } catch {}
}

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
  return `<span>${src ? '' : 'No picture'}</span>${src ? `<img src="${src}" alt="${large ? escapeText(weapon.full) : ''}"${large ? '' : ' loading="lazy"'} onload="this.style.visibility=''" onerror="retryPortrait(this)">` : ''}`;
}

function weaponTile(weapon, active = false, note = '') {
  return `<button type="button" class="weapon-tile${active ? ' active' : ''}" data-weapon="${weapon.id}" aria-pressed="${active}"><span class="weapon-img">${weaponPicture(weapon)}</span><span class="weapon-tile-name">${escapeText(weapon.name)}</span>${note ? `<small>${escapeText(note)}</small>` : ''}</button>`;
}

function weaponSheet(weapon) {
  const pellet = weapon.type === 'Shotgun' ? ' per pellet' : '';
  const war = weapon.war || [];
  const cell = (value, unit = '') => value === undefined ? '<td class="none">No data</td>' : `<td>${value}${unit}</td>`;
  const row = (label, ops, warfare) => `<tr><th scope="row">${label}</th>${ops}${warfare}</tr>`;
  return `<div class="weapon-sheet">
    <div class="weapon-img">${weaponPicture(weapon, true)}</div>
    <div><h2>${escapeText(weapon.name)}</h2><p>${WEAPON_TYPES[weapon.type]}${weapon.ammo ? ` · ${escapeText(weapon.ammo)}` : ''} · ${escapeText(weapon.modes)}</p></div>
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
