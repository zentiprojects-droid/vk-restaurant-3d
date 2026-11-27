/* ===== VK RESTAURANT: interactions ===== */
const U = id => `https://images.unsplash.com/photo-${id}?w=700&q=80`;
const $ = (s, el = document) => el.querySelector(s);
const coarse = matchMedia('(pointer:coarse)').matches || innerWidth < 680;

/* ---- Data ---- */
const MENU = [
  {n:'Chicken Tikka Platter', d:'Charred, smoky chicken with mint chutney.', p:299, c:'Starters', i:'1601050690597-df0568f70950'},
  {n:'Grilled Kebab Skewers', d:'Juicy skewers with onion and lemon.', p:279, c:'Starters', i:'1555939594-58d7cb561ad1'},
  {n:'Crispy Veg Bowl', d:'Fresh vegetables, crunchy and light.', p:199, c:'Starters', i:'1512621776951-a57141f2eefd'},
  {n:'Butter Chicken', d:'Creamy tomato gravy, slow simmered.', p:349, c:'Main Course', i:'1585937421612-70a008356fbe'},
  {n:'Chef\'s Special Plate', d:'Our seasonal plate with house sides.', p:399, c:'Main Course', i:'1504674900247-0877df9cc836'},
  {n:'Wood-Fired Pizza', d:'Thin crust, mozzarella, fresh basil.', p:329, c:'Main Course', i:'1565299624946-b28f40a0ae38'},
  {n:'Dum Chicken Biryani', d:'Aged basmati, sealed and cooked on dum.', p:349, c:'Biryani', i:'1589302168068-964664d93dc0'},
  {n:'Royal Mutton Biryani', d:'Tender mutton layered with saffron rice.', p:449, c:'Biryani', i:'1563379091339-03b21ab4a4f8'},
  {n:'Molten Chocolate Cake', d:'Warm centre, vanilla cream on the side.', p:189, c:'Desserts', i:'1578985545062-69928b1d9587'},
  {n:'Honey Pancake Stack', d:'Fluffy stack with honey and berries.', p:169, c:'Desserts', i:'1567620905732-2d1ec7ab7445'},
  {n:'Glazed Donuts', d:'Soft, sticky and freshly glazed.', p:129, c:'Desserts', i:'1551024601-bec78aea704b'},
  {n:'Sunset Cooler', d:'Orange, mint and a splash of soda.', p:119, c:'Drinks', i:'1544145945-f90425340c7e'}
];
const SIG = [MENU[6], MENU[3], MENU[0], MENU[5], MENU[8], MENU[7]];
const GALLERY = ['1540189549336-e6e99c3679fe','1414235077428-338989a2e8c0','1565958011703-44f9829ba187','1476224203421-9ac39bcb3327','1546069901-ba9599a7e63c','1517248135467-4c7edcad34c4'];
const REVIEWS = [
  {n:'Ananya R.', t:'The biryani is the real thing. Rice was perfect, and the staff remembered our table.', s:5},
  {n:'Karthik S.', t:'Booked for a family dinner. Quick service, generous portions, and the chocolate cake disappeared in a minute.', s:5},
  {n:'Meera P.', t:'Lovely place for a weekend lunch. The Weekend Feast offer was great value.', s:4}
];

/* ---- Rendering ---- */
const img = (id, alt) => `<img loading="lazy" src="${U(id)}" alt="${alt}" onerror="this.onerror=null;this.style.background='linear-gradient(135deg,#f26a1b,#a3201d)';this.removeAttribute('src')">`;
const card = (m, btn) => `<article class="card tilt"><div class="im">${img(m.i, m.n)}</div><h3>${m.n}</h3><p>${m.d}</p>
  <div class="foot2"><span class="price">&#8377;${m.p}</span><button class="btn btn-sm" data-add="${m.n}">${btn}</button></div></article>`;

$('#sigGrid').innerHTML = SIG.map(m => card(m, 'Order')).join('');
$('#galleryGrid').innerHTML = GALLERY.map((id, k) => `<figure class="reveal">${img(id, 'VK Restaurant dish ' + (k + 1))}</figure>`).join('');
$('#reviews').innerHTML = REVIEWS.map(r => `<article class="card rev reveal"><div class="stars" aria-label="${r.s} out of 5 stars">${'★'.repeat(r.s)}${'☆'.repeat(5 - r.s)}</div><p>${r.t}</p><b>${r.n}</b></article>`).join('');

/* ---- Menu filter ---- */
const cats = ['All', 'Starters', 'Main Course', 'Biryani', 'Desserts', 'Drinks'];
$('#tabs').innerHTML = cats.map((c, k) => `<button class="tab${k ? '' : ' on'}" role="tab" data-cat="${c}">${c}</button>`).join('');
function showMenu(cat) {
  $('#menuGrid').innerHTML = MENU.filter(m => cat === 'All' || m.c === cat).map(m => card(m, 'Add to Order')).join('');
  bindTilt();
}
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b) return;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t === b));
  showMenu(b.dataset.cat);
});
showMenu('All');

/* ---- Order tally (demo) ---- */
const order = {};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  const m = MENU.find(x => x.n === b.dataset.add);
  order[m.n] = (order[m.n] || 0) + 1;
  const items = Object.values(order).reduce((a, v) => a + v, 0);
  const total = Object.entries(order).reduce((a, [n, q]) => a + q * MENU.find(x => x.n === n).p, 0);
  const bar = $('#orderBar'); bar.hidden = false;
  bar.textContent = `${items} item${items > 1 ? 's' : ''} in your order · ₹${total}`;
  const old = b.textContent; b.textContent = 'Added'; setTimeout(() => b.textContent = old, 900);
  const text = Object.entries(order).map(([n, q]) => `${q} x ${n}`).join(', ');
  $('#wa').href = `https://wa.me/910000000000?text=${encodeURIComponent('Hi VK Restaurant, I would like to order: ' + text + ' (Total ₹' + total + ')')}`;
});

/* ---- 3D card tilt ---- */
function bindTilt() {
  if (coarse) return;
  document.querySelectorAll('.tilt').forEach(c => {
    if (c._t) return; c._t = 1;
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-8px)`;
    });
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });
}
bindTilt();

/* ---- Hero mouse parallax ---- */
const stage = $('#stage');
if (!coarse && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  addEventListener('mousemove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    stage.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    stage.querySelectorAll('[data-depth]').forEach(el => {
      const d = el.dataset.depth / 100;
      el.style.transform = `translate3d(${x * -60 * d}px,${y * -60 * d}px,${el.dataset.depth}px)`;
    });
  });
}
const frame = $('#frame');
if (!coarse) {
  frame.addEventListener('mousemove', e => {
    const r = frame.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    frame.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  frame.addEventListener('mouseleave', () => frame.style.transform = '');
}

/* ---- Scroll reveal + counters ---- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in'); io.unobserve(en.target);
  en.target.querySelectorAll('[data-count]').forEach(count);
}), {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
function count(el) {
  const end = +el.dataset.count, t0 = performance.now();
  (function step(t) {
    const k = Math.min((t - t0) / 1600, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString('en-IN') + (k === 1 ? '+' : '');
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}

/* ---- Mobile nav ---- */
const burger = $('#burger'), links = $('#links');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open'); burger.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ---- Back to top ---- */
const toTopBtn = $('#totop');
addEventListener('scroll', () => toTopBtn.classList.toggle('show', scrollY > 700), {passive: true});
toTopBtn.addEventListener('click', () => scrollTo({top: 0, behavior: 'smooth'}));

/* ---- Reservation form (demo only) ---- */
const form = $('#resForm');
$('input[name=date]', form).min = new Date().toISOString().split('T')[0];
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = form.elements, ok = $('#ok');
  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your name.',
    phone: v => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) || 'Enter a valid 10-digit mobile number.',
    date: v => !!v || 'Choose a date.',
    time: v => !!v || 'Choose a time.',
    guests: v => (+v >= 1 && +v <= 20) || 'Guests must be between 1 and 20.'
  };
  let valid = true;
  for (const k in rules) {
    const res = rules[k](f[k].value), msg = res === true ? '' : res;
    f[k].classList.toggle('bad', !!msg); f[k].nextElementSibling.textContent = msg;
    if (msg) valid = false;
  }
  if (!valid) { ok.hidden = true; return; }
  ok.hidden = false;
  ok.textContent = `Thanks, ${f.name.value.trim()}! This is a demo form, so no booking was sent. In the live site, your request for ${f.guests.value} guest(s) on ${f.date.value} at ${f.time.value} would go to the restaurant.`;
  form.reset(); f.guests.value = 2;
});

$('#yr').textContent = new Date().getFullYear();