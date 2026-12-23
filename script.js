/* ---------- The one thing you might want to edit ---------- */
const YEARS = 4; // every "4 / four" on the site comes from this number
// Paste a free access key from web3forms.com here and her verdict is emailed to you automatically.
// Leave it empty and she gets a WhatsApp button instead.
const EMAIL_KEY = '';

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let timers = [];
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
const every = (fn, ms) => { const t = setInterval(fn, ms); timers.push(t); return t; };
const rand = (a, b) => a + Math.random() * (b - a);

const word = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][YEARS] || String(YEARS);
const Word = word[0].toUpperCase() + word.slice(1);
$$('[data-y]').forEach(e => { e.textContent = e.dataset.y === 'n' ? YEARS : word; });

/* ---------- Content ---------- */
const STATS = [
  ['Friendship duration', YEARS + '+ years', 'no parole so far'],
  ['Memes exchanged', 'An unreasonable amount', 'some of them were even funny'],
  ['Times you’ve tolerated my nonsense', 'Too many', 'the counter broke in week one'],
  ['Random conversations', 'Classified', 'for everyone’s safety'],
  ['Memories created', 'Countless', 'mostly good, one recent exception'],
  ['Times you’ve dealt with my overthinking', 'Unlimited', 'I’m overthinking this row right now'],
  ['Arguments survived', 'At least one major incident', 'guess whose fault'],
];

// Each card is the blob plus one prop.
const CARDS = [
  ['Unlimited Meme Subscription', 'Receive questionable memes at unpredictable hours.<small>3 a.m. counts as business hours.</small>', '#ffd3e0', '<g transform="rotate(12 104 74)"><rect x="86" y="46" width="36" height="56" rx="7" fill="#43305a"/><rect x="90" y="52" width="28" height="42" rx="3" fill="#ffeeb0"/><path d="M97 66v4M111 66v4M96 78q8 10 16 0" stroke="#43305a" stroke-width="3.500" stroke-linecap="round" fill="none"/></g>'],
  ['Free Entertainment', 'Occasional stupid jokes included at no additional cost.<small>You get exactly what you pay for.</small>', '#ffeeb0', '<path d="M28 28Q6 14 6-6 28-8 44 8 50-14 60-20 70-14 76 8 92-8 114-6 114 14 92 28 60 12 28 28Z" fill="#e4749c"/><path d="M44 8Q48 18 46 21 60 14 74 21 72 14 76 8 70-14 60-20 50-14 44 8Z" fill="#8cc6ee"/><circle cx="6" cy="-6" r="6" fill="#ffd95e"/><circle cx="60" cy="-20" r="6" fill="#ffd95e"/><circle cx="114" cy="-6" r="6" fill="#ffd95e"/>'],
  ['University Companion', 'Someone to make university days more entertaining.<small>Studying not guaranteed. Complaining guaranteed.</small>', '#dccfff', '<path d="M30 12V28Q60 38 90 28V12Z" fill="#2f2142"/><path d="M60-16 116 4 60 24 4 4Z" fill="#43305a"/><path d="M60 4 106 12V34" fill="none" stroke="#ffd95e" stroke-width="4"/><circle cx="106" cy="37" r="6" fill="#ffd95e"/>'],
  ['Unlimited Random Conversations', 'From serious discussions to the most unnecessary topics imaginable.<small>Never once stayed on topic.</small>', '#fff9ee', '<path d="M82-18h36a12 12 0 0 1 12 12v8a12 12 0 0 1-12 12h-16l-11 11 1-11h-10a12 12 0 0 1-12-12v-8a12 12 0 0 1 12-12Z" fill="#8cc6ee"/><g fill="#fff"><circle cx="86" cy="-2" r="4"/><circle cx="100" cy="-2" r="4"/><circle cx="114" cy="-2" r="4"/></g><path d="M2-10h26a9 9 0 0 1 9 9v5a9 9 0 0 1-9 9l1 9-9-9H2a9 9 0 0 1-9-9v-5a9 9 0 0 1 9-9Z" fill="#e4749c"/><text x="15" y="8" text-anchor="middle" font-size="17" fill="#fff">?!</text>'],
  ['Emotional Support', 'Someone who genuinely wants to listen when things get difficult.<small>No joke on this one. I mean it.</small>', '#ffd3e0', '<path d="M88 70h28v20a10 10 0 0 1-10 10H98a10 10 0 0 1-10-10Z" fill="#fff"/><path d="M116 76h4a7 7 0 0 1 0 14h-4" fill="none" stroke="#fff" stroke-width="5"/><path d="M97 62q-5-6 0-11t0-11M108 62q-5-6 0-11t0-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M102 92q-8-6-7-10 3-4 7 0 4-4 7 0 1 4-7 10Z" fill="#e4749c"/>'],
  ['Personal Cheerleader', 'Someone who genuinely celebrates your achievements.<small>Loudly. In public. You will be embarrassed.</small>', '#ffeeb0', '<g id="p"><path d="M18 66 4 30M102 66 116 30" stroke="#9179d8" stroke-width="7" stroke-linecap="round"/><g fill="#e4749c"><circle cx="0" cy="18" r="13"/><circle cx="-6" cy="30" r="9"/><circle cx="12" cy="26" r="9"/><circle cx="120" cy="18" r="13"/><circle cx="126" cy="30" r="9"/><circle cx="108" cy="26" r="9"/></g><g fill="#fff"><circle cx="1" cy="18" r="5"/><circle cx="119" cy="18" r="5"/></g></g>'],
  ['Overthinking Hotline', 'Available 24/7, although the operator may occasionally be the problem.<small>Press 1 to overthink. Press 2 to overthink pressing 1.</small>', '#fff9ee', '<path d="M13 54C10-10 110-10 107 54" fill="none" stroke="#43305a" stroke-width="7"/><rect x="3" y="46" width="18" height="30" rx="9" fill="#e4749c"/><rect x="99" y="46" width="18" height="30" rx="9" fill="#e4749c"/><path d="M108 74Q106 94 84 92" fill="none" stroke="#43305a" stroke-width="4"/><circle cx="82" cy="91" r="5" fill="#43305a"/>'],
  [Word + '-Year Friendship Warranty', `Already survived ${word} years. No cancellation policy.<small>No refunds. I lost the receipt.</small>`, '#dccfff', `<path d="M100 50 124 58V78Q122 96 100 106 78 96 76 78V58Z" fill="#ffd95e" stroke="#fff" stroke-width="4"/><text x="100" y="88" text-anchor="middle" font-size="27">${YEARS}</text>`],
  ['Emergency Chocolate Support', 'Occasionally available in physical form.<small>In case of emergency, break wrapper.</small>', '#ffe3d6', '<use href="#chocbar" x="82" y="42" width="48" height="64"/>'],
  ['Permanent Access to My Nonsense', 'Unfortunately, this feature cannot be disabled.<small>We contacted support. Support is also me.</small>', '#ffd3e0', '<path d="M28 26Q34 2 60 2T92 26Q60 14 28 26Z" fill="#ffd95e"/><path d="M48 18Q50 4 60 2 70 4 72 18 60 15 48 18Z" fill="#8cc6ee"/><path d="M60 2V-10" stroke="#43305a" stroke-width="4"/><ellipse cx="42" cy="-12" rx="19" ry="6" fill="#e4749c"/><ellipse cx="78" cy="-12" rx="19" ry="6" fill="#e4749c"/>'],
];

const CHOCS = [
  '<rect x="8" y="8" width="44" height="44" rx="10" fill="#a56c52"/><path d="M14 22q8-8 16 0t16 0M14 36q8-8 16 0t16 0" stroke="#fff3e2" stroke-width="4" fill="none" stroke-linecap="round"/>',
  '<circle cx="30" cy="30" r="24" fill="#ffc2d4"/><path d="M30 30a6 6 0 1 1-6 7 13 13 0 1 1 20 1" stroke="#c4366e" stroke-width="4" fill="none" stroke-linecap="round"/>',
  '<circle cx="30" cy="30" r="24" fill="#4c2a1f"/><circle cx="30" cy="27" r="10" fill="#e0a66b"/>',
  '<path d="M8 18a10 10 0 0 1 10-10h16q-2 9 6 11 1 9 12 9v14a10 10 0 0 1-10 10H18A10 10 0 0 1 8 42Z" fill="#a56c52"/><path d="M34 8q-2 9 6 11 1 9 12 9" stroke="#fff3e2" stroke-width="4" fill="none"/>',
  '<path d="M30 4l8 15 17 3-12 12 3 17-16-8-16 8 3-17L5 22l17-3Z" fill="#fff3e2" stroke="#fff3e2" stroke-width="5" stroke-linejoin="round"/>',
  '<rect x="8" y="12" width="44" height="36" rx="18" fill="#c98a68"/><g fill="#fff"><circle cx="20" cy="26" r="2.500"/><circle cx="31" cy="22" r="2.500"/><circle cx="41" cy="29" r="2.500"/><circle cx="28" cy="36" r="2.500"/></g>',
];

const BADGES = {
  years:    [YEARS + ' YEARS SURVIVED', 'Read your performance review.', '#ffd95e', `<text x="60" y="76" text-anchor="middle" font-size="46">${YEARS}</text>`],
  memes:    ['MEME PARTNERS', 'Claim your meme subscription in the investment section.', '#ff9fbd', '<rect x="38" y="32" width="44" height="56" rx="8" fill="#43305a"/><rect x="43" y="39" width="34" height="42" rx="3" fill="#fff"/><path d="M52 52v4M68 52v4M51 65q9 11 18 0" stroke="#43305a" stroke-width="4" stroke-linecap="round" fill="none"/>'],
  teasing:  ['PROFESSIONAL TEASING', 'Poke the defendant in court. Three times. He can take it.', '#8cc6ee', '<svg x="32" y="34" width="56" height="52" viewBox="0 0 120 110"><use href="#blob"/></svg>'],
  argument: ['ARGUMENT SURVIVOR', 'Sit through the entire trial.', '#b9a2f5', '<g transform="rotate(-28 60 60)"><rect x="55" y="54" width="11" height="42" rx="5" fill="#ffcf8f"/><rect x="34" y="32" width="53" height="26" rx="7" fill="#7b4a39"/><path d="M44 32v26M77 32v26" stroke="#ffcf8f" stroke-width="5"/></g>'],
  nonsense: ['UNLIMITED NONSENSE', 'Find the tiny button hiding near the edge of this section.', '#ffb58f', '<path d="M60 60a7 7 0 1 1-8 7 16 16 0 1 1 26 5 25 25 0 1 1 5-29" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'],
};

const ANSWERS = {
  1: ['THE COURT IS PLEASED.', 'The defendant has been granted temporary freedom.', 'Friendship privileges remain active.'],
  2: ['UNDERSTOOD.', 'The defendant accepts the verdict and will continue improving his friendship performance.', 'No complaints will be filed.'],
  3: ['AN EXCELLENT AND COMPLETELY REASONABLE DEMAND.', 'Chocolate negotiations are officially open.'],
};

// What you receive. Also used for the WhatsApp backup button if sending fails.
const TELL = {
  1: 'The court has reached a verdict: YOU’RE FORGIVEN (FOR NOW) 😂',
  2: 'The court has reached a verdict: STILL MAD. TRY HARDER.',
  3: 'The court has reached a verdict: I NEED MORE CHOCOLATE. 🍫',
};

const EXHIBITS = [
  ['waiting', 'Live footage of you waiting for my apology.', 'Her sitting curled up on a chair, staring into the distance'],
  ['trust-me', 'The exact face you make when I say “trust me, it’ll work.”', 'Her grimacing next to a box full of wires'],
  ['soldering', 'You, holding a very hot metal stick. Suddenly I was ready to apologize.', 'Her smiling and holding up a soldering iron'],
  ['side-eye', 'A side-eye so strong the emojis on the wall got scared.', 'Her giving a side-eye in front of an alphabet wall'],
  ['wrap', 'The wrap had your full attention. I was also there, talking.', 'Her in profile, holding a wrap and an iced coffee'],
  ['thumbs-up', 'You approving of me. Please note the date, it may not happen again.', 'The two of us outside, her giving a thumbs up'],
  ['car', 'Rare footage of you not being mad at me. Scientists want to know how.', 'Her smiling in the sun in a car'],
];

// question, lie, truth (no lie = straight answer)
const QUESTIONS = [
  ['Did you know you were wrong?', 'Define ‘wrong.’', 'Yes. Immediately.'],
  ['So why didn’t you apologize?', 'I was building suspense.', 'I’m stubborn and it was embarrassing.'],
  ['What exactly was your plan?', 'It was a very detailed plan.', 'There was no plan. There has never been a plan.'],
  ['Are you actually sorry?', '', 'Yes.'],
];

const REACTIONS = {
  1: ['car', 'Please hold this expression for as long as possible.'],
  2: ['soldering', 'Understood. I’ll apologize from over here.'],
  3: ['wrap', 'The court recognizes a snack professional.'],
};

/* ---------- Render ---------- */
$('#qs').innerHTML = QUESTIONS.map(q => `<button>${q[0]}</button>`).join('');
$('#pile').innerHTML = EXHIBITS.map(([f, c, a]) => `<figure class="ex"><img src="assets/${f}.jpg" width="800" height="1000" alt="${a}" decoding="async"><figcaption>${c}</figcaption></figure>`).join('');
$('#stats').innerHTML = STATS.map(([k, v, n]) => `<div><dt>${k}:<small>${n}</small></dt><dd><span class="f">${v}</span><span class="roll" aria-hidden="true">0</span></dd></div>`).join('');
$('#cards').innerHTML = CARDS.map(([t, b, c, prop]) => `<button class="card" aria-pressed="false" style="--c:${c}"><span class="in"><span class="fr"><svg viewBox="-14 -30 148 142" aria-hidden="true"><use href="#blob" width="120" height="110"/>${prop.replace(' id="p"', '')}</svg><b>${t}</b></span><span class="bk" aria-hidden="true"><span>${b.replace("<small>", "</span><small>")}</span></span></button>`).join('');
$('#tray').innerHTML = CHOCS.map((c, i) => { const s = `<svg viewBox="0 0 60 60" aria-hidden="true" style="--i:${i}">${c}</svg>`; return i === 3 ? `<button id="bitten" aria-label="A chocolate with a bite missing">${s}</button>` : `<span>${s}</span>`; }).join('');
const petals = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(60 + 46 * Math.cos(a)).toFixed(1)}" cy="${(60 + 46 * Math.sin(a)).toFixed(1)}" r="13"/>`; }).join('');
$('#shelf').innerHTML = Object.entries(BADGES).map(([id, [n, h, c, art]]) => `<li id="b-${id}"><svg viewBox="0 0 120 120" aria-hidden="true"><g fill="${c}">${petals}<circle cx="60" cy="60" r="48"/></g><circle cx="60" cy="60" r="43" fill="none" stroke="#fff" stroke-width="4"/>${art}</svg><b>${n}</b><p>${h}</p></li>`).join('');

/* ---------- Sound (off until she turns it on) ---------- */
let audio = null, soundOn = false;
function tone(f, at = 0, len = .14, type = 'sine', to = f, vol = .1) {
  if (!soundOn || !audio) return;
  const t = audio.currentTime + at, o = audio.createOscillator(), g = audio.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
}
const sfx = {
  pop: () => tone(420, 0, .1, 'sine', 760),
  thud: () => tone(170, 0, .2, 'triangle', 50, .28),
  gavel: () => { tone(230, .15, .12, 'square', 80, .1); tone(230, .52, .12, 'square', 80, .1); },
  yay: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .2, 'triangle')),
  squeak: () => tone(700, 0, .16, 'sine', 330),
};
$('#sound').onclick = e => {
  soundOn = !soundOn;
  if (soundOn) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) { audio = audio || new AC(); audio.resume(); }
  }
  e.currentTarget.textContent = soundOn ? 'Sound on' : 'Sound off';
  e.currentTarget.setAttribute('aria-pressed', soundOn);
  sfx.pop();
};

/* ---------- Particles ---------- */
const COLORS = ['#ffd95e', '#ff9fbd', '#b9a2f5', '#8cc6ee', '#ffffff'];
function bit(shape, x, y, dx, dy, size, ms, host = document.body) {
  if (calm.matches || !Element.prototype.animate) return;
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', 'bit'); s.setAttribute('aria-hidden', 'true');
  s.style.cssText = `width:${size}px;height:${size}px;color:${COLORS[Math.random() * COLORS.length | 0]}`;
  s.innerHTML = `<use href="#${shape}"/>`;
  host.append(s);
  const r = rand(-260, 260), at = (a, b, k, q) => `translate(${a - size / 2}px,${b - size / 2}px) rotate(${q}deg) scale(${k})`;
  s.animate([{ transform: at(x, y, .3, 0), opacity: 1 }, { transform: at(x + dx * .75, y + dy * .8, 1, r * .7), opacity: 1, offset: .6 }, { transform: at(x + dx, y + dy, .5, r), opacity: 0 }], { duration: ms, easing: 'cubic-bezier(.2,.7,.5,1)' }).onfinish = () => s.remove();
}
function burst(el, n = 16, shapes = ['spark', 'star'], reach = 150) {
  const b = el.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
  for (let i = 0; i < n; i++) { const a = rand(0, 6.28), d = rand(reach * .4, reach); bit(shapes[i % shapes.length], x, y, Math.cos(a) * d, Math.sin(a) * d, rand(12, 28), rand(700, 1300)); }
}
function rain(shapes, n) {
  for (let i = 0; i < n; i++) later(() => bit(shapes[i % shapes.length], rand(10, innerWidth - 10), -40, rand(-40, 40), innerHeight + 90, rand(20, 44), rand(1900, 3100)), i * 55);
}

/* ---------- Toast + badges ---------- */
let toastT;
function toast(msg, ms = 3600) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms);
}
const got = new Set();
function award(id) {
  if (got.has(id)) return;
  got.add(id); $('#b-' + id).classList.add('on'); $('#b-' + id + ' p').textContent = 'Collected.';
  $('#tally').textContent = got.size + '/5';
  sfx.yay(); burst($('.tally'), 8, ['star'], 70);
  toast(got.size === 5 ? `Badge: ${BADGES[id][0]}. That’s all five. Ridiculous.` : `Badge unlocked: ${BADGES[id][0]}`);
}

const show = el => { el.hidden = false; };
const glide = (el, block = 'center') => el.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block });

/* ---------- 1. Envelope ---------- */
const NOTE = $('#check').textContent;
$('#open').onclick = () => {
  $('#open').disabled = true;
  $('#env').classList.add('on'); sfx.pop();
  $('#check').textContent = 'Checking whether this is necessary…';
  later(() => burst($('#env'), 18), 650);
  later(() => { sfx.thud(); $('#check').textContent = 'It is not. Checking whether he is sorry…'; }, 1600);
  later(() => { sfx.pop(); $('#check').textContent = 'Extremely. It’s getting awkward. Opening…'; }, 3100);
  later(() => {
    const w = $('#wipe');
    if (calm.matches || !w.animate) return enter();
    w.animate([{ transform: 'scale(0)' }, { transform: 'scale(5)' }], { duration: 480, easing: 'ease-in', fill: 'forwards' }).onfinish = a => {
      enter();
      w.animate([{ opacity: 1, transform: 'scale(5)' }, { opacity: 0, transform: 'scale(5)' }], { duration: 450 }).onfinish = () => w.getAnimations().forEach(x => x.cancel());
      a.target.cancel();
    };
  }, 4500);
};
function enter() {
  $('#welcome').hidden = true; show($('#main')); show($('#bar'));
  scrollTo(0, 0); $('#top').focus({ preventScroll: true });
  progress(); seen.observe($('#stats'));
}

/* ---------- 2. Report ---------- */
const seen = new IntersectionObserver(es => {
  if (!es.some(e => e.isIntersecting)) return;
  seen.disconnect();
  const rows = $$('#stats div');
  rows.forEach((row, i) => {
    const roll = $('.roll', row), stop = 500 + i * 420;
    if (calm.matches) return row.classList.add('on');
    let n = 0;
    const t = every(() => { n++; roll.textContent = i ? Math.floor(rand(10, 10 ** Math.min(5, 2 + n / 6))).toLocaleString('en') : Math.min(YEARS, n / 3 | 0); }, 55);
    later(() => { clearInterval(t); row.classList.add('on'); sfx.pop(); }, Math.max(stop, i ? 0 : YEARS * 170 + 250));
  });
  later(() => award('years'), calm.matches ? 300 : 3700);
}, { threshold: .35 });

let score = 10;
$('#rating').onclick = e => {
  score++; $('#score').textContent = score; sfx.pop(); burst(e.currentTarget, 12, ['heart', 'spark'], 120);
  toast(score > 14 ? 'Please stop. The department has run out of points.' : 'You’re still my favourite university headache.');
};
$('#ostamp').onclick = () => { sfx.thud(); $('#cert').showModal(); };

/* ---------- 3. Cards ---------- */
$$('.card').forEach((c, i) => c.onclick = () => {
  const on = c.classList.toggle('on');
  c.setAttribute('aria-pressed', on);
  $('.bk', c).setAttribute('aria-hidden', !on); $('.fr', c).setAttribute('aria-hidden', on);
  sfx.pop();
  if (on && i === 0) later(() => award('memes'), 500);
  if (on && i === 8) burst(c, 8, ['chocbar'], 110);
});

/* ---------- 4. Photo ---------- */
$('#develop').onclick = () => { $('#pola').classList.add('on'); $('#cam').tabIndex = 0; sfx.pop(); later(() => { sfx.yay(); burst($('#pola'), 14, ['spark', 'star'], 230); }, 2300); };
$('#cam').onclick = e => { sfx.squeak(); burst(e.currentTarget, 7, ['spark'], 60); toast('Security footage confirms it: we were having a good time.', 4500); };

let pile = $$('.ex'), top1 = 0, tossing = false;
function stack() {
  pile.forEach((c, i) => { c.style.zIndex = pile.length - i; c.style.transform = i ? `translate(${(i % 2 ? 1 : -1) * Math.min(i, 3) * 4}px,${Math.min(i, 3) * 4}px) rotate(${[0, 4, -5, 3][Math.min(i, 3)]}deg)` : 'rotate(-1.5deg)'; c.setAttribute('aria-hidden', i > 0); });
  $('#count').textContent = `Exhibit ${top1 + 1} of ${pile.length}`;
}
stack();
$('#next').onclick = $('#pile').onclick = () => {
  if (tossing) return;
  tossing = true; const c = pile[0]; c.classList.add('toss'); sfx.pop();
  setTimeout(() => {
    pile.push(pile.shift()); top1 = (top1 + 1) % pile.length; c.classList.remove('toss'); stack(); tossing = false;
    if (top1 === 0) toast('That’s all seven. None of them helped my case.');
  }, calm.matches ? 0 : 320);
};

/* ---------- 5. Court ---------- */
const LINES = ['Ow.', 'Okay, fair.', 'I’ve earned this.', 'You’re enjoying this.', 'Judge?? Hello??', 'He says it’s allowed.'];
let pokes = 0, sayT;
$('#poke').onclick = e => {
  const b = e.currentTarget, s = $('#say');
  b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); sfx.squeak();
  s.hidden = true; void s.offsetWidth; s.textContent = LINES[pokes++ % LINES.length]; s.hidden = false;
  clearTimeout(sayT); sayT = later(() => { s.hidden = true; }, 2200);
  if (pokes === 3) award('teasing');
};
const REPLY = $('#reply').innerHTML;
let quiz = [];
$$('#qs button').forEach((b, i) => b.onclick = () => {
  const [, lie, truth] = QUESTIONS[i], box = $('#reply');
  quiz.forEach(clearTimeout); b.classList.add('done');
  const say = (t, cls, stamp) => { box.innerHTML = `<p class="hand">“${t}”</p>` + (stamp ? `<span class="stamp ${cls}">${stamp}</span>` : ''); };
  const honest = () => { say(truth, 'true', i === 3 ? 'TRUE. THE MACHINE DIDN’T EVEN BLINK.' : 'TRUE, UNFORTUNATELY'); sfx.pop(); };
  if (!lie) { say('…'); quiz = [later(honest, 900)]; return; }
  say(lie); sfx.squeak();
  quiz = [later(() => { say(lie, '', i === 2 ? 'BIGGEST LIE RECORDED TODAY' : 'LIE DETECTED'); sfx.thud(); }, 1100), later(() => say('Okay okay okay'), 2700), later(honest, 3700)];
});
const DENIED = ['Denied.', 'Denied again.', 'Denied, but in a different font.', 'Judge Cocoa is melting from the stress.', 'Judge Cocoa has left the building.'];
let appeals = 0;
$('#appeal').onclick = e => { e.currentTarget.textContent = DENIED[Math.min(appeals++, DENIED.length - 1)]; sfx.thud(); };
function bang() { const s = $('#scene'); s.classList.remove('bang'); void s.offsetWidth; s.classList.add('bang'); sfx.gavel(); }
$('#reveal').onclick = e => {
  e.currentTarget.disabled = true; bang(); glide($('#scene'));
  later(() => {
    show($('#evidence')); glide($('.bags'));
    $$('.bag').forEach((b, i) => later(() => { b.classList.add('on'); sfx.thud(); }, 350 + i * 900));
    later(() => { $('#brain').classList.add('on'); glide($('#brain')); }, 3600);
    later(() => { $('.plea').classList.add('on'); sfx.gavel(); glide($('.plea')); $('#scene').classList.add('sad'); }, 7200);
    later(() => $('#hear').classList.add('on'), 8200);
  }, 1000);
};
$('#hear').onclick = e => {
  e.currentTarget.disabled = true; show($('#sentence')); glide($('#sentence'));
  $$('#sentence li').forEach((l, i) => later(() => { l.classList.add('on'); sfx.thud(); }, 700 + i * 850));
  later(() => { $('#sentence .stamp').classList.add('on'); sfx.gavel(); burst($('#sentence .stamp'), 12); }, 5200);
  later(() => award('argument'), 6000);
};

/* ---------- 6. Chocolate ---------- */
$('#lid').onclick = () => {
  $('#boxwrap').classList.add('on'); sfx.pop(); burst($('#boxwrap'), 16, ['spark', 'star', 'heart'], 190);
  later(() => { show($('#leaflet')); sfx.yay(); $('#leaflet .label').focus({ preventScroll: true }); }, 1100);
};
$('#bitten').onclick = () => { sfx.squeak(); toast('That one was quality control. The defendant has no further comment.', 4500); };

/* ---------- 7. Apology: no jokes popping up over this bit ---------- */
new IntersectionObserver(es => { if (es[0].isIntersecting) $('#toast').classList.remove('show'); }, { rootMargin: '0px 0px -35% 0px' }).observe($('#apology'));

/* ---------- 8. Secret button ---------- */
$('#secret').onclick = () => {
  $('#mad1').hidden = false; $('#mad2').hidden = true; $('.waiter').classList.remove('bend');
  $('#mad').showModal(); sfx.squeak();
};
$('#consider').onclick = () => { $('#mad1').hidden = true; show($('#mad2')); $('.waiter').classList.add('bend'); sfx.yay(); };
$('#mad').addEventListener('close', () => award('nonsense'));
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));

/* ---------- 9. Verdict ---------- */
// With a key: emails only the verdict text, and the page says so above the buttons. Without: WhatsApp button.
if (EMAIL_KEY) $('#rule').textContent = 'Careful, this one is live: whatever you tap gets sent straight to me. All answers are allowed, including the rude one.';
let lastSent = 0;
async function report(v) {
  const s = $('#sent');
  if (!EMAIL_KEY) { show($('#tellbox')); return; }
  if (v === lastSent) return;
  const changed = lastSent; lastSent = v;
  s.textContent = 'Sending your verdict to the defendant…'; show(s);
  try {
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: EMAIL_KEY, subject: 'The court has reached a verdict', message: (changed ? 'She changed her mind. ' : '') + TELL[v] }) });
    if (!res.ok) throw 0;
    if (lastSent === v) { s.textContent = 'Delivered. He is reading it through his fingers.'; $('#tellbox').hidden = true; }
  } catch (_) {
    if (lastSent !== v) return;
    lastSent = 0; s.textContent = 'Not delivered. The defendant remains nervous.'; show($('#tellbox'));
  }
}
const stage = $('#stage'); stage.dataset.v = 0;
let run = [];
$$('.choices button').forEach(b => b.onclick = () => {
  const v = b.dataset.v, [h, ...ps] = ANSWERS[v];
  run.forEach(t => { clearTimeout(t); clearInterval(t); }); run = [];
  $$('.choices button').forEach(x => x.setAttribute('aria-pressed', x === b));
  stage.dataset.v = 0; void stage.offsetWidth; stage.dataset.v = v;
  glide(stage);
  if (v === '1') { rain(['star', 'spark', 'heart'], 34); sfx.yay(); }
  if (v === '2') { let p = 0; $('#pct').textContent = 0; sfx.thud(); run.push(every(() => { if (p < 99) $('#pct').textContent = ++p; }, 700)); }
  if (v === '3') { rain(['chocbar'], 30); sfx.pop(); }
  const a = $('#answer'); a.innerHTML = `<div><h3>${h}</h3>${ps.map(p => `<p>${p}</p>`).join('')}</div><figure class="mini"><img src="assets/${REACTIONS[v][0]}.jpg" width="800" height="1000" alt=""><figcaption>${REACTIONS[v][1]}</figcaption></figure>`; show(a);
  report(v);
  $('#tell').href = 'https://wa.me/?text=' + encodeURIComponent(TELL[v]);
  run.push(later(() => show($('#final')), 1500));
});

/* ---------- Restart ---------- */
$('#restart').onclick = () => {
  timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; run = [];
  seen.disconnect();
  $$('.on').forEach(e => e.classList.remove('on'));
  $$('.bit').forEach(e => e.remove());
  $$('[data-h]').forEach(e => { e.hidden = true; });
  $$('[data-once],#open').forEach(e => { e.disabled = false; });
  $$('[aria-pressed]').forEach(e => { if (e.id !== 'sound') e.setAttribute('aria-pressed', false); });
  $$('.bk').forEach(e => e.setAttribute('aria-hidden', true)); $$('.fr').forEach(e => e.setAttribute('aria-hidden', false));
  $$('#stats .roll').forEach(e => { e.textContent = 0; });
  $('#scene').classList.remove('sad', 'bang'); $('#toast').classList.remove('show');
  $('#mad1').hidden = false; $('.waiter').classList.remove('bend'); $('#cam').tabIndex = -1;
  pile = $$('.ex'); top1 = 0; stack(); $('#reply').innerHTML = REPLY; $$('#qs .done').forEach(e => e.classList.remove('done')); appeals = 0; $('#appeal').textContent = 'File an appeal anyway';
  got.clear(); Object.entries(BADGES).forEach(([id, b]) => { $('#b-' + id + ' p').textContent = b[1]; });
  $('#tally').textContent = '0/5'; score = 10; $('#score').textContent = 10; pokes = 0; stage.dataset.v = 0;
  $('#check').textContent = NOTE;
  $('#main').hidden = true; $('#bar').hidden = true; show($('#welcome')); scrollTo(0, 0); $('#open').focus({ preventScroll: true });
};

/* ---------- Progress bar, googly eyes, cursor sparkles ---------- */
let ticking = false;
function progress() {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  $('.fill').style.transform = `scaleX(${p})`; $('.walker').style.left = p * 100 + '%';
  $('.track').setAttribute('aria-valuenow', Math.round(p * 100));
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(progress); } }, { passive: true });
addEventListener('resize', progress);

const root = document.documentElement.style, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
let last = 0;
function look(e) {
  root.setProperty('--px', ((e.clientX / innerWidth - .5) * 11).toFixed(1) + 'px');
  root.setProperty('--py', ((e.clientY / innerHeight - .5) * 11).toFixed(1) + 'px');
}
addEventListener('pointerdown', look, { passive: true });
if (fine) addEventListener('pointermove', e => {
  if (e.timeStamp - last < 70) return;
  last = e.timeStamp; look(e);
  if (!e.target.closest?.('#apology,dialog')) bit('spark', e.clientX + rand(-8, 8), e.clientY + rand(-8, 8), rand(-14, 14), rand(14, 34), rand(8, 15), 650);
}, { passive: true });
