// Tournament details on the Match board map: brick, stations, airdrops, spawns and round times.
const MAP_DETAIL_KEY = 'df-caster-map-details';
let mapDetail = {hidden: [], open: false};
try { mapDetail = {...mapDetail, ...JSON.parse(localStorage.getItem(MAP_DETAIL_KEY) || '{}')}; } catch {}
let mapDetailShown = '';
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
