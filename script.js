const STORAGE_KEY = 'birthday_card_config_v2';

const THEMES = {
  cute: {
    outerBg: 'radial-gradient(circle at top, #361829 0%, #160a12 100%)',
    cardBg: '#ffd6e5',
    cardSurface: '#ffffff',
    text: '#3a1826',
    textMuted: '#6e4555',
    accent: '#c93b6b',
    accentDeep: '#962148',
    border: 'rgba(201, 59, 107, 0.2)',
  },
  lanterns: {
    outerBg: 'radial-gradient(circle at top, #2c2118 0%, #140e09 100%)',
    cardBg: '#f2dec4',
    cardSurface: '#fffaf3',
    text: '#382515',
    textMuted: '#6b4f38',
    accent: '#c7682a',
    accentDeep: '#994714',
    border: 'rgba(199, 104, 42, 0.22)',
  },
  lavender: {
    outerBg: 'radial-gradient(circle at top, #241b3d 0%, #110c1f 100%)',
    cardBg: '#ebe2ff',
    cardSurface: '#ffffff',
    text: '#281d42',
    textMuted: '#5b4b7d',
    accent: '#7c5cbf',
    accentDeep: '#583999',
    border: 'rgba(124, 92, 191, 0.22)',
  },
  midnight: {
    outerBg: 'radial-gradient(circle at top, #0d1326 0%, #05070f 100%)',
    cardBg: 'linear-gradient(180deg, #1b1730 0%, #281d3d 100%)',
    cardSurface: '#26203d',
    text: '#f8eff7',
    textMuted: '#cbbdd9',
    accent: '#f472b6',
    accentDeep: '#ec4899',
    border: 'rgba(244, 114, 182, 0.26)',
  },
};

const DEFAULT_CONFIG = {
  theme: 'cute',
  mascot: '🧸',
  cakeStyle: 'strawberry',
  passcode: '',
  herName: 'My Favorite Person',
  hisName: 'Your Boyfriend',
  badge: 'A celebration in a link',
  specialDate: '',
  balloonCount: 4,
  musicUrl: '',
  heroSubtitle:
    'I made this little interactive card just for you. Ready for your surprise?',
  pickupLines: [
    'Are you a birthday wish? Because every single time I look at you, my heart skips a beat. ✨',
    'Do you have a map? Because I keep getting lost in your eyes—and honestly, I never want to be found. 💫',
    'I was going to get you something sweet for your birthday, then I realized nothing compares to your smile. 😊',
    'If beauty were time, you would be an eternity—happy birthday to my favorite person in the universe! 💖',
  ],
  reasons: ['Always there', 'Super loyal', 'True bestie', 'Kind heart', 'My favorite laugh'],
  coupons: [
    'One Long Hug Anytime 🫂',
    'Movie Night (Your Pick) 🎬',
    'Ice Cream Date on Me 🍦',
    'Breakfast in Bed 🥞',
  ],
  memories: [
    {
      title: 'Our First Adventure',
      date: 'A day I will never forget',
      emoji: '🌅',
      imageUrl: '',
      story:
        'I still remember how excited I felt that day—and how effortless everything became the second you smiled.',
    },
    {
      title: 'Late Night Laughs',
      date: 'Somewhere past midnight',
      emoji: '🌙',
      imageUrl: '',
      story:
        'Talking about everything and nothing until we forgot what time it was. Still one of my favorite feelings in the world.',
    },
    {
      title: 'Coffee & Cozy Walks',
      date: 'Our favorite tradition',
      emoji: '☕',
      imageUrl: '',
      story:
        'Even the gloomiest weather feels like sunshine when I am walking next to you.',
    },
    {
      title: 'Celebrating You 🎉',
      date: 'Today & Always',
      emoji: '🎂',
      imageUrl: '',
      story:
        'So many more trips, dinners, spontaneous plans, and quiet mornings ahead of us. Happy Birthday!',
    },
  ],
  letterParagraphs: [
    'Happy Birthday to someone truly special! From the moment you walked into my life, everything got warmer, funnier, and infinitely better.',
    'Thank you for being so thoughtful, for your laugh, and for being my favorite person to do absolutely nothing with.',
    'I hope this year brings you as much joy, adventure, and love as you give to everyone around you—especially me.',
  ],
  wishGrantedText: 'Your wish is locked in! Now cut a slice of your cake! ✨',
};

function cloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
}

function encodeConfigToHash(cfg) {
  const json = JSON.stringify(cfg);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeConfigFromHash(hashStr) {
  const b64 = hashStr.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(b64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

function sanitizeConfig(raw) {
  const base = cloneDefault();
  if (!raw || typeof raw !== 'object') return base;

  return {
    theme: THEMES[raw.theme] ? raw.theme : base.theme,
    mascot: typeof raw.mascot === 'string' && raw.mascot.trim() ? raw.mascot.trim() : base.mascot,
    cakeStyle: ['strawberry', 'chocolate', 'galaxy'].includes(raw.cakeStyle)
      ? raw.cakeStyle
      : base.cakeStyle,
    passcode: /^\d{4}$/.test(String(raw.passcode || '').trim())
      ? String(raw.passcode).trim()
      : '',
    herName:
      typeof raw.herName === 'string' && raw.herName.trim() ? raw.herName.trim() : base.herName,
    hisName:
      typeof raw.hisName === 'string' && raw.hisName.trim() ? raw.hisName.trim() : base.hisName,
    badge: typeof raw.badge === 'string' ? raw.badge.trim() : base.badge,
    specialDate:
      typeof raw.specialDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.specialDate)
        ? raw.specialDate
        : '',
    balloonCount:
      Number.isInteger(Number(raw.balloonCount)) &&
      Number(raw.balloonCount) >= 1 &&
      Number(raw.balloonCount) <= 10
        ? Number(raw.balloonCount)
        : base.balloonCount,
    musicUrl: typeof raw.musicUrl === 'string' ? raw.musicUrl.trim() : '',
    heroSubtitle:
      typeof raw.heroSubtitle === 'string' ? raw.heroSubtitle.trim() : base.heroSubtitle,
    pickupLines:
      Array.isArray(raw.pickupLines) && raw.pickupLines.length
        ? raw.pickupLines.map((l) => String(l).trim()).filter(Boolean)
        : base.pickupLines,
    reasons: Array.isArray(raw.reasons)
      ? raw.reasons.map((r) => String(r).trim()).filter(Boolean)
      : base.reasons,
    coupons: Array.isArray(raw.coupons)
      ? raw.coupons.map((c) => String(c).trim()).filter(Boolean)
      : base.coupons,
    memories: Array.isArray(raw.memories)
      ? raw.memories.map((m) => ({
          title: String(m?.title || 'Sweet Memory'),
          date: String(m?.date || ''),
          emoji: String(m?.emoji || '♥'),
          imageUrl: String(m?.imageUrl || ''),
          story: String(m?.story || ''),
        }))
      : base.memories,
    letterParagraphs:
      Array.isArray(raw.letterParagraphs) && raw.letterParagraphs.length
        ? raw.letterParagraphs.map((p) => String(p)).filter((p) => p.trim())
        : base.letterParagraphs,
    wishGrantedText:
      typeof raw.wishGrantedText === 'string' && raw.wishGrantedText.trim()
        ? raw.wishGrantedText.trim()
        : base.wishGrantedText,
  };
}

function loadInitialConfig() {
  try {
    if (window.location.hash.startsWith('#c=')) {
      return sanitizeConfig(decodeConfigFromHash(window.location.hash.slice(3)));
    }
  } catch {
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return sanitizeConfig(JSON.parse(saved));
  } catch {
  }

  return cloneDefault();
}

const isSharedView = window.location.hash.startsWith('#c=');
let activeConfig = loadInitialConfig();
let isUnlocked = !activeConfig.passcode;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const STAGE_IDS = [
  'stage-lock',
  'stage-intro',
  'stage-balloons',
  'stage-cake',
  'stage-memories',
  'stage-letter',
];

const cardBottomNav = document.getElementById('card-bottom-nav');
const stageDots = document.getElementById('stage-dots');
const skipStageBtn = document.getElementById('skip-stage-btn');
const FLOW_STAGES = ['stage-intro', 'stage-balloons', 'stage-cake', 'stage-memories', 'stage-letter'];
let currentStageId = 'stage-intro';

function showStage(stageId) {
  currentStageId = stageId;
  if (stageId === 'stage-balloons' && document.getElementById('balloons-grid').children.length === 0) {
    setupBalloons();
  }

  for (const id of STAGE_IDS) {
    const el = document.getElementById(id);
    const active = id === stageId;
    el.hidden = !active;
    el.classList.remove('is-entering');
    if (active) {
      void el.offsetWidth;
      el.classList.add('is-entering');
    }
  }

  cardBottomNav.hidden = stageId === 'stage-lock';
  skipStageBtn.hidden = stageId === 'stage-lock' || stageId === 'stage-letter';

  for (const dot of stageDots.querySelectorAll('.dot')) {
    dot.classList.toggle('is-current', dot.dataset.stage === stageId);
  }
}

skipStageBtn.addEventListener('click', () => {
  if (!isUnlocked) return;
  const idx = FLOW_STAGES.indexOf(currentStageId);
  if (idx >= 0 && idx < FLOW_STAGES.length - 1) {
    showStage(FLOW_STAGES[idx + 1]);
  }
});

for (const dot of stageDots.querySelectorAll('.dot')) {
  dot.addEventListener('click', () => {
    if (!isUnlocked) return;
    showStage(dot.dataset.stage);
  });
}

function buildFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  const hearts = ['♥', '♡', '❤', '✦'];
  const nodes = [];
  for (let i = 0; i < 14; i++) {
    const span = document.createElement('span');
    span.className = 'floating-heart';
    span.textContent = hearts[i % hearts.length];
    span.style.left = `${(i * 7.3) % 94 + 3}%`;
    span.style.fontSize = `${14 + (i % 4) * 6}px`;
    span.style.setProperty('--dur', `${8 + (i % 5) * 2}s`);
    span.style.setProperty('--delay', `${-(i * 1.1)}s`);
    nodes.push(span);
  }
  for (let i = 0; i < 10; i++) {
    const star = document.createElement('span');
    star.className = 'twinkle-star';
    star.textContent = i % 2 === 0 ? '✦' : '✧';
    star.style.left = `${(i * 9.7 + 5) % 92 + 4}%`;
    star.style.top = `${(i * 11.3 + 6) % 85 + 5}%`;
    star.style.fontSize = `${10 + (i % 3) * 5}px`;
    star.style.setProperty('--delay', `${-(i * 0.6)}s`);
    nodes.push(star);
  }
  container.replaceChildren(...nodes);
}

function applyTheme(themeKey) {
  const p = THEMES[themeKey] || THEMES.cute;
  const root = document.documentElement;
  root.style.setProperty('--outer-bg', p.outerBg);
  root.style.setProperty('--card-bg', p.cardBg);
  root.style.setProperty('--card-surface', p.cardSurface);
  root.style.setProperty('--text', p.text);
  root.style.setProperty('--text-muted', p.textMuted);
  root.style.setProperty('--accent', p.accent);
  root.style.setProperty('--accent-deep', p.accentDeep);
  root.style.setProperty('--border', p.border);
}

function applyConfig(cfg) {
  applyTheme(cfg.theme);

  document.title = `Happy Birthday, ${cfg.herName}`;
  document.getElementById('birthday-badge').textContent = cfg.badge;
  document.getElementById('her-name').textContent = cfg.herName;
  document.getElementById('his-name').textContent = cfg.hisName;
  document.getElementById('hero-subtitle').textContent = cfg.heroSubtitle;
  document.getElementById('intro-mascot').textContent = cfg.mascot;
  document.getElementById('cake-mascot').textContent = cfg.mascot;

  const howBalloonCount = document.getElementById('how-balloon-count');
  if (howBalloonCount) {
    howBalloonCount.textContent =
      cfg.balloonCount === 1 ? '1 balloon' : `${cfg.balloonCount} balloons`;
  }

  const counterEl = document.getElementById('love-counter');
  if (cfg.specialDate) {
    const start = new Date(`${cfg.specialDate}T00:00:00`);
    const days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    counterEl.textContent = `${days.toLocaleString()} days of loving you ♥`;
    counterEl.hidden = false;
  } else {
    counterEl.hidden = true;
    counterEl.textContent = '';
  }

  const cakeBtn = document.getElementById('candle-btn');
  cakeBtn.classList.remove('cake-strawberry', 'cake-chocolate', 'cake-galaxy');
  cakeBtn.classList.add(`cake-${cfg.cakeStyle}`);

  const traitsRow = document.getElementById('traits-row');
  traitsRow.replaceChildren(
    ...cfg.reasons.map((trait) => {
      const pill = document.createElement('span');
      pill.className = 'trait-pill';
      pill.textContent = trait;
      return pill;
    })
  );

  const memoriesGrid = document.getElementById('memories-grid');
  memoriesGrid.replaceChildren(
    ...cfg.memories.map((memory) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'polaroid-card';

      const photo = document.createElement('div');
      photo.className = 'polaroid-photo';
      if (memory.imageUrl) {
        const img = document.createElement('img');
        img.src = memory.imageUrl;
        img.alt = memory.title;
        img.loading = 'lazy';
        photo.appendChild(img);
      } else {
        photo.textContent = memory.emoji || '♥';
        photo.setAttribute('aria-hidden', 'true');
      }

      const caption = document.createElement('p');
      caption.className = 'polaroid-caption';
      caption.textContent = memory.title;

      const date = document.createElement('p');
      date.className = 'polaroid-date';
      date.textContent = memory.date;

      button.append(photo, caption, date);
      button.addEventListener('click', () => openMemoryDialog(memory));
      return button;
    })
  );

  const couponsSection = document.getElementById('coupons-section');
  const couponsGrid = document.getElementById('coupons-grid');
  couponsSection.hidden = cfg.coupons.length === 0;
  couponsGrid.replaceChildren(
    ...cfg.coupons.map((coupon) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'coupon-card';
      btn.textContent = coupon;
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', () => {
        const claimed = btn.classList.toggle('is-claimed');
        btn.setAttribute('aria-pressed', String(claimed));
        btn.textContent = claimed ? `Redeemed ♥ (${coupon})` : coupon;
        if (claimed) launchConfetti();
      });
      return btn;
    })
  );

  const letterBody = document.getElementById('letter-body');
  letterBody.replaceChildren(
    ...cfg.letterParagraphs.map((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      return p;
    })
  );

  setupBalloons();
}

document.getElementById('passcode-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('passcode-input');
  const err = document.getElementById('passcode-error');
  if (input.value.trim() === activeConfig.passcode) {
    isUnlocked = true;
    err.textContent = '';
    input.value = '';
    showStage('stage-intro');
    launchConfetti();
  } else {
    err.textContent = 'Oops, wrong passcode—try again!';
    input.focus();
  }
});

document.getElementById('tap-to-open-btn').addEventListener('click', () => {
  launchConfetti();
  setupBalloons();
  showStage('stage-balloons');
});

function setupBalloons() {
  const palette = ['#90dbf4', '#ff8fab', '#95d5b2', '#cdb4db', '#ffd166', '#ffadad'];
  const lines = activeConfig.pickupLines;
  const totalBalloons = activeConfig.balloonCount;
  const heading = document.getElementById('balloons-heading');
  const grid = document.getElementById('balloons-grid');
  const status = document.getElementById('balloon-status');
  const stepNextBtn = document.getElementById('balloon-step-next-btn');
  const nextBtn = document.getElementById('balloons-next-btn');

  let currentIdx = 0;
  let poppedCount = 0;
  heading.textContent =
    totalBalloons === 1 ? 'Pop the Balloon!' : `Pop All ${totalBalloons} Balloons!`;
  status.textContent = `Tap the balloon to pop it (0 / ${totalBalloons} popped)`;
  grid.replaceChildren();
  stepNextBtn.hidden = true;
  nextBtn.hidden = true;

  function spawnBalloon(idx) {
    currentIdx = idx;
    stepNextBtn.hidden = true;
    const color = palette[idx % palette.length];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'balloon-wrap';
    btn.setAttribute('aria-label', `Pop balloon ${idx + 1} of ${totalBalloons}`);

    const body = document.createElement('span');
    body.className = 'balloon-body';
    body.style.setProperty('--balloon-color', color);
    body.textContent = `Tap to pop ✨\n#${idx + 1}`;

    const str = document.createElement('span');
    str.className = 'balloon-string';
    str.setAttribute('aria-hidden', 'true');

    btn.append(body, str);
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-popped')) return;
      btn.classList.add('is-popped');
      btn.disabled = true;

      const icon = document.createElement('span');
      icon.className = 'balloon-pop-icon';
      icon.textContent = '✨';
      icon.setAttribute('aria-hidden', 'true');

      const lineSpan = document.createElement('span');
      lineSpan.className = 'balloon-line-text';
      lineSpan.textContent =
        lines.length > 0 ? `"${lines[idx % lines.length]}"` : 'Happy Birthday! 💖';

      body.replaceChildren(icon, lineSpan);
      poppedCount += 1;
      status.textContent = `${poppedCount} / ${totalBalloons} popped`;
      launchConfetti();

      if (idx + 1 < totalBalloons) {
        stepNextBtn.hidden = false;
      } else {
        status.textContent =
          totalBalloons === 1
            ? 'Yay! Balloon popped! 🎉'
            : `Yay! All ${totalBalloons} balloons popped! 🎉`;
        nextBtn.hidden = false;
      }
    });

    grid.replaceChildren(btn);
  }

  stepNextBtn.onclick = () => {
    spawnBalloon(currentIdx + 1);
  };

  spawnBalloon(0);
}

document.getElementById('balloons-next-btn').addEventListener('click', () => {
  showStage('stage-cake');
});

const candleBtn = document.getElementById('candle-btn');
const candleFlame = document.getElementById('candle-flame');
const wishMessage = document.getElementById('wish-message');
const cutCakeBtn = document.getElementById('cut-cake-btn');
const cakeNextBtn = document.getElementById('cake-next-btn');

function triggerMascotCheer() {
  const mascot = document.getElementById('cake-mascot');
  mascot.classList.remove('is-cheering');
  void mascot.offsetWidth;
  mascot.classList.add('is-cheering');
}

candleBtn.addEventListener('click', () => {
  const isOut = candleFlame.classList.toggle('is-out');
  candleBtn.setAttribute('aria-pressed', String(isOut));
  if (isOut) {
    wishMessage.textContent = activeConfig.wishGrantedText;
    cutCakeBtn.hidden = false;
    triggerMascotCheer();
    launchConfetti();
  } else {
    wishMessage.textContent = '';
    cutCakeBtn.hidden = true;
    cakeNextBtn.hidden = true;
    candleBtn.classList.remove('is-cut');
  }
});

cutCakeBtn.addEventListener('click', () => {
  candleBtn.classList.add('is-cut');
  wishMessage.textContent = 'Happy Birthday! Here is your slice! 🍰';
  cutCakeBtn.hidden = true;
  cakeNextBtn.hidden = false;
  triggerMascotCheer();
  launchConfetti();
});

document.getElementById('cake-next-btn').addEventListener('click', () => {
  showStage('stage-memories');
});

document.getElementById('memories-next-btn').addEventListener('click', () => {
  showStage('stage-letter');
});

const envelopeStage = document.getElementById('envelope-stage');
const openEnvelopeBtn = document.getElementById('open-envelope-btn');
const letterRevealWrap = document.getElementById('letter-reveal-wrap');

function resetEnvelope() {
  openEnvelopeBtn.classList.remove('is-opening');
  openEnvelopeBtn.setAttribute('aria-expanded', 'false');
  envelopeStage.hidden = false;
  letterRevealWrap.hidden = true;
  letterRevealWrap.classList.remove('is-revealed');
}

openEnvelopeBtn.addEventListener('click', () => {
  if (openEnvelopeBtn.classList.contains('is-opening')) return;
  openEnvelopeBtn.classList.add('is-opening');
  openEnvelopeBtn.setAttribute('aria-expanded', 'true');
  launchConfetti();

  const delay = prefersReducedMotion ? 0 : 480;
  setTimeout(() => {
    envelopeStage.hidden = true;
    letterRevealWrap.hidden = false;
    void letterRevealWrap.offsetWidth;
    letterRevealWrap.classList.add('is-revealed');
  }, delay);
});

document.getElementById('replay-btn').addEventListener('click', () => {
  candleFlame.classList.remove('is-out');
  candleBtn.classList.remove('is-cut');
  candleBtn.setAttribute('aria-pressed', 'false');
  wishMessage.textContent = '';
  cutCakeBtn.hidden = true;
  cakeNextBtn.hidden = true;
  resetEnvelope();
  showStage('stage-intro');
});

const motionToggleBtn = document.getElementById('motion-toggle-btn');
motionToggleBtn.addEventListener('click', () => {
  const paused = document.body.classList.toggle('motion-paused');
  motionToggleBtn.textContent = paused ? 'Play motion' : 'Pause motion';
  motionToggleBtn.setAttribute(
    'aria-label',
    paused ? 'Play background animations' : 'Pause background animations'
  );
});

function setupLightDismissFallback(dialog) {
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }
}

const memoryDialog = document.getElementById('memory-dialog');
document.getElementById('dialog-close-btn').addEventListener('click', () => memoryDialog.close());
setupLightDismissFallback(memoryDialog);

function openMemoryDialog(memory) {
  const photoWrap = document.getElementById('dialog-photo-wrap');
  photoWrap.replaceChildren();
  if (memory.imageUrl) {
    const img = document.createElement('img');
    img.src = memory.imageUrl;
    img.alt = memory.title;
    photoWrap.appendChild(img);
  } else {
    photoWrap.textContent = memory.emoji || '♥';
  }
  document.getElementById('dialog-date').textContent = memory.date;
  document.getElementById('dialog-title').textContent = memory.title;
  document.getElementById('dialog-story').textContent = memory.story;
  memoryDialog.showModal();
}

const customizeDialog = document.getElementById('customize-dialog');
const customizeForm = document.getElementById('customize-form');
const pickupLinesEditorList = document.getElementById('pickup-lines-editor-list');
const reasonsEditorList = document.getElementById('reasons-editor-list');
const couponsEditorList = document.getElementById('coupons-editor-list');
const memoriesEditorList = document.getElementById('memories-editor-list');
const customizeStatus = document.getElementById('customize-status');

setupLightDismissFallback(customizeDialog);

function createPickupLineEditorRow(value = '') {
  const row = document.createElement('div');
  row.className = 'reason-editor-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.name = 'pickupLineItem';
  input.value = value;
  input.placeholder = 'Write a sweet or flirty pickup line...';
  input.setAttribute('aria-label', 'Pickup line');

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-remove';
  removeBtn.textContent = '✕';
  removeBtn.setAttribute('aria-label', 'Remove pickup line');
  removeBtn.addEventListener('click', () => {
    if (pickupLinesEditorList.children.length <= 1) return;
    row.remove();
    document.getElementById('input-balloon-count').value = String(
      pickupLinesEditorList.children.length
    );
  });

  row.append(input, removeBtn);
  return row;
}

function syncPickupLineRowsToCount(count) {
  while (pickupLinesEditorList.children.length < count) {
    pickupLinesEditorList.appendChild(createPickupLineEditorRow(''));
  }
  while (pickupLinesEditorList.children.length > count) {
    pickupLinesEditorList.lastElementChild.remove();
  }
}

function createReasonEditorRow(value = '') {
  const row = document.createElement('div');
  row.className = 'reason-editor-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.name = 'reasonItem';
  input.value = value;
  input.placeholder = 'e.g. Always there, True bestie...';
  input.setAttribute('aria-label', 'Bond trait');

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-remove';
  removeBtn.textContent = '✕';
  removeBtn.setAttribute('aria-label', 'Remove trait');
  removeBtn.addEventListener('click', () => row.remove());

  row.append(input, removeBtn);
  return row;
}

function createCouponEditorRow(value = '') {
  const row = document.createElement('div');
  row.className = 'reason-editor-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.name = 'couponItem';
  input.value = value;
  input.placeholder = 'e.g. Breakfast in bed 🥞';
  input.setAttribute('aria-label', 'Love coupon');

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-remove';
  removeBtn.textContent = '✕';
  removeBtn.setAttribute('aria-label', 'Remove coupon');
  removeBtn.addEventListener('click', () => row.remove());

  row.append(input, removeBtn);
  return row;
}

function resizeImageToDataUrl(file, maxDim = 800) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function createMemoryEditorCard(memory = {}, index = 0) {
  const card = document.createElement('div');
  card.className = 'memory-editor-card';

  const head = document.createElement('div');
  head.className = 'memory-editor-head';
  const heading = document.createElement('strong');
  heading.textContent = `Memory #${index + 1}`;
  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-remove';
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', () => card.remove());
  head.append(heading, removeBtn);

  const row1 = document.createElement('div');
  row1.className = 'form-row';

  const uid = () => Math.random().toString(36).slice(2);

  const titleGroup = document.createElement('div');
  titleGroup.className = 'form-group';
  const titleId = `mem-title-${uid()}`;
  const titleLabel = document.createElement('label');
  titleLabel.htmlFor = titleId;
  titleLabel.textContent = 'Title';
  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.id = titleId;
  titleInput.dataset.field = 'title';
  titleInput.value = memory.title || '';
  titleGroup.append(titleLabel, titleInput);

  const dateGroup = document.createElement('div');
  dateGroup.className = 'form-group';
  const dateId = `mem-date-${uid()}`;
  const dateLabel = document.createElement('label');
  dateLabel.htmlFor = dateId;
  dateLabel.textContent = 'Date / Caption';
  const dateInput = document.createElement('input');
  dateInput.type = 'text';
  dateInput.id = dateId;
  dateInput.dataset.field = 'date';
  dateInput.value = memory.date || '';
  dateGroup.append(dateLabel, dateInput);

  row1.append(titleGroup, dateGroup);

  const row2 = document.createElement('div');
  row2.className = 'form-row';

  const emojiGroup = document.createElement('div');
  emojiGroup.className = 'form-group';
  const emojiId = `mem-emoji-${uid()}`;
  const emojiLabel = document.createElement('label');
  emojiLabel.htmlFor = emojiId;
  emojiLabel.textContent = 'Fallback emoji';
  const emojiInput = document.createElement('input');
  emojiInput.type = 'text';
  emojiInput.id = emojiId;
  emojiInput.dataset.field = 'emoji';
  emojiInput.maxLength = 8;
  emojiInput.value = memory.emoji || '♥';
  emojiGroup.append(emojiLabel, emojiInput);

  const imgGroup = document.createElement('div');
  imgGroup.className = 'form-group';
  const imgId = `mem-img-${uid()}`;
  const imgLabel = document.createElement('label');
  imgLabel.htmlFor = imgId;
  imgLabel.textContent = 'Photo URL (optional)';
  const imgInput = document.createElement('input');
  imgInput.type = 'url';
  imgInput.id = imgId;
  imgInput.dataset.field = 'imageUrl';
  imgInput.placeholder = 'https://...';
  imgInput.value = memory.imageUrl || '';

  const uploadRow = document.createElement('div');
  uploadRow.className = 'photo-upload-row';
  const fileId = `mem-file-${uid()}`;
  const fileLabel = document.createElement('label');
  fileLabel.htmlFor = fileId;
  fileLabel.className = 'file-upload-label';
  fileLabel.textContent = 'Or upload photo';
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.id = fileId;
  fileInput.accept = 'image/*';
  fileInput.hidden = true;
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      imgInput.value = await resizeImageToDataUrl(file);
      customizeStatus.textContent = 'Photo attached! (Local uploads save in this browser.)';
    } catch {
      customizeStatus.textContent = 'Could not read that image file.';
    }
  });
  uploadRow.append(fileLabel, fileInput);
  imgGroup.append(imgLabel, imgInput, uploadRow);

  row2.append(emojiGroup, imgGroup);

  const storyGroup = document.createElement('div');
  storyGroup.className = 'form-group';
  const storyId = `mem-story-${uid()}`;
  const storyLabel = document.createElement('label');
  storyLabel.htmlFor = storyId;
  storyLabel.textContent = 'Story';
  const storyInput = document.createElement('textarea');
  storyInput.id = storyId;
  storyInput.rows = 2;
  storyInput.dataset.field = 'story';
  storyInput.value = memory.story || '';
  storyGroup.append(storyLabel, storyInput);

  card.append(head, row1, row2, storyGroup);
  return card;
}

function openCustomizeDialog() {
  if (isSharedView) return;
  customizeStatus.textContent = '';

  const themeRadio = customizeForm.querySelector(
    `input[name="theme"][value="${activeConfig.theme}"]`
  );
  if (themeRadio) themeRadio.checked = true;

  document.getElementById('input-mascot').value = activeConfig.mascot;
  document.getElementById('input-cake-style').value = activeConfig.cakeStyle;
  document.getElementById('input-her-name').value = activeConfig.herName;
  document.getElementById('input-his-name').value = activeConfig.hisName;
  document.getElementById('input-badge').value = activeConfig.badge;
  document.getElementById('input-passcode').value = activeConfig.passcode;
  document.getElementById('input-special-date').value = activeConfig.specialDate;
  document.getElementById('input-balloon-count').value = String(activeConfig.balloonCount);
  document.getElementById('input-music-url').value = activeConfig.musicUrl;
  updateMusicPreview(activeConfig.musicUrl);
  document.getElementById('input-hero-subtitle').value = activeConfig.heroSubtitle;
  document.getElementById('input-letter').value = activeConfig.letterParagraphs.join('\n\n');
  document.getElementById('input-wish-text').value = activeConfig.wishGrantedText;

  pickupLinesEditorList.replaceChildren(
    ...activeConfig.pickupLines.map((line) => createPickupLineEditorRow(line))
  );
  syncPickupLineRowsToCount(activeConfig.balloonCount);
  reasonsEditorList.replaceChildren(...activeConfig.reasons.map((r) => createReasonEditorRow(r)));
  couponsEditorList.replaceChildren(...activeConfig.coupons.map((c) => createCouponEditorRow(c)));
  memoriesEditorList.replaceChildren(
    ...activeConfig.memories.map((m, idx) => createMemoryEditorCard(m, idx))
  );

  customizeDialog.showModal();
}

function readConfigFromForm() {
  const selectedTheme = customizeForm.querySelector('input[name="theme"]:checked')?.value || 'cute';
  const letterParagraphs = document
    .getElementById('input-letter')
    .value.split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const reasons = Array.from(reasonsEditorList.querySelectorAll('input[name="reasonItem"]'))
    .map((el) => el.value.trim())
    .filter(Boolean);

  const memories = Array.from(memoriesEditorList.querySelectorAll('.memory-editor-card')).map(
    (card) => ({
      title: card.querySelector('[data-field="title"]').value.trim() || 'Sweet Memory',
      date: card.querySelector('[data-field="date"]').value.trim(),
      emoji: card.querySelector('[data-field="emoji"]').value.trim() || '♥',
      imageUrl: card.querySelector('[data-field="imageUrl"]').value.trim(),
      story: card.querySelector('[data-field="story"]').value.trim(),
    })
  );

  const pickupLines = Array.from(
    pickupLinesEditorList.querySelectorAll('input[name="pickupLineItem"]')
  )
    .map((el) => el.value.trim())
    .filter(Boolean);

  const coupons = Array.from(couponsEditorList.querySelectorAll('input[name="couponItem"]'))
    .map((el) => el.value.trim())
    .filter(Boolean);

  return sanitizeConfig({
    theme: selectedTheme,
    mascot: document.getElementById('input-mascot').value,
    cakeStyle: document.getElementById('input-cake-style').value,
    passcode: document.getElementById('input-passcode').value,
    herName: document.getElementById('input-her-name').value,
    hisName: document.getElementById('input-his-name').value,
    badge: document.getElementById('input-badge').value,
    specialDate: document.getElementById('input-special-date').value,
    balloonCount: Number(document.getElementById('input-balloon-count').value),
    musicUrl: document.getElementById('input-music-url').value.trim(),
    heroSubtitle: document.getElementById('input-hero-subtitle').value,
    pickupLines,
    reasons,
    coupons,
    memories,
    letterParagraphs,
    wishGrantedText: document.getElementById('input-wish-text').value,
  });
}

document.getElementById('open-customize-btn').addEventListener('click', openCustomizeDialog);
document.getElementById('intro-customize-btn').addEventListener('click', openCustomizeDialog);
document.getElementById('letter-customize-btn').addEventListener('click', openCustomizeDialog);
document
  .getElementById('customize-close-btn')
  .addEventListener('click', () => customizeDialog.close());

document.getElementById('input-balloon-count').addEventListener('change', (e) => {
  syncPickupLineRowsToCount(Number(e.target.value));
});

document.getElementById('add-pickup-line-btn').addEventListener('click', () => {
  if (pickupLinesEditorList.children.length >= 10) return;
  const row = createPickupLineEditorRow('');
  pickupLinesEditorList.appendChild(row);
  document.getElementById('input-balloon-count').value = String(
    pickupLinesEditorList.children.length
  );
  row.querySelector('input').focus();
});

document.getElementById('add-reason-btn').addEventListener('click', () => {
  const row = createReasonEditorRow('');
  reasonsEditorList.appendChild(row);
  row.querySelector('input').focus();
});

document.getElementById('add-coupon-btn').addEventListener('click', () => {
  const row = createCouponEditorRow('');
  couponsEditorList.appendChild(row);
  row.querySelector('input').focus();
});

let kissCount = 0;
document.getElementById('send-kiss-btn').addEventListener('click', () => {
  kissCount += 1;
  document.getElementById('kiss-status').textContent =
    kissCount === 1
      ? `Kiss delivered to ${activeConfig.hisName}! 💋`
      : `${kissCount} kisses delivered to ${activeConfig.hisName}! 💖`;
  launchConfetti();
});

let audioCtx = null;
let musicTimer = null;
let customAudio = null;
let isMusicPlaying = false;

const MELODY_NOTES = [
  [261.63, 0.35], [261.63, 0.35], [293.66, 0.65], [261.63, 0.65], [349.23, 0.65], [329.63, 1.1],
  [261.63, 0.35], [261.63, 0.35], [293.66, 0.65], [261.63, 0.65], [392.0, 0.65], [349.23, 1.1],
  [261.63, 0.35], [261.63, 0.35], [523.25, 0.65], [440.0, 0.65], [349.23, 0.65], [329.63, 0.65], [293.66, 1.0],
  [466.16, 0.35], [466.16, 0.35], [440.0, 0.65], [349.23, 0.65], [392.0, 0.65], [349.23, 1.2],
];

function playNote(freq, duration) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  const now = audioCtx.currentTime;
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.06, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.05);
}

function scheduleMelody(step = 0) {
  if (!isMusicPlaying) return;
  const [freq, dur] = MELODY_NOTES[step % MELODY_NOTES.length];
  playNote(freq, dur);
  musicTimer = setTimeout(() => scheduleMelody(step + 1), dur * 1000);
}

function startBuiltinMelody() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!audioCtx && AudioContextClass) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx?.state === 'suspended') {
    audioCtx.resume();
  }
  scheduleMelody(0);
}

function stopMusic() {
  if (musicTimer) {
    clearTimeout(musicTimer);
    musicTimer = null;
  }
  if (customAudio) {
    customAudio.pause();
    customAudio.currentTime = 0;
    customAudio = null;
  }
}

function startMusic() {
  stopMusic();
  if (activeConfig.musicUrl) {
    customAudio = new Audio(activeConfig.musicUrl);
    customAudio.loop = true;
    customAudio.play().catch(() => {
      customAudio = null;
      if (isMusicPlaying) startBuiltinMelody();
    });
  } else {
    startBuiltinMelody();
  }
}

const musicToggleBtn = document.getElementById('music-toggle-btn');
musicToggleBtn.addEventListener('click', () => {
  isMusicPlaying = !isMusicPlaying;
  musicToggleBtn.setAttribute('aria-pressed', String(isMusicPlaying));
  musicToggleBtn.textContent = isMusicPlaying ? '🎵 Music: On' : '🎵 Music: Off';

  if (isMusicPlaying) {
    startMusic();
  } else {
    stopMusic();
  }
});

const musicFileStatus = document.getElementById('music-file-status');
const musicPreviewPlayer = document.getElementById('music-preview-player');

function updateMusicPreview(url, fileName = '') {
  const cleanUrl = (url || '').trim();
  if (!cleanUrl) {
    musicFileStatus.textContent = 'Currently using: Built-in Birthday Melody';
    musicPreviewPlayer.hidden = true;
    musicPreviewPlayer.removeAttribute('src');
    musicPreviewPlayer.load();
    return;
  }

  if (fileName) {
    musicFileStatus.textContent = `Uploaded: ${fileName} (saves in this browser)`;
  } else if (cleanUrl.startsWith('data:')) {
    musicFileStatus.textContent = 'Using: Uploaded audio file (saved in this browser)';
  } else {
    musicFileStatus.textContent = 'Using: Custom song URL';
  }
  musicPreviewPlayer.src = cleanUrl;
  musicPreviewPlayer.hidden = false;
}

document.getElementById('input-music-url').addEventListener('input', (e) => {
  updateMusicPreview(e.target.value);
});

document.getElementById('input-music-file').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (file.size > 4 * 1024 * 1024) {
    musicFileStatus.textContent = 'Audio file must be under 4 MB (or use a Song URL).';
    customizeStatus.textContent = 'Audio file must be under 4 MB.';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || '');
    document.getElementById('input-music-url').value = dataUrl;
    updateMusicPreview(dataUrl, file.name);
    customizeStatus.textContent = `Audio "${file.name}" attached! Click Save & Preview to apply.`;
  };
  reader.onerror = () => {
    musicFileStatus.textContent = 'Could not read that audio file.';
    customizeStatus.textContent = 'Could not read that audio file.';
  };
  reader.readAsDataURL(file);
});

document.getElementById('clear-music-btn').addEventListener('click', () => {
  document.getElementById('input-music-url').value = '';
  document.getElementById('input-music-file').value = '';
  updateMusicPreview('');
  customizeStatus.textContent = 'Switched back to built-in birthday melody.';
});

document.getElementById('add-memory-btn').addEventListener('click', () => {
  const idx = memoriesEditorList.children.length;
  const card = createMemoryEditorCard({ emoji: '✨' }, idx);
  memoriesEditorList.appendChild(card);
  card.querySelector('[data-field="title"]').focus();
});

customizeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  activeConfig = readConfigFromForm();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activeConfig));
  } catch {
    customizeStatus.textContent = 'Applied! (Browser storage is full for large files.)';
  }
  isUnlocked = !activeConfig.passcode;
  applyConfig(activeConfig);
  if (isMusicPlaying) {
    startMusic();
  }
  showStage(activeConfig.passcode ? 'stage-lock' : 'stage-intro');
  customizeDialog.close();
});

document.getElementById('copy-share-link-btn').addEventListener('click', async () => {
  if (!customizeForm.reportValidity()) return;
  const cfg = readConfigFromForm();
  let hadLocalUpload = false;
  const shareableCfg = {
    ...cfg,
    musicUrl: cfg.musicUrl.startsWith('data:') ? ((hadLocalUpload = true), '') : cfg.musicUrl,
    memories: cfg.memories.map((m) => {
      if (m.imageUrl.startsWith('data:')) {
        hadLocalUpload = true;
        return { ...m, imageUrl: '' };
      }
      return m;
    }),
  };

  const url = `${window.location.origin}${window.location.pathname}#c=${encodeConfigToHash(shareableCfg)}`;
  try {
    await navigator.clipboard.writeText(url);
    customizeStatus.textContent = hadLocalUpload
      ? 'Share link copied! (Uploaded local files were omitted—use URLs for shared links.)'
      : 'Shareable link copied to clipboard!';
  } catch {
    window.location.hash = `c=${encodeConfigToHash(shareableCfg)}`;
    customizeStatus.textContent = 'Link added to address bar—copy it from there!';
  }
});

document.getElementById('reset-defaults-btn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  if (window.location.hash.startsWith('#c=')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  activeConfig = cloneDefault();
  isUnlocked = true;
  applyConfig(activeConfig);
  openCustomizeDialog();
  showStage('stage-intro');
  customizeStatus.textContent = 'Reset to default template.';
});

const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');
let particles = [];
let animFrameId = null;

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function launchConfetti() {
  if (prefersReducedMotion || document.body.classList.contains('motion-paused')) return;

  const p = THEMES[activeConfig.theme] || THEMES.cute;
  const colors = [p.accent, p.accentDeep, '#ffd166', '#90dbf4', '#95d5b2'];
  for (let i = 0; i < 85; i++) {
    particles.push({
      x: confettiCanvas.width * (0.25 + Math.random() * 0.5),
      y: confettiCanvas.height * 0.45,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 11 - 4,
      size: Math.random() * 7 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      alpha: 1,
    });
  }
  if (!animFrameId) animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  particles = particles.filter((p) => p.alpha > 0.02 && p.y < confettiCanvas.height + 20);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.28;
    p.rotation += p.vRot;
    p.alpha -= 0.008;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  }

  if (particles.length > 0) {
    animFrameId = requestAnimationFrame(animateConfetti);
  } else {
    animFrameId = null;
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

document.body.classList.toggle('is-shared-view', isSharedView);
buildFloatingHearts();
applyConfig(activeConfig);
showStage(activeConfig.passcode ? 'stage-lock' : 'stage-intro');
