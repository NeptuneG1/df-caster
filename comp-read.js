// Compact comp read for a squad of three, shared by the Squad board and the Match board.
// Needs operators-data.js and workspace.js. Reads come from operator kits only, not from results.
const operatorKey = value => {
  const compact = String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  return Object.keys(COMP_PROFILES).find(key => key.replace(/-/g, '') === compact) || '';
};

const COMP_JOBS = [['Scouting', ['info']], ['Entry', ['entry']], ['Holding', ['denial', 'cover']], ['Recovery', ['rescue', 'healing']], ['Smoke', ['smoke']], ['Disruption', ['control']]];
const joinNames = names => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

// tagLists: one list of COMP_PROFILES tags per operator.
function compIdentity(tagLists) {
  const many = Math.ceil(tagLists.length / 2);
  const count = (...tags) => tagLists.filter(list => tags.some(tag => list.includes(tag))).length;
  return count('info') && count('entry') && count('rescue', 'healing') ? 'information-led pressure with recovery behind it' :
    count('entry') >= many ? 'a tempo-heavy attack' :
    count('denial', 'cover') >= many ? 'a controlled hold and counterattack' :
    count('rescue', 'healing') >= many ? 'a recovery-focused setup' : 'a utility-led setup';
}

function buildCompRead(squad, squads) {
  const picks = squad.players.map(player => {
    const key = operatorKey(player.operator);
    const ref = key && OPERATOR_REFERENCE.find(op => operatorKey(op.operator) === key);
    return ref && {key, name: ref.operator, player: player.name, gear: ref.tactical_gear, tags: COMP_PROFILES[key].tags};
  });
  const missing = picks.filter(pick => !pick).length;
  if (missing) return {missing};

  const having = (...tags) => picks.filter(pick => tags.some(tag => pick.tags.includes(tag)));
  const names = list => [...new Set(list.map(pick => pick.name))];
  const who = pick => pick.player ? `${pick.player} (${pick.name})` : pick.name;
  const info = having('info'), entry = having('entry'), hold = having('denial', 'cover'), recovery = having('rescue', 'healing'), smoke = having('smoke');
  const coverage = COMP_JOBS.map(([label, tags]) => [label, names(having(...tags)).map(name => label === 'Recovery' && name === 'Rover' ? 'Rover (limbs only)' : name)]);

  const opener = info[0] || hold[0] || picks[0];
  const follow = entry.find(pick => pick !== opener) || picks.find(pick => pick !== opener);
  const last = picks.find(pick => pick !== opener && pick !== follow);
  const plan = `${who(opener)} ${info[0] ? 'scouts' : hold[0] ? 'sets up' : 'opens'} with ${opener.gear}, ${who(follow)} ${entry.includes(follow) ? 'goes in' : 'follows'} with ${follow.gear}, and ${who(last)} backs them up with ${last.gear}.`;

  const risks = [];
  if (!recovery.length) risks.push('No recovery kit, so one lost trade is hard to reset from.');
  if (!info.length) risks.push('No scouting tool, so they rely on sound and callouts and can walk into ambushes.');
  if (!smoke.length) risks.push('No smoke, so crossing open ground is dangerous.');
  if (!entry.length) risks.push('No entry operator, so they may be slow to force a fight.');
  if (!hold.length) risks.push('Little to hold a spot with once they win it.');
  if (!having('control').length) risks.push('No dedicated tool to stun or slow a push.');
  const doubled = names(picks.filter((pick, index) => picks.findIndex(other => other.key === pick.key) !== index));
  if (doubled.length) risks.unshift(`More than one ${doubled[0]}, so the same tools are doubled up.`);
  const gap = risks.length > 0;
  if (!gap) risks.push('No clear gap in the kits. It comes down to who uses their utility at the right time.');

  const helper = recovery.find(pick => pick !== hold[0]);
  const brick = hold.length && recovery.length ? `Suited to holding a station. ${hold[0].name} guards it${helper ? ` and ${helper.name} handles recovery` : ' and can also help with recovery'}.` :
    hold.length ? `${names(hold)[0]} can guard a station, but they need to win the first trade.` :
    entry.length ? `Better at taking over a station than holding one. ${joinNames(names(entry))} can break in.` :
    'No natural station holder. Watch whether they go for the brick or play for eliminations.';

  const label = (item, index) => String(item.tag || '').trim() || `Squad ${index + 1}`;
  const shared = [], only = [];
  names(picks).forEach(name => {
    const others = squads.map((item, index) => [item, index]).filter(([item]) => item !== squad && item.players.some(player => operatorKey(player.operator) === operatorKey(name))).map(([item, index]) => label(item, index));
    others.length ? shared.push(`${name} is also on ${joinNames(others)}.`) : only.push(name);
  });
  const set = squads.filter(item => item.players.some(player => operatorKey(player.operator))).length;
  const picked = set < 2 ? 'Fill in the other squads to compare picks.' : `${shared.join(' ')}${only.length ? `${shared.length ? ' ' : ''}Only this squad has ${joinNames(only)}.` : ''}`;

  const tag = label(squad, squads.indexOf(squad));
  const identity = compIdentity(picks.map(pick => pick.tags));
  const lead = info[0] && entry.some(pick => pick !== info[0]) ? `Watch ${info[0].name} find the target before ${entry.find(pick => pick !== info[0]).name} commits.` : `Watch ${opener.name} set the opening for ${follow.name}.`;
  const cast = `${tag} are on ${joinNames(picks.map(pick => pick.name))}. That is ${identity}. ${lead}${gap ? ` The concern: ${risks[0].charAt(0).toLowerCase()}${risks[0].slice(1)}` : ''}`;
  return {tag, identity, coverage, cast, rows: [['Game plan', plan], ['Risk', risks.slice(0, 2).join(' ')], ['On the brick', brick], ['Same picks', picked]],
    text: `${tag}: ${joinNames(picks.map(who))}\n${identity.charAt(0).toUpperCase()}${identity.slice(1)}\n\n${coverage.map(([job, list]) => `${job}: ${list.join(', ') || 'None'}`).join('\n')}\n\nGame plan: ${plan}\nRisk: ${risks.join(' ')}\nOn the brick: ${brick}\nSame picks: ${picked}\n\nSay it: ${cast}`};
}

function compReadHtml(squad, squads, open, id, showTag = false) {
  const read = buildCompRead(squad, squads);
  if (read.missing) return `<p class="comp-read-empty">Comp read: choose ${read.missing} more operator${read.missing === 1 ? '' : 's'} to see it.</p>`;
  return `<details class="comp-read"${open ? ' open' : ''}>
    <summary id="${id}"><strong>${showTag ? `${escapeText(read.tag)} comp read` : 'Comp read'}</strong><span>${escapeText(read.identity.charAt(0).toUpperCase() + read.identity.slice(1))}</span></summary>
    <div class="comp-read-body">
      <dl class="comp-cover">${read.coverage.map(([job, list]) => `<div${list.length ? '' : ' class="none"'}><dt>${job}</dt><dd>${escapeText(list.join(', ') || 'None')}</dd></div>`).join('')}</dl>
      <dl class="comp-rows">${read.rows.map(([name, text]) => `<div><dt>${name}</dt><dd>${escapeText(text)}</dd></div>`).join('')}</dl>
      <div class="comp-say"><p>${escapeText(read.cast)}</p><button type="button" data-copy-read>Copy</button></div>
    </div>
  </details>`;
}

async function copyCompRead(button, squad, squads) {
  let done = 'Copied';
  try { await navigator.clipboard.writeText(buildCompRead(squad, squads).text); } catch { done = 'Not copied'; }
  button.textContent = done;
  setTimeout(() => { button.textContent = 'Copy'; }, 1800);
}
