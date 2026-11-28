/* =====================================================================
   THE ATELIER (walkable room)
   The pictures are in images/world/:
     room-day.png / room-sunset.png / room-night.png   (1536 x 1024 px, same layout)
     props/*.png      furniture you can walk in front of AND behind (transparent)
     painter-witch-idle.png   standing: 4 frames side by side (front, left, right, back)
     painter-witch-walk.png   walking: 4 rows (front, left, right, back) x 4 frames
     ami-portrait-happy.png = face in the speech box, ami-portrait-normal.png = About me photo
   If you repaint them, keep the same size and keep furniture in the
   same place — or update the numbers below.
   All numbers are pixels in the 1536 x 1024 room.
   ===================================================================== */

var WORLD = {
  size:  [1536, 1024],
  start: [770, 700],                // where you appear [x, y of your feet]
  walk:  [10, 455, 1526, 1015],     // the floor area you can walk on [left, top, right, bottom]

  // Furniture: image name in images/world/props/, its top-left [x, y], and
  // w = how wide it shows in the room (px). The height follows the picture.
  // floor: true = flat on the floor (like a rug): always drawn under you, and you can walk on it.
  props: [
    { img: "rug",             at: [561, 612],   w: 448, floor: true },   // palette rug
    { img: "drafting-desk",   at: [76, 202],    w: 373 },   // About me
    { img: "bookshelf",       at: [1048, 88],   w: 351 },   // Documents
    { img: "gin",             at: [470, 353],   w: 170 },   // Gin the cat (decoration)
    { img: "owl-perch",       at: [1356, 303],  w: 151 },   // Contact
    { img: "rinse-cauldron",  at: [1098, 679],  w: 333 },   // Options
    { img: "easel",           at: [92, 495],    w: 400 }    // Works
  ],

  // Mini-you: frame size in the PNGs, the feet point inside a frame, and how big she shows
  me: { frame: [96, 128], feet: [48, 116], scale: 2.2, msPerFrame: 130 },

  // Places you can't walk through: [left, top, right, bottom]
  blocks: [
    [80, 440, 445, 534],    // desk
    [1062, 407, 1363, 468], // bookshelf
    [474, 446, 636, 498],   // Gin
    [1404, 515, 1486, 556], // owl perch
    [1058, 852, 1475, 938], // cauldron + side table (wide, so you never stand half-inside it)
    [0, 790, 536, 981],     // easel + stool with brushes (one area, so you never stand half-inside them)
    [0, 440, 52, 500], [0, 500, 25, 560],         // left wall corner
    [1484, 440, 1536, 500], [1510, 500, 1536, 560] // right wall corner
  ],

  // Things you can look at. "zone" = stand here to interact.
  // open: which screen opens ("items", "status", "letters", "options", "book" = documents), or leave it out to just talk.
  // stand: where you appear when you click it [x, y of your feet].
  // label: the sign on it; labelAt: the sign's center [x, y]. Clicking a sign opens it right away.
  objects: [
    { id: "desk", stand: [300, 600], zone: [50, 520, 480, 650], open: "status", label: { en: "About me", ja: "プロフィール" }, labelAt: [306, 166],
      en: "My drafting desk, where my story is written. Read about me?",
      ja: "わたしの製図机です。プロフィールを読みますか？" },
    { id: "easel", stand: [560, 960], zone: [40, 760, 610, 1020], open: "items", label: { en: "Works", ja: "作品" }, labelAt: [268, 1000],
      en: "My easel, where all my works are. Look at my works?",
      ja: "作品はぜんぶこのイーゼルに。作品を見ますか？" },
    { id: "shelf", stand: [1210, 545], zone: [1040, 465, 1390, 610], open: "book", label: { en: "Documents", ja: "資料" }, labelAt: [1209, 119],
      en: "My portfolio and resume are on this shelf. Take a look?",
      ja: "この本棚にポートフォリオ・レジュメがあります。見ますか？" },
    { id: "owl", stand: [1350, 590], zone: [1330, 500, 1536, 650], open: "letters", label: { en: "Contact", ja: "連絡先" }, labelAt: [1432, 582],
      en: "The owl delivers letters. Send me a message?",
      ja: "フクロウが手紙を届けます。メッセージを送りますか？" },
    { id: "cauldron", stand: [1020, 900], zone: [1000, 760, 1470, 1020], open: "options", label: { en: "Options", ja: "オプション" }, labelAt: [1265, 990],
      en: "The rinse cauldron. Stir it to change the language, sound or time of day?",
      ja: "筆洗いの大釜です。かき混ぜて、言語・サウンド・時間帯を変えますか？" },
    { id: "cat", stand: [700, 525], zone: [450, 455, 730, 570],
      en: "Gin is fast asleep. Zzz…",
      ja: "ジンはぐっすり眠っています。Zzz…" },
    { id: "window", stand: [860, 480], zone: [740, 455, 960, 530],
      en: "What a nice view.",
      ja: "いい眺めです。" }
  ]
};

/* ===================== ENGINE — no need to edit below ===================== */
var World = (function () {
  var cv, ctx, imgs = {}, mode = "day", running = false, last = 0;
  var p = { x: 770, y: 820, dir: 0, frame: 0, t: 0, moving: false };
  var keys = {}, path = [], pendingObj = null, near = null, dlg = null, onOpen = null;
  var SPEED = 380; // pixels per second
  var DIRS = { down: 0, left: 1, right: 2, up: 3 };

  function load(src) { var i = new Image(); i.onload = function () { if (ctx && !running) draw(); }; i.src = src; return i; }
  function setMode(m) {
    mode = m;
    imgs.room = load("images/world/room-" + m + ".png");
    tinted = {};
  }
  function hit(a, b) { return a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]; }
  function feet(x, y) { return [x - 24, y - 14, x + 24, y + 4]; }
  function free(x, y) {
    var w = WORLD.walk; if (x - 24 < w[0] || x + 24 > w[2] || y - 14 < w[1] || y + 4 > w[3]) return false;
    var f = feet(x, y);
    for (var i = 0; i < WORLD.blocks.length; i++) if (hit(f, WORLD.blocks[i])) return false;
    return true;
  }
  function findNear() {
    var f = feet(p.x, p.y);
    for (var i = 0; i < WORLD.objects.length; i++) if (hit(f, WORLD.objects[i].zone)) return WORLD.objects[i];
    return null;
  }

  /* ---- click / tap: teleport (magic!) ---- */
  var poofs = [];
  function nearestFree(tx, ty) {
    if (free(tx, ty)) return [tx, ty];
    var best = null, bd = 1e9;
    for (var y = WORLD.walk[1]; y <= WORLD.walk[3]; y += 8) for (var x = WORLD.walk[0]; x <= WORLD.walk[2]; x += 8) if (free(x, y)) {
      var d = (x - tx) * (x - tx) + (y - ty) * (y - ty); if (d < bd) { bd = d; best = [x, y]; }
    }
    return best;
  }
  function teleport(tx, ty) {
    var t = nearestFree(tx, ty); if (!t) return;
    poofs.push({ x: p.x, y: p.y - 90, t: performance.now() });
    p.x = t[0]; p.y = t[1]; path = []; pendingObj = null;
    poofs.push({ x: p.x, y: p.y - 90, t: performance.now() });
    if (window.sfx) sfx.move();
  }
  function drawPoofs() {
    var now = performance.now();
    poofs = poofs.filter(function (f) { return now - f.t < 350; });
    poofs.forEach(function (f) {
      var k = (now - f.t) / 350, r = 20 + k * 60;
      ctx.fillStyle = k < .5 ? "#f5deb0" : "#63d4d8";
      for (var a = 0; a < 8; a++) {
        var ang = a / 8 * Math.PI * 2;
        ctx.fillRect(Math.round(f.x + Math.cos(ang) * r), Math.round(f.y + Math.sin(ang) * r * .8), 8, 8);
      }
    });
  }

  /* ---- (old) grid path finding, kept for reference ---- */
  var G = 16;
  function pathTo(tx, ty) {
    var sx = Math.round(p.x / G), sy = Math.round(p.y / G), ex = Math.round(tx / G), ey = Math.round(ty / G);
    var W = Math.ceil(WORLD.size[0] / G), H = Math.ceil(WORLD.size[1] / G), prev = {}, q = [[sx, sy]], seen = {};
    seen[sx + "," + sy] = 1;
    // if the target itself is blocked, aim for the closest free cell
    if (!free(ex * G, ey * G)) {
      var best = null, bd = 1e9;
      for (var yy = 0; yy < H; yy++) for (var xx = 0; xx < W; xx++) if (free(xx * G, yy * G)) {
        var dd = (xx - ex) * (xx - ex) + (yy - ey) * (yy - ey); if (dd < bd) { bd = dd; best = [xx, yy]; }
      }
      if (!best) return []; ex = best[0]; ey = best[1];
    }
    while (q.length) {
      var c = q.shift();
      if (c[0] === ex && c[1] === ey) {
        var out = [], k = ex + "," + ey;
        while (k && k !== sx + "," + sy) { var a = k.split(","); out.unshift([+a[0] * G, +a[1] * G]); k = prev[k]; }
        return out;
      }
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var nx = c[0] + d[0], ny = c[1] + d[1], key = nx + "," + ny;
        if (seen[key] || nx < 0 || ny < 0 || nx >= W || ny >= H || !free(nx * G, ny * G)) return;
        seen[key] = 1; prev[key] = c[0] + "," + c[1]; q.push([nx, ny]);
      });
    }
    return [];
  }

  /* ---- dialog ---- */
  function say(obj) {
    var box = document.getElementById("worldDialog");
    var lang = document.documentElement.lang === "ja" ? "ja" : "en";
    var text = obj[lang];
    if (obj.id === "window") text = mode === "night" ? (lang === "ja" ? "星がきれいです。" : "The stars are out.") : text;
    dlg = { obj: obj, choice: 0 };
    box.querySelector(".dlg-text").textContent = text;
    var face = obj.face || "happy";   // speech box: ami-portrait-happy.png (the About page uses ami-portrait-normal.png)
    box.querySelector(".dlg-face").src = "images/world/ami-portrait-" + face + ".png";
    var ch = box.querySelector(".dlg-choices");
    if (obj.open) {
      ch.innerHTML = '<button type="button" data-c="0">' + (lang === "ja" ? "はい" : "YES") + '</button><button type="button" data-c="1">' + (lang === "ja" ? "いいえ" : "NO") + '</button>';
    } else ch.innerHTML = '<span class="dlg-more" aria-hidden="true">▼</span>';  // info only: click anywhere or press any key to close
    markChoice();
    placeDlg();
    box.hidden = false;
    if (window.sfx) sfx.open();
  }
  function markChoice() {
    var bs = document.querySelectorAll("#worldDialog .dlg-choices button");
    bs.forEach(function (b, i) { b.classList.toggle("on", i === dlg.choice); });
  }
  function choose(c) {
    var obj = dlg.obj; closeDlg();
    if (obj.open && c === 0 && onOpen) onOpen(obj.open);
  }
  function closeDlg() { dlg = null; document.getElementById("worldDialog").hidden = true; }
  function intro(textEn, textJa) {
    say({ id: "intro", en: textEn, ja: textJa });
  }

  /* ---- loop ---- */
  function step(ts) {
    if (!running) return;
    var dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts;
    var dx = 0, dy = 0;
    if (!dlg) {
      if (keys.left) dx -= 1; if (keys.right) dx += 1; if (keys.up) dy -= 1; if (keys.down) dy += 1;
      if (dx || dy) { path = []; pendingObj = null; }
      else if (path.length) {
        var t = path[0], vx = t[0] - p.x, vy = t[1] - p.y, d = Math.hypot(vx, vy);
        if (d < 1.5) { path.shift(); if (!path.length && pendingObj) { var o = pendingObj; pendingObj = null; faceTo(o); say(o); } }
        else { dx = vx / d; dy = vy / d; }
      }
    }
    p.moving = !!(dx || dy);
    if (p.moving) {
      if (keys.left || keys.right || keys.up || keys.down) { var l = Math.hypot(dx, dy); dx /= l; dy /= l; }
      var nx = p.x + dx * SPEED * dt, ny = p.y + dy * SPEED * dt;
      if (free(nx, p.y)) p.x = nx;
      if (free(p.x, ny)) p.y = ny;
      if (Math.abs(dx) > Math.abs(dy)) p.dir = dx < 0 ? 1 : 2; else p.dir = dy < 0 ? 3 : 0;
      p.t += dt; p.frame = 1 + Math.floor(p.t * 7) % 2;
    } else { p.frame = 0; p.t = 0; }
    var nb = findNear();
    if (nb !== near) labels.forEach(function (l) { l.el.classList.toggle("near", l.o === nb); });
    near = nb;
    draw();
    requestAnimationFrame(step);
  }
  function faceTo(o) {
    var z = o.zone, cx = (z[0] + z[2]) / 2, cy = (z[1] + z[3]) / 2;
    var b = null; WORLD.blocks.forEach(function (bl) { if (hit(bl, [z[0] - 30, z[1] - 30, z[2] + 30, z[3] + 30])) b = bl; });
    if (!b) return;
    var bx = (b[0] + b[2]) / 2, by = (b[1] + b[3]) / 2, vx = bx - p.x, vy = by - p.y;
    if (Math.abs(vx) > Math.abs(vy)) p.dir = vx < 0 ? 1 : 2; else p.dir = vy < 0 ? 3 : 0;
  }
  var tinted = {};
  // night / sunset tint for props and the character (the room pictures are already lit)
  function lit(key, img) {
    if (!img || !img.complete || !img.naturalWidth) return null;
    if (mode === "day") return img;
    var k = mode + ":" + key; if (tinted[k]) return tinted[k];
    var c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
    var x = c.getContext("2d"); x.drawImage(img, 0, 0);
    x.globalCompositeOperation = "source-atop";
    x.fillStyle = mode === "night" ? "rgba(24,20,70,.38)" : "rgba(255,120,60,.14)"; x.fillRect(0, 0, c.width, c.height);
    return (tinted[k] = c);
  }
  function draw() {
    var WW = WORLD.size[0], WH = WORLD.size[1];
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, WW, WH);
    if (imgs.room && imgs.room.complete) ctx.drawImage(imgs.room, 0, 0);
    function propH(pr, im) { return im && im.naturalWidth ? pr.w * im.naturalHeight / im.naturalWidth : pr.w; }
    WORLD.props.forEach(function (pr) { if (!pr.floor) return; var im = lit(pr.img, imgs.p[pr.img]); if (im) { ctx.imageSmoothingEnabled = false; ctx.drawImage(im, pr.at[0], pr.at[1], pr.w, propH(pr, imgs.p[pr.img])); } });
    var list = WORLD.props.filter(function (pr) { return !pr.floor; }).map(function (pr) { var im = imgs.p[pr.img]; return { y: pr.at[1] + propH(pr, im) * 0.99, pr: pr }; });
    list.push({ y: p.y + 1, me: true });
    list.sort(function (a, b) { return a.y - b.y; });
    list.forEach(function (it) {
      if (it.me) {
        ctx.fillStyle = "rgba(48,32,57,.28)";
        ctx.beginPath(); ctx.ellipse(Math.round(p.x), Math.round(p.y), 36, 10, 0, 0, Math.PI * 2); ctx.fill();
        // standing: painter-witch-idle.png (one row); walking: painter-witch-walk.png (one row per direction)
        var M = WORLD.me, row = [0, 1, 2, 3][p.dir === 0 ? 0 : p.dir === 1 ? 1 : p.dir === 2 ? 2 : 3];
        var walk = p.moving && imgs.walk && imgs.walk.naturalWidth;
        var sp = walk ? lit("walk", imgs.walk) : lit("idle", imgs.idle);
        var fw = M.frame[0], fh = M.frame[1], sc = M.scale;
        var sx = walk ? (Math.floor(p.t * 1000 / M.msPerFrame) % 4) * fw : row * fw, sy = walk ? row * fh : 0;
        if (sp) ctx.drawImage(sp, sx, sy, fw, fh, Math.round(p.x - M.feet[0] * sc), Math.round(p.y - M.feet[1] * sc), fw * sc, fh * sc);
      } else {
        var im = lit(it.pr.img, imgs.p[it.pr.img]);
        if (im) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; ctx.drawImage(im, it.pr.at[0], it.pr.at[1], it.pr.w, propH(it.pr, imgs.p[it.pr.img])); ctx.imageSmoothingEnabled = false; }
      }
    });
    drawPoofs();
    if (near && !dlg) {
      var bx = Math.round(p.x) - 12, by = Math.round(p.y) - WORLD.me.feet[1] * WORLD.me.scale - 40 + (Math.floor(performance.now() / 300) % 2) * 6;
      ctx.fillStyle = "#302039"; ctx.fillRect(bx - 4, by - 4, 32, 40);
      ctx.fillStyle = "#f5deb0"; ctx.fillRect(bx, by, 24, 32);
      ctx.fillStyle = "#e73c80"; ctx.fillRect(bx + 8, by + 4, 8, 16); ctx.fillRect(bx + 8, by + 24, 8, 4);
    }
  }
  var labels = [], layout = null, dlg_justClosed = 0;
  // put the text box below the room (phones), or at the top/bottom of the room — away from your character
  function placeDlg() {
    var box = document.getElementById("worldDialog"); if (!layout) return;
    if (layout.below) { box.style.top = Math.round(layout.cvBottom + 10) + "px"; box.style.bottom = "auto"; }
    else if (p.y > WORLD.size[1] * 0.55) { box.style.top = Math.round(layout.cvTop + 8) + "px"; box.style.bottom = "auto"; }
    else { box.style.top = "auto"; box.style.bottom = Math.max(layout.hint + 8, Math.round(window.innerHeight - layout.cvBottom + 8)) + "px"; }
  }
  function makeLabels() {
    var wrap = document.getElementById("worldLabels");
    WORLD.objects.forEach(function (o) {
      if (!o.label) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "wlabel";
      b.innerHTML = '<span class="en">' + o.label.en + '</span><span class="ja">' + o.label.ja + '</span>';
      b.addEventListener("click", function (e) { e.stopPropagation(); if (onOpen) onOpen(o.open); });
      wrap.appendChild(b); labels.push({ el: b, o: o });
    });
  }
  function fit() {
    var hint = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--hint-h")) || 0;
    var aw = window.innerWidth, ah = window.innerHeight - hint;
    var WW = WORLD.size[0], WH = WORLD.size[1];
    var s = Math.min(aw / WW, ah / WH);
    cv.style.width = Math.round(WW * s) + "px"; cv.style.height = Math.round(WH * s) + "px";
    cv.style.left = Math.round((aw - WW * s) / 2) + "px"; cv.style.top = Math.round((ah - WH * s) / 2) + "px";
    var r0 = { x: (aw - WW * s) / 2, y: (ah - WH * s) / 2 };
    labels.forEach(function (l) {
      l.el.style.left = Math.round(r0.x + l.o.labelAt[0] * s) + "px"; l.el.style.top = Math.round(r0.y + l.o.labelAt[1] * s) + "px";
      l.el.style.fontSize = Math.max(11, Math.round(22 * s)) + "px";
    });
    var box = document.getElementById("worldDialog");
    box.style.width = Math.min(Math.round(WW * s) - 16, 820) + "px";
    box.style.left = Math.round(aw / 2) + "px";
    var cvBottom = (ah + WH * s) / 2, below = ah - cvBottom;
    layout = { below: below > 150, cvTop: (ah - WH * s) / 2, cvBottom: cvBottom, hint: hint };
    if (layout.below) box.style.width = (aw - 20) + "px";
    placeDlg();
  }

  return {
    init: function (opts) {
      cv = document.getElementById("world"); ctx = cv.getContext("2d");
      imgs.idle = load("images/world/painter-witch-idle.png"); imgs.walk = load("images/world/painter-witch-walk.png");
      imgs.p = {}; WORLD.props.forEach(function (pr) { if (!imgs.p[pr.img]) imgs.p[pr.img] = load("images/world/props/" + pr.img + ".png"); });
      cv.width = WORLD.size[0]; cv.height = WORLD.size[1];
      onOpen = opts.onOpen; setMode(opts.mode || "day"); makeLabels();
      p.x = WORLD.start[0]; p.y = WORLD.start[1];
      fit(); window.addEventListener("resize", fit);
      // a click anywhere outside the text box closes it (YES/NO boxes count "outside" as NO)
      document.addEventListener("click", function (e) {
        if (!dlg || e.target.closest("#worldDialog .dlg-choices button")) return;
        if (!dlg.obj.open || !e.target.closest("#worldDialog")) { closeDlg(); dlg_justClosed = performance.now(); }
      }, true);
      cv.addEventListener("click", function (e) {
        if (!running || dlg || performance.now() - dlg_justClosed < 50) return;
        var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * WORLD.size[0], y = (e.clientY - r.top) / r.height * WORLD.size[1];
        pendingObj = null;
        // clicked an object? walk to its zone
        for (var i = 0; i < WORLD.objects.length; i++) {
          var o = WORLD.objects[i], z = o.zone;
          var area = [z[0] - 40, z[1] - 160, z[2] + 40, z[3] + 20];
          if (x >= area[0] && x <= area[2] && y >= area[1] && y <= area[3]) {
            if (near !== o) { var st = o.stand || [(z[0] + z[2]) / 2, (z[1] + z[3]) / 2]; teleport(st[0], st[1]); }
            faceTo(o); say(o); return;
          }
        }
        teleport(x, y);
      });
      document.getElementById("worldDialog").addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b || !dlg) return;
        e.stopPropagation(); choose(+b.dataset.c);
      });
      draw();
    },
    setMode: function (m) { if (m !== mode) setMode(m); },
    start: function () { if (running) return; running = true; last = performance.now(); keys = {}; requestAnimationFrame(step); },
    stop: function () { running = false; keys = {}; path = []; closeDlg(); },
    redraw: function () { if (ctx) draw(); },
    intro: intro,
    talking: function () { return !!dlg; },
    keydown: function (e, dir) {
      if (dlg && !dlg.obj.open) {
        // info-only text: any key closes it; arrow/WASD keys also start walking right away
        closeDlg();
        if (dir) keys[dir] = true;
        return true;
      }
      if (dlg) {
        var bs = document.querySelectorAll("#worldDialog .dlg-choices button");
        if (dir === "left" || dir === "right" || dir === "up" || dir === "down") { if (bs.length > 1) { dlg.choice = 1 - dlg.choice; markChoice(); if (window.sfx) sfx.move(); } return true; }
        if (e.key === "Enter" || e.key === " ") { choose(dlg.choice); return true; }
        if (e.key === "Escape") { closeDlg(); return true; }
        return true;
      }
      if (dir) { keys[dir] = true; return true; }
      if ((e.key === "Enter" || e.key === " ") && near) { say(near); return true; }
      return false;
    },
    keyup: function (dir) { if (dir) keys[dir] = false; }
  };
})();
