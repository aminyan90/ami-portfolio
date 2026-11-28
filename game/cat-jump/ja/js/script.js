/* =============================================================================
   SLIME CAT CLIMB — ja/js/script.js (日本語版 / Japanese version)
   -----------------------------------------------------------------------------
   Same logic as ../../js/script.js — only the ASSET_PATHS/SOUND_PATHS entries
   (redirected to ../assets/ so art is shared, not duplicated) and a handful
   of user-facing strings (power-up labels, life icon alt text, game-over
   stats line) differ. Gameplay CONFIG values are identical between the two.
   -----------------------------------------------------------------------------
   HOW THIS FILE IS ORGANIZED (search for these numbered headers):
      1.  CONFIG            — every tunable gameplay number lives here
      2.  ASSET_PATHS        — every PNG file path lives here (swap art here)
      3.  Setup & canvas sizing
      4.  Sound placeholders
      5.  Input handling
      6.  Player (movement, gravity, auto-jump, sprite rendering)
      7.  Platforms (4 types, generation, collision-safe spacing)
      8.  Collectibles (coins)
      9.  Power-ups (pickups + timers + HUD badges)
      10. Collision detection
      11. Camera
      12. Background
      13. UI (stats, lives, power-up badges, help overlay content)
      14. Game state & main loop

   WHERE TO MAKE COMMON EDITS:
      - Change jump height / speed / gravity            -> section 1, CONFIG
      - Swap any image (player, platforms, icons, bg)     -> section 2, ASSET_PATHS
      - Add a new platform type                           -> section 7
      - Add a new power-up                                -> section 9
      - Change how hard/easy the climb gets over time     -> section 7, DIFFICULTY_TIERS
   ============================================================================= */

/* ============================== 0. DEBUG =============================== */

const DEBUG = {
    SHOW_ALL_POWERUPS: false
};



/* ============================== 1. CONFIG =============================== */
/* Every gameplay-balance number lives in this one object on purpose —
   tweak values here instead of hunting through the code below. */
const CONFIG = {
  // ---- Player physics ----
  GRAVITY: 0.45,               // downward acceleration per frame (higher = falls faster)
  JUMP_VELOCITY: -13,          // auto-bounce takeoff speed on a normal platform (negative = upward)
  TRAMPOLINE_VELOCITY: -24,    // takeoff speed when landing on a trampoline platform
  SPIKE_HOP_VELOCITY: -8,      // small hop applied after a spike hit (keeps the slime from re-triggering instantly)
  MAX_FALL_SPEED: 16,          // terminal velocity while falling
  MAX_MOVE_SPEED: 5.5,         // top horizontal speed while holding a direction
  GROUND_ACCEL: 0.7,           // how fast horizontal speed builds up while standing on a platform
  GROUND_DECEL: 0.75,          // how fast horizontal speed bleeds off when no key is held (grounded)
  AIR_ACCEL: 0.4,              // horizontal acceleration while airborne (slightly floatier control)
  AIR_DECEL: 0.92,             // horizontal speed decay while airborne

  // ---- Platform geometry ----
  PLATFORM_WIDTH: 84,
  PLATFORM_HEIGHT: 26,
  PLATFORM_MIN_GAP_PX: 14,     // minimum empty space required between two platforms (prevents overlap)

  // ---- Scoring ----
  PIXELS_PER_METER: 12,        // conversion used for the on-screen "height reached" stat

  // ---- Power-up durations (seconds). Shield has no duration — it lasts
  //      until it blocks one spike hit, then disappears. ----
  MAGNET_DURATION: 8,
  WING_DURATION: 10,
  WING_HORIZONTAL_MULTIPLIER: 1.8,
  MAGNET_RADIUS: 220,          // how close a coin must be for the magnet to start pulling it
  MAGNET_PULL_SPEED: 6,

  // ---- Spawn probabilities (per platform generated) ----
    COIN_SPAWN_CHANCE: 0.55,
    COINS_FOR_REWARD: 20,
    POWERUP_SPAWN_CHANCE: 0.05,

  // ---- Coin/treat pickup ----
  COIN_HITBOX_BONUS: 16,       // extra px of forgiveness added to the coin pickup distance,
                                // on top of the coin's own radius — doesn't change how big the
                                // coin LOOKS (see Coin.radius / drawCoins), just how close you
                                // actually need to get to collect it

  // ---- Lives ----
  MAX_LIVES: 9,

  // ---- Ambient "clingy owner" hands (decorative only — no collision) ----
  HAND_MIN_INTERVAL: 3.5,      // shortest gap (seconds) between hand appearances
  HAND_MAX_INTERVAL: 7,        // longest gap (seconds) between hand appearances
  HAND_RISE_TIME: 0.45,        // seconds to reach full height
  HAND_HOLD_TIME: 0.35,        // seconds spent grasping at the top before retreating
  HAND_RETREAT_TIME: 0.5,      // seconds to sink back down and disappear
  HAND_MAX_RISE: 140,          // how far up from the bottom edge the hand reaches, in px
  HAND_WIDTH: 70,
  HAND_HEIGHT: 90,
};

/* ============================== 2. ASSET_PATHS =========================== */
/* Every image the game uses lives here. Drop your own PNGs into the /assets
   folder using these exact filenames, or edit the paths to point wherever
   you like — nothing else in the code needs to change. */
const ASSET_PATHS = {
  player: '../assets/slime-cat.png',            // the slime cat character
  playerBox: '../assets/slime-cat-box.png',      // the cat peeking out of a cardboard box — shown instead
                                               // of `player` whenever Shield is active
  playerZoomies: '../assets/slime-cat-zoomies.png', // shown instead of `player` whenever Zoomies (wing) is
                                               // active — a separate, more energetic sprite from the box one
  background: '../assets/background.png',        // full-canvas sky/backdrop, tiled vertically as you climb

  coinIconUI: '../assets/coin-icon.png',         // small icon next to the coin count (left panel)
  heightIconUI: '../assets/height-icon.png',     // small icon next to the height stat (left panel)
  bestIconUI: '../assets/best-icon.png',         // small icon next to the best-height stat (left panel)
  coinCollectible: '../assets/coin-collectible.png', // the floating coin/treat object inside the game world

  hand: '../assets/hand.png',                    // purely decorative "clingy owner" hand that reaches up
                                               // from the bottom edge of the screen and retreats — no
                                               // collision, just ambiance. Randomly flipped/tilted for variety.

  lifeIcon: '../assets/life-icon.png',           // one per remaining life, in the lives row above the canvas
  lifeIconLost: '../assets/life-icon-lost.png',  // shown instead, for each life already lost

  platforms: {
    normal: '../assets/platforms/normal.png',
    breaking: '../assets/platforms/breaking.png',
    spike: '../assets/platforms/spike.png',
    trampoline: '../assets/platforms/trampoline.png',
  },

  powerups: {
    magnet: '../assets/powerups/magnet.png',
    wing: '../assets/powerups/wing.png',
    shield: '../assets/powerups/shield.png',
  },
};

/** Loads a PNG into an Image object. Drawing code checks `.complete` before
 *  using it, so the game never crashes if an asset is still loading or missing. */
function loadImage(path) {
  const img = new Image();
  img.src = path;
  return img;
}

const Sprites = {
  player: loadImage(ASSET_PATHS.player),
  playerBox: loadImage(ASSET_PATHS.playerBox),
  playerZoomies: loadImage(ASSET_PATHS.playerZoomies),
  background: loadImage(ASSET_PATHS.background),
  coinIconUI: loadImage(ASSET_PATHS.coinIconUI),
  heightIconUI: loadImage(ASSET_PATHS.heightIconUI),
  bestIconUI: loadImage(ASSET_PATHS.bestIconUI),
  coinCollectible: loadImage(ASSET_PATHS.coinCollectible),
  hand: loadImage(ASSET_PATHS.hand),
  platforms: {
    normal: loadImage(ASSET_PATHS.platforms.normal),
    breaking: loadImage(ASSET_PATHS.platforms.breaking),
    spike: loadImage(ASSET_PATHS.platforms.spike),
    trampoline: loadImage(ASSET_PATHS.platforms.trampoline),
  },
  powerups: {
    magnet: loadImage(ASSET_PATHS.powerups.magnet),
    wing: loadImage(ASSET_PATHS.powerups.wing),
    shield: loadImage(ASSET_PATHS.powerups.shield),
  },
};

/* ========================= 3. SETUP & CANVAS SIZING ======================= */

const gameArea = document.getElementById('game-area');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let W = 0, H = 0;

/** Canvas is sized to match its container (#game-area), NOT the whole window,
 *  since the game now lives in the center column of a 3-panel layout. */
function resizeCanvas() {
  W = canvas.width = gameArea.clientWidth;
  H = canvas.height = gameArea.clientHeight;
}
window.addEventListener('resize', resizeCanvas);
// Also react to layout-only size changes (e.g. side panels changing width).
new ResizeObserver(resizeCanvas).observe(gameArea);
resizeCanvas();

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
function rand(min, max) { return min + Math.random() * (max - min); }
function chance(p) { return Math.random() < p; }

/* ========================= 4. SOUND ====================================== */
/* Two layers, same idea as the image asset system:
     1. SOUND_PATHS — drop real recorded sfx (meow, purr, hiss, etc.) into
        assets/sounds/ using these exact filenames and they're used automatically.
     2. meow() — a synthesized, pitch-swept "cat chirp" fallback used until a
        real file is confirmed loaded, so there's always SOME sound and it
        reads as cat-like rather than a flat arcade beep. */

const SOUND_PATHS = {
  jump: '../assets/sounds/jump.mp3',           // short happy "mew!" on every bounce
  coin: '../assets/sounds/coin.mp3',           // quick high "mrp!" on treat pickup
  powerup: '../assets/sounds/powerup.mp3',     // playful double-chirp on power-up pickup
  loseLife: '../assets/sounds/lose-life.mp3',  // short startled "mrow!" on a hit
  gameOver: '../assets/sounds/game-over.mp3',  // longer sad "meow..." on game over
};

const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
const audioCtx = AudioCtxClass ? new AudioCtxClass() : null;

/** Synthesized fallback: sweeps an oscillator's pitch from startFreq to
 *  endFreq over `duration` seconds, which reads much more like a cat
 *  vocalization (a "mew" contour) than a flat single-tone beep. */
function meow(startFreq, endFreq, duration, type = 'triangle', volume = 0.08) {
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 1), audioCtx.currentTime + duration);
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.stop(audioCtx.currentTime + duration);
}

/** Preloads each real sound file (if present) and tracks whether it's
 *  actually ready to play. Until then, playCatSound() below uses the
 *  synthesized meow() fallback — so nothing is ever silent, and nothing
 *  double-plays once a real file loads in. */
const SoundAssets = {};
for (const [key, path] of Object.entries(SOUND_PATHS)) {
  const audio = new Audio();
  audio.preload = 'auto';
  const entry = { audio, ready: false }; // named `entry`, not `state` — this file's `state` const (below) is the game state
  audio.addEventListener('canplaythrough', () => { entry.ready = true; }, { once: true });
  audio.src = path;
  SoundAssets[key] = entry;
}

/** Plays the real recorded sound for `key` if it's confirmed loaded,
 *  otherwise runs `fallback` (a meow() call). */
function playCatSound(key, fallback) {
  const asset = SoundAssets[key];
  if (asset && asset.ready) {
    const clone = asset.audio.cloneNode(); // clone so overlapping plays don't cut each other off
    clone.volume = 0.55;
    clone.play().catch(() => fallback());
  } else {
    fallback();
  }
}

const Sound = {
  jump()      { playCatSound('jump', () => meow(600, 950, 0.09, 'triangle', 0.07)); },
  coin()      { playCatSound('coin', () => meow(750, 1150, 0.07, 'square', 0.05)); },
  powerup()   {
    playCatSound('powerup', () => {
      meow(500, 800, 0.1, 'triangle', 0.06);
      setTimeout(() => meow(650, 1000, 0.12, 'triangle', 0.06), 100); // playful double-chirp
    });
  },
  loseLife()  { playCatSound('loseLife', () => meow(520, 220, 0.22, 'sawtooth', 0.09)); },
  gameOver()  { playCatSound('gameOver', () => meow(600, 160, 0.55, 'triangle', 0.08)); },
};

/* ============================ 5. INPUT =================================== */

const keys = { left: false, right: false };

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = true;
  if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = true;
  if (['ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (e.code === 'Space') togglePause();
});
window.addEventListener('keyup', (e) => {
  if (['ArrowLeft', 'KeyA'].includes(e.code)) keys.left = false;
  if (['ArrowRight', 'KeyD'].includes(e.code)) keys.right = false;
});

/* ============================ 6. PLAYER =================================== */

class Player {
  constructor(x, y) {
    this.width = 42;             // collision hitbox — kept smaller than the sprite for forgiving jumps
    this.height = 38;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;             // 1 = facing right, -1 = facing left (flips the sprite)
    this.standingType = null;    // platform type currently standing on, or null if airborne
    this.squash = 1;             // vertical squash/stretch multiplier for jump "juice"
    this.invulnerable = 0;       // seconds of post-hit invulnerability (blinks the sprite)
  }

  get left()   { return this.x - this.width / 2; }
  get right()  { return this.x + this.width / 2; }
  get top()    { return this.y - this.height / 2; }
  get bottom() { return this.y + this.height / 2; }

  update(dt) {
    const dtScale = dt * 60; // normalize physics to a ~60fps feel regardless of actual frame rate

    // --- horizontal input: A/D or Left/Right arrows only ---
    let dir = 0;
    if (keys.left) dir -= 1;
    if (keys.right) dir += 1;
    if (dir !== 0) this.facing = dir;

      const grounded = this.standingType !== null;
      const flying = state.powerups.wing > 0;

      const accel = flying
    ? CONFIG.GROUND_ACCEL * CONFIG.WING_HORIZONTAL_MULTIPLIER
    : (grounded ? CONFIG.GROUND_ACCEL : CONFIG.AIR_ACCEL);

      const decel = grounded
        ? CONFIG.GROUND_DECEL
        : CONFIG.AIR_DECEL;

    const maxSpeed = flying
    ? CONFIG.MAX_MOVE_SPEED * 1.5
    : CONFIG.MAX_MOVE_SPEED;

if (dir !== 0) {
    this.vx += dir * accel * dtScale;
    this.vx = clamp(this.vx, -maxSpeed, maxSpeed);
} else {
      this.vx *= Math.pow(decel, dtScale);
      if (Math.abs(this.vx) < 0.03) this.vx = 0;
    }

    // --- vertical physics ---
    if (flying) {
      this.vy = -4.2; // Wing Power: continuous upward flight, ignores gravity while active
    } else {
      this.vy += CONFIG.GRAVITY * dtScale;
      this.vy = Math.min(this.vy, CONFIG.MAX_FALL_SPEED);
    }

    this.prevBottom = this.bottom; // remembered for "did we just cross a platform's top" collision test
    this.x += this.vx * dtScale;
    this.y += this.vy * dtScale;

    // --- screen edges are solid walls: clamp position, stop horizontal
    //     velocity dead so the cat doesn't slide once it hits one ---
    if (this.left < 0) {
      this.x = this.width / 2;
      this.vx = 0;
    } else if (this.right > W) {
      this.x = W - this.width / 2;
      this.vx = 0;
    }

    // Reset "standing on" each frame; collision code re-sets it if still grounded this frame.
    this.standingType = null;

    // --- visual juice: squash/stretch eases toward a target based on vertical speed ---
    const targetSquash = clamp(1 - this.vy * 0.01, 0.88, 1.14);
    this.squash += (targetSquash - this.squash) * 0.22;

    if (this.invulnerable > 0) this.invulnerable = Math.max(0, this.invulnerable - dt);
  }

  /** Triggers a bounce with the given takeoff speed. Used for the automatic
   *  landing-jump, trampolines, and the small spike hop. */
  bounce(velocity = CONFIG.JUMP_VELOCITY) {
    this.vy = velocity;
    this.squash = 1.4;
    Sound.jump();
  }

  /** Draws the player using the PNG sprite (ASSET_PATHS.player / Sprites.player).
   *  No shapes are hand-drawn here — this only positions, rotates, flips, and
   *  glows the sprite image. Replace assets/slime-cat.png to change the look. */
  draw(ctx, cameraY) {
    const sx = this.x;
    const sy = this.y - cameraY;

    const blinking = this.invulnerable > 0 && Math.floor(this.invulnerable * 12) % 2 === 0;
    if (blinking) ctx.globalAlpha = 0.4;

    const w = this.width * 2.4;  // sprite draw size — noticeably larger than the hitbox for visual weight
    const h = this.height * 2.4;

    // Tilt slightly toward the direction of travel while airborne (capped so it stays gentle).
    const tilt = this.standingType === null ? clamp(this.vx * 0.025 + this.vy * 0.006, -0.35, 0.35) : 0;

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(tilt);
    ctx.scale(this.facing, 1);                 // horizontal flip when changing direction
    ctx.scale(1 / this.squash, this.squash);    // squash/stretch on landing & takeoff

    ctx.shadowColor = 'rgba(140, 230, 255, 0.85)'; // soft magical glow behind the sprite
    ctx.shadowBlur = 22;

    // Power-up sprite swap: Shield shows the cat hiding in a box
    // (Sprites.playerBox / assets/slime-cat-box.png); Zoomies shows a
    // separate, more energetic sprite (Sprites.playerZoomies /
    // assets/slime-cat-zoomies.png). If both happen to be active at once,
    // Shield's box wins since it's the rarer, more important status to see
    // at a glance. Falls back to the normal cat sprite if the relevant art
    // isn't ready yet, so nothing breaks before those PNGs are in place.
    const boxReady = Sprites.playerBox.complete && Sprites.playerBox.naturalWidth > 0;
    const zoomiesReady = Sprites.playerZoomies.complete && Sprites.playerZoomies.naturalWidth > 0;
    let sprite = Sprites.player;
    if (state.powerups.shield && boxReady) sprite = Sprites.playerBox;
    else if (state.powerups.wing > 0 && zoomiesReady) sprite = Sprites.playerZoomies;

    if (sprite.complete && sprite.naturalWidth > 0) {
      ctx.drawImage(sprite, -w / 2, -h / 2, w, h);
    } else {
      // Fallback while assets/slime-cat.png is still loading or missing.
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#8fd8f0';
      ctx.beginPath();
      ctx.arc(0, 0, w / 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    ctx.restore();
    ctx.globalAlpha = 1;

    // Shield indicator ring (drawn, not a PNG, since it's a temporary status effect
    // rather than a game object — easy to restyle here if you'd prefer an image).
    if (state.powerups.shield) {
      ctx.beginPath();
      ctx.arc(sx, sy, w * 0.42, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(140, 220, 255, 0.8)';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
}

/* ============================ 7. PLATFORMS ================================= */
/* Only 4 platform types exist:
     normal      -> safe, reusable
     breaking    -> breaks after one landing
     spike       -> costs one life on contact, player continues from the same spot
     trampoline  -> launches the player much higher than a normal jump
   All 4 are rendered from PNGs in ASSET_PATHS.platforms — see Sprites.platforms. */

class Platform {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.width = CONFIG.PLATFORM_WIDTH;
    this.height = CONFIG.PLATFORM_HEIGHT;
    this.type = type;
    this.broken = false;       // true once a 'breaking' platform has been triggered
    this.breakProgress = 0;    // 0 -> 1 while it falls apart and fades out
  }
  get top() { return this.y; }
  get bottom() { return this.y + this.height; }
}

const platforms = [];
let highestPlatformY = 0;      // smallest (most negative) y generated so far
let anchorX = 0, anchorY = 0;  // the guaranteed-reachable "safe path" node the ladder is built from
let lastZone = 1;              // 0 = left third, 1 = middle third, 2 = right third of the screen

/* ---- Jump physics: derive exactly how high and how far the auto-bounce can carry the player.
   This is what makes platform placement "always reachable" instead of guesswork. ---- */
function jumpMetrics() {
  const v0 = -CONFIG.JUMP_VELOCITY; // upward takeoff speed (made positive for the math below)
  const g = CONFIG.GRAVITY;
  return { v0, g, maxHeight: (v0 * v0) / (2 * g) };
}

/** Given a vertical gap (dy, positive = the platform is above the takeoff point),
 *  returns the furthest horizontal distance the player can realistically cover
 *  and still land on it — a conservative upper bound used to keep every
 *  generated jump physically possible. */
function maxHorizontalForGap(dy) {
  const { v0, g } = jumpMetrics();
  const disc = v0 * v0 - 2 * g * dy;
  if (disc <= 0) return 0; // gap is at/above the absolute max jump height — not reachable at all

  const tApex = v0 / g;
  const tRiseThrough = (v0 - Math.sqrt(disc)) / g; // first (ascending) crossing of that height
  // Landings only register while FALLING (see handlePlatformCollisions), so the real time
  // budget for sideways movement runs until the SECOND, descending crossing of that height —
  // symmetric around the apex — not the much shorter ascending one.
  const tFallThrough = 2 * tApex - tRiseThrough;

  const tToMaxSpeed = CONFIG.MAX_MOVE_SPEED / CONFIG.GROUND_ACCEL;
  let dist;
  if (tFallThrough <= tToMaxSpeed) {
    dist = 0.5 * CONFIG.GROUND_ACCEL * tFallThrough * tFallThrough;
  } else {
    dist = 0.5 * CONFIG.GROUND_ACCEL * tToMaxSpeed * tToMaxSpeed
         + CONFIG.MAX_MOVE_SPEED * (tFallThrough - tToMaxSpeed);
  }
  return dist * 0.7; // safety margin for reaction time / imperfect play
}

const ABSOLUTE_MAX_JUMP = jumpMetrics().maxHeight;

/* ---- Difficulty ramps gradually with height. Edit these ranges/weights to
   rebalance the climb — everything else adapts automatically. ---- */
function difficultyTier(heightM) {
  if (heightM < 60) return 'early';
  if (heightM < 180) return 'mid';
  return 'late';
}

// Vertical gap (in px) rolled between consecutive anchor platforms, per tier.
// Kept comfortably inside ABSOLUTE_MAX_JUMP so gaps are "challenging but reachable".
const TIER_GAP_Y = {
  early: [40, 64],
  mid: [55, 88],
  late: [65, Math.min(110, ABSOLUTE_MAX_JUMP * 0.82)],
};

// Anchor platforms form the GUARANTEED safe path, so they never include spikes.
const ANCHOR_WEIGHTS = {
  early: { normal: 0.90, breaking: 0.06, trampoline: 0.04 },
  mid:   { normal: 0.65, breaking: 0.25, trampoline: 0.10 },
  late:  { normal: 0.50, breaking: 0.32, trampoline: 0.18 },
};
// Alternate/filler platforms add variety beside the safe route and CAN include spikes.
const ALT_WEIGHTS = {
  early: { normal: 0.75, breaking: 0.20, spike: 0.05 },
  mid:   { normal: 0.45, breaking: 0.25, spike: 0.20, trampoline: 0.10 },
  late:  { normal: 0.30, breaking: 0.28, spike: 0.32, trampoline: 0.10 },
};

function pickWeighted(weights) {
  const r = Math.random();
  let acc = 0;
  for (const [type, w] of Object.entries(weights)) {
    acc += w;
    if (r < acc) return type;
  }
  return 'normal';
}

/* ---- Screen split into 3 horizontal zones so platforms spread across the FULL
   width (Doodle-Jump style) instead of drifting to one side. ---- */
function zoneBounds(zone) {
  const bounds = [
    [16, W / 3],
    [W / 3, (W * 2) / 3],
    [(W * 2) / 3, W - CONFIG.PLATFORM_WIDTH - 16],
  ];
  return bounds[zone];
}

/** Picks the next target zone, biased away from whichever zone was used last,
 *  so the path naturally zig-zags left/center/right instead of clumping. */
function pickNextZone() {
  const others = [0, 1, 2].filter((z) => z !== lastZone);
  const zone = chance(0.82) ? others[Math.floor(Math.random() * others.length)] : lastZone;
  lastZone = zone;
  return zone;
}

function randomXInZone(zone) {
  const [lo, hi] = zoneBounds(zone);
  return clamp(rand(lo, Math.max(lo, hi)), 16, W - CONFIG.PLATFORM_WIDTH - 16);
}

/** Prevents platforms from ever overlapping: checks the candidate rect against
 *  every existing platform within a nearby vertical range, with a minimum
 *  padding of CONFIG.PLATFORM_MIN_GAP_PX between them. */
function overlapsExisting(x, y, w, h) {
  const pad = CONFIG.PLATFORM_MIN_GAP_PX;
  for (const p of platforms) {
    if (Math.abs(p.y - y) > h + p.height + 40) continue; // quick vertical reject
    const overlapX = x < p.x + p.width + pad && x + w + pad > p.x;
    const overlapY = y < p.y + p.height + pad && y + h + pad > p.y;
    if (overlapX && overlapY) return true;
  }
  return false;
}

/**
 * Builds the next rung of the climbable ladder from the current anchor.
 * The step taken is always clamped to maxHorizontalForGap(dy), so this
 * platform is ALWAYS reachable from the previous anchor — there is
 * guaranteed to be at least one safe path upward at all times.
 */
function generateAnchorRow() {
  const heightM = Math.max(0, -anchorY / CONFIG.PIXELS_PER_METER);
  const tier = difficultyTier(heightM);
  const [gMin, gMax] = TIER_GAP_Y[tier];

  const dy = Math.min(rand(gMin, gMax), ABSOLUTE_MAX_JUMP * 0.9);
  const maxDx = maxHorizontalForGap(dy);
  const prevX = anchorX, prevY = anchorY;

  const targetZone = pickNextZone();
  const targetX = randomXInZone(targetZone);
  const dx = clamp(targetX - prevX, -maxDx, maxDx);
  let newX = clamp(prevX + dx, 16, W - CONFIG.PLATFORM_WIDTH - 16);
  const newY = prevY - dy;

  // Nudge sideways a little if this exact spot would overlap something (keeps spacing balanced).
  let attempts = 0;
  while (overlapsExisting(newX, newY, CONFIG.PLATFORM_WIDTH, CONFIG.PLATFORM_HEIGHT) && attempts < 6) {
    newX = clamp(newX + (chance(0.5) ? 1 : -1) * rand(10, 30), 16, W - CONFIG.PLATFORM_WIDTH - 16);
    attempts++;
  }

  const type = pickWeighted(ANCHOR_WEIGHTS[tier]);
  const p = new Platform(newX, newY, type);
  platforms.push(p);
  highestPlatformY = Math.min(highestPlatformY, newY);
  if (chance(CONFIG.COIN_SPAWN_CHANCE)) spawnCoinNear(newX, newY);
  if (type !== 'trampoline' && chance(CONFIG.POWERUP_SPAWN_CHANCE)) spawnPowerUpNear(newX, newY);

  // Fill the OTHER two zones at roughly this same height with extra reachable
  // platforms — gives the level full-width coverage and multiple landing choices
  // instead of a single vertical thread, and avoids large empty gaps on screen.
  const zonesToFill = [0, 1, 2].filter((z) => z !== targetZone);
  zonesToFill.forEach((zone) => {
    if (!chance(tier === 'early' ? 0.5 : 0.68)) return;

    const altDy = Math.min(rand(gMin, gMax), ABSOLUTE_MAX_JUMP * 0.9);
    const altMaxDx = maxHorizontalForGap(altDy);
    const zoneX = randomXInZone(zone);
    // Reach the filler from whichever anchor point (old or new) is closer, so it stays reachable.
    const fromX = Math.abs(zoneX - newX) < Math.abs(zoneX - prevX) ? newX : prevX;
    let altX = clamp(fromX + clamp(zoneX - fromX, -altMaxDx, altMaxDx), 16, W - CONFIG.PLATFORM_WIDTH - 16);
    const altY = prevY - altDy;

    if (overlapsExisting(altX, altY, CONFIG.PLATFORM_WIDTH, CONFIG.PLATFORM_HEIGHT)) return; // skip rather than overlap

    if (Math.abs(altX - newX) > 25 || Math.abs(altY - newY) > 12) {
      const altType = pickWeighted(ALT_WEIGHTS[tier]);
      const alt = new Platform(altX, altY, altType);
      platforms.push(alt);
      highestPlatformY = Math.min(highestPlatformY, altY);
      if (altType !== 'spike' && chance(0.3)) spawnCoinNear(altX, altY);
    }
  });

  // Advance the safe-path anchor. ANCHOR_WEIGHTS never contains 'spike',
  // so the guaranteed path is always safe to follow.
  anchorX = newX;
  anchorY = newY;

  return p;
}

function generateInitialPlatforms(startY) {
  platforms.length = 0;
  highestPlatformY = startY;
  lastZone = 1;
  // Safe ground platform directly under the player — the first anchor.
  const ground = new Platform(W / 2 - CONFIG.PLATFORM_WIDTH / 2, startY, 'normal');
  platforms.push(ground);
  anchorX = ground.x;
  anchorY = startY;

  while (anchorY > startY - H * 3) {
    generateAnchorRow();
  }
}

function ensurePlatformsAbove(cameraY) {
  let safety = 0; // guards against runaway loops if physics constants ever make a gap unreachable
  while (highestPlatformY > cameraY - H && safety < 500) {
    generateAnchorRow();
    safety++;
  }
}

function pruneBelow(cameraY) {
  const cutoff = cameraY + H + 300;
  for (let i = platforms.length - 1; i >= 0; i--) {
    if (platforms[i].y > cutoff) platforms.splice(i, 1);
  }
  for (let i = coins.length - 1; i >= 0; i--) {
    if (coins[i].y > cutoff) coins.splice(i, 1);
  }
  for (let i = powerUpItems.length - 1; i >= 0; i--) {
    if (powerUpItems[i].y > cutoff) powerUpItems.splice(i, 1);
  }
}

function updatePlatforms(dt) {
  for (let i = platforms.length - 1; i >= 0; i--) {
    const p = platforms[i];
    if (p.broken) {
      p.breakProgress += dt * 2.2;
      if (p.breakProgress >= 1) platforms.splice(i, 1);
    }
  }
}

/** Draws every platform using its PNG sprite (Sprites.platforms[type]).
 *  No shapes are hand-drawn — only positioning, fade-out, and the little
 *  tumble rotation while a 'breaking' platform falls apart. */
function drawPlatforms(ctx, cameraY) {
  platforms.forEach((p) => {
    const sy = p.y - cameraY + (p.broken ? p.breakProgress * 60 : 0);
    if (sy < -40 || sy > H + 40) return;
    const alpha = p.broken ? 1 - p.breakProgress : 1;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x + p.width / 2, sy + p.height / 2);
    if (p.broken) ctx.rotate(p.breakProgress * 0.6 * (p.x % 2 === 0 ? 1 : -1));

    const sprite = Sprites.platforms[p.type];
    if (sprite && sprite.complete && sprite.naturalWidth > 0) {
      ctx.drawImage(sprite, -p.width / 2, -p.height / 2, p.width, p.height);
    } else {
      // Fallback box while the PNG is loading/missing, so layout stays visible.
      ctx.fillStyle = 'rgba(160,160,170,0.6)';
      ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
    }
    ctx.restore();
  });
}

/* ==================== 7.5 AMBIENT HANDS (decorative only) =================== */
/* The clingy owner's hands occasionally reach up from the bottom edge of the
   screen, grasp at the air, then retreat — pure flavor, zero gameplay effect.
   They live in SCREEN space (anchored to the bottom of the canvas), not world
   space, so they're unrelated to platforms/camera scrolling. Rendered from
   Sprites.hand (ASSET_PATHS.hand / assets/hand.png), randomly flipped and
   tilted per spawn for a little variety out of a single PNG. */

class AmbientHand {
  constructor(x) {
    this.x = x;
    this.flip = chance(0.5) ? -1 : 1;   // mirror left/right for variety
    this.tilt = rand(-0.12, 0.12);      // slight random lean
    this.t = 0;                         // elapsed time within the current phase
    this.phase = 'rising';              // 'rising' -> 'holding' -> 'retreating'
  }
}

const ambientHands = [];
let handSpawnTimer = 0; // counts down to the next hand appearance

function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
function easeInCubic(x) { return x * x * x; }

function spawnAmbientHand() {
  const x = rand(40, Math.max(40, W - 40));
  ambientHands.push(new AmbientHand(x));
}

function resetHandTimer() {
  handSpawnTimer = rand(CONFIG.HAND_MIN_INTERVAL, CONFIG.HAND_MAX_INTERVAL);
}

function updateAmbientHands(dt) {
  handSpawnTimer -= dt;
  if (handSpawnTimer <= 0) {
    spawnAmbientHand();
    resetHandTimer();
  }

  for (let i = ambientHands.length - 1; i >= 0; i--) {
    const h = ambientHands[i];
    h.t += dt;
    if (h.phase === 'rising' && h.t >= CONFIG.HAND_RISE_TIME) {
      h.phase = 'holding';
      h.t = 0;
    } else if (h.phase === 'holding' && h.t >= CONFIG.HAND_HOLD_TIME) {
      h.phase = 'retreating';
      h.t = 0;
    } else if (h.phase === 'retreating' && h.t >= CONFIG.HAND_RETREAT_TIME) {
      ambientHands.splice(i, 1);
    }
  }
}

/** Draws every ambient hand anchored to the bottom edge of the visible canvas
 *  (not the world), reaching up, wiggling briefly, then sinking back down. */
function drawAmbientHands(ctx) {
  ambientHands.forEach((h) => {
    let riseAmount;
    let alpha = 1;

    if (h.phase === 'rising') {
      riseAmount = CONFIG.HAND_MAX_RISE * easeOutCubic(h.t / CONFIG.HAND_RISE_TIME);
    } else if (h.phase === 'holding') {
      riseAmount = CONFIG.HAND_MAX_RISE + Math.sin(h.t * 8) * 4; // little grasping wiggle
    } else {
      const p = h.t / CONFIG.HAND_RETREAT_TIME;
      riseAmount = CONFIG.HAND_MAX_RISE * (1 - easeInCubic(p));
      alpha = 1 - p * 0.3;
    }

    const sy = H + CONFIG.HAND_HEIGHT / 2 - riseAmount;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(h.x, sy);
    ctx.rotate(h.tilt);
    ctx.scale(h.flip, 1);

    const sprite = Sprites.hand;
    if (sprite && sprite.complete && sprite.naturalWidth > 0) {
      ctx.drawImage(sprite, -CONFIG.HAND_WIDTH / 2, -CONFIG.HAND_HEIGHT / 2, CONFIG.HAND_WIDTH, CONFIG.HAND_HEIGHT);
    } else {
      // Fallback simple drawn hand/sleeve while assets/hand.png is loading or missing.
      ctx.fillStyle = 'rgba(216, 158, 130, 0.95)';
      ctx.fillRect(-14, 4, 28, 40);              // sleeve/wrist
      ctx.beginPath();
      ctx.arc(0, -6, 20, 0, Math.PI * 2);         // palm
      ctx.fill();
    }
    ctx.restore();
  });
}

/* ========================== 8. COLLECTIBLES (COINS) ========================= */

class Coin {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.collected = false;
    this.bobPhase = rand(0, Math.PI * 2);
    this.radius = 13; // used for collision + draw size
  }
}

const coins = [];

function spawnCoinNear(px, py) {
  const x = clamp(px + rand(-60, 60), 20, W - 20);
  const y = py - rand(40, 90);
  coins.push(new Coin(x, y));
}

function updateCoins(dt) {
  coins.forEach((c) => {
    c.bobPhase += dt * 3;
    // Coin Magnet power-up: pull nearby coins toward the player.
    if (state.powerups.magnet > 0 && !c.collected) {
      const dx = player.x - c.x, dy = player.y - c.y;
      const dist = Math.hypot(dx, dy);
      if (dist < CONFIG.MAGNET_RADIUS) {
        c.x += (dx / dist) * CONFIG.MAGNET_PULL_SPEED * dt * 60;
        c.y += (dy / dist) * CONFIG.MAGNET_PULL_SPEED * dt * 60;
      }
    }
  });
}

/** Draws coins from Sprites.coinCollectible (ASSET_PATHS.coinCollectible),
 *  with a soft warm glow behind each one so treats stand out against the
 *  background instead of blending in. */
function drawCoins(ctx, cameraY) {
  coins.forEach((c) => {
    if (c.collected) return;
    const sy = c.y - cameraY + Math.sin(c.bobPhase) * 4;
    if (sy < -30 || sy > H + 30) return;
    const sprite = Sprites.coinCollectible;
    const d = c.radius * 2;

    ctx.save();
    ctx.shadowColor = 'rgba(255, 200, 110, 0.9)';
    ctx.shadowBlur = 16;

    if (sprite.complete && sprite.naturalWidth > 0) {
      ctx.drawImage(sprite, c.x - c.radius, sy - c.radius, d, d);
    } else {
      ctx.fillStyle = '#ffd98e';
      ctx.beginPath();
      ctx.arc(c.x, sy, c.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });
}

/* ============================ 9. POWER-UPS ================================= */
/* Exactly 3 timed power-ups exist: magnet, wing, shield — matching the
   3 "Status" badge slots in the HUD wireframe. Add a 4th by:
     1. adding a PNG path under ASSET_PATHS.powerups
     2. adding it to POWERUP_TYPES below
     3. adding its effect in activatePowerUp() and its countdown in updatePowerUpTimers() */

const POWERUP_TYPES = ['magnet', 'wing', 'shield'];

class PowerUpItem {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.collected = false;
    this.bobPhase = rand(0, Math.PI * 2);
  }
}

const powerUpItems = [];

function spawnPowerUpNear(px, py) {
  const type = POWERUP_TYPES[Math.floor(Math.random() * POWERUP_TYPES.length)];
  const x = clamp(px + CONFIG.PLATFORM_WIDTH / 2, 20, W - 20);
  const y = py - 30;
  powerUpItems.push(new PowerUpItem(x, y, type));
}

function updatePowerUpItems(dt) {
  powerUpItems.forEach((p) => (p.bobPhase += dt * 3));
}

/** Draws power-up pickups from Sprites.powerups[type]. */
function drawPowerUpItems(ctx, cameraY) {
  powerUpItems.forEach((p) => {
    if (p.collected) return;
    const sy = p.y - cameraY + Math.sin(p.bobPhase) * 5;
    if (sy < -30 || sy > H + 30) return;
    const sprite = Sprites.powerups[p.type];
    const size = 30;
    ctx.save();
    ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
    ctx.shadowBlur = 10;
    if (sprite && sprite.complete && sprite.naturalWidth > 0) {
      ctx.drawImage(sprite, p.x - size / 2, sy - size / 2, size, size);
    } else {
      ctx.fillStyle = '#cdb8ff';
      ctx.beginPath();
      ctx.arc(p.x, sy, size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });
}

/** Applies the picked-up power-up's effect. Durations come from CONFIG so
 *  they can be rebalanced in one place (and stay in sync with the help guide). */
function activatePowerUp(type) {
  Sound.powerup();
  if (type === 'magnet') state.powerups.magnet = CONFIG.MAGNET_DURATION;
  if (type === 'wing') state.powerups.wing = CONFIG.WING_DURATION;
  if (type === 'shield') state.powerups.shield = true; // no timer — lasts until it blocks a hit
}

function updatePowerUpTimers(dt) {

    // DEBUG MODE:
    // Keep all power-ups active forever while designing the HUD.
    if (DEBUG.SHOW_ALL_POWERUPS) {
        state.powerups.magnet = CONFIG.MAGNET_DURATION;
        state.powerups.wing = CONFIG.WING_DURATION;
        state.powerups.shield = true;
        return;
    }

    if (state.powerups.magnet > 0)
        state.powerups.magnet = Math.max(0, state.powerups.magnet - dt);

    if (state.powerups.wing > 0)
        state.powerups.wing = Math.max(0, state.powerups.wing - dt);
}

function grantRandomPowerup() {
    const powerups = ["magnet", "wing", "shield"];

    const randomType =
        powerups[Math.floor(Math.random() * powerups.length)];

    activatePowerUp(randomType);
}

/* ========================= 10. COLLISION DETECTION =========================== */

function aabbOverlap(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2) {
  return ax1 < bx2 && ax2 > bx1 && ay1 < by2 && ay2 > by1;
}

function handlePlatformCollisions() {
  if (player.vy < 0) return; // only ever land while falling (or level), never mid-jump upward

  for (const p of platforms) {
    if (p.broken) continue;
    const horizontallyOver = player.right > p.x + 6 && player.left < p.x + p.width - 6;
    const wasAbove = player.prevBottom <= p.top + 1;
    const nowBelowOrAt = player.bottom >= p.top;
    const notTooDeep = player.bottom <= p.bottom + p.height;

    if (horizontallyOver && wasAbove && nowBelowOrAt && notTooDeep) {
      landOnPlatform(p);
      break; // only one landing per frame
    }
  }
}

/** Routes to the correct behavior for each of the 4 platform types. */
function landOnPlatform(p) {
  player.y = p.top - player.height / 2;
  player.standingType = p.type;

  switch (p.type) {
    case 'spike':
      handleSpikeHit();
      break;

    case 'breaking':
      player.bounce(CONFIG.JUMP_VELOCITY);
      p.broken = true; // falls apart after this one landing
      state.lastSafeX = p.x + p.width / 2;
      state.lastSafeY = p.top;
      break;

    case 'trampoline':
      player.bounce(CONFIG.TRAMPOLINE_VELOCITY); // launches much higher than a normal jump
      state.lastSafeX = p.x + p.width / 2;
      state.lastSafeY = p.top;
      break;

    default: // 'normal' — the standard reusable platform
      player.bounce(CONFIG.JUMP_VELOCITY);
      state.lastSafeX = p.x + p.width / 2;
      state.lastSafeY = p.top;
  }
}

/** Spike rule: lose one life, but DO NOT respawn/teleport — the slime keeps
 *  playing from exactly where it is, just with a small hop so it doesn't
 *  stay resting on the spike. A Shield absorbs the hit instead.
 *  IMPORTANT: the hop always happens, even while invulnerable — otherwise the
 *  slime could stay parked on the spike and lose a second life the instant
 *  invulnerability expires. Only the life-loss itself is skipped while
 *  invulnerable, never the bounce. */
function handleSpikeHit() {
  if (state.powerups.shield) {
    state.powerups.shield = false; // Shield absorbs exactly one spike hit, then disappears
    player.bounce(CONFIG.SPIKE_HOP_VELOCITY);
    player.invulnerable = 1;
    return;
  }

  player.bounce(CONFIG.SPIKE_HOP_VELOCITY); // always hop off the spike, no exceptions
  if (player.invulnerable > 0) return;      // already recovering from a hit — no double life loss

  player.invulnerable = 1;
  loseLife(false); // false = do NOT respawn; continue from the current location
}

function handleCoinCollisions() {
  coins.forEach((c) => {
    if (c.collected) return;
    const dist = Math.hypot(player.x - c.x, player.y - c.y);
    if (dist < c.radius + player.width * 0.7 + CONFIG.COIN_HITBOX_BONUS) {
      c.collected = true;
        
        state.coins++;
        state.coinProgress++;

        if (state.coinProgress >= CONFIG.COINS_FOR_REWARD) {
            state.coinProgress = 0;
            grantRandomPowerup();
        }
      Sound.coin();
    }
  });
}

function handlePowerUpCollisions() {
  powerUpItems.forEach((p) => {
    if (p.collected) return;
    if (aabbOverlap(player.left, player.top, player.right, player.bottom, p.x - 15, p.y - 15, p.x + 15, p.y + 15)) {
      p.collected = true;
      activatePowerUp(p.type);
    }
  });
}

/** Falling off the bottom of the screen is the ONE case that still respawns
 *  the player (back near the highest point reached) — otherwise they'd fall
 *  forever with no way to recover. Spike hits deliberately do NOT use this. */
function checkFallDeath(cameraY) {
  if (player.y - cameraY > H + 250) {
    loseLife(true); // true = respawn near the last safe platform
  }
}

/* ============================== 11. CAMERA =================================== */

function updateCamera() {
  // Camera only ever scrolls upward (never back down) — classic climber feel.
  state.cameraY = Math.min(state.cameraY, player.y - H * 0.75);
  state.maxHeight = Math.max(state.maxHeight, Math.floor((state.startY - player.y) / CONFIG.PIXELS_PER_METER));
  updateBestHeight();
}

/* ============================== 12. BACKGROUND =================================== */
/* Background is a single PNG (ASSET_PATHS.background), scrolled with a slight
   parallax factor and tiled vertically so it repeats seamlessly as you climb. */

function drawBackground(cameraY) {
  const sprite = Sprites.background;
  if (!sprite.complete || sprite.naturalWidth === 0) {
    ctx.fillStyle = '#bfe4ff'; // simple fallback fill while the PNG loads
    ctx.fillRect(0, 0, W, H);
    return;
  }

  // Scale the image to always cover the canvas width, then tile it vertically.
  const scale = W / sprite.naturalWidth;
  const tileH = sprite.naturalHeight * scale;
  const parallaxY = cameraY * 0.5; // background scrolls slower than the world for a depth feel

  const firstTile = Math.floor(parallaxY / tileH) - 1;
  const lastTile = Math.floor((parallaxY + H) / tileH) + 1;
  for (let i = firstTile; i <= lastTile; i++) {
    const drawY = i * tileH - parallaxY;
    ctx.drawImage(sprite, 0, drawY, W, tileH);
  }
}

/* ================================ 13. UI ===================================== */

const coinCountEl = document.getElementById('coin-count');
const heightCountEl = document.getElementById('height-count');
const bestCountEl = document.getElementById('best-count');
const livesRow = document.getElementById('lives-row');
const powerupStatusEl = document.getElementById('powerup-status');
const finalStatsEl = document.getElementById('final-stats');

/* ---- Best height reached, persisted across visits via localStorage ---- */
const BEST_HEIGHT_KEY = 'slimeCatCafeClimb_bestHeight';
let bestHeight = Number(localStorage.getItem(BEST_HEIGHT_KEY)) || 0;

/** Call whenever state.maxHeight changes — only touches localStorage on an
 *  actual new record, not every frame. */
function updateBestHeight() {
  if (state.maxHeight > bestHeight) {
    bestHeight = state.maxHeight;
    localStorage.setItem(BEST_HEIGHT_KEY, String(bestHeight));
  }
}
bestCountEl.textContent = `${bestHeight}m`; // show any previously-saved best right away, before Start is pressed

/** Each life is a small cat-face icon: ASSET_PATHS.lifeIcon while still
 *  available, ASSET_PATHS.lifeIconLost once spent. */
function renderLives() {
  let html = '';
  for (let i = 0; i < CONFIG.MAX_LIVES; i++) {
    const lost = i >= state.lives;
    const src = lost ? ASSET_PATHS.lifeIconLost : ASSET_PATHS.lifeIcon;
    html += `<img class="life-dot ${lost ? 'lost' : ''}" src="${src}" alt="${lost ? '失ったライフ' : 'ライフ'}" />`;
  }
  livesRow.innerHTML = html;
}

function renderStats() {
  coinCountEl.textContent = state.coins;
  heightCountEl.textContent = `${state.maxHeight}m`;
  bestCountEl.textContent = `${bestHeight}m`;
}

/** Renders the "Status 1/2/3" power-up badges inside the game area (top of canvas).
 *  Each badge shows the PNG icon + a countdown bar; Shield has no timer bar since
 *  it lasts until used rather than for a fixed duration. */
function renderPowerupBadges() {
  const badges = [];
  if (state.powerups.magnet > 0) {
    badges.push({
      icon: ASSET_PATHS.powerups.magnet,
      label: 'ねこレーダー',
      pct: state.powerups.magnet / CONFIG.MAGNET_DURATION,
      timeText: `${Math.ceil(state.powerups.magnet)}s`,
    });
  }
  if (state.powerups.wing > 0) {
    badges.push({
      icon: ASSET_PATHS.powerups.wing,
      label: 'ズーミーズ',
      pct: state.powerups.wing / CONFIG.WING_DURATION,
      timeText: `${Math.ceil(state.powerups.wing)}s`,
    });
  }
  if (state.powerups.shield) {
    // No countdown — Shield lasts until it blocks one hit, not for a fixed duration,
    // so there's no time value to show (bar stays full instead).
    badges.push({ icon: ASSET_PATHS.powerups.shield, label: 'はこシールド', pct: 1, timeText: '' });
  }

  powerupStatusEl.innerHTML = badges.map((b) => `
    <div class="powerup-badge">
      <img src="${b.icon}" alt="${b.label}" />
      <div class="powerup-info">
        <div class="powerup-label">${b.label}</div>
        <div class="badge-bar"><div class="badge-bar-fill" style="width:${b.pct * 100}%"></div></div>
      </div>
      ${b.timeText ? `<div class="powerup-time">${b.timeText}</div>` : ''}
    </div>`).join('');
}

function showOverlay(id) { document.getElementById(id).classList.remove('hidden'); }
function hideOverlay(id) { document.getElementById(id).classList.add('hidden'); }

/* ---- Help / guide overlay: fill in live CONFIG values so the durations shown
   always match the actual gameplay numbers, even if you edit CONFIG later. ---- */
function initHelpOverlayContent() {
  document.getElementById('help-magnet-duration').textContent = CONFIG.MAGNET_DURATION;
  document.getElementById('help-wing-duration').textContent = CONFIG.WING_DURATION;
  document.getElementById('help-coins-for-reward').textContent = CONFIG.COINS_FOR_REWARD;
}

let helpOpen = false;
function openHelp() { helpOpen = true; showOverlay('help-screen'); }
function closeHelp() { helpOpen = false; hideOverlay('help-screen'); }

document.getElementById('help-btn').addEventListener('click', openHelp);
document.getElementById('start-help-btn').addEventListener('click', openHelp);
document.getElementById('close-help-btn').addEventListener('click', closeHelp);

/* ======================= 14. GAME STATE & MAIN LOOP ========================== */

const state = {
  status: 'start', // 'start' | 'playing' | 'paused' | 'gameover'
  lives: CONFIG.MAX_LIVES,
  coins: 0,
  coinProgress: 0,
  maxHeight: 0,
  startY: 0,
  cameraY: 0,
  lastSafeX: 0,
  lastSafeY: 0,
  powerups: { magnet: 0, wing: 0, shield: false },
};

let player;

function resetGame() {
  const startY = 0;
  state.status = 'playing';
  state.lives = CONFIG.MAX_LIVES;
    state.coins = 0;  // Total coins collected
    state.coinProgress = 0; // Progress toward next reward
  state.maxHeight = 0;
  state.startY = startY;
  state.cameraY = startY - H * 0.45;
  state.lastSafeX = W / 2;
  state.lastSafeY = startY;
  if (DEBUG.SHOW_ALL_POWERUPS) {
    state.powerups = {
        magnet: CONFIG.MAGNET_DURATION,
        wing: CONFIG.WING_DURATION,
        shield: true
    };
} else {
    state.powerups = {
        magnet: 0,
        wing: 0,
        shield: false
    };
}

  coins.length = 0;
  powerUpItems.length = 0;
  ambientHands.length = 0;
  resetHandTimer();
  player = new Player(W / 2, startY - 30);

  generateInitialPlatforms(startY);
  renderLives();
  renderStats();
  renderPowerupBadges();
}

/** @param respawn - true: teleport back near the last safe platform (used for
 *  falling off-screen). false: stay exactly where you are (used for spikes). */
function loseLife(respawn) {
  state.lives = Math.max(0, state.lives - 1);
  Sound.loseLife();
  renderLives();
  if (state.lives <= 0) {
    gameOver();
  } else if (respawn) {
    respawnPlayer();
  }
}

/** Finds the closest still-standing 'normal' platform to (x, y) that is
 *  ALSO currently visible on screen. Only 'normal' platforms are permanent —
 *  'breaking' ones can have already crumbled away by the time a respawn
 *  happens — and restricting to on-screen ones means the player always
 *  reappears somewhere they can actually see, never off the top/bottom edge
 *  of the currently loaded level. Returns null if no visible normal platform
 *  exists (rare). */
function findNearestNormalPlatform(x, y) {
  const margin = 30; // keep the chosen platform comfortably inside the visible canvas, not right at the edge
  let best = null;
  let bestDist = Infinity;
  for (const p of platforms) {
    if (p.type !== 'normal' || p.broken) continue;

    const screenY = p.y - state.cameraY;
    if (screenY < margin || screenY > H - margin) continue; // must be visible on screen right now

    const px = p.x + p.width / 2;
    const py = p.top;
    const dist = Math.hypot(px - x, py - y);
    if (dist < bestDist) {
      bestDist = dist;
      best = p;
    }
  }
  return best;
}

function respawnPlayer() {
  const nearest = findNearestNormalPlatform(state.lastSafeX, state.lastSafeY);
  if (nearest) {
    player.x = nearest.x + nearest.width / 2;
    player.y = nearest.top - 40;
  } else {
    // Fallback for the rare case no normal platform is currently visible on screen.
    player.x = state.lastSafeX;
    player.y = state.lastSafeY - 40;
  }
  player.vx = 0;
  player.vy = 0;
  player.invulnerable = 1.5;
}

function gameOver() {
  state.status = 'gameover';
  Sound.gameOver();
  finalStatsEl.textContent = `おやつ: ${state.coins}個  •  到達高度: ${state.maxHeight}m  •  自己ベスト: ${bestHeight}m`;
  showOverlay('gameover-screen');
}

function togglePause() {
  if (state.status === 'playing') {
    state.status = 'paused';
    showOverlay('pause-screen');
  } else if (state.status === 'paused') {
    state.status = 'playing';
    hideOverlay('pause-screen');
  }
}

/* ---- wire up buttons ---- */
document.getElementById('start-btn').addEventListener('click', () => {
  hideOverlay('start-screen');
  resetGame();
});
document.getElementById('restart-btn').addEventListener('click', () => {
  hideOverlay('gameover-screen');
  resetGame();
});
document.getElementById('pause-btn').addEventListener('click', togglePause);
document.getElementById('resume-btn').addEventListener('click', togglePause);

/* ---- core update / render ---- */
function update(dt) {
  player.update(dt);
  handlePlatformCollisions();
  handleCoinCollisions();
  handlePowerUpCollisions();
  updatePlatforms(dt);
  updateCoins(dt);
  updatePowerUpItems(dt);
  updatePowerUpTimers(dt);
  updateAmbientHands(dt);
  updateCamera();
  ensurePlatformsAbove(state.cameraY);
  pruneBelow(state.cameraY);
  checkFallDeath(state.cameraY);
  renderStats();
  renderPowerupBadges();
}

function render() {
  drawBackground(state.cameraY);
  drawPlatforms(ctx, state.cameraY);
  drawPowerUpItems(ctx, state.cameraY);
  drawCoins(ctx, state.cameraY);
  if (player) player.draw(ctx, state.cameraY);
  drawAmbientHands(ctx); // drawn last so the hands read as reaching in from the foreground
}

let lastTime = performance.now();
function loop(timestamp) {
  const dt = Math.min((timestamp - lastTime) / 1000, 0.033);
  lastTime = timestamp;

  // Updates pause while the help overlay is open, even mid-game.
  if (state.status === 'playing' && !helpOpen) update(dt);
  if (state.status !== 'start') render();

  requestAnimationFrame(loop);
}

/* ---- boot ---- */
initHelpOverlayContent();
drawBackground(0); // idle background before the player presses Start
requestAnimationFrame(loop);
