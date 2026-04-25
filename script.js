// ── NAV ─────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 40);
});
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ── PRODUCTS ─────────────────────────────
const products = [
  { emoji: '🌻', name: 'Crochet Sunflower Bouquet', desc: 'A forever bouquet that never wilts — perfect for birthdays, Valentine\'s or just to say "I love you".', ph: 'ph-p1' },
  { emoji: '🍓', name: 'Strawberry Keychain', desc: 'Adorable mini crochet strawberry — a sweet little gift that goes everywhere with them.', ph: 'ph-p2' },
  { emoji: '🐻', name: 'Custom Plushies', desc: 'Soft, huggable plushies made to order — in any color, any character, any emotion.', ph: 'ph-p3' },
  { emoji: '🌹', name: 'Crochet Rose Coaster Set', desc: 'Beautiful rose-shaped coasters that turn any table into a garden. Practical and precious.', ph: 'ph-p4' },
  { emoji: '👜', name: 'Crochet Purse', desc: 'Handcrafted mini purse — stylish, unique, and something no one else will have.', ph: 'ph-p5' },
  { emoji: '🫶', name: 'Heart Shaped Collection', desc: 'From heart pillows to heart keychains — because love deserves a shape.', ph: 'ph-p6' },
];

const grid = document.getElementById('productsGrid');
products.forEach(p => {
  const card = document.createElement('div');
  card.className = 'product-card reveal';
  card.innerHTML = `
    <div class="ph ${p.ph}">
      <div class="ph-overlay"><div class="ph-icon">${p.emoji}</div></div>
    </div>
    <div class="product-body">
      <div class="product-emoji">${p.emoji}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc}</div>
      <a href="#custom" class="product-cta">Customize This ✦</a>
    </div>`;
  grid.appendChild(card);
});

// ── GALLERY ──────────────────────────────
const galleryItems = [
  { ph: 'ph-g1', label: 'Sunflower Bouquet', tall: false },
  { ph: 'ph-g2', label: 'Heart Plushie', tall: true },
  { ph: 'ph-g3', label: 'Rose Coasters', tall: false },
  { ph: 'ph-g4', label: 'Custom Keychain', tall: false },
  { ph: 'ph-g5', label: 'Crochet Purse', tall: false },
  { ph: 'ph-g6', label: 'Behind the Scenes', tall: false },
  { ph: 'ph-g7', label: 'Birthday Gift', tall: false },
  { ph: 'ph-g8', label: 'Anniversary Set', tall: false },
];

const galleryGrid = document.getElementById('galleryGrid');
galleryItems.forEach((item, i) => {
  const el = document.createElement('div');
  el.className = 'g-item reveal' + (item.tall ? ' tall' : '');
  el.innerHTML = `
    <div class="ph ${item.ph}">
      <div class="ph-overlay"><div class="ph-icon">🧶</div><div class="ph-label">${item.label}</div></div>
    </div>
    <div class="g-overlay"><div class="g-overlay-icon">✦</div></div>`;
  galleryGrid.appendChild(el);
});

// ── FILE UPLOAD PREVIEW ───────────────────
const fileInput  = document.getElementById('fileInput');
const fileUpload = document.getElementById('fileUpload');
const filePreview= document.getElementById('filePreview');

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (file) filePreview.textContent = '✓ ' + file.name;
});

// ── FORM SUBMIT → WHATSAPP ────────────────
document.getElementById('customForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const fd = new FormData(this);
  const occasion  = fd.get('occasion')  || '';
  const recipient = fd.get('recipient') || '';
  const idea      = fd.get('idea')      || '';
  const budget    = fd.get('budget')    || '';
  const timeline  = fd.get('timeline')  || '';
  const phone     = fd.get('phone')     || '';

  const msg = encodeURIComponent(
    `Hi Unnruthu! 🧶 I'd like to place a custom order.\n\n` +
    `✦ Occasion: ${occasion}\n` +
    `✦ Gift for: ${recipient}\n` +
    `✦ My idea: ${idea}\n` +
    `✦ Budget: ${budget}\n` +
    `✦ Timeline: ${timeline}\n` +
    `✦ My number: ${phone}\n\n` +
    `Looking forward to creating something special together! 🤍`
  );

  window.open(`https://wa.me/918618161701?text=${msg}`, '_blank');
});

// ── SCROLL REVEAL ─────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

// Inject reveal CSS
const style = document.createElement('style');
style.textContent = `
  .reveal { opacity: 0; transform: translateY(28px); transition: opacity .6s ease, transform .6s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .step { opacity: 0; transform: translateY(28px); transition: opacity .6s ease, transform .6s ease; }
  .step.visible { opacity: 1; transform: translateY(0); }
  .testi-card { opacity: 0; transform: translateY(28px); transition: opacity .6s ease, transform .6s ease; }
  .testi-card.visible { opacity: 1; transform: translateY(0); }
  .story-inner { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
  .story-inner.visible { opacity: 1; transform: translateY(0); }
  .custom-inner { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
  .custom-inner.visible { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);

document.querySelectorAll('.reveal, .step, .testi-card, .story-inner, .custom-inner').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.08 + 's';
  observer.observe(el);
});