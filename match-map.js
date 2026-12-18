// Tournament details on the Match board map: brick, stations, airdrops, spawns and round times.
const MAP_DETAIL_KEY = 'df-caster-map-details';
let mapDetail = {hidden: [], open: false};
try { mapDetail = {...mapDetail, ...JSON.parse(localStorage.getItem(MAP_DETAIL_KEY) || '{}')}; } catch {}
let mapDetailShown = '';
let markSpots = [];
const MAP_DETAIL_NAMES = {brick: 'Brick spawn', station: 'Stations', air1: '1st airdrop', air2: '2nd airdrop', spawn: 'Spawns'};

// The details for the map on screen, or nothing on other maps, modes and screenshots.
const tournamentMap = () => document.body.classList.contains('match-view') && mode === 'operations' && doc && !doc.customImage ? TOURNAMENT_MAPS[map] : undefined;

// Draws the markers and returns the space they take, so place names move out of the way.
function drawTournament() {
  const info = tournamentMap();
  const shown = info ? map : '';
  if (shown !== mapDetailShown) { mapDetailShown = shown; renderMapDetail(); }
  const svg = $('tournamentMarks');
  svg.setAttribute('viewBox', `0 0 1000 ${height}`);
  markSpots = [];
  hideMarkTip();
  if (!info) { svg.innerHTML = ''; return []; }
  const points = TOURNAMENT_POINTS[info.key], r = 11 / zoom, boxes = [];
  const polygon = (x, y, sides, size, turn) => Array.from({length: sides}, (_, i) => `${x + size * Math.cos(turn + i * 2 * Math.PI / sides)},${y + size * Math.sin(turn + i * 2 * Math.PI / sides)}`).join(' ');
  const shapes = {
    spawn: (x, y) => `<rect x="${x - r}" y="${y - r * .8}" width="${r * 2}" height="${r * 1.6}" rx="${r * .2}"`,
    air1: (x, y) => `<circle cx="${x}" cy="${y}" r="${r}"`,
    air2: (x, y) => `<circle cx="${x}" cy="${y}" r="${r}"`,
    station: (x, y) => `<polygon points="${polygon(x, y, 6, r * 1.15, 0)}"`,
    brick: (x, y) => `<polygon points="${polygon(x, y, 4, r * 1.4, -Math.PI / 2)}"`
  };
  const words = {air1: '1st', air2: '2nd', brick: 'M'};
  svg.innerHTML = ['spawn', 'air2', 'air1', 'station', 'brick'].filter(layer => points[layer] && !mapDetail.hidden.includes(layer)).map(layer => points[layer].map(point => {
    const named = typeof point[0] === 'string', word = named ? point[0] : words[layer];
    const x = point[named ? 1 : 0] * 1000, y = point[named ? 2 : 1] * height;
    const color = layer === 'spawn' ? TOURNAMENT_TIERS[word] : TOURNAMENT_LAYERS[layer][1];
    markSpots.push({layer, point, x, y, r});
    boxes.push({left: x - r * 1.3, right: x + r * 1.3, top: y - r * 1.3, bottom: y + r * 1.3});
    return `<g>${shapes[layer](x, y)} fill="${color}" stroke="#061017" stroke-width="${r * .18}"/><text x="${x}" y="${y + r * .36}" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="${r}" font-weight="700" fill="#061017">${word}</text></g>`;
  }).join('')).join('');
  return boxes;
}

function renderMapDetail() {
  const info = tournamentMap();
  $('mapDetailBar').hidden = !info;
  $('mapDetail').hidden = !info || !mapDetail.open;
  if (!info) return;
  const points = TOURNAMENT_POINTS[info.key];
  $('mapDetailBar').innerHTML = Object.keys(TOURNAMENT_LAYERS).filter(layer => points[layer]).map(layer => `<button type="button" data-mark="${layer}" aria-pressed="${!mapDetail.hidden.includes(layer)}"><i style="background:${layer === 'spawn' ? 'linear-gradient(90deg,#ed4047 33%,#facc40 33% 66%,#5c9eff 66%)' : TOURNAMENT_LAYERS[layer][1]}"></i>${MAP_DETAIL_NAMES[layer]}</button>`).join('') + `<button type="button" id="mapDetailToggle" aria-expanded="${mapDetail.open}" aria-controls="mapDetail">Times and exits</button>`;
  const rows = list => `<table><tbody>${list.map(([when, what]) => `<tr><td>${when}</td><td>${what}</td></tr>`).join('')}</tbody></table>`;
  $('mapDetail').innerHTML = `<h3>What happens when</h3>${rows(info.time)}
    ${points.station ? `<h3>Decoding stations</h3>${rows(points.station.map(station => [station[0], station[3]]))}` : ''}
    <h3>Ways out</h3>${rows(info.exits.map(([name, when, how]) => [when, `<b>${name}</b><br>${how}`]))}
    <h3>Boss</h3><p>${info.boss}</p><p><a href="mechanics.html#${info.key}">Full details on the Mechanics page</a></p>`;
}

function saveMapDetail() {
  try { localStorage.setItem(MAP_DETAIL_KEY, JSON.stringify(mapDetail)); } catch {}
}

$('mapDetailBar').addEventListener('click', event => {
  const mark = event.target.closest('[data-mark]');
  if (mark) {
    const layer = mark.dataset.mark, off = mapDetail.hidden.includes(layer);
    mapDetail.hidden = off ? mapDetail.hidden.filter(item => item !== layer) : [...mapDetail.hidden, layer];
    mark.setAttribute('aria-pressed', off);
    renderLabels();
  } else if (event.target.id === 'mapDetailToggle') {
    mapDetail.open = !mapDetail.open;
    event.target.setAttribute('aria-expanded', mapDetail.open);
    $('mapDetail').hidden = !mapDetail.open;
  } else return;
  saveMapDetail();
});

// Hovering a marker says what it is. The map stays clickable, so you can still draw right on top of one.
function hideMarkTip() { $('markTip').hidden = true; }

function markTipHtml({layer, point}) {
  const info = TOURNAMENT_MAPS[map];
  const row = words => info.time.find(([, what]) => what.includes(words)) || ['', ''];
  const photo = id => `<img src="assets/img/stations/${info.key}-${id}.webp" alt="">`;
  if (layer === 'spawn') return `<strong>Spawn ${point[0]}</strong>${{T1: 'Red', T2: 'Yellow', T3: 'Blue'}[point[0]]} tier. A squad never gets the same tier two rounds in a row.`;
  if (layer === 'station') return `${photo(point[0])}<strong>Station ${point[0]}: ${point[3]}</strong>Decoding starts at 4:00. Each takeover cuts 30 seconds.`;
  if (layer === 'brick') return `${photo('brick')}<strong>Mandelbrick spawn</strong>Unlocks at ${row('Mandelbrick unlocks')[0]}. Worth 15 points once decoded.`;
  const [when, what] = row(layer === 'air1' ? 'First airdrop' : 'Second airdrop');
  const loot = what.split(': ')[1] || '';
  return `<strong>${layer === 'air1' ? 'First' : 'Second'} airdrop, ${when}</strong>${loot.charAt(0).toUpperCase()}${loot.slice(1)}. This is one possible spot.`;
}

$('board').addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || event.buttons || !markSpots.length) { hideMarkTip(); return; }
  const at = world(event), x = at.x * 1000, y = at.y * height;
  const spot = markSpots.map(item => ({...item, away: Math.hypot(item.x - x, item.y - y)})).filter(item => item.away < item.r * 1.35).sort((a, b) => a.away - b.away)[0];
  if (!spot) { hideMarkTip(); return; }
  const tip = $('markTip'), id = `${map}-${spot.layer}-${spot.x}-${spot.y}`;
  if (tip.dataset.id !== id) { tip.innerHTML = markTipHtml(spot); tip.dataset.id = id; }
  tip.hidden = false;
  const left = pan.x + spot.x * zoom, top = pan.y + spot.y * zoom, gap = spot.r * zoom + 8;
  const above = top - gap - tip.offsetHeight;
  tip.style.left = `${Math.max(6, Math.min($('board').clientWidth - tip.offsetWidth - 6, left - tip.offsetWidth / 2))}px`;
  tip.style.top = `${above > 6 ? above : Math.min($('board').clientHeight - tip.offsetHeight - 6, top + gap)}px`;
});
$('board').addEventListener('pointerleave', hideMarkTip);
