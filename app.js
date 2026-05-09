/* =============================================
   app.js — Mother's Day Website Logic (v2)
   ============================================= */

// ──────────────────────────────────────
// 1. SECTION NAVIGATION
// ──────────────────────────────────────
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  const sec = document.getElementById('section-' + name);
  const btn = document.getElementById('nav-' + name);
  if (sec) sec.classList.add('active');
  if (btn) btn.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger letter animation when entering message section
  if (name === 'message') {
    setTimeout(startLetterAnimation, 400);
  }

  // Build gallery on first visit
  if (name === 'gallery' && !galleryBuilt) {
    buildGallery();
    galleryBuilt = true;
  }
}

// ──────────────────────────────────────
// 2. FLOATING PETALS
// ──────────────────────────────────────
const petalEmojis = ['🌸','🌹','🌷','💮','🌺','🏵️','💐','❤️'];

function createPetal() {
  const container = document.getElementById('petals-container');
  if (!container) return;
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.fontSize = (0.9 + Math.random() * 1.2) + 'rem';
  const dur = 6 + Math.random() * 8;
  petal.style.animationDuration = dur + 's';
  petal.style.animationDelay = (Math.random() * 3) + 's';
  container.appendChild(petal);
  setTimeout(() => petal.remove(), (dur + 3) * 1000);
}

setInterval(createPetal, 700);
for (let i = 0; i < 10; i++) setTimeout(createPetal, i * 180);

// ──────────────────────────────────────
// 3. SPARKLE ON MOUSE MOVE
// ──────────────────────────────────────
const sparkleSymbols = ['✨','⭐','💫','🌟','✦','✧'];
let lastSparkleTime = 0;

document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastSparkleTime < 90) return;
  lastSparkleTime = now;

  const container = document.getElementById('sparkle-container');
  if (!container) return;

  const el = document.createElement('div');
  el.className = 'sparkle';
  el.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
  el.style.left = e.clientX + 'px';
  el.style.top  = e.clientY + 'px';

  const sx = (Math.random() - 0.5) * 60 + 'px';
  const sy = (Math.random() - 0.5) * 60 + 'px';
  el.style.setProperty('--sx', sx);
  el.style.setProperty('--sy', sy);

  container.appendChild(el);
  setTimeout(() => el.remove(), 850);
});

// ──────────────────────────────────────
// 4. BALLOONS
// ──────────────────────────────────────
// ✏️ HOW TO ADD YOUR OWN PHOTOS:
// 1. Put your photo files inside the  moms-day/photos/  folder
// 2. Set  photo: 'photos/your-filename.jpg'  for that balloon
// 3. Leave photo as null (or remove it) to show the emoji instead
const balloonMessages = [
  { emoji: '💝', caption: 'You are my sunshine every day!',           photo: 'photos/photo.jpg' },
  { emoji: '🌹', caption: 'Thank you for your endless love, Maa.',    photo: 'photos/photo2.jpg' },
  { emoji: '🎂', caption: 'Here\'s to celebrating YOU today!',        photo: 'photos/photo3.jpg' },
  { emoji: '🌸', caption: 'The best hugs in the world are yours.',     photo: 'photos/photo4.jpg' },
  { emoji: '⭐', caption: 'You are my hero, always.',                  photo: 'photos/photo5.jpg' },
  { emoji: '💖', caption: 'I love you more than words can say.',       photo: 'photos/photo6.jpg' },
];

const balloonColors = [
  { body: '#FF8FAB', shine: '#FFCCD5' },
  { body: '#FF4D6D', shine: '#FF85A1' },
  { body: '#C9184A', shine: '#FF4D6D' },
  { body: '#FF6B9D', shine: '#FFB3C6' },
  { body: '#E05190', shine: '#F48DB4' },
  { body: '#A4133C', shine: '#C9184A' },
];

let poppedCount = 0;

function makeBalloonSVG(color) {
  return `<svg class="balloon-svg" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="55" rx="40" ry="45" fill="${color.body}" />
    <ellipse cx="38" cy="36" rx="10" ry="13" fill="${color.shine}" opacity="0.55" transform="rotate(-20 38 36)" />
    <ellipse cx="50" cy="99" rx="4.5" ry="3.5" fill="${color.body}" />
    <ellipse cx="50" cy="101" rx="3" ry="2" fill="${color.body}" opacity="0.7" />
  </svg>`;
}

function buildBalloons() {
  const field = document.getElementById('balloon-field');
  if (!field) return;
  field.innerHTML = '';
  poppedCount = 0;
  updateCounter();

  balloonMessages.forEach((msg, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'balloon-wrap';
    wrap.id = 'balloon-' + idx;
    wrap.style.cursor = 'pointer';
    wrap.style.touchAction = 'manipulation';
    const col = balloonColors[idx % balloonColors.length];
    wrap.innerHTML = `
      ${makeBalloonSVG(col)}
      <div class="balloon-string"></div>
    `;
    const handler = (e) => { e.preventDefault(); popBalloon(idx, msg); };
    wrap.addEventListener('click', handler);
    wrap.addEventListener('touchend', handler);
    field.appendChild(wrap);
  });

  // Hide celebration
  const allPopped = document.getElementById('all-popped');
  if (allPopped) allPopped.classList.add('hidden');
}

function updateCounter() {
  const poppedEl = document.getElementById('popped-count');
  const totalEl  = document.getElementById('total-count');
  if (poppedEl) poppedEl.textContent = poppedCount;
  if (totalEl)  totalEl.textContent  = balloonMessages.length;
}

function popBalloon(idx, msg) {
  const wrap = document.getElementById('balloon-' + idx);
  if (!wrap || wrap.classList.contains('popped')) return;

  wrap.classList.add('popped');
  burstConfetti(wrap);
  poppedCount++;
  updateCounter();

  setTimeout(() => openModal(msg), 300);
}

function burstConfetti(elem) {
  const rect = elem.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top  + rect.height / 2;
  const colors = ['#FF8FAB','#FF4D6D','#FFD1D1','#C9184A','#FFFFFF','#FFB3C6','#FFF0F0'];
  for (let i = 0; i < 28; i++) {
    const dot = document.createElement('div');
    const isRect = Math.random() > 0.5;
    dot.style.cssText = `
      position:fixed;
      left:${cx}px; top:${cy}px;
      width:${5+Math.random()*6}px; height:${isRect ? (3+Math.random()*4) : (5+Math.random()*6)}px;
      border-radius:${isRect ? '2px' : '50%'};
      background:${colors[Math.floor(Math.random()*colors.length)]};
      pointer-events:none;
      z-index:500;
      transition: transform 0.9s ease-out, opacity 0.9s ease;
      opacity:1;
    `;
    document.body.appendChild(dot);
    const angle = Math.random() * Math.PI * 2;
    const dist  = 70 + Math.random() * 100;
    requestAnimationFrame(() => {
      dot.style.transform = `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px) rotate(${Math.random()*360}deg) scale(0)`;
      dot.style.opacity = '0';
    });
    setTimeout(() => dot.remove(), 1000);
  }
}

// ──────────────────────────────────────
// 5. MODAL
// ──────────────────────────────────────
function openModal(msg) {
  const overlay    = document.getElementById('balloon-modal');
  const caption    = document.getElementById('modal-caption');
  const imgWrap    = document.querySelector('.polaroid-img-wrap');
  const emojiDisp  = document.getElementById('modal-emoji-display');

  if (caption) caption.textContent = msg.caption;

  // Show photo if provided, otherwise show emoji
  if (msg.photo) {
    // Replace content with an actual image
    if (imgWrap) {
      imgWrap.innerHTML = `<img
        src="${msg.photo}"
        alt="Memory"
        style="width:100%;height:100%;object-fit:cover;border-radius:2px;"
        onerror="this.parentElement.innerHTML='<div style=\'font-size:4rem;display:flex;align-items:center;justify-content:center;height:100%\'>${msg.emoji}</div>'"
      />`;
    }
    if (emojiDisp) emojiDisp.style.display = 'none';
  } else {
    // No photo — show big emoji
    if (imgWrap) imgWrap.innerHTML = '';
    if (emojiDisp) {
      emojiDisp.style.display = '';
      const fresh = emojiDisp.cloneNode(false);
      fresh.textContent = msg.emoji;
      emojiDisp.replaceWith(fresh);
    }
  }

  overlay.classList.add('open');
}

function closeModal(e) {
  if (e.target === document.getElementById('balloon-modal')) {
    document.getElementById('balloon-modal').classList.remove('open');
  }
}

function closeModalBtn() {
  document.getElementById('balloon-modal').classList.remove('open');

  // Check if all balloons are popped
  if (poppedCount >= balloonMessages.length) {
    setTimeout(() => {
      const allPopped = document.getElementById('all-popped');
      if (allPopped) allPopped.classList.remove('hidden');
      // Hide balloon field once celebrated
      const field = document.getElementById('balloon-field');
      if (field) field.style.display = 'none';
    }, 300);
  }
}

// ──────────────────────────────────────
// 6. GALLERY
// ──────────────────────────────────────
const galleryItems = [
  { photo: 'photos/gallery1.jpg', emoji: '🌹', caption: 'Every day with you is a gift', rot: '-3deg' },
  { photo: 'photos/gallery2.jpg', emoji: '👰', caption: 'Beautiful then, beautiful now 💍', rot: '2deg' },
  { photo: 'photos/gallery3.jpg', emoji: '🌸', caption: 'Gorgeous, always 🌸', rot: '-2deg' },
  { photo: 'photos/gallery4.jpg', emoji: '💃', caption: 'When she lights up the stage! 💃', rot: '3deg' },
  { photo: 'photos/gallery5.jpg', emoji: '💝', caption: 'Nature\'s beauty meets yours 🌊', rot: '-1.5deg' },
  { photo: 'photos/gallery6.jpg', emoji: '⭐', caption: 'Together, always 💕', rot: '1.5deg' },
];

let galleryBuilt = false;

function buildGallery() {
  const grid = document.getElementById('polaroid-grid');
  if (!grid) return;
  grid.innerHTML = '';
  galleryItems.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.style.setProperty('--rot', item.rot);
    const imgContent = item.photo
      ? `<img src="${item.photo}" alt="Memory" style="width:100%;height:100%;object-fit:cover;border-radius:2px;"
           onerror="this.parentElement.innerHTML='<div style=\'font-size:2.5rem;display:flex;align-items:center;justify-content:center;height:100%\'>${item.emoji}</div>'" />`
      : `<div style="font-size:2.5rem;display:flex;align-items:center;justify-content:center;height:100%">${item.emoji}</div>`;
    card.innerHTML = `
      <div class="gallery-card-img">${imgContent}</div>
      <p class="gallery-card-caption">${item.caption}</p>
    `;
    grid.appendChild(card);
  });
}

// ──────────────────────────────────────
// 7. ANIMATED LETTER TYPEWRITER
// ──────────────────────────────────────
const letterText = `Happy Mother's Day Maa ❤️

Thank you for always supporting me, loving me, and standing by my side no matter what. Your strength means everything to me.

You have given me more than I could ever put into words — your laughter, your warmth, your endless patience, and the way you make every hard day feel a little lighter.

I am truly lucky to have you in my life.

Love you always 🌸`;

let letterAnimTimeout = null;
let letterAnimRunning = false;

function startLetterAnimation() {
  const bodyEl  = document.getElementById('letter-body');
  const signEl  = document.getElementById('letter-sign');
  const replayBtn = document.getElementById('replay-letter-btn');
  if (!bodyEl || letterAnimRunning) return;

  // Reset
  clearTimeout(letterAnimTimeout);
  bodyEl.innerHTML = '';
  if (signEl) { signEl.style.opacity = '0'; }
  if (replayBtn) { replayBtn.style.opacity = '0'; replayBtn.style.pointerEvents = 'none'; }

  // Add cursor
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  bodyEl.appendChild(cursor);

  letterAnimRunning = true;
  let i = 0;

  function type() {
    if (i < letterText.length) {
      const ch = letterText[i];
      if (ch === '\n') {
        cursor.insertAdjacentHTML('beforebegin', '<br/>');
      } else {
        cursor.insertAdjacentText('beforebegin', ch);
      }
      i++;
      const delay = ch === '\n' ? 120 : (30 + Math.random() * 25);
      letterAnimTimeout = setTimeout(type, delay);
    } else {
      // Done typing
      cursor.remove();
      letterAnimRunning = false;
      if (signEl) {
        setTimeout(() => { signEl.style.opacity = '1'; }, 400);
      }
      if (replayBtn) {
        setTimeout(() => {
          replayBtn.style.opacity = '1';
          replayBtn.style.pointerEvents = 'auto';
        }, 1200);
      }
    }
  }

  type();
}

// ──────────────────────────────────────
// 8. MUSIC — Aisa Kyun Maa (starts from "Ungli pakad ke" @ 0:48)
// ──────────────────────────────────────
const bgMusic    = document.getElementById('bg-music');
let musicPlaying = false;
const START_TIME = 48; // "Ungli pakad ke phir chala de..." starts at 0:48

if (bgMusic) {
  bgMusic.volume = 0.6;

  // Set start time AFTER audio metadata is ready
  bgMusic.addEventListener('loadedmetadata', () => {
    bgMusic.currentTime = START_TIME;
  });

  // Also seek when audio can play (fallback for cached files)
  bgMusic.addEventListener('canplay', () => {
    if (bgMusic.currentTime < START_TIME) {
      bgMusic.currentTime = START_TIME;
    }
  });

  bgMusic.addEventListener('play',  () => setMusicUI(true));
  bgMusic.addEventListener('pause', () => setMusicUI(false));
}

function setMusicUI(playing) {
  musicPlaying = playing;
  const bars  = document.getElementById('music-bars');
  const btn   = document.getElementById('music-pause-btn');
  const label = document.getElementById('music-label');
  if (playing) {
    bars  && bars.classList.remove('paused');
    if (btn)   btn.textContent   = '⏸';
    if (label) label.textContent = '♪ Aisa Kyun Maa';
  } else {
    bars  && bars.classList.add('paused');
    if (btn)   btn.textContent   = '▶';
    if (label) label.textContent = 'Tap ▶ for music';
  }
}

function toggleMusic() {
  if (!bgMusic) return;
  bgMusic.paused ? bgMusic.play() : bgMusic.pause();
}

// Start on first user click — seek to "Ungli pakad ke" then play
function startMusicOnce() {
  if (!bgMusic || musicPlaying) return;
  bgMusic.currentTime = START_TIME;  // ensure we start at right spot
  bgMusic.play().catch(() => {});
  document.removeEventListener('click',      startMusicOnce);
  document.removeEventListener('touchstart', startMusicOnce);
}
document.addEventListener('click',      startMusicOnce);
document.addEventListener('touchstart', startMusicOnce);

setMusicUI(false);





// ──────────────────────────────────────
// 9. INIT
// ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildBalloons();
  buildGallery();
  galleryBuilt = true;
  showSection('home');
});

