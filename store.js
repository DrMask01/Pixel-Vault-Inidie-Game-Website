/* =====================================================
   PIXELVAULT STORE — store.js
   =====================================================
   To enable real Stripe payments, replace STRIPE_KEY
   with your publishable key from dashboard.stripe.com
   ===================================================== */

const STRIPE_KEY = 'pk_test_YOUR_STRIPE_KEY_HERE';

// ── CUSTOM CURSOR ─────────────────────────────────────
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursor-trail');
if (cursor) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = (e.clientX - 6) + 'px';
    cursor.style.top  = (e.clientY - 6) + 'px';
    setTimeout(() => {
      if (trail) { trail.style.left = (e.clientX - 4) + 'px'; trail.style.top = (e.clientY - 4) + 'px'; }
    }, 80);
  });
}

// ── HAMBURGER ─────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu?.classList.toggle('open');
});

// ── GAME DATA ─────────────────────────────────────────
const GAMES = [
  {
    id: 0, img: 'Images/game1_echoes.png', title: 'Echoes of the Hollow',
    dev: 'PixelVault Studios', devType: 'pixelvault',
    genre: ['rpg'], platform: ['pc','mac'],
    tags: ['Story-rich','Open World','Pixel Art'],
    price: 14.99, rating: 5, ratingCount: 1284,
    badge: { label: 'FEATURED', color: 'var(--cyan)', bg: 'rgba(0,245,255,0.15)' },
    desc: 'A melancholy RPG where memories take physical form. Uncover the truth of a forgotten kingdom across 15–20 hours of hand-crafted storytelling.',
    fullDesc: 'Echoes of the Hollow is a top-down RPG set in a world where the memories of the dead linger as physical echoes you can touch, absorb, and wield. After 14 months of development and three full rewrites of the dialogue system, Echoes launched to a 97% positive rating — one of PixelVault\'s most personal projects.',
    released: 'MAR 2026', size: '320 MB',
    reviews: [
      { name: 'PixelFan92', stars: 5, text: 'One of the best indie RPGs I\'ve ever played. The story hit me in places I didn\'t expect. The pixel art is stunning.', verified: true, date: 'APR 2026' },
      { name: 'NightOwlGamer', stars: 5, text: 'The dialogue is brilliantly written. Every character feels real. Worth every penny.', verified: true, date: 'APR 2026' },
      { name: 'RetroKnight', stars: 4, text: 'Beautiful game. A few slow sections in Act 2 but the payoff is incredible. Highly recommended.', verified: false, date: 'MAR 2026' },
    ]
  },
  {
    id: 1, img: 'Images/game2_moonleap.png', title: 'Moonleap',
    dev: 'PixelVault Studios', devType: 'pixelvault',
    genre: ['platformer'], platform: ['pc','mac','linux'],
    tags: ['Fast-paced','Speedrun','8-bit'],
    price: 9.99, rating: 4, ratingCount: 830,
    badge: null,
    desc: 'A gravity-defying platformer through procedurally generated moonlit caves. Wall-run, dash, and defy physics.',
    fullDesc: 'Moonleap challenges you to master a fluid movement system across 50 handcrafted levels and an endless procedural mode. The game has a thriving speedrun community and regular time-trial events.',
    released: 'JAN 2026', size: '180 MB',
    reviews: [
      { name: 'SpeedDemon', stars: 5, text: 'The movement feels incredible. I\'ve put 40 hours into speedrunning this and it never gets old.', verified: true, date: 'FEB 2026' },
      { name: 'CasualPixel', stars: 3, text: 'Fun but quite difficult. Not great for casual players. The movement ceiling is high.', verified: true, date: 'FEB 2026' },
    ]
  },
  {
    id: 2, img: 'Images/game3_chromatic.png', title: 'Chromatic',
    dev: 'PixelVault Studios', devType: 'pixelvault',
    genre: ['puzzle'], platform: ['pc','mac','browser'],
    tags: ['Relaxing','Color Theory','Minimalist'],
    price: 5.99, rating: 5, ratingCount: 512,
    badge: { label: '-40%', color: 'var(--bg)', bg: 'var(--green)' },
    desc: 'A meditative puzzle game where light refracts through crystals to unlock ancient doorways. 100 levels of pure colour logic.',
    fullDesc: 'Chromatic started as a game jam entry and grew into a 100-level meditation on colour and perception. Fully accessible with colourblind modes built from day one.',
    released: 'NOV 2025', size: '95 MB',
    reviews: [
      { name: 'ZenGamer', stars: 5, text: 'The most relaxing game I own. Perfect for winding down. The music is gorgeous too.', verified: true, date: 'DEC 2025' },
      { name: 'PuzzleLord', stars: 5, text: 'Genuinely clever puzzles. The later levels are brain-bending in the best way.', verified: true, date: 'JAN 2026' },
    ]
  },
  {
    id: 3, img: 'Images/game4_rootbound.png', title: 'Rootbound',
    dev: 'PixelVault Studios', devType: 'pixelvault',
    genre: ['sim'], platform: ['pc','mac'],
    tags: ['Cozy','Farming','Procedural'],
    price: 12.99, rating: 4, ratingCount: 671,
    badge: null,
    desc: 'A cozy farming sim with a procedural underground biome system. Plant, harvest, discover, and grow your ecosystem.',
    fullDesc: 'Rootbound combines cozy farming with a deep underground exploration system. Your farm grows above ground while a living ecosystem of roots, fungi, and creatures develops below. No two playthroughs are the same.',
    released: 'OCT 2025', size: '240 MB',
    reviews: [
      { name: 'CozyCorner', stars: 5, text: 'My favourite cozy game. The underground system adds so much depth. I\'ve been playing for 80+ hours.', verified: true, date: 'NOV 2025' },
      { name: 'FarmPixel', stars: 4, text: 'Charming and chill. More content updates would be great but it\'s already very full-featured.', verified: false, date: 'DEC 2025' },
    ]
  },
  {
    id: 4, img: 'Images/game5_voltdash.png', title: 'Volt Dash',
    dev: 'PixelVault Studios', devType: 'pixelvault',
    genre: ['action','platformer'], platform: ['pc'],
    tags: ['Neon','Hard','Arcade'],
    price: 7.99, rating: 4, ratingCount: 398,
    badge: null,
    desc: 'Fast-paced neon action platformer. Chain dashes, electrify enemies, and survive the synthwave gauntlet.',
    fullDesc: 'Volt Dash is an arcade-style action platformer with an energy-chaining combo system. Every level is a high-speed puzzle of timing, dashes, and electric beats. The entire OST was composed in 7 days.',
    released: 'SEP 2025', size: '150 MB',
    reviews: [
      { name: 'ArcadeKing', stars: 5, text: 'The dash mechanics are insanely satisfying. Hard as nails but fair. OST goes hard.', verified: true, date: 'OCT 2025' },
      { name: 'NeonRacer', stars: 3, text: 'Very stylish but too punishing for me. Would be 5 stars with a difficulty option.', verified: true, date: 'OCT 2025' },
    ]
  },
  {
    id: 5, img: 'Images/game6_hollowkeeper.png', title: 'The Hollow Keeper',
    dev: 'PixelVault Studios', devType: 'pixelvault',
    genre: ['rpg','horror'], platform: ['pc','mac'],
    tags: ['Dark','Mystery','Atmospheric'],
    price: 11.99, rating: 4, ratingCount: 290,
    badge: null,
    desc: 'A psychological horror RPG. Navigate a collapsing mind, piece together fractured memories, and survive what lurks inside.',
    fullDesc: 'The Hollow Keeper is a slow-burn horror RPG about a detective investigating their own disappearing memories. No jump scares — only dread, atmosphere, and the unsettling feeling that something is deeply wrong.',
    released: 'AUG 2025', size: '200 MB',
    reviews: [
      { name: 'HorrorFan', stars: 5, text: 'Best horror game I\'ve played in years and it has zero jump scares. Pure atmosphere.', verified: true, date: 'SEP 2025' },
      { name: 'SloWriter', stars: 4, text: 'Beautifully unsettling. Slightly slow to start but worth pushing through.', verified: true, date: 'SEP 2025' },
    ]
  },
  {
    id: 6, img: 'Images/game7_starform.png', title: 'Starform',
    dev: 'PixelVault Studios', devType: 'pixelvault',
    genre: ['puzzle'], platform: ['pc','mac','browser'],
    tags: ['Meditation','Music','Constellation'],
    price: 8.99, rating: 5, ratingCount: 440,
    badge: { label: 'NEW', color: 'var(--bg)', bg: 'var(--pink)' },
    desc: 'Connect stars. Shape constellations. A meditative puzzle game with a generative soundtrack that responds to every move.',
    fullDesc: 'Starform is part puzzle, part musical instrument. Every constellation you complete generates a new layer of ambient music. No timer, no fail state — just you and the stars.',
    released: 'MAY 2026', size: '110 MB',
    reviews: [
      { name: 'DreamGamer', stars: 5, text: 'This is less a game and more a piece of interactive art. Breathtaking.', verified: true, date: 'MAY 2026' },
      { name: 'MusicNerd', stars: 5, text: 'The generative music system is genius. I\'ve been playing it on repeat.', verified: false, date: 'MAY 2026' },
    ]
  },
  {
    id: 7, img: 'Images/game8_neonborough.png', title: 'Neon Borough',
    dev: 'PixelVault Studios', devType: 'pixelvault',
    genre: ['sim'], platform: ['pc'],
    tags: ['Cyberpunk','City Builder','Night'],
    price: 14.99, rating: 4, ratingCount: 375,
    badge: null,
    desc: 'Build and manage a neon-soaked cyberpunk city. Balance corporate power, citizen unrest, and a city that never sleeps.',
    fullDesc: 'Neon Borough is a city-builder set in a sprawling cyberpunk metropolis. Manage districts, negotiate with megacorps, keep the lights on, and try to stop your city from tearing itself apart. Every playthrough tells a different story.',
    released: 'APR 2026', size: '280 MB',
    reviews: [
      { name: 'CityBuilder99', stars: 5, text: 'The most atmospheric city-builder I\'ve played. Love the narrative events system.', verified: true, date: 'APR 2026' },
      { name: 'StrategyPro', stars: 4, text: 'Deep and rewarding. Could use more late-game content but the foundation is excellent.', verified: true, date: 'MAY 2026' },
    ]
  },
];

// ── STATE ─────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('pv_cart') || '[]');
let filters = { genre: [], price: [], rating: [], platform: [], dev: [] };
let searchQuery = '';
let sortBy = 'featured';
let activeReviewStars = 5;
let currentDetailId = null;
const wishlist = new Set(JSON.parse(localStorage.getItem('pv_wish') || '[]'));
const userReviews = {}; // gameId -> [{...}]

function saveCart() { localStorage.setItem('pv_cart', JSON.stringify(cart)); }
function saveWish() { localStorage.setItem('pv_wish', JSON.stringify([...wishlist])); }

// ── CART ──────────────────────────────────────────────
function addToCart(gameId) {
  const game = GAMES[gameId];
  if (cart.find(i => i.id === gameId)) {
    showToast('Already in cart!', game.title, 'var(--yellow)', '⚠');
    return;
  }
  cart.push({ id: gameId, title: game.title, img: game.img, dev: game.dev, price: game.price });
  saveCart();
  renderCart();
  showToast('Added to Cart!', game.title, 'var(--cyan)', '🛒');
  openCart();
}

function removeFromCart(gameId) {
  cart = cart.filter(i => i.id !== gameId);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function renderCart() {
  const itemsEl   = document.getElementById('cart-items');
  const emptyEl   = document.getElementById('cart-empty');
  const footerEl  = document.getElementById('cart-footer');
  const badgeEl   = document.getElementById('cart-badge');
  const totalEl   = document.getElementById('cart-total');

  badgeEl.textContent = cart.length;
  const total = cart.reduce((s, i) => s + i.price, 0);
  totalEl.textContent = '$' + total.toFixed(2);

  // Clear existing items (keep empty div)
  [...itemsEl.querySelectorAll('.cart-item')].forEach(el => el.remove());

  if (cart.length === 0) {
    emptyEl.style.display = 'flex';
    footerEl.style.display = 'none';
  } else {
    emptyEl.style.display = 'none';
    footerEl.style.display = 'block';
    cart.forEach(item => {
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <img class="cart-item-img" src="${item.img}" alt="${item.title}"/>
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-dev">${item.dev}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}">✕</button>
      `;
      itemsEl.appendChild(el);
    });
  }

  itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
  });
}

function openCart() {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
}
function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

document.getElementById('cart-toggle').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
document.getElementById('cart-overlay').addEventListener('click', closeCart);
document.getElementById('clear-cart-btn').addEventListener('click', clearCart);

// ── FILTERS & SEARCH ──────────────────────────────────
function getFilteredGames() {
  let list = [...GAMES];

  // Search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(g =>
      g.title.toLowerCase().includes(q) ||
      g.dev.toLowerCase().includes(q) ||
      g.tags.some(t => t.toLowerCase().includes(q)) ||
      g.genre.some(g2 => g2.includes(q))
    );
  }

  // Genre
  if (filters.genre.length) list = list.filter(g => filters.genre.some(f => g.genre.includes(f)));

  // Price
  if (filters.price.length) {
    list = list.filter(g => filters.price.some(f => {
      if (f === 'free')    return g.price === 0;
      if (f === 'under5')  return g.price > 0 && g.price < 5;
      if (f === 'under15') return g.price >= 5 && g.price <= 15;
      if (f === 'over15')  return g.price > 15;
      return true;
    }));
  }

  // Rating
  if (filters.rating.length) {
    const minRating = Math.min(...filters.rating.map(Number));
    list = list.filter(g => g.rating >= minRating);
  }

  // Platform
  if (filters.platform.length) list = list.filter(g => filters.platform.some(f => g.platform.includes(f)));

  // Dev
  if (filters.dev.length) list = list.filter(g => filters.dev.includes(g.devType));

  // Sort
  if (sortBy === 'price-asc')  list.sort((a,b) => a.price - b.price);
  if (sortBy === 'price-desc') list.sort((a,b) => b.price - a.price);
  if (sortBy === 'rating')     list.sort((a,b) => b.rating - a.rating || b.ratingCount - a.ratingCount);
  if (sortBy === 'name')       list.sort((a,b) => a.title.localeCompare(b.title));
  if (sortBy === 'newest')     list.sort((a,b) => b.id - a.id);

  return list;
}

function renderGrid() {
  const grid   = document.getElementById('store-grid');
  const countEl = document.getElementById('results-count');
  const list   = getFilteredGames();

  countEl.textContent = `Showing ${list.length} game${list.length !== 1 ? 's' : ''}`;
  grid.innerHTML = list.length === 0
    ? `<div style="grid-column:1/-1;text-align:center;padding:48px;font-family:var(--pixel);font-size:9px;color:var(--muted)">NO GAMES FOUND<br/><br/><span style="font-size:7px">Try adjusting your filters</span></div>`
    : list.map(g => {
        const inCart = cart.find(i => i.id === g.id);
        const wished = wishlist.has(g.id);
        return `
        <div class="store-card" data-id="${g.id}">
          ${g.badge ? `<div class="store-card-badge" style="color:${g.badge.color};background:${g.badge.bg}">${g.badge.label}</div>` : ''}
          <div class="store-card-thumb">
            <img src="${g.img}" alt="${g.title}"/>
            <div class="store-card-overlay">
              <button class="overlay-btn overlay-btn-cyan" style="font-size:7px;padding:8px 12px" data-action="buy" data-id="${g.id}">${inCart ? '✔ IN CART' : 'ADD TO CART'}</button>
            </div>
          </div>
          <div class="store-card-body">
            <div class="store-card-title">${g.title}</div>
            <div class="store-card-dev">${g.dev}</div>
            <div class="store-card-tags">${g.tags.slice(0,2).map(t=>`<span class="store-card-tag">${t}</span>`).join('')}</div>
            <div class="store-card-footer">
              <div class="store-card-price" style="color:${g.price===0?'var(--green)':'var(--cyan)'}">${g.price===0?'FREE':'$'+g.price.toFixed(2)}</div>
              <div class="store-card-rating">${'★'.repeat(g.rating)}${'☆'.repeat(5-g.rating)}</div>
            </div>
          </div>
        </div>`;
      }).join('');

  // Click on card → open detail
  grid.querySelectorAll('.store-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('[data-action]')) return;
      openDetail(Number(card.dataset.id));
    });
  });

  // Add to cart buttons in grid
  grid.querySelectorAll('[data-action="buy"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      addToCart(Number(btn.dataset.id));
      btn.textContent = '✔ IN CART';
    });
  });
}

// Filter checkboxes
document.querySelectorAll('.filter-check input').forEach(cb => {
  cb.addEventListener('change', () => {
    const key = cb.dataset.filter;
    if (cb.checked) { if (!filters[key].includes(cb.value)) filters[key].push(cb.value); }
    else filters[key] = filters[key].filter(v => v !== cb.value);
    renderGrid();
  });
});

document.getElementById('clear-filters-btn').addEventListener('click', () => {
  filters = { genre:[], price:[], rating:[], platform:[], dev:[] };
  document.querySelectorAll('.filter-check input').forEach(cb => cb.checked = false);
  renderGrid();
});

// Search
const searchInput = document.getElementById('search-input');
searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.trim();
  renderGrid();
});
document.getElementById('search-clear').addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  renderGrid();
});

// Sort
document.getElementById('sort-select').addEventListener('change', e => {
  sortBy = e.target.value;
  renderGrid();
});

// ── GAME DETAIL MODAL ─────────────────────────────────
function openDetail(gameId) {
  const game = GAMES[gameId];
  currentDetailId = gameId;

  document.getElementById('detail-img').src = game.img;
  document.getElementById('detail-img').alt = game.title;
  document.getElementById('detail-title').textContent = game.title;
  document.getElementById('detail-dev').textContent = '▶ ' + game.dev.toUpperCase();
  document.getElementById('detail-stars').textContent = '★'.repeat(game.rating) + '☆'.repeat(5 - game.rating);
  document.getElementById('detail-review-count').textContent = `${(game.ratingCount + (userReviews[gameId]?.length||0)).toLocaleString()} reviews`;
  document.getElementById('detail-desc').textContent = game.fullDesc || game.desc;
  document.getElementById('detail-price').textContent = game.price === 0 ? 'FREE' : '$' + game.price.toFixed(2);

  // Badges
  const badgeRow = document.getElementById('detail-badges');
  badgeRow.innerHTML = game.genre.map(g => `<span class="detail-badge" style="color:var(--cyan);border-color:rgba(0,245,255,0.4)">${g.toUpperCase()}</span>`).join('') +
    game.tags.map(t => `<span class="detail-badge" style="color:var(--muted);border-color:var(--border)">${t}</span>`).join('');

  // Meta
  document.getElementById('detail-meta').innerHTML = `
    <div class="detail-meta-item"><div class="detail-meta-label">RELEASED</div><div class="detail-meta-val">${game.released}</div></div>
    <div class="detail-meta-item"><div class="detail-meta-label">PLATFORM</div><div class="detail-meta-val">${game.platform.map(p=>p.toUpperCase()).join(' · ')}</div></div>
    <div class="detail-meta-item"><div class="detail-meta-label">SIZE</div><div class="detail-meta-val">${game.size}</div></div>
    <div class="detail-meta-item"><div class="detail-meta-label">DEVELOPER</div><div class="detail-meta-val">${game.dev}</div></div>
  `;

  // Screenshots (use same img rotated + filtered for demo)
  document.getElementById('detail-screenshots').innerHTML =
    [game.img, game.img, game.img].map((src,i) =>
      `<img src="${src}" alt="Screenshot ${i+1}" style="filter:hue-rotate(${i*40}deg)"/>`
    ).join('');

  // Buy / wish buttons
  const buyBtn = document.getElementById('detail-buy-btn');
  const wishBtn = document.getElementById('detail-wish-btn');
  buyBtn.textContent = cart.find(i => i.id === gameId) ? '✔ IN CART' : 'ADD TO CART 🛒';
  wishBtn.textContent = wishlist.has(gameId) ? '♥ WISHLISTED' : '♡ WISHLIST';

  buyBtn.onclick = () => { addToCart(gameId); buyBtn.textContent = '✔ IN CART'; };
  wishBtn.onclick = () => {
    if (wishlist.has(gameId)) { wishlist.delete(gameId); wishBtn.textContent = '♡ WISHLIST'; }
    else { wishlist.add(gameId); wishBtn.textContent = '♥ WISHLISTED'; showToast('Added to Wishlist!', game.title, 'var(--pink)', '♥'); }
    saveWish();
  };

  renderReviews(gameId);
  document.getElementById('game-detail-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDetail() {
  document.getElementById('game-detail-modal').classList.remove('open');
  document.body.style.overflow = '';
  currentDetailId = null;
}

document.getElementById('detail-close').addEventListener('click', closeDetail);
document.getElementById('detail-backdrop').addEventListener('click', closeDetail);

// ── REVIEWS ───────────────────────────────────────────
function renderReviews(gameId) {
  const game = GAMES[gameId];
  const allReviews = [...(game.reviews || []), ...(userReviews[gameId] || [])];
  const avg = allReviews.length ? (allReviews.reduce((s,r) => s + r.stars, 0) / allReviews.length).toFixed(1) : game.rating.toFixed(1);

  document.getElementById('reviews-summary').innerHTML = `
    <div class="reviews-avg">${avg}</div>
    <div class="reviews-meta">
      <div class="reviews-meta-stars">${'★'.repeat(Math.round(avg))}${'☆'.repeat(5-Math.round(avg))}</div>
      <div class="reviews-meta-count">${allReviews.length} reviews</div>
    </div>
  `;

  document.getElementById('reviews-list').innerHTML = allReviews.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-name">${r.name}</div>
        <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
        ${r.verified ? '<div class="review-verified">✔ VERIFIED</div>' : ''}
        <div class="review-date">${r.date}</div>
      </div>
      <div class="review-text">${r.text}</div>
    </div>
  `).join('');
}

// Star selector for review form
const starSelect = document.getElementById('review-star-select');
starSelect.querySelectorAll('span').forEach((star, i) => {
  star.addEventListener('click', () => {
    activeReviewStars = i + 1;
    starSelect.querySelectorAll('span').forEach((s, j) => s.classList.toggle('active', j < activeReviewStars));
  });
  star.addEventListener('mouseover', () => {
    starSelect.querySelectorAll('span').forEach((s, j) => s.classList.toggle('active', j <= i));
  });
  star.addEventListener('mouseout', () => {
    starSelect.querySelectorAll('span').forEach((s, j) => s.classList.toggle('active', j < activeReviewStars));
  });
});
// Init star display
starSelect.querySelectorAll('span').forEach((s, j) => s.classList.toggle('active', j < activeReviewStars));

document.getElementById('submit-review-btn').addEventListener('click', () => {
  const text = document.getElementById('review-text').value.trim();
  const name = document.getElementById('review-name').value.trim() || 'Anonymous';
  if (!text) { document.getElementById('review-text').style.borderColor = 'var(--pink)'; return; }
  if (currentDetailId === null) return;

  if (!userReviews[currentDetailId]) userReviews[currentDetailId] = [];
  userReviews[currentDetailId].push({ name, stars: activeReviewStars, text, verified: false, date: 'JUN 2026' });

  document.getElementById('review-text').value = '';
  document.getElementById('review-name').value = '';
  document.getElementById('review-text').style.borderColor = '';
  activeReviewStars = 5;
  starSelect.querySelectorAll('span').forEach((s, j) => s.classList.toggle('active', j < 5));

  renderReviews(currentDetailId);
  showToast('Review Posted!', 'Thanks for your feedback', 'var(--green)', '★');
});

// ── CHECKOUT ──────────────────────────────────────────
let checkoutStep = 1;

function openCheckout() {
  if (cart.length === 0) return;
  const subtotal = cart.reduce((s,i) => s + i.price, 0);
  const tax      = subtotal * 0.08;
  const grand    = subtotal + tax;

  document.getElementById('co-subtotal').textContent = '$' + subtotal.toFixed(2);
  document.getElementById('co-tax').textContent      = '$' + tax.toFixed(2);
  document.getElementById('co-grand').textContent    = '$' + grand.toFixed(2);

  document.getElementById('checkout-items-list').innerHTML = cart.map(i =>
    `<div class="co-checkout-item"><span>${i.title}</span><span>$${i.price.toFixed(2)}</span></div>`
  ).join('');

  goToStep(1);
  document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('open');
}

function goToStep(n) {
  checkoutStep = n;
  ['step-summary','step-details','step-payment','step-success'].forEach((id, i) => {
    document.getElementById(id).style.display = (i + 1 === n) ? 'block' : 'none';
  });
}

document.getElementById('checkout-btn').addEventListener('click', openCheckout);
document.getElementById('checkout-close').addEventListener('click', closeCheckout);
document.getElementById('checkout-backdrop').addEventListener('click', closeCheckout);
document.getElementById('step1-next').addEventListener('click', () => goToStep(2));
document.getElementById('step2-back').addEventListener('click', () => goToStep(1));
document.getElementById('step3-back').addEventListener('click', () => goToStep(2));
document.getElementById('success-close').addEventListener('click', () => { closeCheckout(); clearCart(); });

document.getElementById('step2-next').addEventListener('click', () => {
  const name    = document.getElementById('co-name').value.trim();
  const email   = document.getElementById('co-email').value.trim();
  const country = document.getElementById('co-country').value;
  if (!name || !email || !country) {
    showToast('Please fill all fields', '', 'var(--yellow)', '⚠');
    return;
  }
  goToStep(3);
});

// Card number formatting
document.getElementById('co-card').addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g,'').substring(0,16);
  e.target.value = v.replace(/(.{4})/g,'$1 ').trim();
});
document.getElementById('co-expiry').addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g,'').substring(0,4);
  if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2);
  e.target.value = v;
});

document.getElementById('pay-btn').addEventListener('click', async () => {
  const card    = document.getElementById('co-card').value.replace(/\s/g,'');
  const expiry  = document.getElementById('co-expiry').value;
  const cvc     = document.getElementById('co-cvc').value;
  const cardname = document.getElementById('co-cardname').value.trim();
  const email   = document.getElementById('co-email').value.trim();

  if (card.length < 16 || !expiry || cvc.length < 3 || !cardname) {
    showToast('Please fill all card details', '', 'var(--yellow)', '⚠');
    return;
  }

  const btn = document.getElementById('pay-btn');
  btn.textContent = 'PROCESSING...';
  btn.disabled = true;

  // Stripe integration point:
  // In production, use Stripe.js to tokenize card details server-side.
  // Example:
  // const stripe = Stripe(STRIPE_KEY);
  // const {token, error} = await stripe.createToken({...});
  // Then send token to your backend to call stripe.charges.create(...)

  // Demo: simulate 1.5s processing
  await new Promise(r => setTimeout(r, 1500));

  document.getElementById('success-email').textContent = email;
  btn.textContent = 'PAY NOW 🔒';
  btn.disabled = false;
  goToStep(4);
});

// ── DEV SUBMIT MODAL ──────────────────────────────────
function openDevModal() {
  document.getElementById('dev-form-step').style.display = 'block';
  document.getElementById('dev-success-step').style.display = 'none';
  document.getElementById('dev-modal').classList.add('open');
}
function closeDevModal() { document.getElementById('dev-modal').classList.remove('open'); }

document.getElementById('dev-submit-btn').addEventListener('click', openDevModal);
document.getElementById('dev-close').addEventListener('click', closeDevModal);
document.getElementById('dev-backdrop').addEventListener('click', closeDevModal);
document.getElementById('dev-done').addEventListener('click', closeDevModal);

document.getElementById('dev-submit-confirm').addEventListener('click', () => {
  const title  = document.getElementById('dev-title').value.trim();
  const studio = document.getElementById('dev-studio').value.trim();
  const email  = document.getElementById('dev-email').value.trim();
  if (!title || !studio || !email) {
    showToast('Fill in required fields', '', 'var(--yellow)', '⚠');
    return;
  }
  document.getElementById('dev-form-step').style.display = 'none';
  document.getElementById('dev-success-step').style.display = 'block';
});

// ── TOAST NOTIFICATION ────────────────────────────────
function showToast(title, sub, color, icon) {
  const existing = document.querySelector('.pv-notif');
  if (existing) existing.remove();

  const el = document.createElement('div');
  el.className = 'pv-notif';
  el.style.setProperty('--notif-border', color);
  el.innerHTML = `
    <div class="pv-notif-bar" style="background:${color}"></div>
    <div class="pv-notif-icon">${icon}</div>
    <div class="pv-notif-content">
      <div class="pv-notif-title" style="color:${color}">${title}</div>
      ${sub ? `<div class="pv-notif-game">${sub}</div>` : ''}
    </div>
    <button class="pv-notif-close">✕</button>
    <div class="pv-notif-progress" style="background:${color};width:100%"></div>
  `;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('pv-notif-show'));
  const prog = el.querySelector('.pv-notif-progress');
  prog.style.transition = 'width 3500ms linear';
  requestAnimationFrame(() => { prog.style.width = '0%'; });
  const timer = setTimeout(() => { el.classList.add('pv-notif-hide'); setTimeout(() => el.remove(), 400); }, 3500);
  el.querySelector('.pv-notif-close').addEventListener('click', () => { clearTimeout(timer); el.remove(); });
}

// ── INIT ──────────────────────────────────────────────
renderCart();
renderGrid();
