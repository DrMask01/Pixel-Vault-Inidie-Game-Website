/* =====================================================
   PIXELVAULT — script.js
   ===================================================== */

// Custom cursor
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursor-trail');

document.addEventListener('mousemove', e => {
  cursor.style.left = (e.clientX - 6) + 'px';
  cursor.style.top = (e.clientY - 6) + 'px';
  setTimeout(() => {
    trail.style.left = (e.clientX - 4) + 'px';
    trail.style.top = (e.clientY - 4) + 'px';
  }, 80);
});

// Games data
const games = [
  {
    cat: 'rpg', badge: 'new', badgeLabel: 'NEW',
    img: 'Images/game1_echoes.png',
    title: 'Echoes of the Hollow', genre: 'RPG · Adventure',
    tags: ['Pixel Art', 'Story-rich', 'Open world'],
    price: '$14.99', priceColor: 'var(--green)',
    rating: '★★★★★'
  },
  {
    cat: 'platformer', badge: null,
    img: 'Images/game2_moonleap.png',
    title: 'Moonleap', genre: 'Platformer',
    tags: ['Fast-paced', 'Speedrun', '8-bit'],
    price: '$9.99', priceColor: 'var(--cyan)',
    rating: '★★★★☆'
  },
  {
    cat: 'puzzle', badge: 'sale', badgeLabel: '-40%',
    img: 'Images/game3_chromatic.png',
    title: 'Chromatic', genre: 'Puzzle',
    tags: ['Relaxing', 'Color', 'Minimalist'],
    price: '$5.99', priceColor: 'var(--yellow)',
    rating: '★★★★★'
  },
  {
    cat: 'sim', badge: null,
    img: 'Images/game4_rootbound.png',
    title: 'Rootbound', genre: 'Sim · Strategy',
    tags: ['Cozy', 'Nature', 'Farming'],
    price: '$12.99', priceColor: 'var(--green)',
    rating: '★★★★☆'
  },
  {
    cat: 'platformer', badge: null,
    img: 'Images/game5_voltdash.png',
    title: 'Volt Dash', genre: 'Action Platformer',
    tags: ['Neon', 'Dash mechanics', 'Hard'],
    price: '$7.99', priceColor: 'var(--pink)',
    rating: '★★★☆☆'
  },
  {
    cat: 'rpg', badge: null,
    img: 'Images/game6_hollowkeeper.png',
    title: 'The Hollow Keeper', genre: 'RPG · Horror',
    tags: ['Dark', 'Mystery', 'Pixel Art'],
    price: '$11.99', priceColor: 'var(--purple)',
    rating: '★★★★☆'
  },
  {
    cat: 'puzzle', badge: 'new', badgeLabel: 'NEW',
    img: 'Images/game7_starform.png',
    title: 'Starform', genre: 'Puzzle · Chill',
    tags: ['Constellation', 'Meditative', 'Music'],
    price: '$8.99', priceColor: 'var(--cyan)',
    rating: '★★★★★'
  },
  {
    cat: 'sim', badge: null,
    img: 'Images/game8_neonborough.png',
    title: 'Neon Borough', genre: 'City Sim',
    tags: ['Cyberpunk', 'Management', 'Night'],
    price: '$14.99', priceColor: 'var(--pink)',
    rating: '★★★★☆'
  },
];

// ── PLAY NOW — MINI GAME DEMO ─────────────────────────
const gameModal    = document.getElementById('game-modal');
const gameClose    = document.getElementById('game-close');
const overlayEl    = document.getElementById('game-overlay');
const overlayBtn   = document.getElementById('overlay-btn');
const overlayTitle = document.getElementById('overlay-title');
const overlaySub   = document.getElementById('overlay-sub');
const overlayHint  = document.getElementById('overlay-hint');
const canvas       = document.getElementById('game-canvas');
const ctx          = canvas.getContext('2d');
const W = 640, H = 360;

let gameState = 'idle'; // idle | playing | paused | dead | win
let animFrame;

// ── Palette
const PAL = {
  bg:       '#0a0a1a',
  ground:   '#1a3a1a',
  groundTop:'#2d6a2d',
  sky:      '#0a0a20',
  cyan:     '#00f5ff',
  pink:     '#ff2d78',
  yellow:   '#ffe600',
  purple:   '#9b5de5',
  green:    '#00e676',
  white:    '#eef0ff',
  muted:    '#7a7a9d',
};

// ── Game data
const GROUND_Y = H - 70;
const GRAVITY  = 0.50;
const SPEED_BASE = 1;

let score, level, hp, gameSpeed;
let player, platforms, enemies, coins, particles, stars;
let keys = {};
let jumpPressedLastFrame = false;
let frameCount = 0;

function initGame() {
  score = 0; level = 1; hp = 3; gameSpeed = SPEED_BASE; frameCount = 0;

  player = {
    x: 80, y: GROUND_Y - 28,
    w: 16, h: 28,
    vx: 0, vy: 0,
    onGround: false,
    invincible: 0,
    frame: 0, frameTimer: 0,
  };

  platforms = [
    { x: 200, y: GROUND_Y - 60, w: 80, h: 14 },
    { x: 380, y: GROUND_Y - 100, w: 80, h: 14 },
    { x: 520, y: GROUND_Y - 60, w: 80, h: 14 },
  ];

  enemies = [
    makeEnemy(340, GROUND_Y - 20),
    makeEnemy(520, GROUND_Y - 20),
  ];

  coins = [
    makeCoin(220, GROUND_Y - 90),
    makeCoin(400, GROUND_Y - 130),
    makeCoin(540, GROUND_Y - 90),
    makeCoin(160, GROUND_Y - 30),
    makeCoin(460, GROUND_Y - 30),
  ];

  particles = [];

  stars = Array.from({length: 40}, () => ({
    x: Math.random() * W,
    y: Math.random() * (GROUND_Y * 0.7),
    r: Math.random() < 0.3 ? 1.5 : 1,
    blink: Math.random() * Math.PI * 2,
  }));

  updateHUD();
}

function makeEnemy(x, y) {
  return { x, y: y - 18, w: 18, h: 18, vx: -1.2, alive: true, frame: 0, ft: 0 };
}
function makeCoin(x, y) {
  return { x, y, w: 10, h: 10, collected: false, bob: Math.random() * Math.PI * 2 };
}

function updateHUD() {
  document.getElementById('hud-score').textContent = String(score).padStart(5,'0');
  document.getElementById('hud-hp').textContent = '♥'.repeat(hp) + '♡'.repeat(Math.max(0, 3 - hp));
  document.getElementById('hud-level').textContent = level;
}

// ── Input
document.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'KeyP' && gameState === 'playing') togglePause();
  if (e.code === 'KeyP' && gameState === 'paused')  togglePause();
  if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) {
    if (gameModal.classList.contains('open')) e.preventDefault();
  }
});
document.addEventListener('keyup', e => { keys[e.code] = false; });

function isJump() { return keys['Space'] || keys['ArrowUp'] || keys['KeyW']; }
function isLeft()  { return keys['ArrowLeft']  || keys['KeyA']; }
function isRight() { return keys['ArrowRight'] || keys['KeyD']; }

// ── Open / Close modal
document.querySelector('.nav-cta').addEventListener('click', openGameModal);
gameClose.addEventListener('click', closeGameModal);
gameModal.querySelector('.game-modal-backdrop').addEventListener('click', closeGameModal);

function openGameModal() {
  gameModal.classList.add('open');
  gameModal.setAttribute('aria-hidden','false');
  showOverlay('PIXELRUNNER', 'A PixelVault Mini Demo', '▶ START GAME', 'Arrow Keys / WASD to move · Space to jump');
}
function closeGameModal() {
  gameModal.classList.remove('open');
  gameModal.setAttribute('aria-hidden','true');
  stopGame();
}

function showOverlay(title, sub, btnText, hint) {
  overlayEl.classList.remove('hidden');
  overlayTitle.textContent = title;
  overlaySub.textContent   = sub;
  overlayBtn.textContent   = btnText;
  if (hint !== undefined) overlayHint.textContent = hint;
}

overlayBtn.addEventListener('click', () => {
  if (gameState === 'dead' || gameState === 'win') initGame();
  startGame();
});

function startGame() {
  overlayEl.classList.add('hidden');
  gameState = 'playing';
  if (!animFrame) loop();
}
function stopGame() {
  gameState = 'idle';
  cancelAnimationFrame(animFrame);
  animFrame = null;
}
function togglePause() {
  if (gameState === 'playing') {
    gameState = 'paused';
    showOverlay('PAUSED', 'Take a breather.', '▶ RESUME', 'Press P to toggle pause');
  } else if (gameState === 'paused') {
    overlayEl.classList.add('hidden');
    gameState = 'playing';
  }
}

// ── AABB collision
function rectsOverlap(a, b) {
  return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;
}

// ── Particle
function spawnParticles(x, y, color, count=6) {
  for (let i=0; i<count; i++) {
    const angle = (Math.PI*2/count)*i + Math.random()*0.5;
    particles.push({
      x, y, vx: Math.cos(angle)*2.5*(0.5+Math.random()),
      vy: Math.sin(angle)*2.5*(0.5+Math.random()),
      life: 1, color, size: 3+Math.random()*3,
    });
  }
}

// ── Update
function update() {
  if (gameState !== 'playing') return;
  frameCount++;

  // Speed ramp
  gameSpeed = SPEED_BASE + score * 0.0012;

  // Player horizontal
  if (isLeft())  player.vx = Math.max(player.vx - 1.2, -5);
  else if (isRight()) player.vx = Math.min(player.vx + 1.2, 5);
  else player.vx *= 0.75;

  // Jump
  const jumpNow = isJump();
  if (jumpNow && !jumpPressedLastFrame && player.onGround) {
    player.vy = -12.5;
    player.onGround = false;
    spawnParticles(player.x + player.w/2, player.y + player.h, PAL.cyan, 5);
  }
  jumpPressedLastFrame = jumpNow;

  // Gravity
  player.vy += GRAVITY;
  player.x += player.vx;
  player.y += player.vy;

  // World bounds
  if (player.x < 0) player.x = 0;
  if (player.x + player.w > W) player.x = W - player.w;

  // Ground
  player.onGround = false;
  if (player.y + player.h >= GROUND_Y) {
    player.y = GROUND_Y - player.h;
    player.vy = 0;
    player.onGround = true;
  }

  // Platforms
  platforms.forEach(p => {
    if (
      player.vy >= 0 &&
      player.x + player.w > p.x && player.x < p.x + p.w &&
      player.y + player.h >= p.y && player.y + player.h <= p.y + p.h + 8
    ) {
      player.y = p.y - player.h;
      player.vy = 0;
      player.onGround = true;
    }
  });

  // Fall off screen
  if (player.y > H + 40) takeDamage();

  // Walk animation
  if (Math.abs(player.vx) > 0.5) {
    player.frameTimer++;
    if (player.frameTimer > 8) { player.frame ^= 1; player.frameTimer = 0; }
  } else { player.frame = 0; }

  // Invincibility timer
  if (player.invincible > 0) player.invincible--;

  // Enemies
  enemies.forEach(e => {
    if (!e.alive) return;
    e.x += e.vx * (gameSpeed / SPEED_BASE);
    if (e.x < -30) e.x = W + 20;
    if (e.x > W + 30) e.x = -20;
    e.ft++; if (e.ft > 10) { e.frame ^= 1; e.ft = 0; }

    if (rectsOverlap(player, {x:e.x,y:e.y,w:e.w,h:e.h}) && player.invincible === 0) {
      // Stomp from above
      if (player.vy > 0 && player.y + player.h < e.y + e.h * 0.6) {
        e.alive = false;
        player.vy = -9;
        score += 100; updateHUD();
        spawnParticles(e.x + e.w/2, e.y + e.h/2, PAL.pink, 8);
      } else {
        takeDamage();
      }
    }
  });

  // Coins
  coins.forEach(c => {
    if (c.collected) return;
    c.bob += 0.08;
    if (rectsOverlap(player, {x:c.x,y:c.y+Math.sin(c.bob)*4,w:c.w,h:c.h})) {
      c.collected = true;
      score += 50; updateHUD();
      spawnParticles(c.x + c.w/2, c.y + c.h/2, PAL.yellow, 6);
    }
  });

  // Particles
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.15;
    p.life -= 0.04;
  });
  particles = particles.filter(p => p.life > 0);

  // Win condition
  if (coins.every(c => c.collected) && enemies.every(e => !e.alive)) {
    score += 500; updateHUD();
    gameState = 'win';
    showOverlay('YOU WIN! 🎉', `Score: ${score}`, '▶ PLAY AGAIN', '');
  }
}

function takeDamage() {
  if (player.invincible > 0) return;
  hp = Math.max(0, hp - 1);
  player.invincible = 80;
  player.vy = -8;
  player.y = Math.min(player.y, GROUND_Y - player.h - 10);
  spawnParticles(player.x + player.w/2, player.y + player.h/2, PAL.pink, 10);
  updateHUD();
  if (hp <= 0) {
    gameState = 'dead';
    showOverlay('GAME OVER', `Score: ${score}`, '▶ TRY AGAIN', '');
  }
}

// ── Draw helpers
function drawPixelRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function drawStar(s) {
  const alpha = 0.4 + 0.4 * Math.sin(s.blink + frameCount * 0.03);
  ctx.fillStyle = `rgba(238,240,255,${alpha})`;
  ctx.fillRect(Math.round(s.x), Math.round(s.y), s.r, s.r);
  s.blink += 0.01;
}

function drawGround() {
  drawPixelRect(0, GROUND_Y, W, H - GROUND_Y, PAL.ground);
  drawPixelRect(0, GROUND_Y, W, 4, PAL.groundTop);
  // Pixel detail lines
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  for (let x = 0; x < W; x += 16) ctx.fillRect(x, GROUND_Y + 8, 8, 2);
}

function drawPlatform(p) {
  drawPixelRect(p.x, p.y, p.w, p.h, '#1e1e3c');
  drawPixelRect(p.x, p.y, p.w, 3, PAL.purple);
  // brick pattern
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  for (let i = 0; i < p.w; i += 16) ctx.fillRect(p.x+i, p.y+3, 1, p.h-3);
}

function drawPlayer() {
  const px = Math.round(player.x), py = Math.round(player.y);
  const flicker = player.invincible > 0 && Math.floor(frameCount/4)%2 === 0;
  if (flicker) return;

  // Body
  drawPixelRect(px, py+8, 16, 20, PAL.cyan);
  // Head
  drawPixelRect(px+2, py, 12, 10, '#ffb347');
  // Eyes
  drawPixelRect(px+4, py+3, 2, 2, '#1a1a2e');
  drawPixelRect(px+9, py+3, 2, 2, '#1a1a2e');
  // Legs animation
  if (player.frame === 0) {
    drawPixelRect(px+2, py+28, 5, 6, PAL.cyan);
    drawPixelRect(px+9, py+28, 5, 6, PAL.cyan);
  } else {
    drawPixelRect(px+2, py+26, 5, 8, PAL.cyan);
    drawPixelRect(px+9, py+30, 5, 4, PAL.cyan);
  }
  // Cape/scarf
  drawPixelRect(px-2, py+10, 4, 12, PAL.pink);
}

function drawEnemy(e) {
  if (!e.alive) return;
  const ex = Math.round(e.x), ey = Math.round(e.y);
  // Body
  drawPixelRect(ex, ey+4, 18, 14, PAL.pink);
  // Head
  drawPixelRect(ex+2, ey, 14, 8, '#cc2060');
  // Eyes (angry)
  drawPixelRect(ex+4, ey+2, 3, 2, PAL.white);
  drawPixelRect(ex+11, ey+2, 3, 2, PAL.white);
  drawPixelRect(ex+5, ey+2, 1, 2, '#1a1a2e');
  drawPixelRect(ex+12, ey+2, 1, 2, '#1a1a2e');
  // Spikes
  drawPixelRect(ex+3, ey-3, 3, 4, '#cc2060');
  drawPixelRect(ex+9, ey-3, 3, 4, '#cc2060');
  // Feet
  if (e.frame === 0) {
    drawPixelRect(ex+2, ey+18, 5, 4, '#cc2060');
    drawPixelRect(ex+11, ey+18, 5, 4, '#cc2060');
  } else {
    drawPixelRect(ex+2, ey+20, 5, 4, '#cc2060');
    drawPixelRect(ex+11, ey+16, 5, 4, '#cc2060');
  }
}

function drawCoin(c) {
  if (c.collected) return;
  const bobY = Math.sin(c.bob) * 4;
  const cx = Math.round(c.x), cy = Math.round(c.y + bobY);
  // Outer
  drawPixelRect(cx+2, cy, 6, 2, PAL.yellow);
  drawPixelRect(cx, cy+2, 10, 6, PAL.yellow);
  drawPixelRect(cx+2, cy+8, 6, 2, PAL.yellow);
  // Inner shine
  drawPixelRect(cx+3, cy+2, 2, 4, '#fff5a0');
  // Star symbol
  drawPixelRect(cx+4, cy+4, 2, 2, '#cc9900');
}

function drawParticles() {
  particles.forEach(p => {
    ctx.globalAlpha = p.life;
    drawPixelRect(p.x, p.y, p.size, p.size, p.color);
  });
  ctx.globalAlpha = 1;
}

function drawBackground() {
  // Sky gradient
  const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  grad.addColorStop(0, '#050510');
  grad.addColorStop(1, '#0a0a20');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, GROUND_Y);
  stars.forEach(drawStar);
  // Pixel moon
  drawPixelRect(W-80, 30, 28, 28, PAL.yellow);
  drawPixelRect(W-74, 36, 4, 4, '#cc9900');
  drawPixelRect(W-66, 44, 3, 3, '#cc9900');
  // Distant mountains
  ctx.fillStyle = '#1e1e3c';
  [[0,GROUND_Y-60,80,60],[100,GROUND_Y-90,120,90],[260,GROUND_Y-70,100,70],[440,GROUND_Y-80,110,80],[580,GROUND_Y-55,80,55]].forEach(([x,y,w,h])=>{
    ctx.fillRect(x, y, w/2, h);
    ctx.fillRect(x+w/2, y, w/2, h);
    // Jagged top
    for(let i=0;i<w;i+=4) ctx.fillRect(x+i, y-Math.floor(Math.sin(i/w*Math.PI)*12), 4, 12);
  });
}

// ── Render
function render() {
  ctx.clearRect(0, 0, W, H);
  drawBackground();
  drawGround();
  platforms.forEach(drawPlatform);
  coins.forEach(drawCoin);
  enemies.forEach(drawEnemy);
  drawPlayer();
  drawParticles();

  // Score overlay on canvas
  ctx.font = '8px "Press Start 2P"';
  ctx.fillStyle = 'rgba(238,240,255,0.3)';
  ctx.fillText(`LEVEL ${level}`, 12, 20);
}

// ── Loop
function loop() {
  update();
  render();
  animFrame = requestAnimationFrame(loop);
}

// Init canvas on load
initGame();
render(); // static first frame

// ── HAMBURGER MENU ────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close menu on nav link tap
['mn-games','mn-about','mn-devlog','mn-news'].forEach(id => {
  document.getElementById(id)?.addEventListener('click', closeMobileMenu);
});

// PLAY NOW in mobile menu
document.getElementById('mn-playnow')?.addEventListener('click', () => {
  closeMobileMenu();
  openGameModal();
});

// ── TOUCH CONTROLS FOR GAME ───────────────────────────
function bindTouch(id, keyCode) {
  const btn = document.getElementById(id);
  if (!btn) return;
  btn.addEventListener('touchstart', e => { e.preventDefault(); keys[keyCode] = true;  btn.classList.add('pressed'); }, { passive: false });
  btn.addEventListener('touchend',   e => { e.preventDefault(); keys[keyCode] = false; btn.classList.remove('pressed'); }, { passive: false });
  btn.addEventListener('mousedown',  () => { keys[keyCode] = true;  btn.classList.add('pressed'); });
  btn.addEventListener('mouseup',    () => { keys[keyCode] = false; btn.classList.remove('pressed'); });
}

bindTouch('touch-left',  'ArrowLeft');
bindTouch('touch-right', 'ArrowRight');
bindTouch('touch-jump',  'Space');

// ── NEWSLETTER SUBSCRIBE ──────────────────────────────
const nlBtn   = document.getElementById('nl-submit-btn');
const nlEmail = document.getElementById('nl-email');
const nlSuccess = document.getElementById('nl-success');

nlBtn?.addEventListener('click', () => {
  const val = nlEmail.value.trim();
  if (!val || !val.includes('@')) {
    nlEmail.style.borderColor = 'var(--pink)';
    setTimeout(() => { nlEmail.style.borderColor = ''; }, 1200);
    return;
  }
  nlBtn.textContent = '✔ JOINED!';
  nlBtn.style.background = 'var(--green)';
  nlBtn.style.borderColor = 'var(--green)';
  nlEmail.value = '';
  nlSuccess.style.display = 'block';
});

// ── STATE ─────────────────────────────────────────────
const purchased  = new Set();
const wishlisted = new Set();

// ── NOTIFICATION SYSTEM ───────────────────────────────
function showNotification({ type, title, price, icon }) {
  const existing = document.querySelector('.pv-notif');
  if (existing) existing.remove();

  const isBuy  = type === 'buy';
  const isWish = type === 'wish';
  const isAlready = type === 'already';

  const colors = {
    buy:     { border: 'var(--cyan)',   icon: '🛒', accent: '#00f5ff' },
    wish:    { border: 'var(--pink)',   icon: '♥',  accent: '#ff2d78' },
    already: { border: 'var(--yellow)', icon: '⚠',  accent: '#ffe600' },
  };
  const c = colors[type];

  const notif = document.createElement('div');
  notif.className = 'pv-notif';
  notif.innerHTML = `
    <div class="pv-notif-bar" style="background:${c.accent}"></div>
    <div class="pv-notif-icon">${icon || c.icon}</div>
    <div class="pv-notif-content">
      <div class="pv-notif-title">${
        isBuy     ? '✔ PURCHASE COMPLETE'  :
        isWish    ? '♥ ADDED TO WISHLIST'  :
                    '⚠ ALREADY OWNED'
      }</div>
      <div class="pv-notif-game">${title}</div>
      ${isBuy ? `<div class="pv-notif-price">Charged: <span style="color:${c.accent}">${price}</span></div>` : ''}
      ${isWish ? `<div class="pv-notif-sub">We'll remind you on release!</div>` : ''}
      ${isAlready ? `<div class="pv-notif-sub">This game is already in your library.</div>` : ''}
    </div>
    <button class="pv-notif-close">✕</button>
    <div class="pv-notif-progress" style="background:${c.accent}"></div>
  `;
  notif.style.setProperty('--notif-border', c.border);
  document.body.appendChild(notif);

  // Animate in
  requestAnimationFrame(() => notif.classList.add('pv-notif-show'));

  // Progress bar & auto-dismiss
  const DURATION = 4000;
  const prog = notif.querySelector('.pv-notif-progress');
  prog.style.transition = `width ${DURATION}ms linear`;
  requestAnimationFrame(() => { prog.style.width = '0%'; });

  const timer = setTimeout(() => dismissNotif(notif), DURATION);
  notif.querySelector('.pv-notif-close').addEventListener('click', () => {
    clearTimeout(timer);
    dismissNotif(notif);
  });
}

function dismissNotif(el) {
  el.classList.remove('pv-notif-show');
  el.classList.add('pv-notif-hide');
  setTimeout(() => el.remove(), 400);
}

// ── BUY / WISHLIST LOGIC ──────────────────────────────
function handleBuy(title, price, priceColor) {
  if (purchased.has(title)) {
    showNotification({ type: 'already', title });
    return;
  }
  // Simulate processing delay
  const btn = [...document.querySelectorAll('.overlay-btn-cyan')]
    .find(b => b.closest('.game-card')?.querySelector('.card-title')?.textContent === title);
  if (btn) {
    btn.textContent = '...';
    btn.disabled = true;
  }
  setTimeout(() => {
    purchased.add(title);
    if (btn) { btn.textContent = '✔ OWNED'; btn.style.color = 'var(--green)'; btn.style.borderColor = 'var(--green)'; }
    showNotification({ type: 'buy', title, price });
    spawnPixelBurst('buy');
  }, 600);
}

function handleWish(title) {
  const alreadyWished = wishlisted.has(title);
  if (alreadyWished) {
    wishlisted.delete(title);
    showNotification({ type: 'wish', title, icon: '♡' });
  } else {
    wishlisted.add(title);
    showNotification({ type: 'wish', title });
    spawnPixelBurst('wish');
  }
  // Update button state
  document.querySelectorAll('.game-card').forEach(card => {
    if (card.querySelector('.card-title')?.textContent === title) {
      const wishBtn = card.querySelector('.overlay-btn-pink');
      if (wishBtn) {
        wishBtn.textContent = wishlisted.has(title) ? '♥ WISHED' : '♡ WISH';
        wishBtn.style.background = wishlisted.has(title) ? 'rgba(255,45,120,0.3)' : 'rgba(255,45,120,0.1)';
      }
    }
  });
}

// Featured BUY NOW / WISHLIST buttons
document.addEventListener('click', e => {
  const btn = e.target;

  // Featured section buttons
  if (btn.classList.contains('btn-cyan') && btn.textContent.trim() === 'BUY NOW') {
    handleBuy('Echoes of the Hollow', '$14.99');
  }
  if (btn.classList.contains('btn-outline') && btn.textContent.trim() === 'WISHLIST') {
    handleWish('Echoes of the Hollow');
  }

  // Card overlay BUY
  if (btn.classList.contains('overlay-btn-cyan') && btn.textContent.trim() !== '✔ OWNED') {
    const card = btn.closest('.game-card');
    const title = card?.querySelector('.card-title')?.textContent;
    const price = card?.querySelector('.card-price')?.textContent;
    if (title) handleBuy(title, price);
  }

  // Card overlay WISH
  if (btn.classList.contains('overlay-btn-pink')) {
    const card = btn.closest('.game-card');
    const title = card?.querySelector('.card-title')?.textContent;
    if (title) handleWish(title);
  }
});

// ── PIXEL BURST EFFECT ────────────────────────────────
function spawnPixelBurst(type) {
  const chars  = ['★', '♦', '●', '▲', '■'];
  const colors = type === 'buy'
    ? ['#00f5ff', '#ffe600', '#00e676']
    : ['#ff2d78', '#9b5de5', '#ff8fab'];

  for (let i = 0; i < 16; i++) {
    const el = document.createElement('div');
    el.textContent = chars[Math.floor(Math.random() * chars.length)];
    el.style.cssText = `
      position: fixed;
      font-family: 'Press Start 2P', monospace;
      font-size: ${6 + Math.random() * 10}px;
      color: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${20 + Math.random() * 60}vw;
      top: 50vh;
      pointer-events: none;
      z-index: 9997;
      opacity: 1;
      transition: transform 1s ease-out, opacity 1s ease-out;
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translate(${(Math.random() - 0.5) * 260}px, ${-160 - Math.random() * 180}px) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = '0';
    });
    setTimeout(() => el.remove(), 1100);
  }
}

// ── RENDER GAMES ──────────────────────────────────────
function renderGames(cat) {
  const grid = document.getElementById('games-grid');
  const list = cat === 'all' ? games : games.filter(g => g.cat === cat);
  grid.innerHTML = list.map(g => {
    const owned  = purchased.has(g.title);
    const wished = wishlisted.has(g.title);
    return `
    <div class="game-card">
      ${g.badge === 'new'  ? `<div class="card-new">${g.badgeLabel}</div>`  : ''}
      ${g.badge === 'sale' ? `<div class="card-sale">${g.badgeLabel}</div>` : ''}
      <div class="game-thumb">
        <img src="${g.img}" alt="${g.title}" />
        <div class="card-overlay">
          <button class="overlay-btn overlay-btn-cyan" ${owned ? 'disabled style="color:var(--green);border-color:var(--green)"' : ''}>${owned ? '✔ OWNED' : 'BUY'}</button>
          <button class="overlay-btn overlay-btn-pink" style="${wished ? 'background:rgba(255,45,120,0.3)' : ''}">${wished ? '♥ WISHED' : '♡ WISH'}</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-title">${g.title}</div>
        <div class="card-genre">${g.genre}</div>
        <div class="card-tags">${g.tags.map(t => `<span class="card-tag-item">${t}</span>`).join('')}</div>
        <div class="card-footer">
          <div class="card-price" style="color:${g.priceColor}">${g.price}</div>
          <div class="card-rating">${g.rating}</div>
        </div>
      </div>
    </div>`;
  }).join('');
}

document.getElementById('filter-bar').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGames(btn.dataset.cat);
});

renderGames('all');
