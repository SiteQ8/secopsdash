const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LEVEL = ['', 'Low', 'Medium', 'High', 'Critical'];
const STATE = { waiting: 'Waiting', taken: 'Taken', escalated: 'Escalated', closed: 'Closed', false: 'False alert' };
const store = {
  get: (k) => { try { return localStorage.getItem('secopsdash-' + k); } catch { return null; } },
  set: (k, v) => { try { v === null ? localStorage.removeItem('secopsdash-' + k) : localStorage.setItem('secopsdash-' + k, v); } catch { /* storage is off */ } },
};

// what is done with an alert is kept apart from the alert itself, so the shift can start again
let done = {};
try { done = JSON.parse(store.get('shift')) || {}; } catch { /* nothing kept yet */ }
const opened = Date.now();
const alerts = () => SHIFT.alerts.map((a) => ({ ...a, note: '', ...done[a.id] }));
const age = (a) => a.ago + Math.floor((Date.now() - opened) / 60000);
const span = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
const time = (a) => `<span data-age="${a.id}">${span(age(a))}</span>`;
const over = (a) => a.state === 'closed' || a.state === 'false';
let picked = null;

function change(id, what) {
  done[id] = { ...done[id], ...what };
  store.set('shift', JSON.stringify(done));
}

// ---------- the queue ----------
const bars = (n) => `<svg class="bars l${n}" viewBox="0 0 18 16" aria-hidden="true">${[5, 8.5, 12, 16].map((h, i) => `<rect x="${i * 4.8}" y="${16 - h}" width="3.4" height="${h}"${i < n ? ' class="on"' : ''}/>`).join('')}</svg>`;
function shown() {
  const q = $('q').value.trim().toLowerCase(), level = +$('level').value, state = $('state').value;
  return alerts().filter((a) => (!level || a.level === level)
    && (state === 'all' || (state === 'open' ? !over(a) : state === 'done' ? over(a) : a.state === state))
    && (!q || `${a.id} ${a.title} ${a.on} ${a.from} ${a.seen} ${a.technique.join(' ')}`.toLowerCase().includes(q)))
    .sort((a, b) => (a.state !== 'waiting') - (b.state !== 'waiting') || b.level - a.level || a.ago - b.ago);
}
function queue() {
  const all = alerts(), wait = all.filter((a) => a.state === 'waiting'), took = all.filter((a) => a.picked >= 0).map((a) => a.picked).sort((a, b) => a - b), list = shown();
  $('figures').innerHTML = [
    ['waiting', wait.length], ['of them critical', wait.filter((a) => a.level === 4).length],
    ['the oldest has waited', wait.length ? time(wait.reduce((x, y) => (y.ago > x.ago ? y : x))) : 'none'], ['usual wait before someone takes it', took.length ? span(took[Math.floor(took.length / 2)]) : 'none yet'],
  ].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('');
  if (!list.some((a) => a.id === picked)) picked = list[0]?.id || null;
  $('list').innerHTML = list.map((a) => `<li><button type="button" data-id="${a.id}"${a.id === picked ? ' aria-current="true"' : ''}>${bars(a.level)}<span class="t">${esc(a.title)}</span><span class="a">${time(a)}</span><span class="m">${LEVEL[a.level]}, ${esc(a.on)}${a.state === 'waiting' ? '' : `, ${STATE[a.state].toLowerCase()}`}</span></button></li>`).join('') || '<li class="none">No alert matches.</li>';
  detail(list.find((a) => a.id === picked));
  $('again').hidden = !Object.keys(done).length;
}
const ACTS = {
  waiting: [['taken', 'Take it'], ['escalated', 'Escalate'], ['false', 'False alert']],
  taken: [['escalated', 'Escalate'], ['closed', 'Close it'], ['false', 'False alert'], ['waiting', 'Put it back']],
  escalated: [['closed', 'Close it'], ['waiting', 'Put it back']],
  closed: [['waiting', 'Open it again']],
  false: [['waiting', 'Open it again']],
};
function detail(a) {
  if (!a) { $('detail').innerHTML = '<p class="meta">Choose an alert from the list.</p>'; return; }
  $('detail').innerHTML = `<button type="button" class="plain back" data-back>Back to the queue</button>
    <p class="meta"><b class="l${a.level}">${LEVEL[a.level]}</b>, ${a.id}, ${STATE[a.state].toLowerCase()}</p>
    <h2>${esc(a.title)}</h2>
    <p class="meta">${esc(a.on)}, reported by ${esc(a.from)} ${time(a)} ago</p>
    <p class="seen">${esc(a.seen)}</p>
    <h3>Check first</h3>
    <ol>${a.check.map((c) => `<li>${esc(c)}</li>`).join('')}</ol>
    <h3>Technique in MITRE ATT&amp;CK</h3>
    <p><a href="https://attack.mitre.org/techniques/${a.technique[0].replace('.', '/')}/">${a.technique[0]}, ${esc(a.technique[1])}</a></p>
    <label for="mine">Your note</label>
    <textarea id="mine" rows="2">${esc(a.note)}</textarea>
    <div class="acts">${ACTS[a.state].map(([to, t], i) => `<button type="button" class="${i ? 'second' : 'btn'}" data-to="${to}">${t}</button>`).join('')}</div>`;
}
$('list').addEventListener('click', (e) => {
  const b = e.target.closest('[data-id]');
  if (!b) return;
  picked = b.dataset.id;
  $('panes').classList.add('one');
  queue();
  if (matchMedia('(max-width: 900px)').matches) { $('detail').focus({ preventScroll: true }); $('panes').scrollIntoView(); } else $('list').querySelector('[aria-current]').focus();
});
$('list').addEventListener('keydown', (e) => {
  const to = { ArrowDown: 'nextElementSibling', ArrowUp: 'previousElementSibling' }[e.key], next = to && e.target.closest('li')?.[to]?.querySelector('button');
  if (next) { e.preventDefault(); next.click(); }
});
$('detail').addEventListener('click', (e) => {
  if (e.target.closest('[data-back]')) { $('panes').classList.remove('one'); $('list').querySelector('[aria-current]')?.focus(); return; }
  const to = e.target.closest('[data-to]')?.dataset.to;
  if (!to) return;
  const a = alerts().find((x) => x.id === picked);
  change(a.id, { state: to, ...(a.state === 'waiting' ? { picked: age(a) } : to === 'waiting' ? { picked: -1 } : {}) });
  $('panes').classList.remove('one');
  queue();
  $('list').querySelector('[aria-current]')?.focus({ preventScroll: true });
});
$('detail').addEventListener('input', (e) => { if (e.target.id === 'mine') { change(picked, { note: e.target.value }); $('again').hidden = false; } });
$('find').addEventListener('input', queue);
$('find').addEventListener('submit', (e) => e.preventDefault());
$('again').addEventListener('click', () => { done = {}; store.set('shift', null); queue(); });
setInterval(() => document.querySelectorAll('[data-age]').forEach((x) => { x.textContent = span(age(SHIFT.alerts.find((a) => a.id === x.dataset.age))); }), 60000);

// ---------- the handover ----------
$('handover').addEventListener('click', () => {
  const all = alerts().sort((a, b) => b.level - a.level || a.ago - b.ago), line = (a) => `- ${LEVEL[a.level]}: ${a.title} (${a.on}, ${a.id}, ${span(age(a))})${a.note ? `\n  ${a.note.replace(/\s*\n\s*/g, ' ')}` : ''}`;
  const part = (t, s) => { const x = all.filter((a) => a.state === s); return x.length ? `\n${t}, ${x.length}\n${x.map(line).join('\n')}\n` : ''; };
  const closed = all.filter(over);
  $('note-text').value = `Handover, ${new Date().toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}\n${part('Escalated', 'escalated')}${part('Taken, not finished', 'taken')}${part('Waiting', 'waiting')}\nClosed, ${closed.length}, and ${closed.filter((a) => a.state === 'false').length} of them were false alerts\n`;
  $('copied').textContent = '';
  $('note').showModal();
  $('note-text').setSelectionRange(0, 0);
  $('note-text').scrollTop = 0;
});
$('copy').addEventListener('click', async () => {
  const t = $('note-text');
  try { await navigator.clipboard.writeText(t.value); } catch { t.select(); document.execCommand('copy'); }
  $('copied').textContent = 'Copied.';
});
$('note-close').addEventListener('click', () => $('note').close());

// ---------- the week and the vulnerabilities ----------
(() => {
  const w = SHIFT.week, total = w.days.reduce((n, d) => n + d.all, 0), top = Math.max(...w.days.map((d) => d.all)), high = w.days.find((d) => d.all === top), px = (n) => Math.round((n / top) * 176);
  $('w-say').textContent = `${total} alerts in seven days, ${w.days.reduce((n, d) => n + d.critical, 0)} of them critical. ${{ Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' }[high.day]} was the busiest day.`;
  $('w-days').innerHTML = w.days.map((d) => `<div><div class="col"><b>${d.all}</b><i style="height:${px(d.all - d.critical)}px"></i>${d.critical ? `<i class="crit" style="height:${px(d.critical)}px"></i>` : ''}</div><span>${d.day}<span class="quiet">, ${d.critical} critical</span></span></div>`).join('');
  $('w-kinds').innerHTML = w.kinds.map((k) => `<li><div><span>${esc(k.name)}</span><b>${k.count}</b></div><progress max="${w.kinds[0].count}" value="${k.count}" aria-label="${esc(k.name)}"></progress></li>`).join('');
  $('w-times').innerHTML = [['To notice an attack', w.detect], ['To stop it once noticed', w.respond]].map(([t, x]) => `<div><dt>${t}</dt><dd>${x.now} minutes</dd><dd>${x.before} minutes the week before</dd></div>`).join('');
  $('w-rules').innerHTML = [...w.rules].sort((a, b) => b.wrong / b.fired - a.wrong / a.fired).map((r) => `<tr><th scope="row">${esc(r.name)}</th><td>${r.fired}</td><td>${Math.round((r.wrong / r.fired) * 100)}%</td></tr>`).join('');
  $('v-rows').innerHTML = [...SHIFT.vulnerabilities].sort((a, b) => b.score - a.score).map((v) => `<tr><th scope="row">${esc(v.name)}<small>${esc(v.cve)}</small></th><td data-h="Score">${v.score.toFixed(1)}</td><td data-h="Systems">${v.systems}</td><td data-h="Open for" class="nb">${v.days} ${v.days === 1 ? 'day' : 'days'}</td><td data-h="State" class="nb">${esc(v.state)}</td><td data-h="Next step" class="wide">${esc(v.next)}</td></tr>`).join('');
})();

// ---------- the frame ----------
document.querySelector('.tabs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  document.querySelectorAll('.tabs button').forEach((x) => (x === b ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
  document.querySelectorAll('main > section').forEach((s) => { s.hidden = s.id !== 'view-' + b.dataset.view; });
  scrollTo(0, 0);
});
const theme = () => { $('theme').textContent = document.documentElement.dataset.theme === 'dark' ? 'Light' : 'Dark'; };
$('theme').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  store.set('theme', t);
  theme();
});
theme();
queue();
