var Wc=Object.create;var Xs=Object.defineProperty;var Hc=Object.getOwnPropertyDescriptor;var Gc=Object.getOwnPropertyNames;var $c=Object.getPrototypeOf,Xc=Object.prototype.hasOwnProperty;var Qc=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var Qs=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var Yc=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Gc(e))!Xc.call(t,i)&&i!==n&&Xs(t,i,{get:()=>e[i],enumerable:!(r=Hc(e,i))||r.enumerable});return t};var Ys=(t,e,n)=>(n=t!=null?Wc($c(t)):{},Yc(e||!t||!t.__esModule?Xs(n,"default",{value:t,enumerable:!0}):n,t));var se,F=Qc(()=>{se={"index.html":`<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Persona \xB7 \u7F51\u9875\u63A5\u5165\u793A\u4F8B</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f8f8f6;display:grid;place-items:center;min-height:100svh;color:#202127;font:15px/1.5 system-ui,sans-serif}
main{display:grid;justify-items:center;width:min(92%,560px);padding:32px 0}canvas{width:min(84vw,54vh,420px);aspect-ratio:1}
h1{font-size:18px;margin:0}section{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
button{font:inherit;border-radius:32px;padding:9px 18px;color:inherit;background:white;border:1px solid #dfdfdd;cursor:pointer}
button[aria-pressed=true]{background:#242427;color:white;border-color:#242427}button:hover{border-color:#242427}
p{font-size:13px;color:#61646d;margin:16px 0 0}
#fabric{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px;margin:0 0 22px}#fabric[hidden]{display:none}
#fabric label{display:flex;align-items:center;gap:8px;font-size:14px}#fabric input{width:min(27vw,142px);accent-color:#242427}output{width:38px;font-variant-numeric:tabular-nums}
</style>
<main>
  <h1></h1><canvas role="img"></canvas>
  <div id="fabric" hidden><button id="compare">\u5207\u6362\u7EAF\u8272</button><label>\u7ED2\u957F<input type="range" min="0" max="100"><output></output></label></div>
  <section aria-label="\u5207\u6362\u52A8\u4F5C"></section><p role="status"></p>
  <section id="pngExport" aria-label="\u5BFC\u51FA\u5F53\u524D\u5E27" style="width:min(100%,280px)"></section>
</main>
<script>
var Persona = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // player.mjs
  var player_exports = {};
  __export(player_exports, {
    mountPersona: () => mountPersona
  });

  // catalog.mjs
  var motions = {
    look: "\\u89C2\\u5BDF",
    curious: "\\u597D\\u5947",
    doubt: "\\u6000\\u7591",
    puzzle: "\\u56F0\\u60D1",
    happy: "\\u5F00\\u5FC3",
    blink: "\\u7728\\u773C",
    wink: "\\u7728\\u5355\\u773C",
    nod: "\\u70B9\\u5934",
    shake: "\\u6447\\u5934",
    surprise: "\\u60CA\\u8BB6",
    jump: "\\u5F39\\u8DF3",
    spin: "\\u8F6C\\u5708",
    idle: "\\u5F85\\u673A",
    listen: "\\u503E\\u542C",
    think: "\\u601D\\u8003",
    work: "\\u5DE5\\u4F5C",
    talk: "\\u8BF4\\u8BDD"
  };

  // timeline.mjs
  var eyeRanges = {
    wide: [-1, 1.5],
    smile: [0, 1],
    squint: [0, 1],
    blink: [0, 1],
    ...Object.fromEntries(["L", "R"].flatMap((side) => Object.entries({
      tilt: [-90, 90],
      bend: [-0.9, 0.9],
      width: [0.35, 1.6],
      length: [0.15, 1.7],
      close: [0, 1],
      up: [-0.12, 0.12],
      out: [-0.08, 0.08]
    }).map(([name, limits]) => [name + side, limits])))
  };
  var ranges = {
    yaw: [-1080, 1080],
    pitch: [-90, 90],
    roll: [-360, 360],
    turn: [-1080, 1080],
    scale: [0.25, 1.18],
    stretch: [-0.32, 0.32],
    lift: [-150, 150],
    shift: [-150, 150],
    lookX: [-1, 1],
    lookY: [-1, 1],
    ...eyeRanges
  };
  var easing = {
    smooth: (t) => t * t * (3 - 2 * t),
    linear: (t) => t,
    in: (t) => t * t * t,
    out: (t) => 1 - (1 - t) ** 3,
    hold: (t) => t < 1 ? 0 : 1
  };
  var idPattern = /^user_[a-z0-9_]{1,48}$/;
  var poseKey = (key) => ({ yaw: "a", pitch: "b", roll: "c" })[key] ?? key;
  var factor = (key) => ["yaw", "pitch", "roll", "turn"].includes(key) ? Math.PI / 180 : key.startsWith("tilt") ? 1 / 90 : 1;
  function toPose(values) {
    return Object.fromEntries(Object.entries(values).map(([key, v]) => [poseKey(key), v * factor(key)]));
  }
  function check(test, message) {
    if (!test) throw Error(message);
  }
  function fields(object, allowed) {
    check(object && typeof object === "object" && !Array.isArray(object), "\\u9700\\u8981\\u4E00\\u4E2A\\u5BF9\\u8C61");
    for (const k of Object.keys(object)) check(allowed.includes(k), \`\\u4E0D\\u652F\\u6301\\u5C5E\\u6027 \${k}\`);
  }
  function identity(item) {
    check(typeof item.id === "string" && idPattern.test(item.id), "\\u81EA\\u5B9A\\u4E49 ID \\u9700\\u8981\\u4EE5 user_ \\u5F00\\u5934\\uFF0C\\u540E\\u9762\\u4F7F\\u7528\\u5C0F\\u5199\\u5B57\\u6BCD\\u3001\\u6570\\u5B57\\u6216\\u4E0B\\u5212\\u7EBF");
    check(typeof item.label === "string" && item.label.trim() && item.label.length <= 40, "\\u8BF7\\u586B\\u5199 1\\u201340 \\u5B57\\u7684\\u540D\\u79F0");
  }
  function checkValues(values, limits) {
    fields(values, Object.keys(limits));
    for (const [key, value] of Object.entries(values)) {
      const [low, high] = limits[key];
      check(Number.isFinite(value) && value >= low && value <= high, \`\${key} \\u9700\\u5728 \${low} \\u5230 \${high} \\u4E4B\\u95F4\`);
    }
  }
  function validateExpression(item) {
    fields(item, ["id", "label", "values"]);
    identity(item);
    checkValues(item.values, eyeRanges);
    check(Object.keys(item.values).length > 0, "\\u8BF7\\u81F3\\u5C11\\u586B\\u5199\\u4E00\\u9879\\u773C\\u775B\\u53C2\\u6570");
  }
  function validateMotion(item, expressions) {
    fields(item, ["id", "label", "durationMs", "loop", "keyframes", "clips"]);
    identity(item);
    const { durationMs, loop, keyframes = [], clips = [] } = item;
    check(Number.isInteger(durationMs) && durationMs >= 100 && durationMs <= 6e4, "\\u52A8\\u4F5C\\u65F6\\u957F\\u9700\\u4E3A 100\\u201360000 ms");
    check(typeof loop === "boolean", "\\u9700\\u8981\\u6307\\u5B9A\\u662F\\u5426\\u5FAA\\u73AF");
    check(Array.isArray(keyframes) && keyframes.length <= 256 && Array.isArray(clips) && clips.length <= 32, "\\u6700\\u591A\\u5141\\u8BB8 256 \\u5E27\\u548C 32 \\u6BB5\\u52A8\\u4F5C");
    check(keyframes.length || clips.length, "\\u9700\\u8981\\u5173\\u952E\\u5E27\\u6216\\u52A8\\u4F5C\\u7247\\u6BB5");
    let prev = -1;
    for (const frame of keyframes) {
      fields(frame, ["atMs", "ease", "values", "expression"]);
      check(Number.isInteger(frame.atMs) && frame.atMs > prev && frame.atMs <= durationMs, "\\u5173\\u952E\\u5E27\\u65F6\\u95F4\\u9700\\u9012\\u589E\\u4E14\\u5728\\u52A8\\u4F5C\\u65F6\\u957F\\u5185");
      prev = frame.atMs;
      check(frame.ease === void 0 || typeof frame.ease === "string" && Object.hasOwn(easing, frame.ease), "\\u4E0D\\u652F\\u6301\\u8BE5\\u7F13\\u52A8\\u66F2\\u7EBF");
      checkValues(frame.values ?? {}, ranges);
      if (frame.expression !== void 0) check(typeof frame.expression === "string" && Object.hasOwn(expressions, frame.expression), \`\\u627E\\u4E0D\\u5230\\u8868\\u60C5 \${frame.expression}\`);
      check(frame.expression || Object.keys(frame.values ?? {}).length, "\\u5173\\u952E\\u5E27\\u9700\\u8981\\u8868\\u60C5\\u6216\\u53C2\\u6570");
    }
    let end = 0;
    for (const clip of clips) {
      fields(clip, ["motion", "atMs", "durationMs"]);
      check(typeof clip.motion === "string" && Object.hasOwn(motions, clip.motion), "\\u7247\\u6BB5\\u53EA\\u80FD\\u5F15\\u7528\\u5185\\u7F6E\\u52A8\\u4F5C");
      check(Number.isInteger(clip.atMs) && Number.isInteger(clip.durationMs) && clip.durationMs >= 100 && clip.atMs >= end && clip.atMs + clip.durationMs <= durationMs, "\\u7247\\u6BB5\\u9700\\u6309\\u65F6\\u95F4\\u6392\\u5217\\u3001\\u4E92\\u4E0D\\u91CD\\u53E0\\u4E14\\u5728\\u52A8\\u4F5C\\u65F6\\u957F\\u5185");
      end = clip.atMs + clip.durationMs;
    }
  }
  function compile(item, expressions, library, neutral) {
    validateMotion(item, expressions);
    const tracks = /* @__PURE__ */ new Map();
    const clean = Object.fromEntries(Object.keys(eyeRanges).map((k) => [poseKey(k), neutral[poseKey(k)]]));
    for (const { atMs, ease = "smooth", expression, values = {} } of item.keyframes ?? []) {
      const point = expression ? { ...clean, ...expressions[expression], ...toPose(values) } : toPose(values);
      for (const [key, v] of Object.entries(point)) {
        if (!tracks.has(key)) tracks.set(key, []);
        tracks.get(key).push({ atMs, v, ease: easing[ease] });
      }
    }
    return [item.durationMs, (p, time) => {
      const clip = item.clips?.find((c) => time >= c.atMs && time < c.atMs + c.durationMs);
      if (clip) {
        const [duration, sample] = library[clip.motion];
        const local = time - clip.atMs, base = { ...p };
        sample(p, local / clip.durationMs * duration);
        const weight = easing.smooth(Math.min(1, Math.min(local, clip.durationMs - local) / Math.min(100, clip.durationMs * 0.12)));
        for (const k of Object.keys(base)) {
          let diff = p[k] - base[k];
          if (k === "a") diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          p[k] = base[k] + diff * weight;
        }
      }
      const clipBlink = p.blink;
      p.turn = 0;
      for (const [key, track] of tracks) {
        let start = 0, from = p[key], to = p[key], end = item.durationMs, curve = easing.smooth;
        for (const point of track) {
          if (point.atMs > time) {
            end = point.atMs;
            to = point.v;
            curve = point.ease;
            break;
          }
          start = point.atMs;
          from = point.v;
        }
        p[key] = start === end ? from : from + (to - from) * curve((time - start) / (end - start));
      }
      p.a += p.turn;
      p.blink = Math.max(clipBlink, p.blink);
      delete p.turn;
    }];
  }

  // persona:engine
  function createRig(canvas, controls, renderSize) {
    const ctx = canvas.getContext("2d"), appearance = () => controls, ink = controls.color, opacity = controls.opacity ?? 100;
    const [yaw, pitch, roll] = [controls.yaw, controls.pitch, controls.roll].map((n) => n * Math.PI / 180);
    let shape, lastPose;
    const { min, max, abs, sqrt, sin, cos, PI } = Math;
    const M = 768, mid = M / 2, scale = mid - 3;
    function distances(mask, seed) {
      const d = new Float32Array(M * M), line = new Float64Array(M), cut = new Float64Array(M + 1), idx = new Int32Array(M);
      for (let i = 0; i < d.length; i++) d[i] = mask[i] === seed ? 0 : 1e8;
      for (const step of [1, M]) for (let row = 0; row < M; row++) {
        const base = step === 1 ? row * M : row;
        for (let i = 0; i < M; i++) line[i] = d[base + i * step];
        let k = 0;
        idx[0] = 0;
        cut[0] = -Infinity;
        cut[1] = Infinity;
        for (let i = 1; i < M; i++) {
          let s;
          while (true) {
            const j = idx[k];
            s = (line[i] - line[j] + i * i - j * j) / (2 * (i - j));
            if (s > cut[k]) break;
            k--;
          }
          idx[++k] = i;
          cut[k] = s;
          cut[k + 1] = Infinity;
        }
        k = 0;
        for (let i = 0; i < M; i++) {
          while (cut[k + 1] < i) k++;
          const j = idx[k];
          d[base + i * step] = line[j] + (i - j) ** 2;
        }
      }
      return d;
    }
    function membrane(field) {
      let prev;
      for (let n = 48; n <= M; n *= 2) {
        const u = new Float32Array(n * n), cells = new Int32Array(n * n), stride = M / n;
        let count = 0;
        for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) {
          const k = y * n + x;
          if (field[(y * stride + (stride >> 1)) * M + x * stride + (stride >> 1)] >= 0) continue;
          cells[count++] = k;
          if (prev) {
            const i = (y >> 1) * (n / 2) + (x >> 1), j = i + (x % 2 ? 1 : -1), off = (y % 2 ? 1 : -1) * n / 2;
            u[k] = (9 * prev[i] + 3 * prev[j] + 3 * prev[i + off] + prev[j + off]) / 16;
          }
        }
        const source = (stride / scale) ** 2, omega = n === 48 ? 1.85 : 1.68;
        for (let pass = 0; pass < (n === 48 ? 95 : n === M ? 6 : 20); pass++) {
          for (let i = 0; i < count; i++) {
            const k = cells[i];
            u[k] += omega * ((u[k - 1] + u[k + 1] + u[k - n] + u[k + n]) * 0.25 + source - u[k]);
          }
        }
        prev = u;
      }
      let peak = 0;
      const bounds = new Float32Array(257);
      for (let i = 0; i < prev.length; i++) {
        const u = prev[i] = max(0, min(prev[i], -2.4 * field[i]));
        if (!u) continue;
        peak = max(peak, u);
        const bin = min(256, Math.ceil(u * 128));
        bounds[bin] = max(bounds[bin], ((i % M + 0.5 - mid) ** 2 + (mid - (i / M | 0) - 0.5) ** 2) / scale ** 2);
      }
      return { pressure: prev, peak: sqrt(peak), bounds };
    }
    function build(img) {
      const temp = document.createElement("canvas");
      temp.width = temp.height = M;
      const g = temp.getContext("2d", { willReadFrequently: true });
      const ratio = M / max(img.width, img.height), w = img.width * ratio, h = img.height * ratio;
      g.drawImage(img, 0, 0, w, h);
      const alpha = g.getImageData(0, 0, M, M).data;
      let x0 = M, y0 = M, x1 = -1, y1 = -1, peak = 0;
      for (let i = 3; i < alpha.length; i += 4) peak = max(peak, alpha[i]);
      if (!peak) throw Error("\\u6CA1\\u6709\\u627E\\u5230\\u53EF\\u89C1\\u56FE\\u5F62\\uFF0C\\u8BF7\\u68C0\\u67E5\\u586B\\u5145\\u548C\\u5916\\u90E8\\u8D44\\u6E90\\u3002");
      for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) if (alpha[(j * M + i) * 4 + 3] >= peak * 0.5) {
        x0 = min(x0, i);
        x1 = max(x1, i);
        y0 = min(y0, j);
        y1 = max(y1, j);
      }
      const k = 2 * scale / max(x1 - x0 + 1, y1 - y0 + 1);
      g.clearRect(0, 0, M, M);
      g.drawImage(img, mid - k * (x0 + x1 + 1) / 2, mid - k * (y0 + y1 + 1) / 2, w * k, h * k);
      const px = g.getImageData(0, 0, M, M).data, mask = new Uint8Array(M * M);
      let radius2 = 0;
      for (let i = 0; i < mask.length; i++) if (px[i * 4 + 3] >= peak * 0.5) {
        mask[i] = 1;
        radius2 = max(radius2, (i % M - mid) ** 2 + (mid - (i / M | 0)) ** 2);
      }
      if (!radius2) throw Error("\\u8F6E\\u5ED3\\u592A\\u5C0F\\uFF0C\\u8BF7\\u653E\\u5927\\u4E3B\\u4F53\\u518D\\u8BD5\\u3002");
      const field = distances(mask, 1), inside = distances(mask, 0);
      let best = -Infinity, cx = 0, cy = 0, room = 0;
      for (let i = 0; i < field.length; i++) {
        field[i] = (mask[i] ? 0.5 - sqrt(inside[i]) : sqrt(field[i]) - 0.5) / scale;
        if (!mask[i]) continue;
        const x = (i % M + 0.5 - mid) / scale, y = (mid - (i / M | 0) - 0.5) / scale;
        const score = -field[i] - 0.38 * (x * x + (y - 0.055) ** 2);
        if (score > best) {
          best = score;
          cx = x;
          cy = y;
          room = -field[i];
        }
      }
      return { field, cx, cy, room, radius: sqrt(radius2) / scale, ...membrane(field) };
    }
    async function decodeShape(text, current) {
      const doc = new DOMParser().parseFromString(text, "image/svg+xml"), svg = doc.documentElement;
      if (svg.localName !== "svg" || doc.querySelector("parsererror")) throw Error("\\u65E0\\u6CD5\\u8BFB\\u53D6 SVG\\uFF0C\\u8BF7\\u68C0\\u67E5\\u6587\\u4EF6\\u683C\\u5F0F\\u3002");
      svg.querySelectorAll("script,foreignObject,animate,animateTransform,animateMotion,set").forEach((el) => el.remove());
      const vb = (svg.getAttribute("viewBox") || "").trim().split(/[\\s,]+/).map(Number);
      const length = (key) => {
        const v = svg.getAttribute(key) || "";
        return v.includes("%") ? 0 : parseFloat(v);
      };
      const w = length("width") || vb[2] || 300, h = length("height") || vb[3] || 150;
      if (!(w > 0 && h > 0)) throw Error("\\u8BF7\\u68C0\\u67E5 SVG \\u7684\\u5BBD\\u9AD8\\u3002");
      if (!svg.hasAttribute("viewBox")) svg.setAttribute("viewBox", \`0 0 \${w} \${h}\`);
      svg.setAttribute("width", 1536 * w / max(w, h));
      svg.setAttribute("height", 1536 * h / max(w, h));
      if (!svg.getAttribute("xmlns")) svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const img = new Image(), url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
      try {
        img.src = url;
        await img.decode();
        return current() ? build(img) : null;
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    function sdf(field, x, y) {
      const u = mid - 0.5 + x * scale, v = mid - 0.5 - y * scale, i = u | 0, j = v | 0, s = u - i, t = v - j, k = j * M + i;
      return (field[k] * (1 - s) + field[k + 1] * s) * (1 - t) + (field[k + M] * (1 - s) + field[k + M + 1] * s) * t;
    }
    const layer = document.createElement("canvas"), surface = layer.getContext("2d");
    function seedPile({ field, pressure }, [H, L, bulge]) {
      let state = 12473;
      function random() {
        state = Math.imul(state, 1664525) + 1013904223 >>> 0;
        return state / 4294967296;
      }
      let roots = new Float32Array(12 * 18e4);
      let count = 0;
      function fiber(x, y, z, nx, ny, nz) {
        const k = 12 * count++;
        if (k === roots.length) {
          const larger = new Float32Array(roots.length * 2);
          larger.set(roots);
          roots = larger;
        }
        const u = 14 * x + sin(11 * y + 3 * z), v = 13 * y + sin(14 * z - 9 * x), w = 15 * z + sin(12 * x + 7 * y);
        const twist = sin(v + 2.5 * sin(u)) + sin(w * 1.9 - u * 1.3) * 0.52 + sin(u * 3.75 + v * 2.1) * 0.35;
        const r = random() * 2 * PI, spread = 0.13 + 0.51 * random();
        let dx = 0.5 * twist + 0.23 * sin(4 * y + z) + cos(r) * spread;
        let dy = -0.73 + 0.4 * cos(u - 2 * sin(w)) + 0.22 * sin(v * 3 - w) + sin(r) * spread;
        let dz = 0.43 * cos(v + u * 1.4) + 0.27 * sin(w * 3 + v * 3) + 0.72 * (random() - 0.5);
        const proj = dx * nx + dy * ny + dz * nz;
        dx -= proj * nx;
        dy -= proj * ny;
        dz -= proj * nz;
        roots[k] = x;
        roots[k + 1] = y;
        roots[k + 2] = z;
        roots[k + 3] = nx;
        roots[k + 4] = ny;
        roots[k + 5] = nz;
        roots[k + 6] = dx;
        roots[k + 7] = dy;
        roots[k + 8] = dz;
        roots[k + 9] = 0.54 + random() * 0.52 + random() ** 15 * 0.52 + 0.09 * twist;
        roots[k + 10] = 0.55 * random() + 0.45 * random();
        roots[k + 11] = 0.5 * sin(u * 2.1 + v - w) + 0.31 * cos(v * 4.8 + w * 3.7) + 0.19 * sin(w * 8.4 + u * 7.2);
      }
      const density = 16500, unit = 1 / scale, epsilon = unit * 3;
      function height(x, y) {
        const rim = max(0, sdf(field, x, y) + L);
        return H - L + sqrt(max(0, L * L + bulge * sdf(pressure, x, y) - rim * rim));
      }
      for (let j = 3; j < M - 3; j += 2) for (let i = 3; i < M - 3; i += 2) {
        const x = (i + 1 - mid) * unit, y = (mid - j - 1) * unit, d = sdf(field, x, y);
        if (d > 1.5 * unit) continue;
        const x0 = max(-1, x - epsilon), x1 = min(1, x + epsilon), y0 = max(-1, y - epsilon), y1 = min(1, y + epsilon);
        const dx = (height(x0, y) - height(x1, y)) / (x1 - x0), dy = (height(x, y0) - height(x, y1)) / (y1 - y0);
        const slope = sqrt(1 + dx * dx + dy * dy);
        const weight = 2 * density * (2 * unit) ** 2 * slope;
        for (let n = random(); n < weight; n++) {
          const u = x + unit * (2 * random() - 1), v = y + unit * (2 * random() - 1);
          if (abs(u) > 1 || abs(v) > 1 || sdf(field, u, v) > 0) continue;
          const sign = random() < 0.5 ? -1 : 1;
          fiber(u, v, sign * height(u, v), dx / slope, dy / slope, sign / slope);
        }
        if (abs(d) < unit) {
          const gx = sdf(field, x1, y) - sdf(field, x0, y), gy = sdf(field, x, y1) - sdf(field, x, y0);
          const len = Math.hypot(gx, gy) || 1, nx = gx / len, ny = gy / len;
          const reach = H - L + sqrt(18e-4 * bulge + 1e-3 * L);
          for (let n = random(); n < 4 * unit * reach * density; n++) {
            const t = unit * (2 * random() - 1);
            fiber(x - nx * d + ny * t, y - ny * d - nx * t, (2 * random() - 1) * reach, nx, ny, 0);
          }
        }
      }
      return roots.subarray(0, count * 12);
    }
    function eyeGap(x, y, z, eyes, cx, cy, spacing) {
      if (z < 0) return 4;
      const eye = eyes[x > cx ? 1 : 0], axis = eye.axis;
      const ex = abs(x - cx) - spacing - axis[2], ey = y - cy - axis[3];
      const along = abs(ex * axis[0] + ey * axis[1]), across = ey * axis[0] - ex * axis[1];
      if (abs(eye.bend) > 1e-4) {
        const bend = abs(eye.bend), v = across * Math.sign(eye.bend);
        const radius = (eye.h ** 2 + bend ** 2) / (2 * bend), height = v + radius - bend * 0.5;
        return (along * (radius - bend) < height * eye.h ? abs(Math.hypot(along, height) - radius) : Math.hypot(along - eye.h, v + bend * 0.5)) - eye.r;
      }
      return sqrt(max(0, along - eye.h) ** 2 + across * across) - eye.r;
    }
    let cpuFur;
    function drawPileCPU(p, depth, profile, N, unit, pose, eyes, faceX, faceY, spacing, len, r, g, b) {
      const key = profile.join(",");
      if (cpuFur?.key !== key || cpuFur.owner !== shape) cpuFur = { key, owner: shape, roots: seedPile(shape, profile) };
      const roots = cpuFur.roots, A = cos(pose.a), B = sin(pose.a), C = cos(pose.b), D = sin(pose.b), E = cos(pose.c), F = sin(pose.c);
      const sy = 1 + pose.stretch, sxz = 1 / sqrt(sy), px = N / 900, f = sqrt(24) / unit;
      const matrix = [E * A, E * B * -D + F * C, E * B * C + F * D, -F * A, F * B * D + E * C, -F * B * C + E * D, -B, -A * D, A * C];
      function project(k, x, y, z) {
        return matrix[k] * x + matrix[k + 1] * y + matrix[k + 2] * z;
      }
      for (let i = 0; i < roots.length; i += 12) {
        const x = roots[i], y = roots[i + 1], z = roots[i + 2], nx = roots[i + 3], ny = roots[i + 4], nz = roots[i + 5];
        const facing = project(6, nx, ny, nz);
        if (facing < -0.28) continue;
        const gap = eyeGap(x, y, z, eyes, faceX, faceY, spacing);
        if (gap <= 0) continue;
        const guard = min(1, gap / (0.023 + len * 1.17)), size = len * roots[i + 9] * guard;
        const dx = (nx + roots[i + 6] * 0.73) * size * sxz, dy = (ny + roots[i + 7] * 0.73) * size * sy, dz = (nz + roots[i + 8] * 0.73) * size * sxz;
        const X = project(0, x * sxz, y * sy, z * sxz), Y = project(3, x * sxz, y * sy, z * sxz), Z = project(6, x * sxz, y * sy, z * sxz);
        const z1 = Z + project(6, dx, dy, dz), m = f / (5 - Z), m1 = f / (5 - z1);
        const u = (X + project(0, dx, dy, dz)) * m1 - X * m, v = Y * m - (Y + project(3, dx, dy, dz)) * m1;
        const x0 = N / 2 + px * pose.shift + X * m, y0 = N / 2 - px * pose.lift - Y * m;
        const light = min(1, max(0, 0.41 - 0.36 * project(0, nx, ny, nz) + 0.46 * project(3, nx, ny, nz) + 0.26 * facing));
        const shine = 0.03 + 0.16 * light * light + 0.14 * (1 - facing) ** 2;
        const shade = 0.64 + 0.31 * light + 0.45 * (roots[i + 10] - 0.5) + 0.095 * roots[i + 11];
        const steps = max(1, Math.ceil(max(abs(u), abs(v))));
        for (let j = 0; j <= steps; j++) {
          const t = j / steps, ix = Math.floor(x0 + u * t), iy = Math.floor(y0 + v * t);
          if (ix < 0 || iy < 0 || ix >= N || iy >= N) continue;
          const front = Z + (z1 - Z) * t, strength = shade + 0.18 * t;
          const count = t < 0.68 ? 3 : 1;
          for (let s = 0; s < count; s++) {
            const horizontal = abs(u) <= abs(v);
            if (s && horizontal && (ix === 0 || ix === N - 1)) continue;
            const k = iy * N + ix + (s === 0 ? 0 : (s === 1 ? -1 : 1) * (horizontal ? 1 : N));
            if (k < 0 || k >= depth.length || front < depth[k]) continue;
            const i4 = k * 4, alpha = s === 0 ? 0.94 - 0.42 * t * t : 0.44, remain = (1 - alpha) * p[i4 + 3] / 255, total = alpha + remain;
            const base = strength * (1 - shine) * alpha, tip = strength * shine * alpha * 245;
            p[i4] = (p[i4] * remain + r * base + tip) / total;
            p[i4 + 1] = (p[i4 + 1] * remain + g * base + tip) / total;
            p[i4 + 2] = (p[i4 + 2] * remain + b * base + tip) / total;
            p[i4 + 3] = total * 255;
            if (t > 0.95) depth[k] = front;
          }
        }
      }
    }
    const faceGLSL = \`
 uniform mat3 inversePose;
 uniform vec4 camera,body,face,axisL,axisR;
 uniform vec3 ink,eyeL,eyeR;
 uniform float pile;
 float eyeDistance(vec3 q){
  if(q.z<0.)return 4.;
  bool right=q.x>face.x;
  vec3 eye=right?eyeR:eyeL;
  vec4 axis=right?axisR:axisL;
  vec2 local=vec2(abs(q.x-face.x)-face.z-axis.z,q.y-face.y-axis.w);
  float u=abs(dot(local,axis.xy)),v=dot(local,vec2(-axis.y,axis.x));
  float dist=length(vec2(max(u-eye.y,0.),v));
  if(abs(eye.z)>.0001){
   v*=sign(eye.z);eye.z=abs(eye.z);
   float radius=(eye.y*eye.y+eye.z*eye.z)/(2.*eye.z);
   float h=v+radius-.5*eye.z;
   dist=u*(radius-eye.z)<h*eye.y?abs(length(vec2(u,h))-radius):length(vec2(u-eye.y,v+.5*eye.z));
  }
  return dist-eye.x;
 }
 vec3 fiberColor(vec3 n,vec3 view,float root,float variance){
  float light=smoothstep(-.74,1.,dot(n,vec3(-.56,.72,.41)));
  float rim=pow(1.-clamp(dot(n,view),0.,1.),2.5);
  vec3 base=ink*mix(vec3(.80,.50,.54),vec3(1.09,1.25,1.18),light);
  float sheen=(.025+.16*light*light+.35*rim)*(.48+.52*root);
  return mix(base,vec3(1.,.93,.83),sheen)*(.75+.32*root+variance);
 }\`;
    function pilePass(gl, link, uniforms) {
      const program = link(\`precision highp float;
  \${faceGLSL}
  layout(location=0) in vec3 anchor;
  layout(location=1) in vec3 normal;
  layout(location=2) in vec3 groom;
  layout(location=3) in vec3 variation;
  uniform float viewport;
  out vec3 tint;
  out vec2 strand;
  void main(){
   mat3 model=inverse(inversePose);
   vec3 base=model*anchor;
   vec3 view=normalize(vec3(0.,0.,5.)-base);
   vec3 n=normalize(transpose(inversePose)*normal);
   float eye=eyeDistance(anchor);
   if(dot(view,n)<-.38 || eye<-.002){gl_Position=vec4(-3.,0.,0.,1.);return;}
   float t=float(gl_VertexID/2)/3.;
   float side=gl_VertexID%2==0?-1.:1.;
   float guard=smoothstep(.002,.023+pile*1.05,eye);
   float len=pile*variation.x*guard;
   vec3 tuft=normalize(normal+groom*.74);
   vec3 curl=cross(normal,groom)*(.18*variation.z+.26*(variation.y-.5));
   vec3 bend=groom*.42+curl;
   vec3 q=base+model*(len*t*(tuft+bend*(t-.52)));
   vec3 tangent=model*(tuft+bend*(2.*t-.52));
   float depth=5.-q.z;
   vec2 direction=tangent.xy+tangent.z*q.xy/depth;
   vec2 across=vec2(-direction.y,direction.x)/max(.0001,length(direction));
   float magnification=camera.w/(depth*camera.z);
   float width=max(1.,magnification*.00385)*(.95+.32*variation.y)*(1.-.79*t);
   vec2 screen=camera.xy+q.xy*magnification+side*width*across;
   gl_Position=vec4(2.*screen/viewport-1.,-q.z/3.,1.);
   strand=vec2(side,t);
   vec3 fil=normalize(n+.22*model*groom);
   tint=fiberColor(fil,view,t,(variation.y-.5)*.47+variation.z*.104)*(.87+.13*guard);
  }\`, \`precision highp float;
   in vec3 tint;
   in vec2 strand;
   out vec4 pixel;
   void main(){
    float opacity=(1.-smoothstep(.38,1.,abs(strand.x)))*(1.-smoothstep(.72,1.,strand.y));
    if(opacity<.04)discard;
    pixel=vec4(tint,opacity*.9);
   }\`);
      const apply = uniforms(program), viewport = gl.getUniformLocation(program, "viewport");
      const vao = gl.createVertexArray(), data = gl.createBuffer();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, data);
      for (let i = 0; i < 4; i++) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 48, 12 * i);
        gl.vertexAttribDivisor(i, 1);
      }
      gl.bindVertexArray(null);
      let source, profile, count;
      return (width, matrix, camera, body, face, color, eyes, length) => {
        const key = body.join(",");
        if (source !== shape || profile !== key) {
          const roots = seedPile(shape, body);
          gl.bindBuffer(gl.ARRAY_BUFFER, data);
          gl.bufferData(gl.ARRAY_BUFFER, roots, gl.STATIC_DRAW);
          count = roots.length / 12;
          source = shape;
          profile = key;
        }
        apply(matrix, camera, body, face, color, eyes, length);
        gl.uniform1f(viewport, width);
        gl.bindVertexArray(vao);
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 6, count);
        gl.depthMask(true);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 4, 4, count);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(null);
      };
    }
    function createGPU() {
      const buffer = document.createElement("canvas"), gl = buffer.getContext("webgl2", { antialias: false, depth: true });
      if (!gl) return null;
      function link(vert, frag) {
        const program2 = gl.createProgram();
        for (const [type, body] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
          const s = gl.createShader(type);
          gl.shaderSource(s, "#version 300 es\\n" + body);
          gl.compileShader(s);
          if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
          gl.attachShader(program2, s);
          gl.deleteShader(s);
        }
        gl.linkProgram(program2);
        if (!gl.getProgramParameter(program2, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program2));
        return program2;
      }
      const program = link(\`void main(){
  vec2 corner=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(corner*2.-1.,0.,1.);
 }\`, \`precision highp float;
 uniform highp sampler2D fields;
 \${faceGLSL}
 out vec4 pixel;
 vec2 readField(vec2 p){return textureLod(fields,.5+p*vec2(\${scale / M},-\${scale / M}),0.).rg;}
 void main(){
  pixel=vec4(0.);
  gl_FragDepth=1.;
  float unit=camera.z;
  vec3 origin=inversePose*vec3(0.,0.,5.);
  vec3 dir=inversePose*vec3((gl_FragCoord.xy-camera.xy)*unit,-camera.w);
  vec3 inv=1./mix(dir,vec3(1e-8),lessThan(abs(dir),vec3(1e-8)));
  vec3 center=-origin*inv, extent=abs(inv)*vec3(1.,1.,body.w);
  vec3 lo=center-extent,hi=center+extent;
  float t=max(lo.x,max(lo.y,lo.z)),last=min(hi.x,min(hi.y,hi.z));
  float dt=.86/length(dir),lateral=length(dir.xy);
  for(int i=0;i<160;i++){
   if(t>last)return;
   vec3 q=origin+t*dir;
   vec2 field=readField(q.xy);
   if(field.r>.00065){t+=max(unit*.48,field.r)*dt;continue;}
   float m=max(0.,field.r+body.y),n=max(0.,abs(q.z)-body.x+body.y);
   float gap=m*m+n*n-body.y*body.y-body.z*field.g;
   if(gap>.00045*(m+n+body.y+.001)){
    float rate=2.*n*abs(dir.z)+(2.*m+2.6*body.z)*lateral;
    t+=max(unit*.48*dt,gap/max(rate,.00001));continue;
   }
   float eye=eyeDistance(q),white=clamp(.5-eye/unit,0.,1.);
   if(pile<=0.){pixel=vec4(mix(ink,vec3(1.),white),1.);return;}
   gl_FragDepth=.5-(5.-t*camera.w)/6.;
   vec2 du=vec2(.004,0.);
   vec2 grad=vec2(max(m,.0001),-.5*body.z);
   vec3 normal=vec3(dot(grad,readField(q.xy+du)-readField(q.xy-du)),
     dot(grad,readField(q.xy+du.yx)-readField(q.xy-du.yx)),.008*sign(q.z)*max(n,.0001));
   vec3 surfaceNormal=normalize(transpose(inversePose)*normal);
   vec3 view=normalize(-inverse(inversePose)*dir);
   vec3 under=fiberColor(surfaceNormal,view,.26,0.)*(.87+.13*smoothstep(0.,.045,eye));
   vec3 felt=mix(vec3(.93,.84,.79),vec3(1.,.993,.965),smoothstep(0.,.014,-eye));
   pixel=vec4(mix(under,felt,white),1.);return;
  }
 }\`);
      function uniforms(prog) {
        const loc = Object.fromEntries(["inversePose", "camera", "body", "face", "ink", "eyeL", "eyeR", "axisL", "axisR", "pile"].map((n) => [n, gl.getUniformLocation(prog, n)]));
        return (matrix, camera, body, face, color, eyes, length) => {
          gl.useProgram(prog);
          gl.uniform1f(loc.pile, length);
          gl.uniformMatrix3fv(loc.inversePose, false, matrix);
          gl.uniform4fv(loc.camera, camera);
          gl.uniform4fv(loc.body, body);
          gl.uniform4fv(loc.face, face);
          gl.uniform3fv(loc.ink, color);
          eyes.forEach(({ r, h, bend, axis }, i) => {
            gl.uniform3f(i ? loc.eyeR : loc.eyeL, r, h, bend);
            gl.uniform4fv(i ? loc.axisR : loc.axisL, axis);
          });
        };
      }
      const apply = uniforms(program);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const param of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, param, gl.LINEAR);
      let cached, fur;
      buffer.onwebglcontextlost = () => {
        gpu = null;
        render(lastPose || rest());
      };
      function paint(width, matrix, camera, body, face, color, eyes, length) {
        if (cached !== shape) {
          const data = new Float32Array(2 * M * M);
          for (let i = 0; i < M * M; i++) {
            data[2 * i] = shape.field[i];
            data[2 * i + 1] = shape.pressure[i];
          }
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, M, M, 0, gl.RG, gl.FLOAT, data);
          cached = shape;
        }
        if (buffer.width !== width) buffer.width = buffer.height = width;
        gl.viewport(0, 0, width, width);
        if (length) {
          gl.enable(gl.DEPTH_TEST);
          gl.depthFunc(gl.LEQUAL);
          gl.clear(gl.DEPTH_BUFFER_BIT);
        } else gl.disable(gl.DEPTH_TEST);
        apply(matrix, camera, body, face, color, eyes, length);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (length) {
          fur ??= pilePass(gl, link, uniforms);
          fur(width, matrix, camera, body, face, color, eyes, length);
        }
        return buffer;
      }
      paint.dispose = () => {
        buffer.onwebglcontextlost = null;
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
      return paint;
    }
    let gpu;
    try {
      gpu = createGPU();
    } catch (e) {
      console.warn(e);
    }
    async function exportPNG(size = 1024) {
      if (!shape || !lastPose) throw Error("\\u8BF7\\u7B49\\u89D2\\u8272\\u52A0\\u8F7D\\u5B8C\\u6210\\u518D\\u5BFC\\u51FA");
      if (!Number.isInteger(size) || size < 1 || size > 2048) throw Error("PNG \\u8FB9\\u957F\\u5E94\\u4E3A 1\\u20132048 \\u7684\\u6574\\u6570");
      const image = document.createElement("canvas");
      const target = image.getContext("2d");
      if (!target) throw Error("\\u65E0\\u6CD5\\u521B\\u5EFA\\u5BFC\\u51FA\\u753B\\u5E03");
      render(lastPose, target, size);
      return new Promise((resolve, reject) => image.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(Error("PNG \\u7F16\\u7801\\u5931\\u8D25\\uFF0C\\u8BF7\\u5C1D\\u8BD5\\u8F83\\u5C0F\\u5C3A\\u5BF8"));
      }, "image/png"));
    }
    function render(pose, output = ctx, width = max(1, Math.round(canvas.getBoundingClientRect().width * devicePixelRatio)), svgMask = false) {
      if (!shape) return;
      const { a, b, c, blink, lift, stretch, lookX, lookY, wink, wide, smile, squint } = pose;
      const dest = output.canvas;
      if (dest.width !== width || dest.height !== width) dest.width = dest.height = width;
      const N = width, px = width / 900;
      const { field, cx, cy, room, radius, pressure, peak, bounds } = shape;
      const settings = appearance(), H = settings.depth / 100, L = min(H, 0.35) * settings.bevel / 100;
      const puff = settings.puff / 100, bulge = puff * (puff + 2 * L / max(0.01, peak));
      const halfZ = max(1e-5, H + puff * peak);
      const base = min(1.12, room * 1.46), size = settings.eyeSize / 100, face = base * size;
      const halfSpacing = base * 0.302 * (0.45 + 0.55 * size), eyeR = 0.164 * face * (1 + 0.14 * wide), eyeH = 0.19 * face * (1 + 0.22 * wide);
      const travel = min(0.17 * base, max(0, room - Math.hypot(halfSpacing, eyeH) - eyeR));
      const faceX = cx + travel * lookX, faceY = cy + travel * lookY;
      const eyelids = ["L", "R"].map((side, i) => {
        const closed = max(blink, i ? wink : 0, pose["close" + side]), tilt = pose["tilt" + side], joy = smile * pose["joy" + side];
        const angle = (tilt + joy + squint) * PI / 2;
        const r = eyeR * pose["width" + side] * (1 - 0.53 * closed) * max(0.18, 1 - 0.5 * joy - 0.39 * squint - 0.35 * min(1, abs(tilt)));
        const reach = halfSpacing * 0.92 - r;
        const h = min(eyeH * pose["length" + side] * (1 - closed) * (1 - 0.16 * squint - 0.1 * abs(tilt)), max(0, reach) / max(0.01, abs(sin(angle))));
        const bend = h * max(-0.95, min(0.95, 0.57 * joy + 0.12 * abs(tilt) + pose["bend" + side]));
        return { r, h, bend, axis: [sin(angle), cos(angle), pose["out" + side] * base, pose["up" + side] * base] };
      });
      const color = svgMask ? 0 : parseInt(ink.slice(1), 16), red = color >> 16, green = color >> 8 & 255, blue = color & 255;
      const A = cos(a), B = sin(a), C = cos(b), D = sin(b), E = cos(c), F = sin(c);
      let bound2 = radius * radius + H * H;
      for (let i = 1; i < bounds.length; i++) if (bounds[i]) bound2 = max(bound2, bounds[i] + (H - L + sqrt(L * L + bulge * i / 128)) ** 2);
      const pile = !svgMask && settings.material === "plush" ? 0.028 + 135e-5 * settings.furLength : 0;
      const d = 5, f = sqrt(d * d - 1), view = max(1.33, 1.04 * f * sqrt(bound2 / (d * d - bound2))) / pose.scale;
      const sy = 1 + stretch, sxz = sqrt(sy);
      output.clearRect(0, 0, width, width);
      output.globalAlpha = svgMask ? 1 : opacity / 100;
      if (gpu) {
        const res = Math.ceil(1.5 * width), k = res / 900;
        const matrix = [
          A * E * sxz,
          (C * F - D * B * E) / sy,
          (D * F + C * B * E) * sxz,
          -A * F * sxz,
          (C * E + D * B * F) / sy,
          (D * E - C * B * F) * sxz,
          -B * sxz,
          -D * A / sy,
          C * A * sxz
        ];
        const target = gpu(
          res,
          matrix,
          [(450 + pose.shift) * k, (450 + lift) * k, 2 * view / (720 * k), f],
          [H, L, bulge, halfZ],
          [faceX, faceY, halfSpacing, eyeR],
          [red / 255, green / 255, blue / 255],
          eyelids,
          pile
        );
        output.drawImage(target, 0, 0, width, width);
        return;
      }
      if (layer.width !== N) layer.width = layer.height = N;
      const frame = surface.createImageData(N, N), p = frame.data;
      const depth = pile ? new Float32Array(N * N).fill(-Infinity) : null;
      const unit = 2 * view / (720 * px), ox = -B * d * sxz, oy = -D * A * d / sy, oz = C * A * d * sxz;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const u = (i + 0.5 - N / 2 - pose.shift * px) * unit, v = (N / 2 + lift * px - j - 0.5) * unit;
        const ax = u * E - v * F, ay = u * F + v * E, az = B * ax - A * f;
        const dx = (A * ax + B * f) * sxz, dy = (C * ay - D * az) / sy, dz = (D * ay + C * az) * sxz;
        const tx = -ox / dx, ty = -oy / dy, tz = -oz / dz, rx = abs(1 / dx), ry = abs(1 / dy), rz = abs(halfZ / dz);
        let t = max(tx - rx, ty - ry, tz - rz);
        const end = min(tx + rx, ty + ry, tz + rz);
        if (t > end) continue;
        const dt = 0.86 / sqrt(dx * dx + dy * dy + dz * dz), lateral = sqrt(dx * dx + dy * dy);
        for (let step = 0; step < 160 && t <= end; step++) {
          const x = ox + t * dx, y = oy + t * dy, z = oz + t * dz;
          const edge = sdf(field, x, y);
          if (edge > 65e-5) {
            t += max(unit * 0.48, edge) * dt;
            continue;
          }
          const m = max(0, edge + L), n = max(0, abs(z) - H + L);
          const residual = m * m + n * n - L * L - bulge * sdf(pressure, x, y);
          if (residual > 45e-5 * (m + n + L + 1e-3)) {
            const rate = 2 * n * abs(dz) + (2 * m + 2.6 * bulge) * lateral;
            t += max(unit * 0.48 * dt, residual / max(rate, 1e-5));
            continue;
          }
          const white = max(0, min(1, 0.5 - eyeGap(x, y, z, eyelids, faceX, faceY, halfSpacing) / unit));
          if (depth) depth[j * N + i] = d - t * f;
          const k = (j * N + i) * 4;
          p[k] = red + (255 - red) * white;
          p[k + 1] = green + (255 - green) * white;
          p[k + 2] = blue + (255 - blue) * white;
          p[k + 3] = 255;
          break;
        }
      }
      if (depth) drawPileCPU(p, depth, [H, L, bulge], N, unit, pose, eyelids, faceX, faceY, halfSpacing, pile, red, green, blue);
      surface.putImageData(frame, 0, 0);
      output.drawImage(layer, 0, 0);
    }
    function ease(t, a, b) {
      const u = min(1, max(0, (t - a) / (b - a)));
      return u * u * (3 - 2 * u);
    }
    const pulse = (t, a, b, c) => ease(t, a, b) - ease(t, b, c);
    const hold = (t, a, b, c, d) => ease(t, a, b) - ease(t, c, d);
    const arc = (t, a, b) => t > a && t < b ? 4 * (t - a) * (b - t) / (b - a) ** 2 : 0;
    const closeAt = (t, peak) => pulse(t, peak - 95, peak, peak + 120);
    function rest(still = false) {
      return {
        a: still ? yaw : 0,
        b: still ? pitch : 0,
        c: still ? roll : 0,
        scale: 1,
        bendL: 0,
        bendR: 0,
        closeL: 0,
        closeR: 0,
        blink: 0,
        wink: 0,
        wide: 0,
        smile: 0,
        squint: 0,
        lookX: 0,
        lookY: 0,
        lift: 0,
        shift: 0,
        stretch: 0,
        tiltL: 0,
        tiltR: 0,
        widthL: 1,
        widthR: 1,
        lengthL: 1,
        lengthR: 1,
        upL: 0,
        upR: 0,
        outL: 0,
        outR: 0,
        joyL: 1,
        joyR: 1
      };
    }
    const library = {
      blink: [780, (p, t) => {
        p.blink = max(closeAt(t, 150), closeAt(t, 446));
        p.b -= p.blink * 0.065;
        p.c += 0.12 * pulse(t, 0, 420, 780);
      }],
      wink: [1080, (p, t) => {
        const lean = hold(t, 0, 260, 530, 960);
        p.c -= 0.29 * lean;
        p.a -= 0.16 * lean;
        p.wink = hold(t, 170, 277, 468, 625);
        p.lift = 20 * pulse(t, 55, 294, 590);
        p.wide = 0.45 * lean;
      }],
      look: [3130, (p, t) => {
        const l = hold(t, 125, 580, 1240, 1690), r = hold(t, 1700, 2120, 2690, 3130), mid2 = hold(t, 1240, 1690, 1700, 2120);
        p.a += -0.36 * l + 0.38 * r;
        p.b += 0.23 * l + 0.08 * r + 0.31 * mid2;
        p.c += 0.16 * l - 0.21 * r;
        p.lookX = -0.82 * hold(t, 0, 171, 1110, 1450) + 0.66 * hold(t, 1560, 1730, 2630, 2990);
        p.lookY = 0.45 * hold(t, 60, 270, 1100, 1330) - 0.28 * r + 0.17 * hold(t, 2300, 2420, 2670, 2830);
        p.blink = closeAt(t, 776);
        p.shift = -13 * l + 9 * r;
      }],
      doubt: [2400, (p, t) => {
        const lock = hold(t, 0, 285, 1810, 2400), lower = hold(t, 820, 1220, 1670, 2130);
        p.lookX = -0.5 * hold(t, 0, 145, 1730, 2170);
        p.lookY = 0.25 * lock - 0.88 * lower;
        p.a -= 0.12 * lock;
        p.b += 0.27 * lock - 0.29 * lower;
        p.c += 0.19 * lock - 0.34 * hold(t, 370, 688, 1460, 2010);
        p.tiltL = 0.95 * hold(t, 366, 535, 1660, 1950);
        p.tiltR = 0.78 * hold(t, 401, 570, 1710, 2010);
        p.upR = 0.055 * hold(t, 534, 781, 1480, 1730);
        p.lengthR -= 0.23 * lower;
        p.widthL -= 0.17 * lower;
        p.lift = -14 * lower;
        p.blink = closeAt(t, 1910);
      }],
      puzzle: [2580, (p, t) => {
        const first = hold(t, 165, 548, 904, 1270), second = hold(t, 1050, 1520, 2e3, 2580);
        p.a += -0.18 * first + 0.21 * second;
        p.c += 0.36 * first - 0.4 * second;
        p.lookX = -0.58 * hold(t, 0, 151, 848, 1040) + 0.52 * hold(t, 983, 1130, 1910, 2270);
        p.lookY = 0.28 * first - 0.23 * second;
        const left = hold(t, 210, 389, 908, 1110), right = hold(t, 1175, 1420, 1850, 2260);
        p.tiltL = 0.82 * left;
        p.lengthL += 0.16 * right - 0.21 * left;
        p.upL = 0.067 * right - 0.032 * left;
        p.tiltR = 0.79 * right;
        p.lengthR += 0.2 * left - 0.18 * right;
        p.upR = 0.074 * left - 0.038 * right;
        p.blink = closeAt(t, 1030);
        p.shift = -19 * first + 26 * second;
        p.lift = 12 * first - 7 * second;
      }],
      curious: [2120, (p, t) => {
        const glance = hold(t, 0, 210, 1540, 1950), lean = hold(t, 140, 660, 1650, 2120);
        p.lookX = -0.59 * glance;
        p.lookY = 0.45 * glance;
        p.a -= 0.29 * lean;
        p.b += 0.32 * lean;
        p.c += 0.42 * lean + 0.06 * pulse(t, 370, 620, 820);
        p.shift = -32 * lean;
        p.wide = glance;
        p.blink = closeAt(t, 1150);
      }],
      happy: [1870, (p, t) => {
        const joy = hold(t, 235, 315, 1520, 1600), hop = arc(t, 356, 875) + 0.39 * arc(t, 973, 1260);
        const dip = pulse(t, 137, 302, 406) + 0.84 * pulse(t, 820, 912, 1010) + 0.4 * pulse(t, 1210, 1300, 1460);
        p.wide = 0.8 * pulse(t, 0, 130, 235);
        p.smile = joy;
        p.blink = max(hold(t, 150, 237, 295, 394), hold(t, 1430, 1530, 1595, 1740));
        p.upR = 0.044 * pulse(t, 310, 437, 684);
        p.upL = 0.036 * joy;
        p.upR += 0.036 * joy;
        p.outL = p.outR = 0.016 * joy;
        p.b += 0.1 * hop - 0.16 * dip;
        p.c += 0.27 * pulse(t, 182, 602, 1080) - 0.09 * pulse(t, 965, 1260, 1750);
        p.lift = 59 * hop - 19 * dip;
        p.stretch = 0.048 * hop - 0.091 * dip;
      }],
      nod: [1230, (p, t) => {
        const dip = pulse(t, 144, 348, 604) + 0.63 * pulse(t, 590, 760, 1100);
        p.b += 0.11 * pulse(t, 0, 118, 270) - 0.55 * dip + 0.06 * pulse(t, 940, 1080, 1230);
        p.lookY = -0.48 * dip;
        p.lift = -22 * dip;
        p.blink = closeAt(t, 345);
        p.stretch = -0.044 * dip;
      }],
      shake: [1320, (p, t) => {
        const wave = sin(4 * PI * t / 1320) * hold(t, 0, 140, 890, 1320);
        p.a += 0.55 * wave;
        p.c -= 0.09 * wave;
        p.shift = 17 * wave;
        p.squint = 0.76 * hold(t, 0, 165, 845, 1240);
        p.lookX = -0.42 * wave;
      }],
      jump: [1260, (p, t) => {
        const flight = arc(t, 210, 795) + 0.25 * arc(t, 893, 1140), press = pulse(t, 0, 155, 240) + pulse(t, 743, 843, 958) + 0.34 * pulse(t, 1100, 1160, 1260);
        p.lift = 85 * flight - 28 * press;
        p.stretch = 0.075 * flight - 0.13 * press;
        p.b += 0.23 * flight - 0.15 * press;
        p.c -= 0.19 * pulse(t, 210, 450, 820);
        p.blink = closeAt(t, 840);
        p.lookY = 0.65 * flight;
      }],
      spin: [1570, (p, t) => {
        const spin = ease(t, 210, 1280);
        p.a += 2 * PI * spin - 0.25 * pulse(t, 0, 215, 440) + 0.14 * pulse(t, 1100, 1270, 1570);
        p.c += 0.17 * sin(2 * PI * spin);
        p.lift = 36 * arc(t, 200, 1300);
        p.blink = closeAt(t, 1360);
      }],
      surprise: [1360, (p, t) => {
        const startled = hold(t, 65, 220, 780, 1240);
        p.wide = 1.2 * startled;
        p.lookY = 0.45 * startled;
        p.b += 0.18 * startled;
        p.c -= 0.13 * startled;
        p.lift = 50 * pulse(t, 55, 232, 490) + 9 * pulse(t, 500, 625, 770);
        p.stretch = 0.08 * pulse(t, 70, 183, 366) - 0.065 * pulse(t, 374, 490, 613);
        p.blink = closeAt(t, 988);
      }],
      idle: [6400, (p, t) => {
        const breath = sin(4 * PI * t / 6400), glance = hold(t, 1460, 1890, 2750, 3280);
        p.lift = 9 * breath;
        p.stretch = 0.018 * breath;
        p.lookX = -0.72 * glance;
        p.lookY = 0.32 * glance;
        p.c += 0.05 * sin(2 * PI * t / 6400);
        p.a -= 0.14 * hold(t, 1620, 2200, 2800, 3420);
        p.blink = max(closeAt(t, 2350), closeAt(t, 5580));
      }],
      listen: [3720, (p, t) => {
        const beat = pulse(t, 1250, 1470, 1840) + 0.58 * pulse(t, 1950, 2140, 2430);
        p.a = 0.09;
        p.c = 0.26 + 0.05 * sin(2 * PI * t / 3720);
        p.b = 0.16 - 0.17 * beat;
        p.lift = 8 - 11 * beat;
        p.lookX = 0.31;
        p.wide = 0.45;
        p.blink = closeAt(t, 2900);
      }],
      think: [7460, (p, t) => {
        const seek = hold(t, 551, 1060, 2160, 2590), weigh = hold(t, 2260, 2740, 4270, 4960);
        const check2 = hold(t, 4540, 5060, 5480, 5870), idea = hold(t, 5730, 5940, 6470, 7220);
        p.a = -0.32 * seek + 0.23 * weigh + 0.09 * check2;
        p.b = 0.06 + 0.27 * seek + 0.14 * weigh - 0.24 * check2 + 0.21 * idea;
        p.c = 0.18 * seek - 0.19 * weigh + 0.06 * check2 - 0.06 * idea;
        p.lookX = -0.67 * hold(t, 367, 520, 2040, 2220) + 0.58 * hold(t, 2110, 2270, 4010, 4300);
        p.lookY = 0.5 * hold(t, 390, 632, 3230, 3700) - 0.52 * check2 + 0.42 * idea;
        p.blink = max(closeAt(t, 1490), closeAt(t, 5470), closeAt(t, 6890));
        p.tiltL = 0.9 * hold(t, 2940, 3120, 4840, 5130);
        p.tiltR = 0.81 * hold(t, 2990, 3210, 4040, 4320);
        p.upR = 0.052 * hold(t, 4030, 4280, 4670, 5100);
        p.lengthR += 0.18 * check2;
        p.wide = idea;
        p.lift = -9 * check2 + 19 * idea + 12 * pulse(t, 5710, 5970, 6190);
        p.stretch = 0.05 * pulse(t, 5710, 5920, 6210);
      }],
      work: [3200, (p, t) => {
        const row = t % 1600, scan = ease(row, 0, 1250) - ease(row, 1250, 1600);
        p.lookX = 1.56 * scan - 0.78;
        p.lookY = -0.32;
        p.a = 0.48 * scan - 0.24;
        p.b = -0.13 - 0.09 * sin(2 * PI * t / 3200);
        p.c = 0.06 - 0.12 * scan;
        p.squint = 0.43;
        p.blink = closeAt(t, 2960);
      }],
      talk: [2800, (p, t) => {
        const beat = pulse(t, 0, 162, 356) + 0.48 * pulse(t, 350, 500, 650) + 0.82 * pulse(t, 645, 853, 1120) + pulse(t, 1460, 1680, 1930) + 0.56 * pulse(t, 1940, 2090, 2300);
        p.a = 0.08 * sin(2 * PI * t / 2800);
        p.c = -0.1 * cos(2 * PI * t / 2800);
        p.b = 0.18 + 0.1 * beat;
        p.stretch = 0.069 * beat;
        p.wide = 0.6 * beat;
        p.lift = 17 * beat;
        p.blink = closeAt(t, 2500);
      }]
    };
    let expression = "auto", gaze = "auto";
    const expressions = {
      neutral: {},
      bright: { wide: 1 },
      focused: { squint: 0.82 },
      happy: { smile: 1, upL: 0.036, upR: 0.036 },
      curious: { lengthL: 1.18, upL: 0.06, lengthR: 0.84 },
      doubt: { tiltL: 0.95, tiltR: 0.78, upR: 0.055 },
      puzzled: { tiltL: 0.82, lengthL: 0.79, lengthR: 1.2, upR: 0.074 },
      wink: { wink: 1 },
      closed: { blink: 1 }
    };
    function withEyes(p) {
      if (expression !== "auto") {
        const neutral = rest();
        for (const key of ["wink", "wide", "smile", "squint", "tiltL", "tiltR", "bendL", "bendR", "closeL", "closeR", "widthL", "widthR", "lengthL", "lengthR", "upL", "upR", "outL", "outR", "joyL", "joyR"]) p[key] = neutral[key];
        Object.assign(p, expressions[expression]);
      }
      if (gaze !== "auto") {
        p.lookX = gaze.x;
        p.lookY = gaze.y;
      }
      return p;
    }
    return {
      expressions,
      library,
      rest,
      exportPNG,
      async load(text, current) {
        shape = await decodeShape(text, current);
      },
      paint(p) {
        expression = controls.expression;
        gaze = controls.gaze;
        lastPose = withEyes(p);
        render(lastPose, ctx, renderSize);
      },
      dispose() {
        gpu?.dispose();
        gpu = null;
        shape = null;
      }
    };
  }

  // player.mjs
  function mountPersona(canvas, project, { renderSize } = {}) {
    check(canvas?.getContext && canvas.getContext("2d"), "\\u9700\\u8981\\u53EF\\u7528\\u7684 2D canvas");
    check(project?.version === 1 && typeof project.svg === "string", "\\u9700\\u8981 Persona Studio v1 \\u9879\\u76EE");
    const controls = structuredClone(project.controls);
    check(/^#[0-9a-f]{6}$/i.test(controls.color), "\\u65E0\\u6548\\u989C\\u8272");
    controls.material ??= "flat";
    controls.furLength ??= 55;
    check(["flat", "plush"].includes(controls.material), "\\u65E0\\u6548\\u6750\\u8D28");
    for (const [key, low, high] of [["eyeSize", 35, 130], ["depth", 0, 100], ["bevel", 0, 100], ["puff", 0, 100], ["furLength", 0, 100], ["yaw", -180, 180], ["pitch", -90, 90], ["roll", -180, 180]]) {
      const value = controls[key];
      check(Number.isFinite(value) && value >= low && value <= high, \`\\u65E0\\u6548\\u53C2\\u6570 \${key}\`);
    }
    const rig = createRig(canvas, controls, renderSize);
    const loops = /* @__PURE__ */ new Set(["idle", "listen", "think", "work", "talk"]);
    const hasMotion = (name) => check(Object.hasOwn(rig.library, name), \`\\u672A\\u77E5\\u52A8\\u4F5C \${name}\`);
    const hasExpression = (name) => check(name === "auto" || Object.hasOwn(rig.expressions, name), \`\\u672A\\u77E5\\u773C\\u795E \${name}\`);
    const validGaze = (gaze) => check(gaze === "auto" || [gaze?.x, gaze?.y].every((v) => Number.isFinite(v) && Math.abs(v) <= 1), "\\u89C6\\u7EBF\\u5750\\u6807\\u5E94\\u5728 -1 \\u5230 1 \\u4E4B\\u95F4");
    try {
      for (const item of project.expressions ?? []) {
        validateExpression(item);
        rig.expressions[item.id] = toPose(item.values);
      }
      for (const item of structuredClone(project.motions ?? [])) {
        const track = compile(item, rig.expressions, rig.library, rig.rest());
        rig.library[item.id] = track;
        if (item.loop) loops.add(item.id);
      }
      hasExpression(controls.expression);
      validGaze(controls.gaze);
    } catch (error) {
      rig.dispose();
      throw error;
    }
    let loaded = false, disposed = false, raf = 0, started = null, active = null;
    function refresh() {
      if (!loaded || disposed) return;
      const p = rig.rest(!active);
      if (active) rig.library[active.name][1](p, active.time);
      rig.paint(p);
    }
    function tick(now) {
      if (!loaded || disposed || !active?.running) return;
      started ??= now;
      const duration = rig.library[active.name][0];
      const elapsed = (now - started) * active.speed;
      if (elapsed >= duration && !active.loop) {
        const { name } = active;
        active = null;
        refresh();
        canvas.dispatchEvent(new CustomEvent("personaend", { detail: { name } }));
        return;
      }
      active.time = elapsed % duration;
      refresh();
      raf = requestAnimationFrame(tick);
    }
    const observer = new ResizeObserver(refresh);
    function destroy() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", refresh);
      rig.dispose();
    }
    const ready = rig.load(project.svg, () => !disposed).then(() => {
      if (disposed) return;
      loaded = true;
      if (!renderSize) {
        observer.observe(canvas);
        window.addEventListener("resize", refresh);
      }
      refresh();
      if (active?.running) raf = requestAnimationFrame(tick);
    }).catch((err) => {
      destroy();
      throw err;
    });
    return {
      ready,
      motions: Object.keys(rig.library),
      async exportPNG(size = 1024) {
        if (!loaded) await ready;
        check(!disposed, "\\u64AD\\u653E\\u5668\\u5DF2\\u9500\\u6BC1");
        return rig.exportPNG(size);
      },
      play(name = project.selected, { loop = loops.has(name), speed = 1 } = {}) {
        hasMotion(name);
        check(Number.isFinite(speed) && speed > 0, "speed \\u9700\\u5927\\u4E8E 0");
        cancelAnimationFrame(raf);
        started = null;
        active = { name, time: 0, loop, speed, running: true };
        if (loaded && !disposed) raf = requestAnimationFrame(tick);
      },
      stop() {
        cancelAnimationFrame(raf);
        active = null;
        refresh();
      },
      seek(name, ms) {
        hasMotion(name);
        check(Number.isFinite(ms) && ms >= 0 && ms <= rig.library[name][0], "\\u65F6\\u95F4\\u8D85\\u51FA\\u52A8\\u4F5C\\u8303\\u56F4");
        cancelAnimationFrame(raf);
        active = { name, time: ms, running: false };
        refresh();
      },
      setExpression(name = "auto") {
        hasExpression(name);
        controls.expression = name;
        refresh();
      },
      setMaterial(material, furLength = controls.furLength) {
        check(["flat", "plush"].includes(material) && Number.isFinite(furLength) && furLength >= 0 && furLength <= 100, "\\u8BF7\\u4F7F\\u7528 flat \\u6216 plush\\uFF0C\\u7ED2\\u957F\\u8303\\u56F4\\u4E3A 0\\u2013100");
        controls.material = material;
        controls.furLength = furLength;
        refresh();
      },
      lookAt(x, y) {
        const gaze = x === void 0 && y === void 0 ? "auto" : { x, y };
        validGaze(gaze);
        controls.gaze = gaze;
        refresh();
      },
      destroy
    };
  }
  return __toCommonJS(player_exports);
})();


function setupPngExport(encode, filename){
 const panel=document.getElementById('pngExport');
 panel.innerHTML=\`<style>
  #pngExport{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 10px;margin-top:16px;align-items:center}
  #pngExport select,#pngExport button{height:40px;font:500 14px system-ui;padding:0 8px;border-radius:10px}
  #pngExport select{background:white;border:1px solid #dcdcdf;color:inherit}
  #pngExport button{color:white;background:#202127;border:none}
  #pngExport button:hover{background:#3858ff}
  #pngExport button:disabled{opacity:.6;cursor:progress}
  #pngExport small{grid-column:1/-1;color:#686972;font-size:12px}
 </style>
 <select aria-label="PNG \u56FE\u7247\u5C3A\u5BF8"><option value="512">512 \xD7 512</option><option value="1024" selected>1024 \xD7 1024</option><option value="2048">2048 \xD7 2048</option></select>
 <button type="button">\u5BFC\u51FA PNG</button><small role="status">\u5F53\u524D\u5E27 \xB7 \u900F\u660E\u80CC\u666F</small>\`;
 const select=panel.querySelector('select'),button=panel.querySelector('button'),status=panel.querySelector('small');
 select.onchange=()=>{status.textContent='\u5F53\u524D\u5E27 \xB7 \u900F\u660E\u80CC\u666F'};
 button.onclick=async()=>{
  const size=Number(select.value),name=filename().replace(/\\.svg$/i,'').replace(/[\\\\/:*?"<>|\\x00-\\x1f]/g,'-').trim().slice(0,80)||'persona';
  select.disabled=button.disabled=true;button.textContent='\u5BFC\u51FA\u4E2D\u2026';
  try{
   const blob=await encode(size);
   const a=document.createElement('a');a.download=\`\${name}-\${size}.png\`;a.href=URL.createObjectURL(blob);
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
   status.textContent=\`\u5DF2\u751F\u6210 \${size} \xD7 \${size} \xB7 \u900F\u660E\u80CC\u666F\`;
  }catch(e){status.textContent=e.message||'\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5'}
  finally{select.disabled=button.disabled=false;button.textContent='\u5BFC\u51FA PNG'}
 };
}

const project=/* PROJECT */;
const canvas=document.querySelector('canvas'), statusLine=document.querySelector('p')
canvas.setAttribute('aria-label',project.name)
document.querySelector('h1').textContent=project.name+' \xB7 \u7F51\u9875\u64AD\u653E\u793A\u4F8B'
const bot=Persona.mountPersona(canvas,project)
setupPngExport(size=>bot.exportPNG(size),()=>project.name)
if(project.controls.material==='plush'){
  document.querySelector('h1').textContent=document.title='\u6BDB\u7ED2'+project.name
  const fabric=document.querySelector('#fabric'),toggle=document.querySelector('#compare'),slider=fabric.querySelector('input')
  fabric.hidden=false;slider.value=project.controls.furLength??55
  let active=true
  const update=()=>{
    bot.setMaterial(active?'plush':'flat',Number(slider.value))
    toggle.textContent=active?'\u5207\u6362\u7EAF\u8272':'\u5207\u6362\u6BDB\u7ED2';slider.disabled=!active
    fabric.querySelector('output').value=slider.value+'%'
  }
  slider.oninput=update;toggle.onclick=()=>{active=!active;update()};update()
}
const actions=new Map(bot.motions.filter(id=>id!=='return').map(id=>[id,project.motions.find(m=>m.id===id)?.label??id]))
function show(id){
  bot.play(id)
  document.querySelectorAll('section button[value]').forEach(b=>b.setAttribute('aria-pressed',b.value===id))
  statusLine.textContent='\u5F53\u524D\u52A8\u4F5C ID\u3000'+id
}
actions.forEach((label,id)=>{
  const button=document.createElement('button');button.textContent=label;button.value=id
  button.onclick=()=>show(id);document.querySelector('section').append(button)
})
canvas.addEventListener('personaend',()=>show('idle'))
bot.ready.then(()=>show(actions.has(project.selected)?project.selected:'idle')).catch(e=>statusLine.textContent=e.message)
<\/script></html>
`,"persona-player.mjs":`// catalog.mjs
var motions = {
  look: "\\u89C2\\u5BDF",
  curious: "\\u597D\\u5947",
  doubt: "\\u6000\\u7591",
  puzzle: "\\u56F0\\u60D1",
  happy: "\\u5F00\\u5FC3",
  blink: "\\u7728\\u773C",
  wink: "\\u7728\\u5355\\u773C",
  nod: "\\u70B9\\u5934",
  shake: "\\u6447\\u5934",
  surprise: "\\u60CA\\u8BB6",
  jump: "\\u5F39\\u8DF3",
  spin: "\\u8F6C\\u5708",
  idle: "\\u5F85\\u673A",
  listen: "\\u503E\\u542C",
  think: "\\u601D\\u8003",
  work: "\\u5DE5\\u4F5C",
  talk: "\\u8BF4\\u8BDD"
};

// timeline.mjs
var eyeRanges = {
  wide: [-1, 1.5],
  smile: [0, 1],
  squint: [0, 1],
  blink: [0, 1],
  ...Object.fromEntries(["L", "R"].flatMap((side) => Object.entries({
    tilt: [-90, 90],
    bend: [-0.9, 0.9],
    width: [0.35, 1.6],
    length: [0.15, 1.7],
    close: [0, 1],
    up: [-0.12, 0.12],
    out: [-0.08, 0.08]
  }).map(([name, limits]) => [name + side, limits])))
};
var ranges = {
  yaw: [-1080, 1080],
  pitch: [-90, 90],
  roll: [-360, 360],
  turn: [-1080, 1080],
  scale: [0.25, 1.18],
  stretch: [-0.32, 0.32],
  lift: [-150, 150],
  shift: [-150, 150],
  lookX: [-1, 1],
  lookY: [-1, 1],
  ...eyeRanges
};
var easing = {
  smooth: (t) => t * t * (3 - 2 * t),
  linear: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - (1 - t) ** 3,
  hold: (t) => t < 1 ? 0 : 1
};
var idPattern = /^user_[a-z0-9_]{1,48}$/;
var poseKey = (key) => ({ yaw: "a", pitch: "b", roll: "c" })[key] ?? key;
var factor = (key) => ["yaw", "pitch", "roll", "turn"].includes(key) ? Math.PI / 180 : key.startsWith("tilt") ? 1 / 90 : 1;
function toPose(values) {
  return Object.fromEntries(Object.entries(values).map(([key, v]) => [poseKey(key), v * factor(key)]));
}
function check(test, message) {
  if (!test) throw Error(message);
}
function fields(object, allowed) {
  check(object && typeof object === "object" && !Array.isArray(object), "\\u9700\\u8981\\u4E00\\u4E2A\\u5BF9\\u8C61");
  for (const k of Object.keys(object)) check(allowed.includes(k), \`\\u4E0D\\u652F\\u6301\\u5C5E\\u6027 \${k}\`);
}
function identity(item) {
  check(typeof item.id === "string" && idPattern.test(item.id), "\\u81EA\\u5B9A\\u4E49 ID \\u9700\\u8981\\u4EE5 user_ \\u5F00\\u5934\\uFF0C\\u540E\\u9762\\u4F7F\\u7528\\u5C0F\\u5199\\u5B57\\u6BCD\\u3001\\u6570\\u5B57\\u6216\\u4E0B\\u5212\\u7EBF");
  check(typeof item.label === "string" && item.label.trim() && item.label.length <= 40, "\\u8BF7\\u586B\\u5199 1\\u201340 \\u5B57\\u7684\\u540D\\u79F0");
}
function checkValues(values, limits) {
  fields(values, Object.keys(limits));
  for (const [key, value] of Object.entries(values)) {
    const [low, high] = limits[key];
    check(Number.isFinite(value) && value >= low && value <= high, \`\${key} \\u9700\\u5728 \${low} \\u5230 \${high} \\u4E4B\\u95F4\`);
  }
}
function validateExpression(item) {
  fields(item, ["id", "label", "values"]);
  identity(item);
  checkValues(item.values, eyeRanges);
  check(Object.keys(item.values).length > 0, "\\u8BF7\\u81F3\\u5C11\\u586B\\u5199\\u4E00\\u9879\\u773C\\u775B\\u53C2\\u6570");
}
function validateMotion(item, expressions) {
  fields(item, ["id", "label", "durationMs", "loop", "keyframes", "clips"]);
  identity(item);
  const { durationMs, loop, keyframes = [], clips = [] } = item;
  check(Number.isInteger(durationMs) && durationMs >= 100 && durationMs <= 6e4, "\\u52A8\\u4F5C\\u65F6\\u957F\\u9700\\u4E3A 100\\u201360000 ms");
  check(typeof loop === "boolean", "\\u9700\\u8981\\u6307\\u5B9A\\u662F\\u5426\\u5FAA\\u73AF");
  check(Array.isArray(keyframes) && keyframes.length <= 256 && Array.isArray(clips) && clips.length <= 32, "\\u6700\\u591A\\u5141\\u8BB8 256 \\u5E27\\u548C 32 \\u6BB5\\u52A8\\u4F5C");
  check(keyframes.length || clips.length, "\\u9700\\u8981\\u5173\\u952E\\u5E27\\u6216\\u52A8\\u4F5C\\u7247\\u6BB5");
  let prev = -1;
  for (const frame of keyframes) {
    fields(frame, ["atMs", "ease", "values", "expression"]);
    check(Number.isInteger(frame.atMs) && frame.atMs > prev && frame.atMs <= durationMs, "\\u5173\\u952E\\u5E27\\u65F6\\u95F4\\u9700\\u9012\\u589E\\u4E14\\u5728\\u52A8\\u4F5C\\u65F6\\u957F\\u5185");
    prev = frame.atMs;
    check(frame.ease === void 0 || typeof frame.ease === "string" && Object.hasOwn(easing, frame.ease), "\\u4E0D\\u652F\\u6301\\u8BE5\\u7F13\\u52A8\\u66F2\\u7EBF");
    checkValues(frame.values ?? {}, ranges);
    if (frame.expression !== void 0) check(typeof frame.expression === "string" && Object.hasOwn(expressions, frame.expression), \`\\u627E\\u4E0D\\u5230\\u8868\\u60C5 \${frame.expression}\`);
    check(frame.expression || Object.keys(frame.values ?? {}).length, "\\u5173\\u952E\\u5E27\\u9700\\u8981\\u8868\\u60C5\\u6216\\u53C2\\u6570");
  }
  let end = 0;
  for (const clip of clips) {
    fields(clip, ["motion", "atMs", "durationMs"]);
    check(typeof clip.motion === "string" && Object.hasOwn(motions, clip.motion), "\\u7247\\u6BB5\\u53EA\\u80FD\\u5F15\\u7528\\u5185\\u7F6E\\u52A8\\u4F5C");
    check(Number.isInteger(clip.atMs) && Number.isInteger(clip.durationMs) && clip.durationMs >= 100 && clip.atMs >= end && clip.atMs + clip.durationMs <= durationMs, "\\u7247\\u6BB5\\u9700\\u6309\\u65F6\\u95F4\\u6392\\u5217\\u3001\\u4E92\\u4E0D\\u91CD\\u53E0\\u4E14\\u5728\\u52A8\\u4F5C\\u65F6\\u957F\\u5185");
    end = clip.atMs + clip.durationMs;
  }
}
function compile(item, expressions, library, neutral) {
  validateMotion(item, expressions);
  const tracks = /* @__PURE__ */ new Map();
  const clean = Object.fromEntries(Object.keys(eyeRanges).map((k) => [poseKey(k), neutral[poseKey(k)]]));
  for (const { atMs, ease = "smooth", expression, values = {} } of item.keyframes ?? []) {
    const point = expression ? { ...clean, ...expressions[expression], ...toPose(values) } : toPose(values);
    for (const [key, v] of Object.entries(point)) {
      if (!tracks.has(key)) tracks.set(key, []);
      tracks.get(key).push({ atMs, v, ease: easing[ease] });
    }
  }
  return [item.durationMs, (p, time) => {
    const clip = item.clips?.find((c) => time >= c.atMs && time < c.atMs + c.durationMs);
    if (clip) {
      const [duration, sample] = library[clip.motion];
      const local = time - clip.atMs, base = { ...p };
      sample(p, local / clip.durationMs * duration);
      const weight = easing.smooth(Math.min(1, Math.min(local, clip.durationMs - local) / Math.min(100, clip.durationMs * 0.12)));
      for (const k of Object.keys(base)) {
        let diff = p[k] - base[k];
        if (k === "a") diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        p[k] = base[k] + diff * weight;
      }
    }
    const clipBlink = p.blink;
    p.turn = 0;
    for (const [key, track] of tracks) {
      let start = 0, from = p[key], to = p[key], end = item.durationMs, curve = easing.smooth;
      for (const point of track) {
        if (point.atMs > time) {
          end = point.atMs;
          to = point.v;
          curve = point.ease;
          break;
        }
        start = point.atMs;
        from = point.v;
      }
      p[key] = start === end ? from : from + (to - from) * curve((time - start) / (end - start));
    }
    p.a += p.turn;
    p.blink = Math.max(clipBlink, p.blink);
    delete p.turn;
  }];
}

// persona:engine
function createRig(canvas, controls, renderSize) {
  const ctx = canvas.getContext("2d"), appearance = () => controls, ink = controls.color, opacity = controls.opacity ?? 100;
  const [yaw, pitch, roll] = [controls.yaw, controls.pitch, controls.roll].map((n) => n * Math.PI / 180);
  let shape, lastPose;
  const { min, max, abs, sqrt, sin, cos, PI } = Math;
  const M = 768, mid = M / 2, scale = mid - 3;
  function distances(mask, seed) {
    const d = new Float32Array(M * M), line = new Float64Array(M), cut = new Float64Array(M + 1), idx = new Int32Array(M);
    for (let i = 0; i < d.length; i++) d[i] = mask[i] === seed ? 0 : 1e8;
    for (const step of [1, M]) for (let row = 0; row < M; row++) {
      const base = step === 1 ? row * M : row;
      for (let i = 0; i < M; i++) line[i] = d[base + i * step];
      let k = 0;
      idx[0] = 0;
      cut[0] = -Infinity;
      cut[1] = Infinity;
      for (let i = 1; i < M; i++) {
        let s;
        while (true) {
          const j = idx[k];
          s = (line[i] - line[j] + i * i - j * j) / (2 * (i - j));
          if (s > cut[k]) break;
          k--;
        }
        idx[++k] = i;
        cut[k] = s;
        cut[k + 1] = Infinity;
      }
      k = 0;
      for (let i = 0; i < M; i++) {
        while (cut[k + 1] < i) k++;
        const j = idx[k];
        d[base + i * step] = line[j] + (i - j) ** 2;
      }
    }
    return d;
  }
  function membrane(field) {
    let prev;
    for (let n = 48; n <= M; n *= 2) {
      const u = new Float32Array(n * n), cells = new Int32Array(n * n), stride = M / n;
      let count = 0;
      for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) {
        const k = y * n + x;
        if (field[(y * stride + (stride >> 1)) * M + x * stride + (stride >> 1)] >= 0) continue;
        cells[count++] = k;
        if (prev) {
          const i = (y >> 1) * (n / 2) + (x >> 1), j = i + (x % 2 ? 1 : -1), off = (y % 2 ? 1 : -1) * n / 2;
          u[k] = (9 * prev[i] + 3 * prev[j] + 3 * prev[i + off] + prev[j + off]) / 16;
        }
      }
      const source = (stride / scale) ** 2, omega = n === 48 ? 1.85 : 1.68;
      for (let pass = 0; pass < (n === 48 ? 95 : n === M ? 6 : 20); pass++) {
        for (let i = 0; i < count; i++) {
          const k = cells[i];
          u[k] += omega * ((u[k - 1] + u[k + 1] + u[k - n] + u[k + n]) * 0.25 + source - u[k]);
        }
      }
      prev = u;
    }
    let peak = 0;
    const bounds = new Float32Array(257);
    for (let i = 0; i < prev.length; i++) {
      const u = prev[i] = max(0, min(prev[i], -2.4 * field[i]));
      if (!u) continue;
      peak = max(peak, u);
      const bin = min(256, Math.ceil(u * 128));
      bounds[bin] = max(bounds[bin], ((i % M + 0.5 - mid) ** 2 + (mid - (i / M | 0) - 0.5) ** 2) / scale ** 2);
    }
    return { pressure: prev, peak: sqrt(peak), bounds };
  }
  function build(img) {
    const temp = document.createElement("canvas");
    temp.width = temp.height = M;
    const g = temp.getContext("2d", { willReadFrequently: true });
    const ratio = M / max(img.width, img.height), w = img.width * ratio, h = img.height * ratio;
    g.drawImage(img, 0, 0, w, h);
    const alpha = g.getImageData(0, 0, M, M).data;
    let x0 = M, y0 = M, x1 = -1, y1 = -1, peak = 0;
    for (let i = 3; i < alpha.length; i += 4) peak = max(peak, alpha[i]);
    if (!peak) throw Error("\\u6CA1\\u6709\\u627E\\u5230\\u53EF\\u89C1\\u56FE\\u5F62\\uFF0C\\u8BF7\\u68C0\\u67E5\\u586B\\u5145\\u548C\\u5916\\u90E8\\u8D44\\u6E90\\u3002");
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) if (alpha[(j * M + i) * 4 + 3] >= peak * 0.5) {
      x0 = min(x0, i);
      x1 = max(x1, i);
      y0 = min(y0, j);
      y1 = max(y1, j);
    }
    const k = 2 * scale / max(x1 - x0 + 1, y1 - y0 + 1);
    g.clearRect(0, 0, M, M);
    g.drawImage(img, mid - k * (x0 + x1 + 1) / 2, mid - k * (y0 + y1 + 1) / 2, w * k, h * k);
    const px = g.getImageData(0, 0, M, M).data, mask = new Uint8Array(M * M);
    let radius2 = 0;
    for (let i = 0; i < mask.length; i++) if (px[i * 4 + 3] >= peak * 0.5) {
      mask[i] = 1;
      radius2 = max(radius2, (i % M - mid) ** 2 + (mid - (i / M | 0)) ** 2);
    }
    if (!radius2) throw Error("\\u8F6E\\u5ED3\\u592A\\u5C0F\\uFF0C\\u8BF7\\u653E\\u5927\\u4E3B\\u4F53\\u518D\\u8BD5\\u3002");
    const field = distances(mask, 1), inside = distances(mask, 0);
    let best = -Infinity, cx = 0, cy = 0, room = 0;
    for (let i = 0; i < field.length; i++) {
      field[i] = (mask[i] ? 0.5 - sqrt(inside[i]) : sqrt(field[i]) - 0.5) / scale;
      if (!mask[i]) continue;
      const x = (i % M + 0.5 - mid) / scale, y = (mid - (i / M | 0) - 0.5) / scale;
      const score = -field[i] - 0.38 * (x * x + (y - 0.055) ** 2);
      if (score > best) {
        best = score;
        cx = x;
        cy = y;
        room = -field[i];
      }
    }
    return { field, cx, cy, room, radius: sqrt(radius2) / scale, ...membrane(field) };
  }
  async function decodeShape(text, current) {
    const doc = new DOMParser().parseFromString(text, "image/svg+xml"), svg = doc.documentElement;
    if (svg.localName !== "svg" || doc.querySelector("parsererror")) throw Error("\\u65E0\\u6CD5\\u8BFB\\u53D6 SVG\\uFF0C\\u8BF7\\u68C0\\u67E5\\u6587\\u4EF6\\u683C\\u5F0F\\u3002");
    svg.querySelectorAll("script,foreignObject,animate,animateTransform,animateMotion,set").forEach((el) => el.remove());
    const vb = (svg.getAttribute("viewBox") || "").trim().split(/[\\s,]+/).map(Number);
    const length = (key) => {
      const v = svg.getAttribute(key) || "";
      return v.includes("%") ? 0 : parseFloat(v);
    };
    const w = length("width") || vb[2] || 300, h = length("height") || vb[3] || 150;
    if (!(w > 0 && h > 0)) throw Error("\\u8BF7\\u68C0\\u67E5 SVG \\u7684\\u5BBD\\u9AD8\\u3002");
    if (!svg.hasAttribute("viewBox")) svg.setAttribute("viewBox", \`0 0 \${w} \${h}\`);
    svg.setAttribute("width", 1536 * w / max(w, h));
    svg.setAttribute("height", 1536 * h / max(w, h));
    if (!svg.getAttribute("xmlns")) svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const img = new Image(), url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
    try {
      img.src = url;
      await img.decode();
      return current() ? build(img) : null;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  function sdf(field, x, y) {
    const u = mid - 0.5 + x * scale, v = mid - 0.5 - y * scale, i = u | 0, j = v | 0, s = u - i, t = v - j, k = j * M + i;
    return (field[k] * (1 - s) + field[k + 1] * s) * (1 - t) + (field[k + M] * (1 - s) + field[k + M + 1] * s) * t;
  }
  const layer = document.createElement("canvas"), surface = layer.getContext("2d");
  function seedPile({ field, pressure }, [H, L, bulge]) {
    let state = 12473;
    function random() {
      state = Math.imul(state, 1664525) + 1013904223 >>> 0;
      return state / 4294967296;
    }
    let roots = new Float32Array(12 * 18e4);
    let count = 0;
    function fiber(x, y, z, nx, ny, nz) {
      const k = 12 * count++;
      if (k === roots.length) {
        const larger = new Float32Array(roots.length * 2);
        larger.set(roots);
        roots = larger;
      }
      const u = 14 * x + sin(11 * y + 3 * z), v = 13 * y + sin(14 * z - 9 * x), w = 15 * z + sin(12 * x + 7 * y);
      const twist = sin(v + 2.5 * sin(u)) + sin(w * 1.9 - u * 1.3) * 0.52 + sin(u * 3.75 + v * 2.1) * 0.35;
      const r = random() * 2 * PI, spread = 0.13 + 0.51 * random();
      let dx = 0.5 * twist + 0.23 * sin(4 * y + z) + cos(r) * spread;
      let dy = -0.73 + 0.4 * cos(u - 2 * sin(w)) + 0.22 * sin(v * 3 - w) + sin(r) * spread;
      let dz = 0.43 * cos(v + u * 1.4) + 0.27 * sin(w * 3 + v * 3) + 0.72 * (random() - 0.5);
      const proj = dx * nx + dy * ny + dz * nz;
      dx -= proj * nx;
      dy -= proj * ny;
      dz -= proj * nz;
      roots[k] = x;
      roots[k + 1] = y;
      roots[k + 2] = z;
      roots[k + 3] = nx;
      roots[k + 4] = ny;
      roots[k + 5] = nz;
      roots[k + 6] = dx;
      roots[k + 7] = dy;
      roots[k + 8] = dz;
      roots[k + 9] = 0.54 + random() * 0.52 + random() ** 15 * 0.52 + 0.09 * twist;
      roots[k + 10] = 0.55 * random() + 0.45 * random();
      roots[k + 11] = 0.5 * sin(u * 2.1 + v - w) + 0.31 * cos(v * 4.8 + w * 3.7) + 0.19 * sin(w * 8.4 + u * 7.2);
    }
    const density = 16500, unit = 1 / scale, epsilon = unit * 3;
    function height(x, y) {
      const rim = max(0, sdf(field, x, y) + L);
      return H - L + sqrt(max(0, L * L + bulge * sdf(pressure, x, y) - rim * rim));
    }
    for (let j = 3; j < M - 3; j += 2) for (let i = 3; i < M - 3; i += 2) {
      const x = (i + 1 - mid) * unit, y = (mid - j - 1) * unit, d = sdf(field, x, y);
      if (d > 1.5 * unit) continue;
      const x0 = max(-1, x - epsilon), x1 = min(1, x + epsilon), y0 = max(-1, y - epsilon), y1 = min(1, y + epsilon);
      const dx = (height(x0, y) - height(x1, y)) / (x1 - x0), dy = (height(x, y0) - height(x, y1)) / (y1 - y0);
      const slope = sqrt(1 + dx * dx + dy * dy);
      const weight = 2 * density * (2 * unit) ** 2 * slope;
      for (let n = random(); n < weight; n++) {
        const u = x + unit * (2 * random() - 1), v = y + unit * (2 * random() - 1);
        if (abs(u) > 1 || abs(v) > 1 || sdf(field, u, v) > 0) continue;
        const sign = random() < 0.5 ? -1 : 1;
        fiber(u, v, sign * height(u, v), dx / slope, dy / slope, sign / slope);
      }
      if (abs(d) < unit) {
        const gx = sdf(field, x1, y) - sdf(field, x0, y), gy = sdf(field, x, y1) - sdf(field, x, y0);
        const len = Math.hypot(gx, gy) || 1, nx = gx / len, ny = gy / len;
        const reach = H - L + sqrt(18e-4 * bulge + 1e-3 * L);
        for (let n = random(); n < 4 * unit * reach * density; n++) {
          const t = unit * (2 * random() - 1);
          fiber(x - nx * d + ny * t, y - ny * d - nx * t, (2 * random() - 1) * reach, nx, ny, 0);
        }
      }
    }
    return roots.subarray(0, count * 12);
  }
  function eyeGap(x, y, z, eyes, cx, cy, spacing) {
    if (z < 0) return 4;
    const eye = eyes[x > cx ? 1 : 0], axis = eye.axis;
    const ex = abs(x - cx) - spacing - axis[2], ey = y - cy - axis[3];
    const along = abs(ex * axis[0] + ey * axis[1]), across = ey * axis[0] - ex * axis[1];
    if (abs(eye.bend) > 1e-4) {
      const bend = abs(eye.bend), v = across * Math.sign(eye.bend);
      const radius = (eye.h ** 2 + bend ** 2) / (2 * bend), height = v + radius - bend * 0.5;
      return (along * (radius - bend) < height * eye.h ? abs(Math.hypot(along, height) - radius) : Math.hypot(along - eye.h, v + bend * 0.5)) - eye.r;
    }
    return sqrt(max(0, along - eye.h) ** 2 + across * across) - eye.r;
  }
  let cpuFur;
  function drawPileCPU(p, depth, profile, N, unit, pose, eyes, faceX, faceY, spacing, len, r, g, b) {
    const key = profile.join(",");
    if (cpuFur?.key !== key || cpuFur.owner !== shape) cpuFur = { key, owner: shape, roots: seedPile(shape, profile) };
    const roots = cpuFur.roots, A = cos(pose.a), B = sin(pose.a), C = cos(pose.b), D = sin(pose.b), E = cos(pose.c), F = sin(pose.c);
    const sy = 1 + pose.stretch, sxz = 1 / sqrt(sy), px = N / 900, f = sqrt(24) / unit;
    const matrix = [E * A, E * B * -D + F * C, E * B * C + F * D, -F * A, F * B * D + E * C, -F * B * C + E * D, -B, -A * D, A * C];
    function project(k, x, y, z) {
      return matrix[k] * x + matrix[k + 1] * y + matrix[k + 2] * z;
    }
    for (let i = 0; i < roots.length; i += 12) {
      const x = roots[i], y = roots[i + 1], z = roots[i + 2], nx = roots[i + 3], ny = roots[i + 4], nz = roots[i + 5];
      const facing = project(6, nx, ny, nz);
      if (facing < -0.28) continue;
      const gap = eyeGap(x, y, z, eyes, faceX, faceY, spacing);
      if (gap <= 0) continue;
      const guard = min(1, gap / (0.023 + len * 1.17)), size = len * roots[i + 9] * guard;
      const dx = (nx + roots[i + 6] * 0.73) * size * sxz, dy = (ny + roots[i + 7] * 0.73) * size * sy, dz = (nz + roots[i + 8] * 0.73) * size * sxz;
      const X = project(0, x * sxz, y * sy, z * sxz), Y = project(3, x * sxz, y * sy, z * sxz), Z = project(6, x * sxz, y * sy, z * sxz);
      const z1 = Z + project(6, dx, dy, dz), m = f / (5 - Z), m1 = f / (5 - z1);
      const u = (X + project(0, dx, dy, dz)) * m1 - X * m, v = Y * m - (Y + project(3, dx, dy, dz)) * m1;
      const x0 = N / 2 + px * pose.shift + X * m, y0 = N / 2 - px * pose.lift - Y * m;
      const light = min(1, max(0, 0.41 - 0.36 * project(0, nx, ny, nz) + 0.46 * project(3, nx, ny, nz) + 0.26 * facing));
      const shine = 0.03 + 0.16 * light * light + 0.14 * (1 - facing) ** 2;
      const shade = 0.64 + 0.31 * light + 0.45 * (roots[i + 10] - 0.5) + 0.095 * roots[i + 11];
      const steps = max(1, Math.ceil(max(abs(u), abs(v))));
      for (let j = 0; j <= steps; j++) {
        const t = j / steps, ix = Math.floor(x0 + u * t), iy = Math.floor(y0 + v * t);
        if (ix < 0 || iy < 0 || ix >= N || iy >= N) continue;
        const front = Z + (z1 - Z) * t, strength = shade + 0.18 * t;
        const count = t < 0.68 ? 3 : 1;
        for (let s = 0; s < count; s++) {
          const horizontal = abs(u) <= abs(v);
          if (s && horizontal && (ix === 0 || ix === N - 1)) continue;
          const k = iy * N + ix + (s === 0 ? 0 : (s === 1 ? -1 : 1) * (horizontal ? 1 : N));
          if (k < 0 || k >= depth.length || front < depth[k]) continue;
          const i4 = k * 4, alpha = s === 0 ? 0.94 - 0.42 * t * t : 0.44, remain = (1 - alpha) * p[i4 + 3] / 255, total = alpha + remain;
          const base = strength * (1 - shine) * alpha, tip = strength * shine * alpha * 245;
          p[i4] = (p[i4] * remain + r * base + tip) / total;
          p[i4 + 1] = (p[i4 + 1] * remain + g * base + tip) / total;
          p[i4 + 2] = (p[i4 + 2] * remain + b * base + tip) / total;
          p[i4 + 3] = total * 255;
          if (t > 0.95) depth[k] = front;
        }
      }
    }
  }
  const faceGLSL = \`
 uniform mat3 inversePose;
 uniform vec4 camera,body,face,axisL,axisR;
 uniform vec3 ink,eyeL,eyeR;
 uniform float pile;
 float eyeDistance(vec3 q){
  if(q.z<0.)return 4.;
  bool right=q.x>face.x;
  vec3 eye=right?eyeR:eyeL;
  vec4 axis=right?axisR:axisL;
  vec2 local=vec2(abs(q.x-face.x)-face.z-axis.z,q.y-face.y-axis.w);
  float u=abs(dot(local,axis.xy)),v=dot(local,vec2(-axis.y,axis.x));
  float dist=length(vec2(max(u-eye.y,0.),v));
  if(abs(eye.z)>.0001){
   v*=sign(eye.z);eye.z=abs(eye.z);
   float radius=(eye.y*eye.y+eye.z*eye.z)/(2.*eye.z);
   float h=v+radius-.5*eye.z;
   dist=u*(radius-eye.z)<h*eye.y?abs(length(vec2(u,h))-radius):length(vec2(u-eye.y,v+.5*eye.z));
  }
  return dist-eye.x;
 }
 vec3 fiberColor(vec3 n,vec3 view,float root,float variance){
  float light=smoothstep(-.74,1.,dot(n,vec3(-.56,.72,.41)));
  float rim=pow(1.-clamp(dot(n,view),0.,1.),2.5);
  vec3 base=ink*mix(vec3(.80,.50,.54),vec3(1.09,1.25,1.18),light);
  float sheen=(.025+.16*light*light+.35*rim)*(.48+.52*root);
  return mix(base,vec3(1.,.93,.83),sheen)*(.75+.32*root+variance);
 }\`;
  function pilePass(gl, link, uniforms) {
    const program = link(\`precision highp float;
  \${faceGLSL}
  layout(location=0) in vec3 anchor;
  layout(location=1) in vec3 normal;
  layout(location=2) in vec3 groom;
  layout(location=3) in vec3 variation;
  uniform float viewport;
  out vec3 tint;
  out vec2 strand;
  void main(){
   mat3 model=inverse(inversePose);
   vec3 base=model*anchor;
   vec3 view=normalize(vec3(0.,0.,5.)-base);
   vec3 n=normalize(transpose(inversePose)*normal);
   float eye=eyeDistance(anchor);
   if(dot(view,n)<-.38 || eye<-.002){gl_Position=vec4(-3.,0.,0.,1.);return;}
   float t=float(gl_VertexID/2)/3.;
   float side=gl_VertexID%2==0?-1.:1.;
   float guard=smoothstep(.002,.023+pile*1.05,eye);
   float len=pile*variation.x*guard;
   vec3 tuft=normalize(normal+groom*.74);
   vec3 curl=cross(normal,groom)*(.18*variation.z+.26*(variation.y-.5));
   vec3 bend=groom*.42+curl;
   vec3 q=base+model*(len*t*(tuft+bend*(t-.52)));
   vec3 tangent=model*(tuft+bend*(2.*t-.52));
   float depth=5.-q.z;
   vec2 direction=tangent.xy+tangent.z*q.xy/depth;
   vec2 across=vec2(-direction.y,direction.x)/max(.0001,length(direction));
   float magnification=camera.w/(depth*camera.z);
   float width=max(1.,magnification*.00385)*(.95+.32*variation.y)*(1.-.79*t);
   vec2 screen=camera.xy+q.xy*magnification+side*width*across;
   gl_Position=vec4(2.*screen/viewport-1.,-q.z/3.,1.);
   strand=vec2(side,t);
   vec3 fil=normalize(n+.22*model*groom);
   tint=fiberColor(fil,view,t,(variation.y-.5)*.47+variation.z*.104)*(.87+.13*guard);
  }\`, \`precision highp float;
   in vec3 tint;
   in vec2 strand;
   out vec4 pixel;
   void main(){
    float opacity=(1.-smoothstep(.38,1.,abs(strand.x)))*(1.-smoothstep(.72,1.,strand.y));
    if(opacity<.04)discard;
    pixel=vec4(tint,opacity*.9);
   }\`);
    const apply = uniforms(program), viewport = gl.getUniformLocation(program, "viewport");
    const vao = gl.createVertexArray(), data = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, data);
    for (let i = 0; i < 4; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 48, 12 * i);
      gl.vertexAttribDivisor(i, 1);
    }
    gl.bindVertexArray(null);
    let source, profile, count;
    return (width, matrix, camera, body, face, color, eyes, length) => {
      const key = body.join(",");
      if (source !== shape || profile !== key) {
        const roots = seedPile(shape, body);
        gl.bindBuffer(gl.ARRAY_BUFFER, data);
        gl.bufferData(gl.ARRAY_BUFFER, roots, gl.STATIC_DRAW);
        count = roots.length / 12;
        source = shape;
        profile = key;
      }
      apply(matrix, camera, body, face, color, eyes, length);
      gl.uniform1f(viewport, width);
      gl.bindVertexArray(vao);
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 6, count);
      gl.depthMask(true);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 4, 4, count);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(null);
    };
  }
  function createGPU() {
    const buffer = document.createElement("canvas"), gl = buffer.getContext("webgl2", { antialias: false, depth: true });
    if (!gl) return null;
    function link(vert, frag) {
      const program2 = gl.createProgram();
      for (const [type, body] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, "#version 300 es\\n" + body);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
        gl.attachShader(program2, s);
        gl.deleteShader(s);
      }
      gl.linkProgram(program2);
      if (!gl.getProgramParameter(program2, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program2));
      return program2;
    }
    const program = link(\`void main(){
  vec2 corner=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(corner*2.-1.,0.,1.);
 }\`, \`precision highp float;
 uniform highp sampler2D fields;
 \${faceGLSL}
 out vec4 pixel;
 vec2 readField(vec2 p){return textureLod(fields,.5+p*vec2(\${scale / M},-\${scale / M}),0.).rg;}
 void main(){
  pixel=vec4(0.);
  gl_FragDepth=1.;
  float unit=camera.z;
  vec3 origin=inversePose*vec3(0.,0.,5.);
  vec3 dir=inversePose*vec3((gl_FragCoord.xy-camera.xy)*unit,-camera.w);
  vec3 inv=1./mix(dir,vec3(1e-8),lessThan(abs(dir),vec3(1e-8)));
  vec3 center=-origin*inv, extent=abs(inv)*vec3(1.,1.,body.w);
  vec3 lo=center-extent,hi=center+extent;
  float t=max(lo.x,max(lo.y,lo.z)),last=min(hi.x,min(hi.y,hi.z));
  float dt=.86/length(dir),lateral=length(dir.xy);
  for(int i=0;i<160;i++){
   if(t>last)return;
   vec3 q=origin+t*dir;
   vec2 field=readField(q.xy);
   if(field.r>.00065){t+=max(unit*.48,field.r)*dt;continue;}
   float m=max(0.,field.r+body.y),n=max(0.,abs(q.z)-body.x+body.y);
   float gap=m*m+n*n-body.y*body.y-body.z*field.g;
   if(gap>.00045*(m+n+body.y+.001)){
    float rate=2.*n*abs(dir.z)+(2.*m+2.6*body.z)*lateral;
    t+=max(unit*.48*dt,gap/max(rate,.00001));continue;
   }
   float eye=eyeDistance(q),white=clamp(.5-eye/unit,0.,1.);
   if(pile<=0.){pixel=vec4(mix(ink,vec3(1.),white),1.);return;}
   gl_FragDepth=.5-(5.-t*camera.w)/6.;
   vec2 du=vec2(.004,0.);
   vec2 grad=vec2(max(m,.0001),-.5*body.z);
   vec3 normal=vec3(dot(grad,readField(q.xy+du)-readField(q.xy-du)),
     dot(grad,readField(q.xy+du.yx)-readField(q.xy-du.yx)),.008*sign(q.z)*max(n,.0001));
   vec3 surfaceNormal=normalize(transpose(inversePose)*normal);
   vec3 view=normalize(-inverse(inversePose)*dir);
   vec3 under=fiberColor(surfaceNormal,view,.26,0.)*(.87+.13*smoothstep(0.,.045,eye));
   vec3 felt=mix(vec3(.93,.84,.79),vec3(1.,.993,.965),smoothstep(0.,.014,-eye));
   pixel=vec4(mix(under,felt,white),1.);return;
  }
 }\`);
    function uniforms(prog) {
      const loc = Object.fromEntries(["inversePose", "camera", "body", "face", "ink", "eyeL", "eyeR", "axisL", "axisR", "pile"].map((n) => [n, gl.getUniformLocation(prog, n)]));
      return (matrix, camera, body, face, color, eyes, length) => {
        gl.useProgram(prog);
        gl.uniform1f(loc.pile, length);
        gl.uniformMatrix3fv(loc.inversePose, false, matrix);
        gl.uniform4fv(loc.camera, camera);
        gl.uniform4fv(loc.body, body);
        gl.uniform4fv(loc.face, face);
        gl.uniform3fv(loc.ink, color);
        eyes.forEach(({ r, h, bend, axis }, i) => {
          gl.uniform3f(i ? loc.eyeR : loc.eyeL, r, h, bend);
          gl.uniform4fv(i ? loc.axisR : loc.axisL, axis);
        });
      };
    }
    const apply = uniforms(program);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const param of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, param, gl.LINEAR);
    let cached, fur;
    buffer.onwebglcontextlost = () => {
      gpu = null;
      render(lastPose || rest());
    };
    function paint(width, matrix, camera, body, face, color, eyes, length) {
      if (cached !== shape) {
        const data = new Float32Array(2 * M * M);
        for (let i = 0; i < M * M; i++) {
          data[2 * i] = shape.field[i];
          data[2 * i + 1] = shape.pressure[i];
        }
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, M, M, 0, gl.RG, gl.FLOAT, data);
        cached = shape;
      }
      if (buffer.width !== width) buffer.width = buffer.height = width;
      gl.viewport(0, 0, width, width);
      if (length) {
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        gl.clear(gl.DEPTH_BUFFER_BIT);
      } else gl.disable(gl.DEPTH_TEST);
      apply(matrix, camera, body, face, color, eyes, length);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (length) {
        fur ??= pilePass(gl, link, uniforms);
        fur(width, matrix, camera, body, face, color, eyes, length);
      }
      return buffer;
    }
    paint.dispose = () => {
      buffer.onwebglcontextlost = null;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
    return paint;
  }
  let gpu;
  try {
    gpu = createGPU();
  } catch (e) {
    console.warn(e);
  }
  async function exportPNG(size = 1024) {
    if (!shape || !lastPose) throw Error("\\u8BF7\\u7B49\\u89D2\\u8272\\u52A0\\u8F7D\\u5B8C\\u6210\\u518D\\u5BFC\\u51FA");
    if (!Number.isInteger(size) || size < 1 || size > 2048) throw Error("PNG \\u8FB9\\u957F\\u5E94\\u4E3A 1\\u20132048 \\u7684\\u6574\\u6570");
    const image = document.createElement("canvas");
    const target = image.getContext("2d");
    if (!target) throw Error("\\u65E0\\u6CD5\\u521B\\u5EFA\\u5BFC\\u51FA\\u753B\\u5E03");
    render(lastPose, target, size);
    return new Promise((resolve, reject) => image.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(Error("PNG \\u7F16\\u7801\\u5931\\u8D25\\uFF0C\\u8BF7\\u5C1D\\u8BD5\\u8F83\\u5C0F\\u5C3A\\u5BF8"));
    }, "image/png"));
  }
  function render(pose, output = ctx, width = max(1, Math.round(canvas.getBoundingClientRect().width * devicePixelRatio)), svgMask = false) {
    if (!shape) return;
    const { a, b, c, blink, lift, stretch, lookX, lookY, wink, wide, smile, squint } = pose;
    const dest = output.canvas;
    if (dest.width !== width || dest.height !== width) dest.width = dest.height = width;
    const N = width, px = width / 900;
    const { field, cx, cy, room, radius, pressure, peak, bounds } = shape;
    const settings = appearance(), H = settings.depth / 100, L = min(H, 0.35) * settings.bevel / 100;
    const puff = settings.puff / 100, bulge = puff * (puff + 2 * L / max(0.01, peak));
    const halfZ = max(1e-5, H + puff * peak);
    const base = min(1.12, room * 1.46), size = settings.eyeSize / 100, face = base * size;
    const halfSpacing = base * 0.302 * (0.45 + 0.55 * size), eyeR = 0.164 * face * (1 + 0.14 * wide), eyeH = 0.19 * face * (1 + 0.22 * wide);
    const travel = min(0.17 * base, max(0, room - Math.hypot(halfSpacing, eyeH) - eyeR));
    const faceX = cx + travel * lookX, faceY = cy + travel * lookY;
    const eyelids = ["L", "R"].map((side, i) => {
      const closed = max(blink, i ? wink : 0, pose["close" + side]), tilt = pose["tilt" + side], joy = smile * pose["joy" + side];
      const angle = (tilt + joy + squint) * PI / 2;
      const r = eyeR * pose["width" + side] * (1 - 0.53 * closed) * max(0.18, 1 - 0.5 * joy - 0.39 * squint - 0.35 * min(1, abs(tilt)));
      const reach = halfSpacing * 0.92 - r;
      const h = min(eyeH * pose["length" + side] * (1 - closed) * (1 - 0.16 * squint - 0.1 * abs(tilt)), max(0, reach) / max(0.01, abs(sin(angle))));
      const bend = h * max(-0.95, min(0.95, 0.57 * joy + 0.12 * abs(tilt) + pose["bend" + side]));
      return { r, h, bend, axis: [sin(angle), cos(angle), pose["out" + side] * base, pose["up" + side] * base] };
    });
    const color = svgMask ? 0 : parseInt(ink.slice(1), 16), red = color >> 16, green = color >> 8 & 255, blue = color & 255;
    const A = cos(a), B = sin(a), C = cos(b), D = sin(b), E = cos(c), F = sin(c);
    let bound2 = radius * radius + H * H;
    for (let i = 1; i < bounds.length; i++) if (bounds[i]) bound2 = max(bound2, bounds[i] + (H - L + sqrt(L * L + bulge * i / 128)) ** 2);
    const pile = !svgMask && settings.material === "plush" ? 0.028 + 135e-5 * settings.furLength : 0;
    const d = 5, f = sqrt(d * d - 1), view = max(1.33, 1.04 * f * sqrt(bound2 / (d * d - bound2))) / pose.scale;
    const sy = 1 + stretch, sxz = sqrt(sy);
    output.clearRect(0, 0, width, width);
    output.globalAlpha = svgMask ? 1 : opacity / 100;
    if (gpu) {
      const res = Math.ceil(1.5 * width), k = res / 900;
      const matrix = [
        A * E * sxz,
        (C * F - D * B * E) / sy,
        (D * F + C * B * E) * sxz,
        -A * F * sxz,
        (C * E + D * B * F) / sy,
        (D * E - C * B * F) * sxz,
        -B * sxz,
        -D * A / sy,
        C * A * sxz
      ];
      const target = gpu(
        res,
        matrix,
        [(450 + pose.shift) * k, (450 + lift) * k, 2 * view / (720 * k), f],
        [H, L, bulge, halfZ],
        [faceX, faceY, halfSpacing, eyeR],
        [red / 255, green / 255, blue / 255],
        eyelids,
        pile
      );
      output.drawImage(target, 0, 0, width, width);
      return;
    }
    if (layer.width !== N) layer.width = layer.height = N;
    const frame = surface.createImageData(N, N), p = frame.data;
    const depth = pile ? new Float32Array(N * N).fill(-Infinity) : null;
    const unit = 2 * view / (720 * px), ox = -B * d * sxz, oy = -D * A * d / sy, oz = C * A * d * sxz;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const u = (i + 0.5 - N / 2 - pose.shift * px) * unit, v = (N / 2 + lift * px - j - 0.5) * unit;
      const ax = u * E - v * F, ay = u * F + v * E, az = B * ax - A * f;
      const dx = (A * ax + B * f) * sxz, dy = (C * ay - D * az) / sy, dz = (D * ay + C * az) * sxz;
      const tx = -ox / dx, ty = -oy / dy, tz = -oz / dz, rx = abs(1 / dx), ry = abs(1 / dy), rz = abs(halfZ / dz);
      let t = max(tx - rx, ty - ry, tz - rz);
      const end = min(tx + rx, ty + ry, tz + rz);
      if (t > end) continue;
      const dt = 0.86 / sqrt(dx * dx + dy * dy + dz * dz), lateral = sqrt(dx * dx + dy * dy);
      for (let step = 0; step < 160 && t <= end; step++) {
        const x = ox + t * dx, y = oy + t * dy, z = oz + t * dz;
        const edge = sdf(field, x, y);
        if (edge > 65e-5) {
          t += max(unit * 0.48, edge) * dt;
          continue;
        }
        const m = max(0, edge + L), n = max(0, abs(z) - H + L);
        const residual = m * m + n * n - L * L - bulge * sdf(pressure, x, y);
        if (residual > 45e-5 * (m + n + L + 1e-3)) {
          const rate = 2 * n * abs(dz) + (2 * m + 2.6 * bulge) * lateral;
          t += max(unit * 0.48 * dt, residual / max(rate, 1e-5));
          continue;
        }
        const white = max(0, min(1, 0.5 - eyeGap(x, y, z, eyelids, faceX, faceY, halfSpacing) / unit));
        if (depth) depth[j * N + i] = d - t * f;
        const k = (j * N + i) * 4;
        p[k] = red + (255 - red) * white;
        p[k + 1] = green + (255 - green) * white;
        p[k + 2] = blue + (255 - blue) * white;
        p[k + 3] = 255;
        break;
      }
    }
    if (depth) drawPileCPU(p, depth, [H, L, bulge], N, unit, pose, eyelids, faceX, faceY, halfSpacing, pile, red, green, blue);
    surface.putImageData(frame, 0, 0);
    output.drawImage(layer, 0, 0);
  }
  function ease(t, a, b) {
    const u = min(1, max(0, (t - a) / (b - a)));
    return u * u * (3 - 2 * u);
  }
  const pulse = (t, a, b, c) => ease(t, a, b) - ease(t, b, c);
  const hold = (t, a, b, c, d) => ease(t, a, b) - ease(t, c, d);
  const arc = (t, a, b) => t > a && t < b ? 4 * (t - a) * (b - t) / (b - a) ** 2 : 0;
  const closeAt = (t, peak) => pulse(t, peak - 95, peak, peak + 120);
  function rest(still = false) {
    return {
      a: still ? yaw : 0,
      b: still ? pitch : 0,
      c: still ? roll : 0,
      scale: 1,
      bendL: 0,
      bendR: 0,
      closeL: 0,
      closeR: 0,
      blink: 0,
      wink: 0,
      wide: 0,
      smile: 0,
      squint: 0,
      lookX: 0,
      lookY: 0,
      lift: 0,
      shift: 0,
      stretch: 0,
      tiltL: 0,
      tiltR: 0,
      widthL: 1,
      widthR: 1,
      lengthL: 1,
      lengthR: 1,
      upL: 0,
      upR: 0,
      outL: 0,
      outR: 0,
      joyL: 1,
      joyR: 1
    };
  }
  const library = {
    blink: [780, (p, t) => {
      p.blink = max(closeAt(t, 150), closeAt(t, 446));
      p.b -= p.blink * 0.065;
      p.c += 0.12 * pulse(t, 0, 420, 780);
    }],
    wink: [1080, (p, t) => {
      const lean = hold(t, 0, 260, 530, 960);
      p.c -= 0.29 * lean;
      p.a -= 0.16 * lean;
      p.wink = hold(t, 170, 277, 468, 625);
      p.lift = 20 * pulse(t, 55, 294, 590);
      p.wide = 0.45 * lean;
    }],
    look: [3130, (p, t) => {
      const l = hold(t, 125, 580, 1240, 1690), r = hold(t, 1700, 2120, 2690, 3130), mid2 = hold(t, 1240, 1690, 1700, 2120);
      p.a += -0.36 * l + 0.38 * r;
      p.b += 0.23 * l + 0.08 * r + 0.31 * mid2;
      p.c += 0.16 * l - 0.21 * r;
      p.lookX = -0.82 * hold(t, 0, 171, 1110, 1450) + 0.66 * hold(t, 1560, 1730, 2630, 2990);
      p.lookY = 0.45 * hold(t, 60, 270, 1100, 1330) - 0.28 * r + 0.17 * hold(t, 2300, 2420, 2670, 2830);
      p.blink = closeAt(t, 776);
      p.shift = -13 * l + 9 * r;
    }],
    doubt: [2400, (p, t) => {
      const lock = hold(t, 0, 285, 1810, 2400), lower = hold(t, 820, 1220, 1670, 2130);
      p.lookX = -0.5 * hold(t, 0, 145, 1730, 2170);
      p.lookY = 0.25 * lock - 0.88 * lower;
      p.a -= 0.12 * lock;
      p.b += 0.27 * lock - 0.29 * lower;
      p.c += 0.19 * lock - 0.34 * hold(t, 370, 688, 1460, 2010);
      p.tiltL = 0.95 * hold(t, 366, 535, 1660, 1950);
      p.tiltR = 0.78 * hold(t, 401, 570, 1710, 2010);
      p.upR = 0.055 * hold(t, 534, 781, 1480, 1730);
      p.lengthR -= 0.23 * lower;
      p.widthL -= 0.17 * lower;
      p.lift = -14 * lower;
      p.blink = closeAt(t, 1910);
    }],
    puzzle: [2580, (p, t) => {
      const first = hold(t, 165, 548, 904, 1270), second = hold(t, 1050, 1520, 2e3, 2580);
      p.a += -0.18 * first + 0.21 * second;
      p.c += 0.36 * first - 0.4 * second;
      p.lookX = -0.58 * hold(t, 0, 151, 848, 1040) + 0.52 * hold(t, 983, 1130, 1910, 2270);
      p.lookY = 0.28 * first - 0.23 * second;
      const left = hold(t, 210, 389, 908, 1110), right = hold(t, 1175, 1420, 1850, 2260);
      p.tiltL = 0.82 * left;
      p.lengthL += 0.16 * right - 0.21 * left;
      p.upL = 0.067 * right - 0.032 * left;
      p.tiltR = 0.79 * right;
      p.lengthR += 0.2 * left - 0.18 * right;
      p.upR = 0.074 * left - 0.038 * right;
      p.blink = closeAt(t, 1030);
      p.shift = -19 * first + 26 * second;
      p.lift = 12 * first - 7 * second;
    }],
    curious: [2120, (p, t) => {
      const glance = hold(t, 0, 210, 1540, 1950), lean = hold(t, 140, 660, 1650, 2120);
      p.lookX = -0.59 * glance;
      p.lookY = 0.45 * glance;
      p.a -= 0.29 * lean;
      p.b += 0.32 * lean;
      p.c += 0.42 * lean + 0.06 * pulse(t, 370, 620, 820);
      p.shift = -32 * lean;
      p.wide = glance;
      p.blink = closeAt(t, 1150);
    }],
    happy: [1870, (p, t) => {
      const joy = hold(t, 235, 315, 1520, 1600), hop = arc(t, 356, 875) + 0.39 * arc(t, 973, 1260);
      const dip = pulse(t, 137, 302, 406) + 0.84 * pulse(t, 820, 912, 1010) + 0.4 * pulse(t, 1210, 1300, 1460);
      p.wide = 0.8 * pulse(t, 0, 130, 235);
      p.smile = joy;
      p.blink = max(hold(t, 150, 237, 295, 394), hold(t, 1430, 1530, 1595, 1740));
      p.upR = 0.044 * pulse(t, 310, 437, 684);
      p.upL = 0.036 * joy;
      p.upR += 0.036 * joy;
      p.outL = p.outR = 0.016 * joy;
      p.b += 0.1 * hop - 0.16 * dip;
      p.c += 0.27 * pulse(t, 182, 602, 1080) - 0.09 * pulse(t, 965, 1260, 1750);
      p.lift = 59 * hop - 19 * dip;
      p.stretch = 0.048 * hop - 0.091 * dip;
    }],
    nod: [1230, (p, t) => {
      const dip = pulse(t, 144, 348, 604) + 0.63 * pulse(t, 590, 760, 1100);
      p.b += 0.11 * pulse(t, 0, 118, 270) - 0.55 * dip + 0.06 * pulse(t, 940, 1080, 1230);
      p.lookY = -0.48 * dip;
      p.lift = -22 * dip;
      p.blink = closeAt(t, 345);
      p.stretch = -0.044 * dip;
    }],
    shake: [1320, (p, t) => {
      const wave = sin(4 * PI * t / 1320) * hold(t, 0, 140, 890, 1320);
      p.a += 0.55 * wave;
      p.c -= 0.09 * wave;
      p.shift = 17 * wave;
      p.squint = 0.76 * hold(t, 0, 165, 845, 1240);
      p.lookX = -0.42 * wave;
    }],
    jump: [1260, (p, t) => {
      const flight = arc(t, 210, 795) + 0.25 * arc(t, 893, 1140), press = pulse(t, 0, 155, 240) + pulse(t, 743, 843, 958) + 0.34 * pulse(t, 1100, 1160, 1260);
      p.lift = 85 * flight - 28 * press;
      p.stretch = 0.075 * flight - 0.13 * press;
      p.b += 0.23 * flight - 0.15 * press;
      p.c -= 0.19 * pulse(t, 210, 450, 820);
      p.blink = closeAt(t, 840);
      p.lookY = 0.65 * flight;
    }],
    spin: [1570, (p, t) => {
      const spin = ease(t, 210, 1280);
      p.a += 2 * PI * spin - 0.25 * pulse(t, 0, 215, 440) + 0.14 * pulse(t, 1100, 1270, 1570);
      p.c += 0.17 * sin(2 * PI * spin);
      p.lift = 36 * arc(t, 200, 1300);
      p.blink = closeAt(t, 1360);
    }],
    surprise: [1360, (p, t) => {
      const startled = hold(t, 65, 220, 780, 1240);
      p.wide = 1.2 * startled;
      p.lookY = 0.45 * startled;
      p.b += 0.18 * startled;
      p.c -= 0.13 * startled;
      p.lift = 50 * pulse(t, 55, 232, 490) + 9 * pulse(t, 500, 625, 770);
      p.stretch = 0.08 * pulse(t, 70, 183, 366) - 0.065 * pulse(t, 374, 490, 613);
      p.blink = closeAt(t, 988);
    }],
    idle: [6400, (p, t) => {
      const breath = sin(4 * PI * t / 6400), glance = hold(t, 1460, 1890, 2750, 3280);
      p.lift = 9 * breath;
      p.stretch = 0.018 * breath;
      p.lookX = -0.72 * glance;
      p.lookY = 0.32 * glance;
      p.c += 0.05 * sin(2 * PI * t / 6400);
      p.a -= 0.14 * hold(t, 1620, 2200, 2800, 3420);
      p.blink = max(closeAt(t, 2350), closeAt(t, 5580));
    }],
    listen: [3720, (p, t) => {
      const beat = pulse(t, 1250, 1470, 1840) + 0.58 * pulse(t, 1950, 2140, 2430);
      p.a = 0.09;
      p.c = 0.26 + 0.05 * sin(2 * PI * t / 3720);
      p.b = 0.16 - 0.17 * beat;
      p.lift = 8 - 11 * beat;
      p.lookX = 0.31;
      p.wide = 0.45;
      p.blink = closeAt(t, 2900);
    }],
    think: [7460, (p, t) => {
      const seek = hold(t, 551, 1060, 2160, 2590), weigh = hold(t, 2260, 2740, 4270, 4960);
      const check2 = hold(t, 4540, 5060, 5480, 5870), idea = hold(t, 5730, 5940, 6470, 7220);
      p.a = -0.32 * seek + 0.23 * weigh + 0.09 * check2;
      p.b = 0.06 + 0.27 * seek + 0.14 * weigh - 0.24 * check2 + 0.21 * idea;
      p.c = 0.18 * seek - 0.19 * weigh + 0.06 * check2 - 0.06 * idea;
      p.lookX = -0.67 * hold(t, 367, 520, 2040, 2220) + 0.58 * hold(t, 2110, 2270, 4010, 4300);
      p.lookY = 0.5 * hold(t, 390, 632, 3230, 3700) - 0.52 * check2 + 0.42 * idea;
      p.blink = max(closeAt(t, 1490), closeAt(t, 5470), closeAt(t, 6890));
      p.tiltL = 0.9 * hold(t, 2940, 3120, 4840, 5130);
      p.tiltR = 0.81 * hold(t, 2990, 3210, 4040, 4320);
      p.upR = 0.052 * hold(t, 4030, 4280, 4670, 5100);
      p.lengthR += 0.18 * check2;
      p.wide = idea;
      p.lift = -9 * check2 + 19 * idea + 12 * pulse(t, 5710, 5970, 6190);
      p.stretch = 0.05 * pulse(t, 5710, 5920, 6210);
    }],
    work: [3200, (p, t) => {
      const row = t % 1600, scan = ease(row, 0, 1250) - ease(row, 1250, 1600);
      p.lookX = 1.56 * scan - 0.78;
      p.lookY = -0.32;
      p.a = 0.48 * scan - 0.24;
      p.b = -0.13 - 0.09 * sin(2 * PI * t / 3200);
      p.c = 0.06 - 0.12 * scan;
      p.squint = 0.43;
      p.blink = closeAt(t, 2960);
    }],
    talk: [2800, (p, t) => {
      const beat = pulse(t, 0, 162, 356) + 0.48 * pulse(t, 350, 500, 650) + 0.82 * pulse(t, 645, 853, 1120) + pulse(t, 1460, 1680, 1930) + 0.56 * pulse(t, 1940, 2090, 2300);
      p.a = 0.08 * sin(2 * PI * t / 2800);
      p.c = -0.1 * cos(2 * PI * t / 2800);
      p.b = 0.18 + 0.1 * beat;
      p.stretch = 0.069 * beat;
      p.wide = 0.6 * beat;
      p.lift = 17 * beat;
      p.blink = closeAt(t, 2500);
    }]
  };
  let expression = "auto", gaze = "auto";
  const expressions = {
    neutral: {},
    bright: { wide: 1 },
    focused: { squint: 0.82 },
    happy: { smile: 1, upL: 0.036, upR: 0.036 },
    curious: { lengthL: 1.18, upL: 0.06, lengthR: 0.84 },
    doubt: { tiltL: 0.95, tiltR: 0.78, upR: 0.055 },
    puzzled: { tiltL: 0.82, lengthL: 0.79, lengthR: 1.2, upR: 0.074 },
    wink: { wink: 1 },
    closed: { blink: 1 }
  };
  function withEyes(p) {
    if (expression !== "auto") {
      const neutral = rest();
      for (const key of ["wink", "wide", "smile", "squint", "tiltL", "tiltR", "bendL", "bendR", "closeL", "closeR", "widthL", "widthR", "lengthL", "lengthR", "upL", "upR", "outL", "outR", "joyL", "joyR"]) p[key] = neutral[key];
      Object.assign(p, expressions[expression]);
    }
    if (gaze !== "auto") {
      p.lookX = gaze.x;
      p.lookY = gaze.y;
    }
    return p;
  }
  return {
    expressions,
    library,
    rest,
    exportPNG,
    async load(text, current) {
      shape = await decodeShape(text, current);
    },
    paint(p) {
      expression = controls.expression;
      gaze = controls.gaze;
      lastPose = withEyes(p);
      render(lastPose, ctx, renderSize);
    },
    dispose() {
      gpu?.dispose();
      gpu = null;
      shape = null;
    }
  };
}

// player.mjs
function mountPersona(canvas, project, { renderSize } = {}) {
  check(canvas?.getContext && canvas.getContext("2d"), "\\u9700\\u8981\\u53EF\\u7528\\u7684 2D canvas");
  check(project?.version === 1 && typeof project.svg === "string", "\\u9700\\u8981 Persona Studio v1 \\u9879\\u76EE");
  const controls = structuredClone(project.controls);
  check(/^#[0-9a-f]{6}$/i.test(controls.color), "\\u65E0\\u6548\\u989C\\u8272");
  controls.material ??= "flat";
  controls.furLength ??= 55;
  check(["flat", "plush"].includes(controls.material), "\\u65E0\\u6548\\u6750\\u8D28");
  for (const [key, low, high] of [["eyeSize", 35, 130], ["depth", 0, 100], ["bevel", 0, 100], ["puff", 0, 100], ["furLength", 0, 100], ["yaw", -180, 180], ["pitch", -90, 90], ["roll", -180, 180]]) {
    const value = controls[key];
    check(Number.isFinite(value) && value >= low && value <= high, \`\\u65E0\\u6548\\u53C2\\u6570 \${key}\`);
  }
  const rig = createRig(canvas, controls, renderSize);
  const loops = /* @__PURE__ */ new Set(["idle", "listen", "think", "work", "talk"]);
  const hasMotion = (name) => check(Object.hasOwn(rig.library, name), \`\\u672A\\u77E5\\u52A8\\u4F5C \${name}\`);
  const hasExpression = (name) => check(name === "auto" || Object.hasOwn(rig.expressions, name), \`\\u672A\\u77E5\\u773C\\u795E \${name}\`);
  const validGaze = (gaze) => check(gaze === "auto" || [gaze?.x, gaze?.y].every((v) => Number.isFinite(v) && Math.abs(v) <= 1), "\\u89C6\\u7EBF\\u5750\\u6807\\u5E94\\u5728 -1 \\u5230 1 \\u4E4B\\u95F4");
  try {
    for (const item of project.expressions ?? []) {
      validateExpression(item);
      rig.expressions[item.id] = toPose(item.values);
    }
    for (const item of structuredClone(project.motions ?? [])) {
      const track = compile(item, rig.expressions, rig.library, rig.rest());
      rig.library[item.id] = track;
      if (item.loop) loops.add(item.id);
    }
    hasExpression(controls.expression);
    validGaze(controls.gaze);
  } catch (error) {
    rig.dispose();
    throw error;
  }
  let loaded = false, disposed = false, raf = 0, started = null, active = null;
  function refresh() {
    if (!loaded || disposed) return;
    const p = rig.rest(!active);
    if (active) rig.library[active.name][1](p, active.time);
    rig.paint(p);
  }
  function tick(now) {
    if (!loaded || disposed || !active?.running) return;
    started ??= now;
    const duration = rig.library[active.name][0];
    const elapsed = (now - started) * active.speed;
    if (elapsed >= duration && !active.loop) {
      const { name } = active;
      active = null;
      refresh();
      canvas.dispatchEvent(new CustomEvent("personaend", { detail: { name } }));
      return;
    }
    active.time = elapsed % duration;
    refresh();
    raf = requestAnimationFrame(tick);
  }
  const observer = new ResizeObserver(refresh);
  function destroy() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    observer.disconnect();
    window.removeEventListener("resize", refresh);
    rig.dispose();
  }
  const ready = rig.load(project.svg, () => !disposed).then(() => {
    if (disposed) return;
    loaded = true;
    if (!renderSize) {
      observer.observe(canvas);
      window.addEventListener("resize", refresh);
    }
    refresh();
    if (active?.running) raf = requestAnimationFrame(tick);
  }).catch((err) => {
    destroy();
    throw err;
  });
  return {
    ready,
    motions: Object.keys(rig.library),
    async exportPNG(size = 1024) {
      if (!loaded) await ready;
      check(!disposed, "\\u64AD\\u653E\\u5668\\u5DF2\\u9500\\u6BC1");
      return rig.exportPNG(size);
    },
    play(name = project.selected, { loop = loops.has(name), speed = 1 } = {}) {
      hasMotion(name);
      check(Number.isFinite(speed) && speed > 0, "speed \\u9700\\u5927\\u4E8E 0");
      cancelAnimationFrame(raf);
      started = null;
      active = { name, time: 0, loop, speed, running: true };
      if (loaded && !disposed) raf = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(raf);
      active = null;
      refresh();
    },
    seek(name, ms) {
      hasMotion(name);
      check(Number.isFinite(ms) && ms >= 0 && ms <= rig.library[name][0], "\\u65F6\\u95F4\\u8D85\\u51FA\\u52A8\\u4F5C\\u8303\\u56F4");
      cancelAnimationFrame(raf);
      active = { name, time: ms, running: false };
      refresh();
    },
    setExpression(name = "auto") {
      hasExpression(name);
      controls.expression = name;
      refresh();
    },
    setMaterial(material, furLength = controls.furLength) {
      check(["flat", "plush"].includes(material) && Number.isFinite(furLength) && furLength >= 0 && furLength <= 100, "\\u8BF7\\u4F7F\\u7528 flat \\u6216 plush\\uFF0C\\u7ED2\\u957F\\u8303\\u56F4\\u4E3A 0\\u2013100");
      controls.material = material;
      controls.furLength = furLength;
      refresh();
    },
    lookAt(x, y) {
      const gaze = x === void 0 && y === void 0 ? "auto" : { x, y };
      validGaze(gaze);
      controls.gaze = gaze;
      refresh();
    },
    destroy
  };
}
export {
  mountPersona
};
`,"Persona.jsx":`'use client'

import { createElement, useEffect, useRef } from 'react'
import { mountPersona } from './persona-player.mjs'
import defaultProject from './bot.persona.json'

export default function Persona({ project = defaultProject, motion = 'idle', size = 160, loop, speed = 1, onEnd }) {
  const canvas = useRef(null)
  const player = useRef(null)

  useEffect(() => {
    const bot = mountPersona(canvas.current, project)
    player.current = bot
    bot.ready.catch(console.error)
    return () => { bot.destroy(); player.current = null }
  }, [project])

  useEffect(() => {
    const el = canvas.current
    function finished(event) { onEnd?.(event.detail.name) }
    el.addEventListener('personaend', finished)
    return () => el.removeEventListener('personaend', finished)
  }, [onEnd])

  useEffect(() => {
    if (motion) player.current.play(motion, {loop, speed})
    else player.current.stop()
  }, [project, motion, loop, speed])

  return createElement('canvas', {
    ref: canvas, 'aria-label': project.name, role: 'img',
    style: { display: 'block', width: size, height: size },
  })
}
`,"Persona.d.ts":`import type { ReactElement } from 'react'
import type { PersonaProject } from './persona-player.mjs'

export interface PersonaProps {
  project?: PersonaProject
  motion?: string | null
  size?: number
  loop?: boolean
  speed?: number
  onEnd?: (motion: string) => void
}

export default function Persona(props: PersonaProps): ReactElement
`,"README.md":"# Bot Avatar Lab \u7F51\u9875\u63A5\u5165\n\n\u53CC\u51FB `index.html` \u53EF\u79BB\u7EBF\u9884\u89C8\u89D2\u8272\uFF0C\u70B9\u51FB\u52A8\u4F5C\u6309\u94AE\u5373\u53EF\u770B\u5230\u5BF9\u5E94\u7684 ID\u3002\u9884\u89C8\u9875\u81EA\u5E26\u4E00\u4EFD\u89D2\u8272\u6570\u636E\uFF0C\u4FEE\u6539\u65C1\u8FB9\u7684 JSON \u53EA\u4F1A\u5F71\u54CD\u5F15\u7528\u5B83\u7684\u5E94\u7528\u3002\u64AD\u653E\u5668\u8FD0\u884C\u5728\u73B0\u4EE3\u6D4F\u89C8\u5668\u4E2D\uFF0C\u4F7F\u7528 Canvas\u3001ES \u6A21\u5757\u3001`structuredClone` \u548C `ResizeObserver`\uFF0C\u4F18\u5148\u4F7F\u7528 WebGL2\u3002\u64AD\u653E\u65E0\u9700\u8FDE\u63A5 Studio\u3001MCP \u6216 AI \u670D\u52A1\u3002\n\n`idle`\u3001`think` \u548C `nod` \u662F\u6240\u6709\u89D2\u8272\u90FD\u80FD\u64AD\u653E\u7684\u5185\u7F6E\u52A8\u4F5C\u3002\u6BCF\u4E2A\u89D2\u8272\u7684\u81EA\u5B9A\u4E49\u52A8\u4F5C\u4E0D\u540C\uFF0C\u8BF7\u4F7F\u7528\u968F\u5305 `bot.persona.json` \u4E2D `motions` \u6570\u7EC4\u91CC\u7684 `id`\u3002\u663E\u793A\u540D\u79F0 `label` \u4EC5\u4F9B\u754C\u9762\u4F7F\u7528\u3002\n\n## React / Vite\uFF08\u4EC5 React \u5305\uFF09\n\n\u5728\u5DF2\u6709\u7684 React \u9879\u76EE\u4E2D\uFF0C\u628A\u89E3\u538B\u540E\u7684 `Avatar` \u76EE\u5F55\u590D\u5236\u4E3A `src/Avatar`\uFF0C\u4FDD\u7559\u6587\u4EF6\u540D\u548C\u5927\u5C0F\u5199\u3002\u4E0B\u9762\u7684\u793A\u4F8B\u53EF\u653E\u5728 `src/App.jsx`\uFF0C\u9700\u8981\u9879\u76EE\u5DF2\u5B89\u88C5 React \u5E76\u652F\u6301\u5BFC\u5165 JSON\u3002TypeScript \u9879\u76EE\u8BF7\u4FDD\u7559 `Persona.d.ts` \u548C `persona-player.d.mts`\u3002\n\n```jsx\nimport React, { useState } from 'react'\nimport Persona from './Avatar/Persona.jsx'\nimport project from './Avatar/bot.persona.json'\n\nexport default function App() {\n  const [motion, setMotion] = useState('idle')\n  return <>\n    <Persona size={180} motion={motion} onEnd={() => setMotion('idle')} />\n    <button onClick={() => setMotion('nod')}>\u70B9\u5934</button>\n    <button onClick={() => setMotion('think')}>\u601D\u8003</button>\n    <button onClick={() => setMotion('idle')}>\u5F85\u673A</button>\n    {project.motions.map(({ id, label }) => (\n      <button key={id} onClick={() => setMotion(id)}>{label}</button>\n    ))}\n  </>\n}\n```\n\n\u7EC4\u4EF6\u4F1A\u5728\u6302\u8F7D\u65F6\u521B\u5EFA\u5B9E\u4F8B\uFF0C\u5728 `motion` \u53D8\u5316\u65F6\u5207\u6362\u52A8\u4F5C\uFF0C\u5378\u8F7D\u65F6\u91CA\u653E\u8D44\u6E90\u3002`size` \u4E3A\u6B63\u65B9\u5F62\u753B\u5E03\u7684 CSS \u50CF\u7D20\u3002\u4E00\u6B21\u6027\u52A8\u4F5C\u64AD\u5B8C\u4F1A\u89E6\u53D1 `onEnd`\uFF0C\u53EF\u7531\u4E1A\u52A1\u5C42\u51B3\u5B9A\u4E0B\u4E00\u4E2A\u52A8\u4F5C\u3002`loop` \u53EF\u4EE5\u8986\u76D6\u52A8\u4F5C\u7684\u9ED8\u8BA4\u5FAA\u73AF\u8BBE\u7F6E\u3002\n\n## \u666E\u901A HTML / JavaScript\n\n\u628A\u4E0B\u9762\u7684 HTML \u4E0E `persona-player.mjs`\u3001`bot.persona.json` \u653E\u5728\u540C\u4E00\u4E2A\u7531 HTTP \u6216 HTTPS \u63D0\u4F9B\u7684\u76EE\u5F55\u91CC\u3002\u6A21\u5757\u52A0\u8F7D\u53CA `fetch` \u9700\u8981\u7F51\u9875\u670D\u52A1\u5668\u3002\u82E5\u653E\u5728\u7AD9\u70B9\u7684 `/persona/` \u76EE\u5F55\uFF0C\u8DEF\u5F84\u524D\u7F00\u6539\u7528 `/persona/`\u3002\n\n```html\n<canvas id=\"bot\" style=\"width:180px;height:180px\" aria-label=\"\u52A8\u753B\u89D2\u8272\"></canvas>\n<script type=\"module\">\n  import { mountPersona } from './persona-player.mjs'\n  const response = await fetch('./bot.persona.json')\n  if (!response.ok) throw Error('\u8F7D\u5165\u89D2\u8272\u5931\u8D25')\n  const bot = mountPersona(document.querySelector('#bot'), await response.json())\n  await bot.ready\n  bot.play('idle')\n<\/script>\n```\n\n\u4FDD\u7559\u6B63\u65B9\u5F62 CSS \u5BBD\u9AD8\u3002\u6BCF\u4E2A\u5B9E\u4F8B\u4F7F\u7528\u5355\u72EC\u7684 `<canvas>`\u3002\u5728\u5355\u9875\u5E94\u7528\u79FB\u9664\u753B\u5E03\u65F6\u8C03\u7528 `bot.destroy()`\u3002\u4F7F\u7528\u652F\u6301 JSON \u6A21\u5757\u7684\u6253\u5305\u5DE5\u5177\u65F6\uFF0C\u76F4\u63A5\u5BFC\u5165 JSON \u5BF9\u8C61\u5373\u53EF\u7701\u53BB `fetch`\u3002\u542F\u7528\u4E25\u683C CSP \u7684\u7AD9\u70B9\u9700\u8981\u5141\u8BB8 `img-src blob:` \u4EE5\u4FBF\u6D4F\u89C8\u5668\u89E3\u7801 SVG\u3002\n\n## \u4E1A\u52A1\u63A7\u5236\n\n| \u8C03\u7528 | \u6548\u679C |\n|---|---|\n| `bot.play()` | \u64AD\u653E JSON \u7684 `selected` \u52A8\u4F5C |\n| `bot.play('think')` | \u5FAA\u73AF\u601D\u8003 |\n| `bot.play('nod', { speed: 0.8, loop: false })` | \u4EE5 0.8 \u500D\u901F\u70B9\u5934\u4E00\u6B21 |\n| `bot.setExpression('happy')` | \u56FA\u5B9A\u7B11\u773C\uFF0C`bot.setExpression()` \u6062\u590D\u8DDF\u968F\u52A8\u4F5C |\n| `bot.setMaterial('plush', 55)` | \u5B9E\u65F6\u5207\u6362\u4E3A\u6BDB\u7ED2\u6750\u8D28\uFF0C\u7ED2\u957F\u53EF\u8BBE\u4E3A 0\u2013100\u3002\u7528 `bot.setMaterial('flat')` \u6062\u590D\u7EAF\u8272 |\n| `bot.lookAt(-0.6, 0.4)` | \u5411\u5DE6\u4E0A\u770B\uFF0C\u53D6\u503C\u5728 \u22121 \u5230 1 \u4E4B\u95F4\uFF0C`bot.lookAt()` \u91CA\u653E\u89C6\u7EBF |\n| `bot.seek('nod', 310)` | \u505C\u5728\u70B9\u5934\u52A8\u4F5C\u7684\u7B2C 310 \u6BEB\u79D2 |\n| `await bot.exportPNG(1024)` | \u4FDD\u5B58\u5F53\u524D\u59FF\u6001\u4E3A\u900F\u660E PNG\uFF0C\u8FD4\u56DE `Blob`\u3002\u9ED8\u8BA4\u8FB9\u957F 1024\uFF0C\u652F\u6301 1\u20132048 \u7684\u6574\u6570\u3002\u53EF\u5148 `seek` \u5B9A\u4F4D\uFF0C\u518D\u5BFC\u51FA\u3002 |\n| `bot.stop()` | \u56DE\u5230\u57FA\u7840\u59FF\u52BF |\n| `bot.destroy()` | \u505C\u6B62\u64AD\u653E\u3001\u53D6\u6D88\u76D1\u542C\u5E76\u91CA\u653E GPU \u8D44\u6E90 |\n\n`bot.motions` \u5217\u51FA\u5F53\u524D\u89D2\u8272\u6240\u6709\u53EF\u64AD\u653E\u7684 ID\u3002\u5185\u7F6E\u5FAA\u73AF\u4E3A `idle`\u3001`listen`\u3001`think`\u3001`work`\u3001`talk`\uFF0C\u53E6\u5916\u6709 12 \u4E2A\u5185\u7F6E\u5355\u6B21\u52A8\u4F5C\u3002\u4F7F\u7528\u5916\u90E8\u4F20\u5165\u7684\u52A8\u4F5C ID \u65F6\uFF0C\u53EF\u5148\u7528 `bot.motions.includes(id)` \u5224\u65AD\u662F\u5426\u5B58\u5728\u3002\u5355\u6B21\u64AD\u653E\u5B8C\u6210\u540E\uFF0C\u753B\u5E03\u4F1A\u89E6\u53D1 `personaend`\uFF0C\u52A8\u4F5C ID \u5728 `event.detail.name`\u3002\u5E94\u7528\u8D1F\u8D23\u5C06\u5BF9\u8BDD\u7B49\u4E1A\u52A1\u72B6\u6001\u6620\u5C04\u5230\u52A8\u4F5C\u3002\n","persona-player.d.mts":`export interface PersonaProject {
  version: number
  name: string
  svg: string
  controls: object
  selected?: string
  motions?: object[]
  expressions?: object[]
}

export interface PersonaPlayer {
  readonly ready: Promise<void>
  readonly motions: string[]
  exportPNG(size?: number): Promise<Blob>
  play(name?: string, options?: {loop?: boolean, speed?: number}): void
  stop(): void
  seek(name: string, ms: number): void
  lookAt(x: number, y: number): void
  lookAt(): void
  setExpression(name?: string): void
  setMaterial(material: 'flat' | 'plush', furLength?: number): void
  destroy(): void
}

export function mountPersona(canvas: HTMLCanvasElement, project: PersonaProject): PersonaPlayer
`}});var lo=Qs(Di=>{F();var eo=Object.defineProperty,Zc=t=>eo(t,"__esModule",{value:!0}),Jc=(t,e)=>{for(var n in e)eo(t,n,{get:e[n],enumerable:!0})};Zc(Di);Jc(Di,{GIFEncoder:()=>ao,applyPalette:()=>cl,default:()=>wl,nearestColor:()=>fl,nearestColorIndex:()=>so,nearestColorIndexWithDistance:()=>oo,prequantize:()=>al,quantize:()=>sl,snapColorsToPalette:()=>dl});var el={signature:"GIF",version:"89a",trailer:59,extensionIntroducer:33,applicationExtensionLabel:255,graphicControlExtensionLabel:249,imageSeparator:44,signatureSize:3,versionSize:3,globalColorTableFlagMask:128,colorResolutionMask:112,sortFlagMask:8,globalColorTableSizeMask:7,applicationIdentifierSize:8,applicationAuthCodeSize:3,disposalMethodMask:28,userInputFlagMask:2,transparentColorFlagMask:1,localColorTableFlagMask:128,interlaceFlagMask:64,idSortFlagMask:32,localColorTableSizeMask:7};function to(t=256){let e=0,n=new Uint8Array(t);return{get buffer(){return n.buffer},reset(){e=0},bytesView(){return n.subarray(0,e)},bytes(){return n.slice(0,e)},writeByte(i){r(e+1),n[e]=i,e++},writeBytes(i,s=0,o=i.length){r(e+o);for(let a=0;a<o;a++)n[e++]=i[a+s]},writeBytesView(i,s=0,o=i.byteLength){r(e+o),n.set(i.subarray(s,s+o),e),e+=o}};function r(i){var s=n.length;if(s>=i)return;var o=1024*1024;i=Math.max(i,s*(s<o?2:1.125)>>>0),s!=0&&(i=Math.max(i,256));let a=n;n=new Uint8Array(i),e>0&&n.set(a.subarray(0,e),0)}}var Ii=12,Ks=5003,tl=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function nl(t,e,n,r,i=to(512),s=new Uint8Array(256),o=new Int32Array(Ks),a=new Int32Array(Ks)){let c=o.length,l=Math.max(2,r);s.fill(0),a.fill(0),o.fill(-1);let u=0,d=0,f=l+1,h=f,m=!1,y=h,w=(1<<y)-1,A=1<<f-1,S=A+1,b=A+2,C=0,_=n[0],q=0;for(let Z=c;Z<65536;Z*=2)++q;q=8-q,i.writeByte(l),z(A);let M=n.length;for(let Z=1;Z<M;Z++)e:{let R=n[Z],J=(R<<Ii)+_,Y=R<<q^_;if(o[Y]===J){_=a[Y];break e}let ce=Y===0?1:c-Y;for(;o[Y]>=0;)if(Y-=ce,Y<0&&(Y+=c),o[Y]===J){_=a[Y];break e}z(_),_=R,b<1<<Ii?(a[Y]=b++,o[Y]=J):(o.fill(-1),b=A+2,m=!0,z(A))}return z(_),z(S),i.writeByte(0),i.bytesView();function z(Z){for(u&=tl[d],d>0?u|=Z<<d:u=Z,d+=y;d>=8;)s[C++]=u&255,C>=254&&(i.writeByte(C),i.writeBytesView(s,0,C),C=0),u>>=8,d-=8;if((b>w||m)&&(m?(y=h,w=(1<<y)-1,m=!1):(++y,w=y===Ii?1<<y:(1<<y)-1)),Z==S){for(;d>0;)s[C++]=u&255,C>=254&&(i.writeByte(C),i.writeBytesView(s,0,C),C=0),u>>=8,d-=8;C>0&&(i.writeByte(C),i.writeBytesView(s,0,C),C=0)}}}var rl=nl;function no(t,e,n){return t<<8&63488|e<<2&992|n>>3}function ro(t,e,n,r){return t>>4|e&240|(n&240)<<4|(r&240)<<8}function io(t,e,n){return t>>4<<8|e&240|n>>4}function Hr(t,e,n){return t<e?e:t>n?n:t}function gr(t){return t*t}function Zs(t,e,n){var r=0,i=1e100;let s=t[e],o=s.cnt,a=s.ac,c=s.rc,l=s.gc,u=s.bc;for(var d=s.fw;d!=0;d=t[d].fw){let h=t[d],m=h.cnt,y=o*m/(o+m);if(!(y>=i)){var f=0;n&&(f+=y*gr(h.ac-a),f>=i)||(f+=y*gr(h.rc-c),!(f>=i)&&(f+=y*gr(h.gc-l),!(f>=i)&&(f+=y*gr(h.bc-u),!(f>=i)&&(i=f,r=d))))}}s.err=i,s.nn=r}function zi(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function il(t,e){let n=e==="rgb444"?4096:65536,r=new Array(n),i=t.length;if(e==="rgba4444")for(let s=0;s<i;++s){let o=t[s],a=o>>24&255,c=o>>16&255,l=o>>8&255,u=o&255,d=ro(u,l,c,a),f=d in r?r[d]:r[d]=zi();f.rc+=u,f.gc+=l,f.bc+=c,f.ac+=a,f.cnt++}else if(e==="rgb444")for(let s=0;s<i;++s){let o=t[s],a=o>>16&255,c=o>>8&255,l=o&255,u=io(l,c,a),d=u in r?r[u]:r[u]=zi();d.rc+=l,d.gc+=c,d.bc+=a,d.cnt++}else for(let s=0;s<i;++s){let o=t[s],a=o>>16&255,c=o>>8&255,l=o&255,u=no(l,c,a),d=u in r?r[u]:r[u]=zi();d.rc+=l,d.gc+=c,d.bc+=a,d.cnt++}return r}function sl(t,e,n={}){let{format:r="rgb565",clearAlpha:i=!0,clearAlphaColor:s=0,clearAlphaThreshold:o=0,oneBitAlpha:a=!1}=n;if(!t||!t.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(t instanceof Uint8Array)&&!(t instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let c=new Uint32Array(t.buffer),l=n.useSqrt!==!1,u=r==="rgba4444",d=il(c,r),f=d.length,h=f-1,m=new Uint32Array(f+1);for(var y=0,A=0;A<f;++A){let re=d[A];if(re!=null){var w=1/re.cnt;u&&(re.ac*=w),re.rc*=w,re.gc*=w,re.bc*=w,d[y++]=re}}gr(e)/y<.022&&(l=!1);for(var A=0;A<y-1;++A)d[A].fw=A+1,d[A+1].bk=A,l&&(d[A].cnt=Math.sqrt(d[A].cnt));l&&(d[A].cnt=Math.sqrt(d[A].cnt));var S,b,C;for(A=0;A<y;++A){Zs(d,A,!1);var _=d[A].err;for(b=++m[0];b>1&&(C=b>>1,!(d[S=m[C]].err<=_));b=C)m[b]=S;m[b]=A}var q=y-e;for(A=0;A<q;){for(var M;;){var z=m[1];if(M=d[z],M.tm>=M.mtm&&d[M.nn].mtm<=M.tm)break;M.mtm==h?z=m[1]=m[m[0]--]:(Zs(d,z,!1),M.tm=A);var _=d[z].err;for(b=1;(C=b+b)<=m[0]&&(C<m[0]&&d[m[C]].err>d[m[C+1]].err&&C++,!(_<=d[S=m[C]].err));b=C)m[b]=S;m[b]=z}var Z=d[M.nn],R=M.cnt,J=Z.cnt,w=1/(R+J);u&&(M.ac=w*(R*M.ac+J*Z.ac)),M.rc=w*(R*M.rc+J*Z.rc),M.gc=w*(R*M.gc+J*Z.gc),M.bc=w*(R*M.bc+J*Z.bc),M.cnt+=Z.cnt,M.mtm=++A,d[Z.bk].fw=Z.fw,d[Z.fw].bk=Z.bk,Z.mtm=h}let Y=[];var ce=0;for(A=0;;++ce){let ue=Hr(Math.round(d[A].rc),0,255),re=Hr(Math.round(d[A].gc),0,255),de=Hr(Math.round(d[A].bc),0,255),K=255;u&&(K=Hr(Math.round(d[A].ac),0,255),a&&(K=K<=(typeof a=="number"?a:127)?0:255),i&&K<=o&&(ue=re=de=s,K=0));let Ae=u?[ue,re,de,K]:[ue,re,de];if(ol(Y,Ae)||Y.push(Ae),(A=d[A].fw)==0)break}return Y}function ol(t,e){for(let n=0;n<t.length;n++){let r=t[n],i=r[0]===e[0]&&r[1]===e[1]&&r[2]===e[2],s=r.length>=4&&e.length>=4?r[3]===e[3]:!0;if(i&&s)return!0}return!1}function $r(t,e){var n=0,r;for(r=0;r<t.length;r++){let i=t[r]-e[r];n+=i*i}return n}function Gr(t,e){return e>1?Math.round(t/e)*e:t}function al(t,{roundRGB:e=5,roundAlpha:n=10,oneBitAlpha:r=null}={}){let i=new Uint32Array(t.buffer);for(let s=0;s<i.length;s++){let o=i[s],a=o>>24&255,c=o>>16&255,l=o>>8&255,u=o&255;a=Gr(a,n),r&&(a=a<=(typeof r=="number"?r:127)?0:255),u=Gr(u,e),l=Gr(l,e),c=Gr(c,e),i[s]=a<<24|c<<16|l<<8|u<<0}}function cl(t,e,n="rgb565"){if(!t||!t.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(t instanceof Uint8Array)&&!(t instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let r=new Uint32Array(t.buffer),i=r.length,s=n==="rgb444"?4096:65536,o=new Uint8Array(i),a=new Array(s),c=n==="rgba4444";if(n==="rgba4444")for(let l=0;l<i;l++){let u=r[l],d=u>>24&255,f=u>>16&255,h=u>>8&255,m=u&255,y=ro(m,h,f,d),w=y in a?a[y]:a[y]=ll(m,h,f,d,e);o[l]=w}else{let l=n==="rgb444"?io:no;for(let u=0;u<i;u++){let d=r[u],f=d>>16&255,h=d>>8&255,m=d&255,y=l(m,h,f),w=y in a?a[y]:a[y]=ul(m,h,f,e);o[u]=w}}return o}function ll(t,e,n,r,i){let s=0,o=1e100;for(let a=0;a<i.length;a++){let c=i[a],l=c[3],u=xn(l-r);if(u>o)continue;let d=c[0];if(u+=xn(d-t),u>o)continue;let f=c[1];if(u+=xn(f-e),u>o)continue;let h=c[2];u+=xn(h-n),!(u>o)&&(o=u,s=a)}return s}function ul(t,e,n,r){let i=0,s=1e100;for(let o=0;o<r.length;o++){let a=r[o],c=a[0],l=xn(c-t);if(l>s)continue;let u=a[1];if(l+=xn(u-e),l>s)continue;let d=a[2];l+=xn(d-n),!(l>s)&&(s=l,i=o)}return i}function dl(t,e,n=5){if(!t.length||!e.length)return;let r=t.map(o=>o.slice(0,3)),i=n*n,s=t[0].length;for(let o=0;o<e.length;o++){let a=e[o];a.length<s?a=[a[0],a[1],a[2],255]:a.length>s?a=a.slice(0,3):a=a.slice();let c=oo(r,a.slice(0,3),$r),l=c[0],u=c[1];u>0&&u<=i&&(t[l]=a)}}function xn(t){return t*t}function so(t,e,n=$r){let r=1/0,i=-1;for(let s=0;s<t.length;s++){let o=t[s],a=n(e,o);a<r&&(r=a,i=s)}return i}function oo(t,e,n=$r){let r=1/0,i=-1;for(let s=0;s<t.length;s++){let o=t[s],a=n(e,o);a<r&&(r=a,i=s)}return[i,r]}function fl(t,e,n=$r){return t[so(t,e,n)]}function ao(t={}){let{initialCapacity:e=4096,auto:n=!0}=t,r=to(e),i=5003,s=new Uint8Array(256),o=new Int32Array(i),a=new Int32Array(i),c=!1;return{reset(){r.reset(),c=!1},finish(){r.writeByte(el.trailer)},bytes(){return r.bytes()},bytesView(){return r.bytesView()},get buffer(){return r.buffer},get stream(){return r},writeHeader:l,writeFrame(u,d,f,h={}){let{transparent:m=!1,transparentIndex:y=0,delay:w=0,palette:A=null,repeat:S=0,colorDepth:b=8,dispose:C=-1}=h,_=!1;if(n?c||(_=!0,l(),c=!0):_=!!h.first,d=Math.max(0,Math.floor(d)),f=Math.max(0,Math.floor(f)),_){if(!A)throw new Error("First frame must include a { palette } option");pl(r,d,f,A,b),Js(r,A),S>=0&&ml(r,S)}let q=Math.round(w/10);hl(r,C,q,m,y);let M=!!A&&!_;gl(r,d,f,M?A:null),M&&Js(r,A),yl(r,u,d,f,b,s,o,a)}};function l(){co(r,"GIF89a")}}function hl(t,e,n,r,i){t.writeByte(33),t.writeByte(249),t.writeByte(4),i<0&&(i=0,r=!1);var s,o;r?(s=1,o=2):(s=0,o=0),e>=0&&(o=e&7),o<<=2,t.writeByte(0|o|0|s),en(t,n),t.writeByte(i||0),t.writeByte(0)}function pl(t,e,n,r,i=8){let a=Oi(r.length)-1,c=128|i-1<<4|0|a,l=0,u=0;en(t,e),en(t,n),t.writeBytes([c,l,u])}function ml(t,e){t.writeByte(33),t.writeByte(255),t.writeByte(11),co(t,"NETSCAPE2.0"),t.writeByte(3),t.writeByte(1),en(t,e),t.writeByte(0)}function Js(t,e){let n=1<<Oi(e.length);for(let r=0;r<n;r++){let i=[0,0,0];r<e.length&&(i=e[r]),t.writeByte(i[0]),t.writeByte(i[1]),t.writeByte(i[2])}}function gl(t,e,n,r){if(t.writeByte(44),en(t,0),en(t,0),en(t,e),en(t,n),r){let o=Oi(r.length)-1;t.writeByte(128|o)}else t.writeByte(0)}function yl(t,e,n,r,i=8,s,o,a){rl(n,r,e,i,t,s,o,a)}function en(t,e){t.writeByte(e&255),t.writeByte(e>>8&255)}function co(t,e){for(var n=0;n<e.length;n++)t.writeByte(e.charCodeAt(n))}function Oi(t){return Math.max(Math.ceil(Math.log2(t)),1)}var wl=ao});var ca=Qs(()=>{F()});F();var lr=Ys(lo(),1);F();var Le=Uint8Array,Je=Uint16Array,qi=Int32Array,Wi=new Le([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hi=new Le([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),uo=new Le([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),yo=function(t,e){for(var n=new Je(31),r=0;r<31;++r)n[r]=e+=1<<t[r-1];for(var i=new qi(n[30]),r=1;r<30;++r)for(var s=n[r];s<n[r+1];++s)i[s]=s-n[r]<<5|r;return{b:n,r:i}},wo=yo(Wi,2),bl=wo.b,Vi=wo.r;bl[28]=258,Vi[258]=28;var bo=yo(Hi,0),lf=bo.b,fo=bo.r,Ni=new Je(32768);for(ye=0;ye<32768;++ye)qt=(ye&43690)>>1|(ye&21845)<<1,qt=(qt&52428)>>2|(qt&13107)<<2,qt=(qt&61680)>>4|(qt&3855)<<4,Ni[ye]=((qt&65280)>>8|(qt&255)<<8)>>1;var qt,ye,br=(function(t,e,n){for(var r=t.length,i=0,s=new Je(e);i<r;++i)t[i]&&++s[t[i]-1];var o=new Je(e);for(i=1;i<e;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(n){a=new Je(1<<e);var c=15-e;for(i=0;i<r;++i)if(t[i])for(var l=i<<4|t[i],u=e-t[i],d=o[t[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)a[Ni[d]>>c]=l}else for(a=new Je(r),i=0;i<r;++i)t[i]&&(a[i]=Ni[o[t[i]-1]++]>>15-t[i]);return a}),vn=new Le(288);for(ye=0;ye<144;++ye)vn[ye]=8;var ye;for(ye=144;ye<256;++ye)vn[ye]=9;var ye;for(ye=256;ye<280;++ye)vn[ye]=7;var ye;for(ye=280;ye<288;++ye)vn[ye]=8;var ye,Xr=new Le(32);for(ye=0;ye<32;++ye)Xr[ye]=5;var ye,Al=br(vn,9,0);var xl=br(Xr,5,0);var Ao=function(t){return(t+7)/8|0},xo=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new Le(t.subarray(e,n))};var vl=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Dn=function(t,e,n){var r=new Error(e||vl[t]);if(r.code=t,Error.captureStackTrace&&Error.captureStackTrace(r,Dn),!n)throw r;return r};var Wt=function(t,e,n){n<<=e&7;var r=e/8|0;t[r]|=n,t[r+1]|=n>>8},yr=function(t,e,n){n<<=e&7;var r=e/8|0;t[r]|=n,t[r+1]|=n>>8,t[r+2]|=n>>16},Ui=function(t,e){for(var n=[],r=0;r<t.length;++r)t[r]&&n.push({s:r,f:t[r]});var i=n.length,s=n.slice();if(i<=1){var o=i&&n[0].s,a=new Le(o+1);return a[o]=1,{t:a,l:1}}n.sort(function(q,M){return q.f-M.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var h=s[0].s,r=1;r<i;++r)s[r].s>h&&(h=s[r].s);var m=new Je(h+1),y=Li(n[d-1],m,0);if(y>e){var r=0,w=0,A=y-e,S=1<<A;for(s.sort(function(M,z){return m[z.s]-m[M.s]||M.f-z.f});r<i;++r){var b=s[r].s;if(m[b]>e)w+=S-(1<<y-m[b]),m[b]=e;else break}for(w>>=A;w>0;){var C=s[r].s;m[C]<e?w-=1<<e-m[C]++-1:++r}for(;r>=0&&w;--r){var _=s[r].s;m[_]==e&&(--m[_],++w)}y=e}return{t:new Le(m),l:y}},Li=function(t,e,n){return t.s==-1?Math.max(Li(t.l,e,n+1),Li(t.r,e,n+1)):e[t.s]=n},ho=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new Je(++e),r=0,i=t[0],s=1,o=function(c){n[r++]=c},a=1;a<=e;++a)if(t[a]==i&&a!=e)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=t[a]}return{c:n.subarray(0,r),n:e}},wr=function(t,e){for(var n=0,r=0;r<e.length;++r)n+=t[r]*e[r];return n},vo=function(t,e,n){var r=n.length,i=Ao(e+2);t[i]=r,t[i+1]=r>>8,t[i+2]=t[i]^255,t[i+3]=t[i+1]^255;for(var s=0;s<r;++s)t[i+s+4]=n[s];return(i+4+r)*8},po=function(t,e,n,r,i,s,o,a,c,l,u){Wt(e,u++,n),++i[256];for(var d=Ui(i,15),f=d.t,h=d.l,m=Ui(s,15),y=m.t,w=m.l,A=ho(f),S=A.c,b=A.n,C=ho(y),_=C.c,q=C.n,M=new Je(19),z=0;z<S.length;++z)++M[S[z]&31];for(var z=0;z<_.length;++z)++M[_[z]&31];for(var Z=Ui(M,7),R=Z.t,J=Z.l,Y=19;Y>4&&!R[uo[Y-1]];--Y);var ce=l+5<<3,ue=wr(i,vn)+wr(s,Xr)+o,re=wr(i,f)+wr(s,y)+o+14+3*Y+wr(M,R)+2*M[16]+3*M[17]+7*M[18];if(c>=0&&ce<=ue&&ce<=re)return vo(e,u,t.subarray(c,c+l));var de,K,Ae,Be;if(Wt(e,u,1+(re<ue)),u+=2,re<ue){de=br(f,h,0),K=f,Ae=br(y,w,0),Be=y;var Fe=br(R,J,0);Wt(e,u,b-257),Wt(e,u+5,q-1),Wt(e,u+10,Y-4),u+=14;for(var z=0;z<Y;++z)Wt(e,u+3*z,R[uo[z]]);u+=3*Y;for(var Te=[S,_],De=0;De<2;++De)for(var Ce=Te[De],z=0;z<Ce.length;++z){var $=Ce[z]&31;Wt(e,u,Fe[$]),u+=R[$],$>15&&(Wt(e,u,Ce[z]>>5&127),u+=Ce[z]>>12)}}else de=Al,K=vn,Ae=xl,Be=Xr;for(var z=0;z<a;++z){var L=r[z];if(L>255){var $=L>>18&31;yr(e,u,de[$+257]),u+=K[$+257],$>7&&(Wt(e,u,L>>23&31),u+=Wi[$]);var it=L&31;yr(e,u,Ae[it]),u+=Be[it],it>3&&(yr(e,u,L>>5&8191),u+=Hi[it])}else yr(e,u,de[L]),u+=K[L]}return yr(e,u,de[256]),u+K[256]},Tl=new qi([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),El=new Le(0),Cl=function(t,e,n,r,i,s){var o=s.z==null?t.length:s.z,a=new Le(r+o+5*(1+Math.ceil(o/7e3))+i),c=a.subarray(r,a.length-i),l=s.l,u=(s.r||0)&7,d=s.w||0;if(e){u&&(c[0]=s.r>>3);for(var f=Tl[e-1],h=f>>13,m=f&8191,y=(1<<n)-1,w=s.p||new Je(32768),A=s.h||new Je(y+1),S=Math.ceil(n/3),b=2*S,C=function(g){return(t[g]^t[g+1]<<S^t[g+2]<<b)&y},_=new qi(25e3),q=new Je(288),M=new Je(32),z=0,Z=0,R=s.i||0,J=0,Y=d;R+2<o;++R){var ce=C(R),ue=R&32767,re=A[ce];if(w[ue]=re,A[ce]=ue,d<=R){var de=o-R;if((z>7e3||J>24576)&&(de>423||!l)){u=po(t,c,0,_,q,M,Z,J,Y,R-Y,u),J=z=Z=0,Y=R;for(var K=0;K<286;++K)q[K]=0;for(var K=0;K<30;++K)M[K]=0}var Ae=2,Be=0,Fe=m,Te=ue-re&32767;if(de>2&&ce==C(R-Te))for(var De=Math.min(h,de)-1,Ce=Math.min(32767,R),$=Math.min(258,de);Te<=Ce&&--Fe&&ue!=re;){if(t[R+Ae]==t[R+Ae-Te]){for(var L=0;L<$&&t[R+L]==t[R+L-Te];++L);if(L>Ae){if(Ae=L,Be=Te,L>De)break;for(var it=Math.min(Te,L-2),Re=0,K=0;K<it;++K){var hn=R-Te+K&32767,_i=w[hn],Fn=hn-_i&32767;Fn>Re&&(Re=Fn,re=hn)}}}ue=re,re=w[ue],Te+=ue-re&32767}if(Be){_[J++]=268435456|Vi[Ae]<<18|fo[Be];var pn=Vi[Ae]&31,ur=fo[Be]&31;Z+=Wi[pn]+Hi[ur],++q[257+pn],++M[ur],d=R+Ae,++z}else _[J++]=t[R],++q[t[R]]}}for(R=Math.max(R,d);R<o;++R)_[J++]=t[R],++q[t[R]];u=po(t,c,l,_,q,M,Z,J,Y,R-Y,u),l||(s.r=u&7|c[u/8|0]<<3,u-=7,s.h=A,s.p=w,s.i=R)}else{for(var Pi=Math.max(o,d+l),R=d;R<Pi;R+=65535){var p=R+65535;p>=o&&(c[u/8|0]=l,p=o),u=vo(c,u+1,t.subarray(R,p))}s.i=o}return xo(a,0,r+Ao(u)+i)},kl=(function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var n=e,r=9;--r;)n=(n&1&&-306674912)^n>>>1;t[e]=n}return t})(),Sl=function(){var t=-1;return{p:function(e){for(var n=t,r=0;r<e.length;++r)n=kl[n&255^e[r]]^n>>>8;t=n},d:function(){return~t}}};var _l=function(t,e,n,r,i){if(!i&&(i={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new Le(s.length+t.length);o.set(s),o.set(t,s.length),t=o,i.w=s.length}return Cl(t,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,r,i)},Gi=function(t,e){var n={};for(var r in t)n[r]=t[r];for(var r in e)n[r]=e[r];return n};var Ve=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8},tn=function(t,e,n){for(;n;++e)n-=t[e]=n%256,n/=256};function Pl(t,e){return _l(t,e||{},0,0)}var To=function(t,e,n,r){for(var i in t){var s=t[i],o=e+i,a=r;Array.isArray(s)&&(a=Gi(r,s[1]),s=s[0]),ArrayBuffer.isView(s)?n[o]=[s,a]:(n[o+="/"]=[new Le(0),a],To(s,o,n,r))}},mo=typeof TextEncoder<"u"&&new TextEncoder,Bl=typeof TextDecoder<"u"&&new TextDecoder,Fl=0;try{Bl.decode(El,{stream:!0}),Fl=1}catch{}function Qr(t,e){if(e){for(var n=new Le(t.length),r=0;r<t.length;++r)n[r]=t.charCodeAt(r);return n}if(mo)return mo.encode(t);for(var i=t.length,s=new Le(t.length+(t.length>>1)),o=0,a=function(u){s[o++]=u},r=0;r<i;++r){if(o+5>s.length){var c=new Le(o+8+(i-r<<1));c.set(s),s=c}var l=t.charCodeAt(r);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|t.charCodeAt(++r)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return xo(s,0,o)}var Eo=function(t){var e=0;if(t)for(var n in t){var r=t[n].length;e+=r+4}return e>65535&&Dn(9),e},ji=function(t,e,n){return Math.max(t,e,n)>4294967295?n<0?20:28:0},go=function(t,e,n,r,i,s,o,a){var c=r.length,l=a&&a.length,u=n.extra,d=n.size;u&&u[1]&&Dn(9),Ve(t,e,o>=0?33639248:67324752),e+=4,o>=0&&(t[e++]=20,t[e++]=n.os),t[e]=20,e+=2,t[e++]=n.flag<<1|(s<0&&8),t[e++]=i&&8,t[e++]=n.compression,t[e++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),h=f.getFullYear()-1980;if((h<0||h>119)&&Dn(10),Ve(t,e,h<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s>=0){var m=ji(d,s,o);if(m){var y=new Le(m-4);u=Gi(u||{},{1:y}),tn(y,0,d),tn(y,8,s),o>=0&&(tn(y,16,o),o=4294967295),d=s=4294967295}Ve(t,e,n.crc),Ve(t,e+4,s),Ve(t,e+8,d)}Ve(t,e+12,c),Ve(t,e+14,Eo(u)),e+=16,o>=0&&(Ve(t,e,l),Ve(t,e+6,n.attrs),Ve(t,e+10,o),e+=14),t.set(r,e),e+=c;for(var w in u){var A=u[w],S=A.length;Ve(t,e,+w),Ve(t,e+2,S),t.set(A,e+4),e+=4+S}return l&&(t.set(a,e),e+=l),e},Rl=function(t,e){return t>65535||e>4294967295?98:22},Ml=function(t,e,n,r,i,s){(r>65535||s>4294967295)&&(Ve(t,e,101075792),t[e+4]=44,t[e+12]=t[e+14]=45,tn(t,e+24,r),tn(t,e+32,r),tn(t,e+40,i),tn(t,e+48,s),Ve(t,e+56,117853008),tn(t,e+64,e+n),t[e+72]=1,r=65535,i=s=4294967295,e+=76),Ve(t,e,101010256),Ve(t,e+8,r),Ve(t,e+10,r),Ve(t,e+12,i),Ve(t,e+16,s)};function Co(t,e){e||(e={});var n=Object.create(null),r=[];To(t,"",n,e);var i=0,s=0;for(var o in n){var a=n[o],c=a[0],l=a[1],u=l.level==0?0:8,d=Qr(o),f=d.length,h=l.comment,m=h&&Qr(h),y=m?m.length:0,w=Eo(l.extra);f>65535&&Dn(11),y>65535&&Dn(15);var A=u?Pl(c,l):c,S=A.length,b=Sl();b.p(c),r.push(Gi(l,{size:c.length,crc:b.d(),c:A,f:d,m,u:f!=o.length||m&&h.length!=y,o:i,compression:u}));var C=30+f+w+ji(c.length,S,-1)+S;s+=C+46+f+w+ji(c.length,S,i)+y,i+=C}for(var _=new Le(s+Rl(r.length,i)),q=i,M=s-i,z=0;z<r.length;++z){var d=r[z];_.set(d.c,go(_,d.o,d,d.f,d.u,d.c.length,-1)),i=go(_,i,d,d.f,d.u,d.c.length,d.o,d.m)}return Ml(_,i,0,r.length,M,q),_}F();F();F();function x(t){if(!t)throw new Error("Assertion failed.")}var Il=Math.PI/180,Kr=180/Math.PI,Ar=t=>{let e=(t%360+360)%360;if(e===0||e===90||e===180||e===270)return e;throw new Error(`Invalid rotation ${t}.`)},Ki=[1,0,0,0,1,0,0,0,1],_o=(t,e,n)=>{let[r,i,,s,o]=t,a=Math.abs(r)*e+Math.abs(s)*n,c=Math.abs(i)*e+Math.abs(o)*n;return Un(Un(ko(-e/2,-n/2),t),ko(a/2,c/2))},Po=t=>{let[e,n]=t,r=Math.atan2(n,zl(t)?-e:e);return Ar(ti(r*Kr,90))},zl=t=>{let[e,n,,r,i]=t;return e*i-n*r<0},Zr=t=>{let e=t*Il,n=Math.round(Math.cos(e)),r=Math.round(Math.sin(e));return[n,r,0,-r,n,0,0,0,1]},ko=(t,e)=>[1,0,0,0,1,0,t,e,1],Bo=(t,e)=>[t,0,0,0,e,0,0,0,1],Un=(t,e)=>{let n=new Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[3*r+i]=t[3*r]*e[i]+t[3*r+1]*e[3+i]+t[3*r+2]*e[6+i];return n},Fo=(t,e,n,r)=>({rotation:Ar(t+(e?-n:n)),flip:e!==r}),Oe=t=>t&&t[t.length-1],Bt=t=>t>=0&&t<2**32,Zi=t=>t>=-(2**31)&&t<2**31,P=t=>{let e=0;for(;t.readBits(1)===0&&e<32;)e++;if(e>=32)throw new Error("Invalid exponential-Golomb code.");return 2**e-1+t.readBits(e)};var Ft=t=>{let e=P(t);return e%2===0?-(e/2):(e+1)/2},Se=t=>t.constructor===Uint8Array?t:ArrayBuffer.isView(t)?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):new Uint8Array(t),et=t=>t.constructor===DataView?t:ArrayBuffer.isView(t)?new DataView(t.buffer,t.byteOffset,t.byteLength):new DataView(t),Ol=typeof globalThis.TextEncoder<"u"?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(e=""){let n=new Uint8Array(3*e.length),r=0;for(let i=0;i<e.length;i++){let s=e.charCodeAt(i);if(s<128)n[r++]=s;else if(s<2048)n[r++]=192|s>>6,n[r++]=128|s&63;else if(s<55296||s>57343)n[r++]=224|s>>12,n[r++]=128|s>>6&63,n[r++]=128|s&63;else{let o=i+1<e.length?e.charCodeAt(i+1):0;s<56320&&o>=56320&&o<=57343?(s=65536+(s-55296<<10)+(o-56320),i++,n[r++]=240|s>>18,n[r++]=128|s>>12&63,n[r++]=128|s>>6&63,n[r++]=128|s&63):(n[r++]=239,n[r++]=191,n[r++]=189)}}return n.slice(0,r)}};var Ie=new Ol;var bt={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12};var At={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18};var xt={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9};var Jr=t=>!t||t.primaries==null&&t.transfer==null&&t.matrix==null&&t.fullRange==null;var xr=t=>t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer||ArrayBuffer.isView(t),nn=class{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let e,n=new Promise(i=>{let s=!1;e=()=>{s||(i(),this.pending--,s=!0)}}),r=this.currentPromise;return this.currentPromise=n,this.pending++,await r,e}};var Ji=t=>[...t].map(e=>e.toString(16).padStart(2,"0")).join("");var es=t=>(t=t>>1&1431655765|(t&1431655765)<<1,t=t>>2&858993459|(t&858993459)<<2,t=t>>4&252645135|(t&252645135)<<4,t=t>>8&16711935|(t&16711935)<<8,t=t>>16&65535|(t&65535)<<16,t>>>0);var ts=(t,e,n)=>{let r=0,i=t.length-1,s=-1;for(;r<=i;){let o=r+(i-r+1)/2|0;n(t[o])<=e?(s=o,r=o+1):i=o-1}return s};var sn=()=>{let t,e;return{promise:new Promise((r,i)=>{t=r,e=i}),resolve:t,reject:e}};var Ne=t=>{throw new Error(`Unexpected value: ${t}`)},ns=(t,e,n)=>{let r=t.getUint8(e),i=t.getUint8(e+1),s=t.getUint8(e+2);return n?r|i<<8|s<<16:r<<16|i<<8|s};var rs=(t,e,n,r)=>{n=n>>>0,n=n&16777215,r?(t.setUint8(e,n&255),t.setUint8(e+1,n>>>8&255),t.setUint8(e+2,n>>>16&255)):(t.setUint8(e,n>>>16&255),t.setUint8(e+1,n>>>8&255),t.setUint8(e+2,n&255))};var Vn=(t,e,n)=>Math.max(e,Math.min(n,t)),Ro=(t,e,n)=>t+(e-t)*n;var ei="und";var ti=(t,e)=>Math.round(t/e)*e,ni=(t,e)=>Math.round(t*e)/e;var is=(t,e)=>Math.floor(t*e)/e;var Mo=t=>{let e=0;for(;t!==0;)t&=t-1,e++;return e},Dl=/^[a-z]{3}$/,Io=t=>Dl.test(t),on=1e6*(1+Number.EPSILON);var zo=(t,e)=>{let n=t<0?-1:1;t=Math.abs(t);let r=0,i=1,s=1,o=0,a=t;for(;;){let c=Math.floor(a),l=c*s+r,u=c*o+i;if(u>e)return{num:n*s,den:o};if(r=s,i=o,s=l,o=u,a=1/(a-c),!isFinite(a))break}return{num:n*s,den:o}},Yr=class{constructor(){this.currentPromise=Promise.resolve()}call(e){let n=this.currentPromise.then(e);return this.currentPromise=n.catch(()=>{}),n}},$i=null,vr=()=>$i!==null?$i:$i=!!(typeof navigator<"u"&&(navigator.vendor?.match(/apple/i)||/AppleWebKit/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent)||/\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))),Xi=null,Nn=()=>Xi!==null?Xi:Xi=typeof navigator<"u"&&navigator.userAgent?.includes("Firefox"),Qi=null,Oo=()=>Qi!==null?Qi:Qi=!!(typeof navigator<"u"&&(navigator.vendor?.includes("Google Inc")||/Chrome/.test(navigator.userAgent))),Yi=null,Do=()=>{if(Yi!==null)return Yi;if(typeof navigator>"u")return null;let t=/\bChrome\/(\d+)/.exec(navigator.userAgent);return t?Yi=Number(t[1]):null};var Uo=t=>typeof globalThis.isSecureContext<"u"&&!globalThis.isSecureContext?`${t} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`:`${t} is not available in this environment.`,Vo=t=>t instanceof DOMException&&t.name==="QuotaExceededError"&&/reclaimed/i.test(t.message),Ul=(async()=>{})().constructor,ut=t=>t instanceof Ul||t instanceof Promise?!0:typeof t?.then=="function";var Ln=function*(t){for(let e in t){let n=t[e];n!==void 0&&(yield{key:e,value:n})}},No=t=>{switch(t.toLowerCase()){case"image/jpeg":case"image/jpg":return".jpg";case"image/png":return".png";case"image/gif":return".gif";case"image/webp":return".webp";case"image/bmp":return".bmp";case"image/svg+xml":return".svg";case"image/tiff":return".tiff";case"image/avif":return".avif";case"image/x-icon":case"image/vnd.microsoft.icon":return".ico";default:return null}};var Lo=(t,e)=>{if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0},jo=()=>{Symbol.dispose??=Symbol("Symbol.dispose")},ss=t=>typeof t=="number"&&!Number.isNaN(t);var qo=(t,e)=>{let n=-1,r=1/0;for(let i=0;i<t.length;i++){let s=e(t[i]);(n===-1||s<r)&&(r=s,n=i)}return n};var jn=t=>{x(Number.isInteger(t.num)),x(Number.isInteger(t.den)),x(t.den!==0);let e=Math.abs(t.num),n=Math.abs(t.den);for(;n!==0;){let i=e%n;e=n,n=i}let r=e||1;return{num:t.num/r,den:t.den/r}},Wo=(t,e)=>{if(typeof t!="object"||!t)throw new TypeError(`${e} must be an object.`);if(!Number.isInteger(t.left)||t.left<0)throw new TypeError(`${e}.left must be a non-negative integer.`);if(!Number.isInteger(t.top)||t.top<0)throw new TypeError(`${e}.top must be a non-negative integer.`);if(!Number.isInteger(t.width)||t.width<0)throw new TypeError(`${e}.width must be a non-negative integer.`);if(!Number.isInteger(t.height)||t.height<0)throw new TypeError(`${e}.height must be a non-negative integer.`)};var So=new Map,Ho=(t,e)=>{let n=globalThis[Symbol.for("mediabunny:workerUrl")];if(n!==void 0&&typeof n!="string"&&!(n instanceof URL))throw new TypeError("globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.");if(n!==void 0)return new Worker(n,{name:t});let r=So.get(e);return r||(r=URL.createObjectURL(new Blob([`(${e.toString()})();`],{type:"text/javascript"})),So.set(e,r)),new Worker(r,{name:t})};var Go=t=>new Promise(e=>setTimeout(e,t));var ri=t=>Array.isArray(t)?t:[t],rn=class{constructor(){this._listeners=new Map}on(e,n,r){this._listeners.has(e)||this._listeners.set(e,new Set);let i={fn:n,once:r?.once??!1};return this._listeners.get(e).add(i),()=>{this._listeners.get(e)?.delete(i)}}_emit(...e){let[n,r]=e,i=this._listeners.get(n);if(i){for(let s of[...i])if(i.has(s)){s.once&&i.delete(s);try{s.fn(r)}catch(o){console.error(o)}}}}};var $o=t=>t!==null&&typeof t=="object"&&Object.getPrototypeOf(t)===Object.prototype&&Object.values(t).every(e=>typeof e=="string");var Rt;(function(t){t[t.Silent=0]="Silent",t[t.Errors=1]="Errors",t[t.Warnings=2]="Warnings",t[t.Info=3]="Info"})(Rt||(Rt={}));var ze=class t{constructor(){}static get level(){return t._level}static set level(e){if(e!==Rt.Silent&&e!==Rt.Errors&&e!==Rt.Warnings&&e!==Rt.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");t._level=e}static get _emitter(){return t._emitterInstance??=new rn}static on(e,n,r){return t._emitter.on(e,n,r)}static _error(...e){t._emitter._emit("error",e),t._level>=Rt.Errors&&console.error(...e)}static _warn(...e){t._emitter._emit("warn",e),t._level>=Rt.Warnings&&console.warn(...e)}static _info(...e){t._emitter._emit("info",e),t._level>=Rt.Info&&console.info(...e)}};ze._level=Rt.Info;ze._emitterInstance=null;F();F();var Tr=class{constructor(e,n){if(this.data=e,this.mimeType=n,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(typeof n!="string")throw new TypeError("mimeType must be a string.")}},Er=class{constructor(e,n,r,i){if(this.data=e,this.mimeType=n,this.name=r,this.description=i,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(n!==void 0&&typeof n!="string")throw new TypeError("mimeType, when provided, must be a string.");if(r!==void 0&&typeof r!="string")throw new TypeError("name, when provided, must be a string.");if(i!==void 0&&typeof i!="string")throw new TypeError("description, when provided, must be a string.")}},Xo=t=>{if(!t||typeof t!="object")throw new TypeError("tags must be an object.");if(t.title!==void 0&&typeof t.title!="string")throw new TypeError("tags.title, when provided, must be a string.");if(t.description!==void 0&&typeof t.description!="string")throw new TypeError("tags.description, when provided, must be a string.");if(t.artist!==void 0&&typeof t.artist!="string")throw new TypeError("tags.artist, when provided, must be a string.");if(t.album!==void 0&&typeof t.album!="string")throw new TypeError("tags.album, when provided, must be a string.");if(t.albumArtist!==void 0&&typeof t.albumArtist!="string")throw new TypeError("tags.albumArtist, when provided, must be a string.");if(t.trackNumber!==void 0&&(!Number.isInteger(t.trackNumber)||t.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(t.tracksTotal!==void 0&&(!Number.isInteger(t.tracksTotal)||t.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(t.discNumber!==void 0&&(!Number.isInteger(t.discNumber)||t.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(t.discsTotal!==void 0&&(!Number.isInteger(t.discsTotal)||t.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(t.genre!==void 0&&typeof t.genre!="string")throw new TypeError("tags.genre, when provided, must be a string.");if(t.date!==void 0&&(!(t.date instanceof Date)||Number.isNaN(t.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(t.creationTime!==void 0&&t.creationTime!==null&&(!(t.creationTime instanceof Date)||Number.isNaN(t.creationTime.getTime())))throw new TypeError("tags.creationTime, when provided, must be a valid Date or null.");if(t.beatsPerMinute!==void 0&&(!Number.isInteger(t.beatsPerMinute)||t.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(t.lyrics!==void 0&&typeof t.lyrics!="string")throw new TypeError("tags.lyrics, when provided, must be a string.");if(t.images!==void 0){if(!Array.isArray(t.images))throw new TypeError("tags.images, when provided, must be an array.");for(let e of t.images){if(!e||typeof e!="object")throw new TypeError("Each image in tags.images must be an object.");if(!(e.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if(typeof e.mimeType!="string")throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(e.kind))throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");if(e.name!==void 0&&typeof e.name!="string")throw new TypeError("Each image.name, when provided, must be a string.");if(e.description!==void 0&&typeof e.description!="string")throw new TypeError("Each image.description, when provided, must be a string.")}}if(t.comment!==void 0&&typeof t.comment!="string")throw new TypeError("tags.comment, when provided, must be a string.");if(t.raw!==void 0){if(!t.raw||typeof t.raw!="object")throw new TypeError("tags.raw, when provided, must be an object.");for(let e of Object.values(t.raw))if(e!==null&&typeof e!="string"&&!(Array.isArray(e)&&e.every(n=>typeof n=="string"))&&!(e instanceof Uint8Array)&&!(Array.isArray(e)&&e.every(n=>n instanceof Uint8Array))&&!(e instanceof Tr)&&!(e instanceof Er)&&!$o(e))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, Uint8Array array, RichImageData, AttachedFile, Record<string, string>, or null.")}};var Qo=t=>{if(!t||typeof t!="object")throw new TypeError("disposition must be an object.");if(t.default!==void 0&&typeof t.default!="boolean")throw new TypeError("disposition.default must be a boolean.");if(t.primary!==void 0&&typeof t.primary!="boolean")throw new TypeError("disposition.primary must be a boolean.");if(t.forced!==void 0&&typeof t.forced!="boolean")throw new TypeError("disposition.forced must be a boolean.");if(t.original!==void 0&&typeof t.original!="boolean")throw new TypeError("disposition.original must be a boolean.");if(t.commentary!==void 0&&typeof t.commentary!="boolean")throw new TypeError("disposition.commentary must be a boolean.");if(t.hearingImpaired!==void 0&&typeof t.hearingImpaired!="boolean")throw new TypeError("disposition.hearingImpaired must be a boolean.");if(t.visuallyImpaired!==void 0&&typeof t.visuallyImpaired!="boolean")throw new TypeError("disposition.visuallyImpaired must be a boolean.")};F();F();F();var ve=class t{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),n=this.bytes[e]??0,r=7-(this.pos&7),i=(n&1<<r)>>r;return this.pos++,i}readBits(e){if(e===1)return this.readBit();let n=0;for(let r=0;r<e;r++)n=2*n+this.readBit();return n}writeBits(e,n){let r=this.pos+e;for(let i=this.pos;i<r;i++){let s=Math.floor(i/8),o=this.bytes[s],a=7-(i&7),c=Math.floor(n/2**(r-i-1))&1;o&=~(1<<a),o|=c<<a,this.bytes[s]=o}this.pos=r}copyBits(e,n){let r=0;for(r;r<e-7;r+=8)this.writeBits(8,n.readBits(8));let i=e-r;i>0&&this.writeBits(i,n.readBits(i))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,n=this.bytes[e]??0;return this.pos+=8,n}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new t(this.bytes);return e.pos=this.pos,e}};var Ht=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],qn=[-1,1,2,3,4,5,6,8],Vl=[1,2,3,4,6,7,17,19,20,21,22],ii=t=>{if(!t||t.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new ve(t),n=os(e),{frequencyIndex:r,sampleRate:i}=as(e),s=e.readBits(4),o=null;s>=1&&s<=7&&(o=qn[s]);let a=n,c=n===5||n===29,l=!1,u=i;(n===5||n===29)&&(l=n===29,u=as(e).sampleRate,a=os(e),a===22&&e.skipBits(4));let d=1024,f=null;if(Vl.includes(a)&&(d=e.readBits(1)?960:1024,s===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),f=Zo(e),o=Cr(f))),n!==5&&n!==29)for(;e.getBitsLeft()>15;){let h=e.pos;if(e.readBits(11)!==695){e.pos=h+1;continue}os(e)===5&&e.readBits(1)&&(c=!0,u=as(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(l=!!e.readBits(1)));break}return o!==null&&o>1&&(l=!1),{objectType:n,coreObjectType:a,frequencyIndex:r,channelConfiguration:s,coreSampleRate:i,outputSampleRate:u,outputNumberOfChannels:l&&o===1?2:o,frameLength:d,sbrPresent:c,programConfigElement:f}},os=t=>{let e=t.readBits(5);return e===31?32+t.readBits(6):e},as=t=>{let e=t.readBits(4);return e===15?{frequencyIndex:e,sampleRate:t.readBits(24)}:{frequencyIndex:e,sampleRate:e<Ht.length?Ht[e]:null}},si=t=>{let e=t.objectType===5||t.objectType===29,n=t.objectType===29,r=e?t.outputSampleRate/2:t.outputSampleRate,i=n?1:t.outputNumberOfChannels,s=t.programConfigElement?0:qn.indexOf(i);if(s===-1)throw new TypeError(`Unsupported number of channels: ${t.outputNumberOfChannels}`);let o=16;t.objectType>=32&&(o+=6),cs(r)===15&&(o+=24),e&&(o+=9,cs(t.outputSampleRate)===15&&(o+=24));let a=Math.ceil(o/8)+(t.programConfigElement?Nl(t.programConfigElement):0),c=new Uint8Array(a),l=new ve(c);return Yo(l,t.objectType),Ko(l,r),l.writeBits(4,s),e&&(Ko(l,t.outputSampleRate),Yo(l,2)),l.writeBits(3,0),t.programConfigElement&&Ll(l,t.programConfigElement),c.subarray(0,Math.ceil(l.pos/8))},Yo=(t,e)=>{e<32?t.writeBits(5,e):(t.writeBits(5,31),t.writeBits(6,e-32))},Ko=(t,e)=>{let n=cs(e);t.writeBits(4,n),n===15&&t.writeBits(24,e)},cs=t=>{let e=Ht.indexOf(t);return e===-1?15:e};var Nl=t=>64+t.comment.byteLength,Ll=(t,e)=>{t.writeBits(4,e.elementInstanceTag),t.writeBits(2,e.objectType),t.writeBits(4,e.samplingFrequencyIndex),t.writeBits(4,e.frontElements.length),t.writeBits(4,e.sideElements.length),t.writeBits(4,e.backElements.length),t.writeBits(2,e.lfeElementTags.length),t.writeBits(3,e.assocDataElementTags.length),t.writeBits(4,e.ccElements.length),t.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&t.writeBits(4,e.monoMixdownElementNumber),t.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&t.writeBits(4,e.stereoMixdownElementNumber),t.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(t.writeBits(2,e.matrixMixdown.index),t.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let n of[...e.frontElements,...e.sideElements,...e.backElements])t.writeBits(1,+n.isCpe),t.writeBits(4,n.tagSelect);for(let n of[...e.lfeElementTags,...e.assocDataElementTags])t.writeBits(4,n);for(let n of e.ccElements)t.writeBits(1,+n.isIndependentlySwitched),t.writeBits(4,n.tagSelect);t.pos=8*Math.ceil(t.pos/8),t.writeBits(8,e.comment.byteLength),t.bytes.set(e.comment,t.pos/8),t.pos+=8*e.comment.byteLength};var Wn=t=>{let e=new ve(t);if(e.readBits(3)!==5)return null;let n=Zo(e),r=e.pos/8;if(r>t.byteLength)throw new Error("Invalid ADTS frame: its program config element extends past the end of the frame.");return{programConfigElement:n,size:r}},Zo=t=>{let e=t.readBits(4),n=t.readBits(2),r=t.readBits(4),i=t.readBits(4),s=t.readBits(4),o=t.readBits(4),a=t.readBits(2),c=t.readBits(3),l=t.readBits(4),u=t.readBits(1)?t.readBits(4):null,d=t.readBits(1)?t.readBits(4):null,f=t.readBits(1)?{index:t.readBits(2),pseudoSurroundEnabled:!!t.readBits(1)}:null,h=q=>Array.from({length:q},()=>({isCpe:!!t.readBits(1),tagSelect:t.readBits(4)})),m=h(i),y=h(s),w=h(o),A=Array.from({length:a},()=>t.readBits(4)),S=Array.from({length:c},()=>t.readBits(4)),b=Array.from({length:l},()=>({isIndependentlySwitched:!!t.readBits(1),tagSelect:t.readBits(4)}));t.pos=8*Math.ceil(t.pos/8);let C=t.readBits(8),_=t.bytes.slice(t.pos/8,t.pos/8+C);return t.pos+=8*C,{elementInstanceTag:e,objectType:n,samplingFrequencyIndex:r,frontElements:m,sideElements:y,backElements:w,lfeElementTags:A,assocDataElementTags:S,ccElements:b,monoMixdownElementNumber:u,stereoMixdownElementNumber:d,matrixMixdown:f,comment:_}},Cr=t=>[...t.frontElements,...t.sideElements,...t.backElements].reduce((n,r)=>n+(r.isCpe?2:1),t.lfeElementTags.length);F();F();F();var Jo=[48e3,44100,32e3],ea=[24e3,22050,16e3];F();var jl="1.66.8",Tn=`Mediabunny v${jl}`;F();F();F();var ta=new Uint8Array(0),an=class t{constructor(e,n,r,i,s=-1,o,a){if(this.data=e,this.type=n,this.timestamp=r,this.duration=i,this.sequenceNumber=s,e===ta&&o===void 0)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(o===void 0&&(o=e.byteLength),!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(n!=="key"&&n!=="delta")throw new TypeError('type must be either "key" or "delta".');if(!Number.isFinite(r))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(i)||i<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(s))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(o)||o<0)throw new TypeError("byteLength must be a non-negative integer.");if(a!==void 0&&(typeof a!="object"||!a))throw new TypeError("sideData, when provided, must be an object.");if(a?.alpha!==void 0&&!(a.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(a?.alphaByteLength!==void 0&&(!Number.isInteger(a.alphaByteLength)||a.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=o,this.sideData=a??{},this.sideData.alpha&&this.sideData.alphaByteLength===void 0&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===ta}get microsecondTimestamp(){return Math.trunc(on*this.timestamp)}get microsecondDuration(){return Math.trunc(on*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(e=this.type){if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:e,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if(typeof EncodedAudioChunk>"u")throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(e,n){if(!(e instanceof EncodedVideoChunk||e instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");let r=new Uint8Array(e.byteLength);return e.copyTo(r),new t(r,e.type,e.timestamp/1e6,(e.duration??0)/1e6,void 0,void 0,n)}clone(e){if(e!==void 0&&(typeof e!="object"||e===null))throw new TypeError("options, when provided, must be an object.");if(e?.data!==void 0&&!(e.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(e?.type!==void 0&&e.type!=="key"&&e.type!=="delta")throw new TypeError('options.type, when provided, must be either "key" or "delta".');if(e?.timestamp!==void 0&&!Number.isFinite(e.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(e?.duration!==void 0&&!Number.isFinite(e.duration))throw new TypeError("options.duration, when provided, must be a number.");if(e?.sequenceNumber!==void 0&&!Number.isFinite(e.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(e?.sideData!==void 0&&(typeof e.sideData!="object"||e.sideData===null))throw new TypeError("options.sideData, when provided, must be an object.");return new t(e?.data??this.data,e?.type??this.type,e?.timestamp??this.timestamp,e?.duration??this.duration,e?.sequenceNumber??this.sequenceNumber,e?.data?.byteLength??this.byteLength,e?.sideData??this.sideData)}};F();var na=2082844800,ra=t=>{let n=(t.hasVideo?"video/":t.hasAudio?"audio/":"application/")+(t.isQuickTime?"quicktime":"mp4");if(t.codecStrings.length>0){let r=[...new Set(t.codecStrings)];n+=`; codecs="${r.join(", ")}"`}return n};F();var kr=8,oi=16;F();var Mt=class{constructor(e){this.value=e}},En=class{constructor(e){this.value=e}},Hn=class{constructor(e){this.value=e}},dt=class{constructor(e){this.value=e}},T;(function(t){t[t.EBML=440786851]="EBML",t[t.EBMLVersion=17030]="EBMLVersion",t[t.EBMLReadVersion=17143]="EBMLReadVersion",t[t.EBMLMaxIDLength=17138]="EBMLMaxIDLength",t[t.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",t[t.DocType=17026]="DocType",t[t.DocTypeVersion=17031]="DocTypeVersion",t[t.DocTypeReadVersion=17029]="DocTypeReadVersion",t[t.Void=236]="Void",t[t.Segment=408125543]="Segment",t[t.SeekHead=290298740]="SeekHead",t[t.Seek=19899]="Seek",t[t.SeekID=21419]="SeekID",t[t.SeekPosition=21420]="SeekPosition",t[t.Duration=17545]="Duration",t[t.Info=357149030]="Info",t[t.TimestampScale=2807729]="TimestampScale",t[t.DateUTC=17505]="DateUTC",t[t.Title=31657]="Title",t[t.MuxingApp=19840]="MuxingApp",t[t.WritingApp=22337]="WritingApp",t[t.Tracks=374648427]="Tracks",t[t.TrackEntry=174]="TrackEntry",t[t.TrackNumber=215]="TrackNumber",t[t.TrackUID=29637]="TrackUID",t[t.TrackType=131]="TrackType",t[t.FlagEnabled=185]="FlagEnabled",t[t.FlagDefault=136]="FlagDefault",t[t.FlagForced=21930]="FlagForced",t[t.FlagOriginal=21934]="FlagOriginal",t[t.FlagHearingImpaired=21931]="FlagHearingImpaired",t[t.FlagVisualImpaired=21932]="FlagVisualImpaired",t[t.FlagCommentary=21935]="FlagCommentary",t[t.FlagLacing=156]="FlagLacing",t[t.MaxBlockAdditionID=21998]="MaxBlockAdditionID",t[t.Name=21358]="Name",t[t.Language=2274716]="Language",t[t.LanguageBCP47=2274717]="LanguageBCP47",t[t.CodecID=134]="CodecID",t[t.CodecPrivate=25506]="CodecPrivate",t[t.CodecDelay=22186]="CodecDelay",t[t.SeekPreRoll=22203]="SeekPreRoll",t[t.DefaultDuration=2352003]="DefaultDuration",t[t.Video=224]="Video",t[t.PixelWidth=176]="PixelWidth",t[t.PixelHeight=186]="PixelHeight",t[t.DisplayWidth=21680]="DisplayWidth",t[t.DisplayHeight=21690]="DisplayHeight",t[t.DisplayUnit=21682]="DisplayUnit",t[t.StereoMode=21432]="StereoMode",t[t.AlphaMode=21440]="AlphaMode",t[t.Audio=225]="Audio",t[t.SamplingFrequency=181]="SamplingFrequency",t[t.OutputSamplingFrequency=30901]="OutputSamplingFrequency",t[t.Channels=159]="Channels",t[t.BitDepth=25188]="BitDepth",t[t.SimpleBlock=163]="SimpleBlock",t[t.BlockGroup=160]="BlockGroup",t[t.Block=161]="Block",t[t.BlockAdditions=30113]="BlockAdditions",t[t.BlockMore=166]="BlockMore",t[t.BlockAdditional=165]="BlockAdditional",t[t.BlockAddID=238]="BlockAddID",t[t.BlockDuration=155]="BlockDuration",t[t.ReferenceBlock=251]="ReferenceBlock",t[t.Cluster=524531317]="Cluster",t[t.Timestamp=231]="Timestamp",t[t.Cues=475249515]="Cues",t[t.CuePoint=187]="CuePoint",t[t.CueTime=179]="CueTime",t[t.CueTrackPositions=183]="CueTrackPositions",t[t.CueTrack=247]="CueTrack",t[t.CueClusterPosition=241]="CueClusterPosition",t[t.CueRelativePosition=240]="CueRelativePosition",t[t.Colour=21936]="Colour",t[t.MatrixCoefficients=21937]="MatrixCoefficients",t[t.TransferCharacteristics=21946]="TransferCharacteristics",t[t.Primaries=21947]="Primaries",t[t.Range=21945]="Range",t[t.Projection=30320]="Projection",t[t.ProjectionType=30321]="ProjectionType",t[t.ProjectionPoseYaw=30323]="ProjectionPoseYaw",t[t.ProjectionPosePitch=30324]="ProjectionPosePitch",t[t.ProjectionPoseRoll=30325]="ProjectionPoseRoll",t[t.Attachments=423732329]="Attachments",t[t.AttachedFile=24999]="AttachedFile",t[t.FileDescription=18046]="FileDescription",t[t.FileName=18030]="FileName",t[t.FileMediaType=18016]="FileMediaType",t[t.FileData=18012]="FileData",t[t.FileUID=18094]="FileUID",t[t.Chapters=272869232]="Chapters",t[t.Tags=307544935]="Tags",t[t.Tag=29555]="Tag",t[t.Targets=25536]="Targets",t[t.TargetTypeValue=26826]="TargetTypeValue",t[t.TargetType=25546]="TargetType",t[t.TagTrackUID=25541]="TagTrackUID",t[t.TagEditionUID=25545]="TagEditionUID",t[t.TagChapterUID=25540]="TagChapterUID",t[t.TagAttachmentUID=25542]="TagAttachmentUID",t[t.SimpleTag=26568]="SimpleTag",t[t.TagName=17827]="TagName",t[t.TagLanguage=17530]="TagLanguage",t[t.TagString=17543]="TagString",t[t.TagBinary=17541]="TagBinary",t[t.ContentEncodings=28032]="ContentEncodings",t[t.ContentEncoding=25152]="ContentEncoding",t[t.ContentEncodingOrder=20529]="ContentEncodingOrder",t[t.ContentEncodingScope=20530]="ContentEncodingScope",t[t.ContentCompression=20532]="ContentCompression",t[t.ContentCompAlgo=16980]="ContentCompAlgo",t[t.ContentCompSettings=16981]="ContentCompSettings",t[t.ContentEncryption=20533]="ContentEncryption"})(T||(T={}));var ql=[T.EBML,T.Segment],Wl=[T.SeekHead,T.Info,T.Cluster,T.Tracks,T.Cues,T.Attachments,T.Chapters,T.Tags],Uf=[...ql,...Wl],ai=t=>t<256?1:t<65536?2:t<1<<24?3:t<2**32?4:t<2**40?5:6,ls=t=>t<1n<<8n?1:t<1n<<16n?2:t<1n<<24n?3:t<1n<<32n?4:t<1n<<40n?5:t<1n<<48n?6:t<1n<<56n?7:8,us=t=>t>=-64&&t<64?1:t>=-8192&&t<8192?2:t>=-(1<<20)&&t<1<<20?3:t>=-(1<<27)&&t<1<<27?4:t>=-(2**34)&&t<2**34?5:6,cn=t=>{if(t<127)return 1;if(t<16383)return 2;if(t<(1<<21)-1)return 3;if(t<(1<<28)-1)return 4;if(t<2**35-1)return 5;if(t<2**42-1)return 6;throw new Error("EBML varint size not supported "+t)},ci=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}writeByte(e){this.helperView.setUint8(0,e),this.writer.write(this.helper.subarray(0,1))}writeFloat32(e){this.helperView.setFloat32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeFloat64(e){this.helperView.setFloat64(0,e,!1),this.writer.write(this.helper)}writeUnsignedInt(e,n=ai(e)){let r=0;switch(n){case 6:this.helperView.setUint8(r++,e/2**40|0);case 5:this.helperView.setUint8(r++,e/2**32|0);case 4:this.helperView.setUint8(r++,e>>24);case 3:this.helperView.setUint8(r++,e>>16);case 2:this.helperView.setUint8(r++,e>>8);case 1:this.helperView.setUint8(r++,e);break;default:throw new Error("Bad unsigned int size "+n)}this.writer.write(this.helper.subarray(0,r))}writeUnsignedBigInt(e,n=ls(e)){let r=0;for(let i=n-1;i>=0;i--)this.helperView.setUint8(r++,Number(e>>BigInt(i*8)&0xffn));this.writer.write(this.helper.subarray(0,r))}writeSignedInt(e,n=us(e)){e<0&&(e+=2**(n*8)),this.writeUnsignedInt(e,n)}writeVarInt(e,n=cn(e)){if(e>=2**(7*n)-1)throw new Error(`EBML variable-size integer ${e} doesn't fit into ${n} bytes.`);let r=0;switch(n){case 1:this.helperView.setUint8(r++,128|e);break;case 2:this.helperView.setUint8(r++,64|e>>8),this.helperView.setUint8(r++,e);break;case 3:this.helperView.setUint8(r++,32|e>>16),this.helperView.setUint8(r++,e>>8),this.helperView.setUint8(r++,e);break;case 4:this.helperView.setUint8(r++,16|e>>24),this.helperView.setUint8(r++,e>>16),this.helperView.setUint8(r++,e>>8),this.helperView.setUint8(r++,e);break;case 5:this.helperView.setUint8(r++,8|e/2**32&7),this.helperView.setUint8(r++,e>>24),this.helperView.setUint8(r++,e>>16),this.helperView.setUint8(r++,e>>8),this.helperView.setUint8(r++,e);break;case 6:this.helperView.setUint8(r++,4|e/2**40&3),this.helperView.setUint8(r++,e/2**32|0),this.helperView.setUint8(r++,e>>24),this.helperView.setUint8(r++,e>>16),this.helperView.setUint8(r++,e>>8),this.helperView.setUint8(r++,e);break;default:throw new Error("Bad EBML varint size "+n)}this.writer.write(this.helper.subarray(0,r))}writeAsciiString(e){this.writer.write(new Uint8Array(e.split("").map(n=>n.charCodeAt(0))))}writeEBML(e){if(e!==null)if(e instanceof Uint8Array)this.writer.write(e);else if(Array.isArray(e))for(let n of e)this.writeEBML(n);else if(this.offsets.set(e,this.writer.getPos()),this.writeUnsignedInt(e.id),Array.isArray(e.data))if(e.size===void 0)this.writeVarInt(ds(e.data)),this.dataOffsets.set(e,this.writer.getPos()),this.writeEBML(e.data);else{let n=this.writer.getPos(),r=e.size===-1?1:e.size;e.size===-1?this.writeByte(255):this.writer.seek(this.writer.getPos()+r);let i=this.writer.getPos();if(this.dataOffsets.set(e,i),this.writeEBML(e.data),e.size!==-1){let s=this.writer.getPos()-i,o=this.writer.getPos();this.writer.seek(n),this.writeVarInt(s,r),this.writer.seek(o)}}else if(typeof e.data=="number"){let n=e.size??ai(e.data);this.writeVarInt(n),this.writeUnsignedInt(e.data,n)}else if(typeof e.data=="bigint"){let n=e.size??ls(e.data);this.writeVarInt(n),this.writeUnsignedBigInt(e.data,n)}else if(typeof e.data=="string")this.writeVarInt(e.data.length),this.writeAsciiString(e.data);else if(e.data instanceof Uint8Array)this.writeVarInt(e.data.byteLength,e.size),this.writer.write(e.data);else if(e.data instanceof Mt)this.writeVarInt(4),this.writeFloat32(e.data.value);else if(e.data instanceof En)this.writeVarInt(8),this.writeFloat64(e.data.value);else if(e.data instanceof Hn){let n=e.size??us(e.data.value);this.writeVarInt(n),this.writeSignedInt(e.data.value,n)}else if(e.data instanceof dt){let n=Ie.encode(e.data.value);this.writeVarInt(n.length),this.writer.write(n)}else Ne(e.data)}},ds=t=>{if(t===null)return 0;if(t instanceof Uint8Array)return t.byteLength;if(Array.isArray(t))return t.reduce((r,i)=>r+ds(i),0);let e,n;return Array.isArray(t.data)?(e=ds(t.data),n=t.size===void 0?cn(e):t.size===-1?1:t.size):typeof t.data=="number"?(e=t.size??ai(t.data),n=cn(e)):typeof t.data=="bigint"?(e=t.size??ls(t.data),n=cn(e)):typeof t.data=="string"?(e=t.data.length,n=cn(e)):t.data instanceof Uint8Array?(e=t.data.byteLength,n=t.size??cn(e)):t.data instanceof Mt?(e=4,n=1):t.data instanceof En?(e=8,n=1):t.data instanceof Hn?(e=t.size??us(t.data.value),n=cn(e)):(x(t.data instanceof dt),e=Ie.encode(t.data.value).length,n=cn(e)),ai(t.id)+n+e},sa=Date.UTC(2001,0,1),Hl=8;var Vf=2*Hl;var oa={avc:"V_MPEG4/ISO/AVC",hevc:"V_MPEGH/ISO/HEVC",vp8:"V_VP8",vp9:"V_VP9",av1:"V_AV1",prores:"V_PRORES",aac:"A_AAC",mp3:"A_MPEG/L3",opus:"A_OPUS",vorbis:"A_VORBIS",flac:"A_FLAC",ac3:"A_AC3",eac3:"A_EAC3",dts:"A_DTS",truehd:"A_TRUEHD","pcm-u8":"A_PCM/INT/LIT","pcm-s16":"A_PCM/INT/LIT","pcm-s16be":"A_PCM/INT/BIG","pcm-s24":"A_PCM/INT/LIT","pcm-s24be":"A_PCM/INT/BIG","pcm-s32":"A_PCM/INT/LIT","pcm-s32be":"A_PCM/INT/BIG","pcm-f32":"A_PCM/FLOAT/IEEE","pcm-f64":"A_PCM/FLOAT/IEEE",webvtt:"S_TEXT/WEBVTT"};F();var aa=t=>{let n=(t.hasVideo?"video/":t.hasAudio?"audio/":"application/")+(t.isWebM?"webm":"x-matroska");if(t.codecStrings.length>0){let r=[...new Set(t.codecStrings.filter(Boolean))];n+=`; codecs="${r.join(", ")}"`}return n};F();F();F();var Gl=function(t,e,n){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var r,i;if(n){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");r=e[Symbol.asyncDispose]}if(r===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");r=e[Symbol.dispose],n&&(i=r)}if(typeof r!="function")throw new TypeError("Object not disposable.");i&&(r=function(){try{i.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:r,async:n})}else n&&t.stack.push({async:!0});return e},$l=(function(t){return function(e){function n(o){e.error=e.hasError?new t(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var r,i=0;function s(){for(;r=e.stack.pop();)try{if(!r.async&&i===1)return i=0,e.stack.push(r),Promise.resolve().then(s);if(r.dispose){var o=r.dispose.call(r.value);if(r.async)return i|=2,Promise.resolve(o).then(s,function(a){return n(a),s()})}else i|=1}catch(a){n(a)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,n){var r=new Error(n);return r.name="SuppressedError",r.error=t,r.suppressed=e,r});jo();var la=-1/0,ua=-1/0,hs=null;typeof FinalizationRegistry<"u"&&(hs=new FinalizationRegistry(t=>{let e=performance.now();t.type==="video"?(e-la>=1e3&&(ze._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."),la=e),typeof VideoFrame<"u"&&t.data instanceof VideoFrame&&t.data.close()):(e-ua>=1e3&&(ze._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."),ua=e),typeof AudioData<"u"&&t.data instanceof AudioData&&t.data.close())}));var Gt=class{constructor(){this._referenceCount=0,this._lastAllocationBuffer=null}},ps=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"],Xl=new Set(ps),ln=class t{get codedWidth(){return this.visibleRect.width}get codedHeight(){return this.visibleRect.height}get displayWidth(){return this.rotation%180===0?this.squarePixelWidth:this.squarePixelHeight}get displayHeight(){return this.rotation%180===0?this.squarePixelHeight:this.squarePixelWidth}get microsecondTimestamp(){return Math.trunc(on*this.timestamp)}get microsecondDuration(){return Math.trunc(on*this.duration)}get hasAlpha(){return this.format&&this.format.includes("A")}constructor(e,n){if(this._closed=!1,e instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e instanceof SharedArrayBuffer||ArrayBuffer.isView(e)){if(!n||typeof n!="object")throw new TypeError("init must be an object.");if(n.format===void 0||!Xl.has(n.format))throw new TypeError("init.format must be one of: "+ps.join(", "));if(!Number.isInteger(n.codedWidth)||n.codedWidth<=0)throw new TypeError("init.codedWidth must be a positive integer.");if(!Number.isInteger(n.codedHeight)||n.codedHeight<=0)throw new TypeError("init.codedHeight must be a positive integer.");if(n.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(n.flip!==void 0&&typeof n.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(n.timestamp))throw new TypeError("init.timestamp must be a number.");if(n.duration!==void 0&&(!Number.isFinite(n.duration)||n.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(n.layout!==void 0){if(!Array.isArray(n.layout))throw new TypeError("init.layout, when provided, must be an array.");for(let o of n.layout){if(!o||typeof o!="object"||Array.isArray(o))throw new TypeError("Each entry in init.layout must be an object.");if(!Number.isInteger(o.offset)||o.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(o.stride)||o.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}let s=Br(n.format).length;if(n.layout.length!==s)throw new TypeError(`init.layout must have ${s} entries for format ${n.format}.`)}if(n.visibleRect!==void 0&&fs(n.visibleRect),n.displayWidth!==void 0&&(!Number.isInteger(n.displayWidth)||n.displayWidth<=0))throw new TypeError("init.displayWidth, when provided, must be a positive integer.");if(n.displayHeight!==void 0&&(!Number.isInteger(n.displayHeight)||n.displayHeight<=0))throw new TypeError("init.displayHeight, when provided, must be a positive integer.");if(n.displayWidth!==void 0!=(n.displayHeight!==void 0))throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");this.format=n.format,this.rotation=n.rotation??0,this.flip=n.flip??!1,this.timestamp=n.timestamp,this.duration=n.duration??0;let r=n.layout??Kl(n.format,n.codedWidth,n.codedHeight),i=n.colorSpace??null;i===null&&(this.format==="RGBA"||this.format==="RGBX"||this.format==="BGRA"||this.format==="BGRX"?i={primaries:"bt709",transfer:"iec61966-2-1",matrix:"rgb",fullRange:!0}:i={primaries:"bt709",transfer:"bt709",matrix:"bt709",fullRange:!1}),this.visibleRect={left:n.visibleRect?.left??0,top:n.visibleRect?.top??0,width:n.visibleRect?.width??n.codedWidth,height:n.visibleRect?.height??n.codedHeight},n.displayWidth!==void 0?(this.squarePixelWidth=this.rotation%180===0?n.displayWidth:n.displayHeight,this.squarePixelHeight=this.rotation%180===0?n.displayHeight:n.displayWidth):(this.squarePixelWidth=this.visibleRect.width,this.squarePixelHeight=this.visibleRect.height),this._data=n._doNotCopy?Se(e):Se(e).slice(),this._layout=r,this.colorSpace=new Pr(i)}else if(typeof VideoFrame<"u"&&e instanceof VideoFrame){if(e.codedWidth===0)throw new TypeError("data must not be a closed VideoFrame.");if(n?.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(n?.flip!==void 0&&typeof n.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(n?.timestamp!==void 0&&!Number.isFinite(n?.timestamp))throw new TypeError("init.timestamp, when provided, must be a number.");if(n?.duration!==void 0&&(!Number.isFinite(n.duration)||n.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");n?.visibleRect!==void 0&&fs(n.visibleRect),this._data=e,this._layout=null,this.format=e.format,this.visibleRect={left:e.visibleRect?.x??0,top:e.visibleRect?.y??0,width:e.visibleRect?.width??e.codedWidth,height:e.visibleRect?.height??e.codedHeight},this.rotation=n?.rotation??0,this.flip=n?.flip??!1,this.squarePixelWidth=e.displayWidth,this.squarePixelHeight=e.displayHeight,this.timestamp=n?.timestamp??e.timestamp/1e6,this.duration=n?.duration??(e.duration??0)/1e6;let{primaries:r,transfer:i,matrix:s,fullRange:o}=e.colorSpace;this.colorSpace=new Pr({primaries:r!==null&&r in bt?r:null,transfer:i!==null&&i in At?i:null,matrix:s!==null&&s in xt?s:null,fullRange:o})}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof SVGImageElement<"u"&&e instanceof SVGImageElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){if(!n||typeof n!="object")throw new TypeError("init must be an object.");if(n.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(n.flip!==void 0&&typeof n.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(n.timestamp))throw new TypeError("init.timestamp must be a number.");if(n.duration!==void 0&&(!Number.isFinite(n.duration)||n.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(n.visibleRect!==void 0&&fs(n.visibleRect),typeof VideoFrame<"u")return new t(new VideoFrame(e,{timestamp:Math.trunc(n.timestamp*on),duration:Math.trunc((n.duration??0)*on)||void 0,visibleRect:n.visibleRect&&{x:n.visibleRect.left,y:n.visibleRect.top,width:n.visibleRect.width,height:n.visibleRect.height}}),n);let r=0,i=0;if("naturalWidth"in e?(r=e.naturalWidth,i=e.naturalHeight):"videoWidth"in e?(r=e.videoWidth,i=e.videoHeight):"width"in e&&(r=Number(e.width),i=Number(e.height)),!r||!i)throw new TypeError("Could not determine dimensions.");let s=n.visibleRect??{left:0,top:0,width:r,height:i},o=new OffscreenCanvas(s.width,s.height),a=o.getContext("2d",{alpha:Nn(),willReadFrequently:!0});if(!a)throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");a.drawImage(e,-s.left,-s.top),this._data=o,this._layout=null,this.format="RGBX",this.visibleRect={left:0,top:0,width:s.width,height:s.height},this.squarePixelWidth=s.width,this.squarePixelHeight=s.height,this.rotation=n.rotation??0,this.flip=n.flip??!1,this.timestamp=n.timestamp,this.duration=n.duration??0,this.colorSpace=new Pr({matrix:"rgb",primaries:"bt709",transfer:"iec61966-2-1",fullRange:!0})}else if(e instanceof Gt){if(!n||typeof n!="object")throw new TypeError("init must be an object.");if(n.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(n.flip!==void 0&&typeof n.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(n.timestamp))throw new TypeError("init.timestamp must be a number.");if(n.duration!==void 0&&(!Number.isFinite(n.duration)||n.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(this.format=e.getFormat(),this.format!==null&&!ps.includes(this.format))throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");if(this.visibleRect={left:0,top:0,width:e.getCodedWidth(),height:e.getCodedHeight()},!Number.isInteger(this.visibleRect.width)||this.visibleRect.width<=0)throw new TypeError("getCodedWidth() must return a positive integer.");if(!Number.isInteger(this.visibleRect.height)||this.visibleRect.height<=0)throw new TypeError("getCodedHeight() must return a positive integer.");if(this.squarePixelWidth=e.getSquarePixelWidth(),!Number.isInteger(this.squarePixelWidth)||this.squarePixelWidth<=0)throw new TypeError("getSquarePixelWidth() must return a positive integer.");if(this.squarePixelHeight=e.getSquarePixelHeight(),!Number.isInteger(this.squarePixelHeight)||this.squarePixelHeight<=0)throw new TypeError("getSquarePixelHeight() must return a positive integer.");this.rotation=n.rotation??0,this.flip=n.flip??!1,this.timestamp=n.timestamp,this.duration=n.duration??0,this.colorSpace=e.getColorSpace(),this._data=e,e._referenceCount++}else throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");this.encodeOptions=n?.encodeOptions??{},this.pixelAspectRatio=jn({num:this.squarePixelWidth*this.codedHeight,den:this.squarePixelHeight*this.codedWidth}),hs?.register(this,{type:"video",data:this._data},this)}clone(){if(this._closed)throw new Error("VideoSample is closed.");return x(this._data!==null),this._data instanceof Gt?new t(this._data,{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):_r(this._data)?new t(this._data.clone(),{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):this._data instanceof Uint8Array?(x(this._layout),new t(this._data,{format:this.format,layout:this._layout,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions,_doNotCopy:!0})):new t(this._data,{format:this.format,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions})}close(){this._closed||(hs?.unregister(this),this._data instanceof Gt?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):_r(this._data)?this._data.close():this._data=null,this._closed=!0)}allocationSize(e={}){if(pa(e),this._closed)throw new Error("VideoSample is closed.");if((e.format??this.format)==null)throw new Error("Cannot get allocation size when format is null.");return _r(this._data)?this._data.allocationSize(e):ma(this,e).allocationSize}async copyTo(e,n={}){if(!xr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(pa(n),this._closed)throw new Error("VideoSample is closed.");if((n.format??this.format)==null)throw new Error("Cannot copy video sample data when format is null.");if(x(this._data!==null),_r(this._data))return this._data.copyTo(e,n);if(n.format&&!["RGBA","RGBX","BGRA","BGRX"].includes(this.format)&&["RGBA","RGBX","BGRA","BGRX"].includes(n.format))if(this._data instanceof Gt){let l={stack:[],error:void 0,hasError:!1};try{let u=Gl(l,await this._data.toRgbSample({timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip},n.colorSpace??"srgb"),!1);if(!(u instanceof t))throw new TypeError("toRgbSample() must return a VideoSample.");if(!["RGBA","RGBX","BGRA","BGRX"].includes(u.format))throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${u.format}' instead.`);return await u.copyTo(e,n)}catch(u){l.error=u,l.hasError=!0}finally{$l(l)}}else{if(typeof VideoFrame>"u")throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");let l=this.toVideoFrame();try{return await l.copyTo(e,n)}finally{l.close()}}let r=ma(this,n);x(this.format);let i=Se(e);if(i.byteLength<r.allocationSize)throw new TypeError(`Destination buffer too small. Required: ${r.allocationSize}, Available: ${i.byteLength}`);let s=Br(this.format),o;if(this._data instanceof Gt){let l=this._data.getDataPlanes();if(ut(l)&&(l=await l),!Array.isArray(l)||l.some(u=>!(u.data instanceof Uint8Array)||!Number.isInteger(u.stride)||u.stride<0))throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');o=l}else if(this._data instanceof Uint8Array)x(this._layout),x(this._layout.length===s.length),o=this._layout.map((l,u)=>{let d=Math.ceil((this.visibleRect.top+this.visibleRect.height)/s[u].heightDivisor);return{data:this._data.subarray(l.offset,l.offset+l.stride*d),stride:l.stride}});else{let u=this._data.getContext("2d");x(u);let d=u.getImageData(0,0,this.codedWidth,this.codedHeight);o=[{data:Se(d.data),stride:4*this.codedWidth}]}let a=[],c=s.length;for(let l=0;l<c;l++){let u=r.computedLayouts[l],d=o[l].stride,f=o[l].data,h=u.sourceTop*d;h+=u.sourceLeftBytes;let m=u.destinationOffset,y=u.sourceWidthBytes,w={offset:m,stride:u.destinationStride};for(let A=0;A<u.sourceHeight;A++){if(h+y>f.byteLength)throw new Error("Source buffer OOB read.");if(m+y>i.byteLength)throw new Error("Destination buffer OOB write.");let S=f.subarray(h,h+y);i.set(S,m),h+=d,m+=u.destinationStride}a.push(w)}if(n.format!==void 0){let l=this.format.startsWith("RGB")!==n.format.startsWith("RGB"),u=this.format.includes("X")&&n.format.includes("A");if(l||u){let d=r.computedLayouts[0];for(let f=0;f<d.sourceHeight;f++){let h=d.destinationOffset+f*d.destinationStride,m=h+d.sourceWidthBytes;for(let y=h;y<m;y+=4){if(l){let w=i[y],A=i[y+2];i[y]=A,i[y+2]=w}u&&(i[y+3]=255)}}}}return a}toVideoFrame(){if(this._closed)throw new Error("VideoSample is closed.");x(this._data!==null);let e=this.colorSpace.primaries!==null||this.colorSpace.transfer!==null||this.colorSpace.matrix!==null||this.colorSpace.fullRange!==null;if(this._data instanceof Gt){if(this.format===null)throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");let n=this._data.getDataPlanes();if(ut(n))throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");let r=n.reduce((a,c)=>a+c.data.byteLength,0),i=new Uint8Array(r),s=0,o=[];for(let a of n)i.set(a.data,s),o.push(s),s+=a.data.byteLength;return new VideoFrame(i,{format:this.format,layout:n.map((a,c)=>({offset:o[c],stride:a.stride})),codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:this.visibleRect,displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})}else return _r(this._data)?new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0}):this._data instanceof Uint8Array?(x(this._layout),new VideoFrame(this._data,{format:this.format,codedWidth:this.visibleRect.left+this.visibleRect.width,codedHeight:this.visibleRect.top+this.visibleRect.height,layout:this._layout,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:{x:this.visibleRect.left,y:this.visibleRect.top,width:this.visibleRect.width,height:this.visibleRect.height},displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})):new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0})}draw(e,n,r,i,s,o,a,c,l){let u=0,d=0,f=this.displayWidth,h=this.displayHeight,m=0,y=0,w=this.displayWidth,A=this.displayHeight;if(o!==void 0?(u=n,d=r,f=i,h=s,m=o,y=a,c!==void 0?(w=c,A=l):(w=f,A=h)):(m=n,y=r,i!==void 0&&(w=i,A=s)),!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!Number.isFinite(u))throw new TypeError("sx must be a number.");if(!Number.isFinite(d))throw new TypeError("sy must be a number.");if(!Number.isFinite(f)||f<0)throw new TypeError("sWidth must be a non-negative number.");if(!Number.isFinite(h)||h<0)throw new TypeError("sHeight must be a non-negative number.");if(!Number.isFinite(m))throw new TypeError("dx must be a number.");if(!Number.isFinite(y))throw new TypeError("dy must be a number.");if(!Number.isFinite(w)||w<0)throw new TypeError("dWidth must be a non-negative number.");if(!Number.isFinite(A)||A<0)throw new TypeError("dHeight must be a non-negative number.");if(this._closed)throw new Error("VideoSample is closed.");({sx:u,sy:d,sWidth:f,sHeight:h}=this._unmapSourceRegion(u,d,f,h,this.rotation,this.flip));let S=this.toCanvasImageSource();e.save();let b=m+w/2,C=y+A/2;e.translate(b,C),this.flip&&e.scale(-1,1),e.rotate(this.rotation*Math.PI/180);let _=this.rotation%180===0?1:w/A;e.scale(1/_,_),e.drawImage(S,u,d,f,h,-w/2,-A/2,w,A),e.restore()}drawWithFit(e,n){if(!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!n||typeof n!="object")throw new TypeError("options must be an object.");if(!["fill","contain","cover"].includes(n.fit))throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");if(n.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");if(n.flip!==void 0&&typeof n.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");n.crop!==void 0&&li(n.crop,"options.");let r=e.canvas.width,i=e.canvas.height,s=n.rotation??this.rotation,o=n.flip??this.flip,[a,c]=s%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],l=n.crop;l&&(l=ha(l,a,c));let u,d,f,h,{sx:m,sy:y,sWidth:w,sHeight:A}=this._unmapSourceRegion(l?.left??0,l?.top??0,l?.width??a,l?.height??c,s,o);if(n.fit==="fill")u=0,d=0,f=r,h=i;else{let[C,_]=l?[l.width,l.height]:[a,c],q=n.fit==="contain"?Math.min(r/C,i/_):Math.max(r/C,i/_);f=C*q,h=_*q,u=(r-f)/2,d=(i-h)/2}let S=this.toCanvasImageSource();e.save();let b=s%180===0?1:f/h;e.translate(r/2,i/2),o&&e.scale(-1,1),e.rotate(s*Math.PI/180),e.scale(1/b,b),e.translate(-r/2,-i/2),e.drawImage(S,m,y,w,A,u,d,f,h),e.restore()}_unmapSourceRegion(e,n,r,i,s,o){return o&&(e=(s%180===0?this.squarePixelWidth:this.squarePixelHeight)-e-r),s===90?[e,n,r,i]=[n,this.squarePixelHeight-e-r,i,r]:s===180?[e,n]=[this.squarePixelWidth-e-r,this.squarePixelHeight-n-i]:s===270&&([e,n,r,i]=[this.squarePixelWidth-n-i,e,i,r]),{sx:e,sy:n,sWidth:r,sHeight:i}}_drawWithFitAndMipmapping(e,n,r){let i=e.width,s=e.height,[o,a]=r.rotation%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],c=r.crop?r.crop.width:o,l=r.crop?r.crop.height:a,u=0;2*i<c&&2*s<l&&(u=Math.floor(Math.log2(Math.min(c/i,l/s))));let d=i*2**u,f=s*2**u,{canvas:h,context:m,isNew:y}=u>0?fa(d,f):{canvas:e,context:n,isNew:r.targetIsFresh};m.imageSmoothingQuality="high",r.fillBlack?(m.fillStyle="black",m.fillRect(0,0,d,f)):y||m.clearRect(0,0,d,f),this.drawWithFit(m,{fit:r.fit,rotation:r.rotation,flip:r.flip,crop:r.crop}),m.globalCompositeOperation="copy";for(let w=u;w>1;w--){let A=i*2**w,S=s*2**w;m.drawImage(h,0,0,A,S,0,0,A/2,S/2)}m.globalCompositeOperation="source-over",u>0&&(n.imageSmoothingQuality="high",n.globalCompositeOperation="copy",n.drawImage(h,0,0,2*i,2*s,0,0,i,s),n.globalCompositeOperation="source-over")}toCanvasImageSource(){if(this._closed)throw new Error("VideoSample is closed.");if(x(this._data!==null),this._data instanceof Gt||this._data instanceof Uint8Array){let e=this.toVideoFrame();return queueMicrotask(()=>e.close()),e}else return this._data}async transform(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.width!==void 0&&(!Number.isInteger(e.width)||e.width<=0))throw new TypeError("options.width, when provided, must be a positive integer.");if(e.height!==void 0&&(!Number.isInteger(e.height)||e.height<=0))throw new TypeError("options.height, when provided, must be a positive integer.");if(e.roundDimensionsTo!==void 0&&(!Number.isInteger(e.roundDimensionsTo)||e.roundDimensionsTo<=0))throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");if(e.fit!==void 0&&!["fill","contain","cover"].includes(e.fit))throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');if(e.width!==void 0&&e.height!==void 0&&e.fit===void 0)throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");if(e.rotate!==void 0&&![0,90,180,270].includes(e.rotate))throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");if(e.flip!==void 0&&typeof e.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");if(e.crop!==void 0&&li(e.crop,"options."),e.alpha!==void 0&&!["keep","discard"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");let{rotation:n,flip:r}=Fo(this.rotation,this.flip,e.rotate??0,e.flip??!1),[i,s]=n%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],o=e.crop;o&&(o=ha(o,i,s));let a=o?o.width:i,c=o?o.height:s,l=a/c,u,d;e.width!==void 0&&e.height===void 0?(u=e.width,d=u/l):e.width===void 0&&e.height!==void 0?(d=e.height,u=d*l):e.width!==void 0&&e.height!==void 0?(u=e.width,d=e.height):(u=a,d=c),u=ti(u,e.roundDimensionsTo??1),d=ti(d,e.roundDimensionsTo??1);let f={width:u,height:d,fit:e.fit??"fill",rotation:n,flip:r,crop:o??{left:0,top:0,width:i,height:s},alpha:e.alpha??"keep"};for(let w of Ql){let A=w(this,f);if(ut(A)&&(A=await A),A!==null)return A}let{canvas:h,context:m,isNew:y}=fa(f.width,f.height);return this._drawWithFitAndMipmapping(h,m,{fit:f.fit,rotation:f.rotation,flip:f.flip,crop:f.crop,targetIsFresh:y,fillBlack:f.alpha==="discard"}),new t(h,{timestamp:this.timestamp,duration:this.duration,rotation:0,flip:!1,encodeOptions:this.encodeOptions})}setRotation(e){if(![0,90,180,270].includes(e))throw new TypeError("newRotation must be 0, 90, 180, or 270.");this.rotation=e}setFlip(e){if(typeof e!="boolean")throw new TypeError("newFlip must be a boolean.");this.flip=e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}setDuration(e){if(!Number.isFinite(e)||e<0)throw new TypeError("newDuration must be a non-negative number.");this.duration=e}setEncodeOptions(e){if(!e||typeof e!="object")throw new TypeError("newEncodeOptions must be an object.");this.encodeOptions=e}[Symbol.dispose](){this.close()}},Ql=[];var Yl=3,Sr=[],da=0,fa=(t,e)=>{for(let i of Sr)if(i.canvas.width===t&&i.canvas.height===e)return i.age=da++,{canvas:i.canvas,context:i.context,isNew:!1};let n;if(typeof OffscreenCanvas<"u")n=new OffscreenCanvas(t,e);else{if(typeof window>"u"||typeof document>"u")throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");n=document.createElement("canvas"),n.width=t,n.height=e}let r=n.getContext("2d",{alpha:!0,willReadFrequently:!1});if(!r)throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");return Sr.length>=Yl&&Sr.splice(qo(Sr,i=>i.age),1),Sr.push({canvas:n,context:r,age:da++}),{canvas:n,context:r,isNew:!0}},Pr=class{constructor(e){if(e!==void 0){if(!e||typeof e!="object")throw new TypeError("init.colorSpace, when provided, must be an object.");let n=Object.keys(bt);if(e.primaries!=null&&!n.includes(e.primaries))throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${n.join(", ")}.`);let r=Object.keys(At);if(e.transfer!=null&&!r.includes(e.transfer))throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${r.join(", ")}.`);let i=Object.keys(xt);if(e.matrix!=null&&!i.includes(e.matrix))throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${i.join(", ")}.`);if(e.fullRange!=null&&typeof e.fullRange!="boolean")throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")}this.primaries=e?.primaries??null,this.transfer=e?.transfer??null,this.matrix=e?.matrix??null,this.fullRange=e?.fullRange??null}toJSON(){return{primaries:this.primaries,transfer:this.transfer,matrix:this.matrix,fullRange:this.fullRange}}},_r=t=>typeof VideoFrame<"u"&&t instanceof VideoFrame,ha=(t,e,n)=>{let r=Math.min(t.left,e),i=Math.min(t.top,n),s=Math.min(t.width,e-r),o=Math.min(t.height,n-i);return x(s>=0),x(o>=0),{left:r,top:i,width:s,height:o}},li=(t,e)=>{if(!t||typeof t!="object")throw new TypeError(e+"crop, when provided, must be an object.");if(!Number.isInteger(t.left)||t.left<0)throw new TypeError(e+"crop.left must be a non-negative integer.");if(!Number.isInteger(t.top)||t.top<0)throw new TypeError(e+"crop.top must be a non-negative integer.");if(!Number.isInteger(t.width)||t.width<0)throw new TypeError(e+"crop.width must be a non-negative integer.");if(!Number.isInteger(t.height)||t.height<0)throw new TypeError(e+"crop.height must be a non-negative integer.")},fs=t=>{if(Wo(t,"init.visibleRect"),t.width===0||t.height===0)throw new TypeError("init.visibleRect must not be empty.")},pa=t=>{if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(t.colorSpace!==void 0&&!["display-p3","srgb"].includes(t.colorSpace))throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");if(t.format!==void 0&&typeof t.format!="string")throw new TypeError("options.format, when provided, must be a string.");if(t.layout!==void 0){if(!Array.isArray(t.layout))throw new TypeError("options.layout, when provided, must be an array.");for(let e of t.layout){if(!e||typeof e!="object")throw new TypeError("Each entry in options.layout must be an object.");if(!Number.isInteger(e.offset)||e.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(e.stride)||e.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}}if(t.rect!==void 0){if(!t.rect||typeof t.rect!="object")throw new TypeError("options.rect, when provided, must be an object.");if(t.rect.x!==void 0&&(!Number.isInteger(t.rect.x)||t.rect.x<0))throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");if(t.rect.y!==void 0&&(!Number.isInteger(t.rect.y)||t.rect.y<0))throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");if(t.rect.width!==void 0&&(!Number.isInteger(t.rect.width)||t.rect.width<0))throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");if(t.rect.height!==void 0&&(!Number.isInteger(t.rect.height)||t.rect.height<0))throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")}},Kl=(t,e,n)=>{let r=Br(t),i=[],s=0;for(let o of r){let a=Math.ceil(e/o.widthDivisor),c=Math.ceil(n/o.heightDivisor),l=a*o.sampleBytes,u=l*c;i.push({offset:s,stride:l}),s+=u}return i},Br=t=>{let e=(n,r,i,s,o)=>{let a=[{sampleBytes:n,widthDivisor:1,heightDivisor:1},{sampleBytes:r,widthDivisor:i,heightDivisor:s},{sampleBytes:r,widthDivisor:i,heightDivisor:s}];return o&&a.push({sampleBytes:n,widthDivisor:1,heightDivisor:1}),a};switch(t){case"I420":return e(1,1,2,2,!1);case"I420P10":case"I420P12":return e(2,2,2,2,!1);case"I420A":return e(1,1,2,2,!0);case"I420AP10":case"I420AP12":return e(2,2,2,2,!0);case"I422":return e(1,1,2,1,!1);case"I422P10":case"I422P12":return e(2,2,2,1,!1);case"I422A":return e(1,1,2,1,!0);case"I422AP10":case"I422AP12":return e(2,2,2,1,!0);case"I444":return e(1,1,1,1,!1);case"I444P10":case"I444P12":return e(2,2,1,1,!1);case"I444A":return e(1,1,1,1,!0);case"I444AP10":case"I444AP12":return e(2,2,1,1,!0);case"NV12":return[{sampleBytes:1,widthDivisor:1,heightDivisor:1},{sampleBytes:2,widthDivisor:2,heightDivisor:2}];case"RGBA":case"RGBX":case"BGRA":case"BGRX":return[{sampleBytes:4,widthDivisor:1,heightDivisor:1}];default:Ne(t),x(!1)}},ma=(t,e)=>{let n={x:t.visibleRect.left,y:t.visibleRect.top,width:t.visibleRect.width,height:t.visibleRect.height},r=e.rect,i=Zl(n,r,t.visibleRect.left+t.visibleRect.width,t.visibleRect.top+t.visibleRect.height,t.format),s=e.layout,o;if(!e.format||e.format===t.format)o=t.format;else if(["RGBA","RGBX","BGRA","BGRX"].includes(e.format))o=e.format;else throw new Error("NotSupportedError: Invalid destination format.");return eu(i,o,s)},Zl=(t,e,n,r,i)=>{let s={...t};if(e!==void 0){if(!e.width||!e.height)throw new TypeError("visibleRect dimensions cannot be zero.");if((e.x||0)+(e.width||0)>n)throw new TypeError("visibleRect exceeds codedWidth.");if((e.y||0)+(e.height||0)>r)throw new TypeError("visibleRect exceeds codedHeight.");s.x=e.x||0,s.y=e.y||0,s.width=e.width||0,s.height=e.height||0}if(!Jl(i,s))throw new TypeError("visibleRect alignment is invalid for the format.");return s},Jl=(t,e)=>{if(t===null)return!0;let n=Br(t);for(let r=0;r<n.length;r++){let i=n[r],s=i.widthDivisor,o=i.heightDivisor;if((e.x||0)%s!==0||(e.y||0)%o!==0)return!1}return!0},eu=(t,e,n)=>{let r=Br(e),i=r.length;if(n!==void 0&&n.length!==i)throw new TypeError(`Layout must have ${i} planes.`);let s=0,o=[],a=[];for(let c=0;c<i;c++){let l=r[c],u=l.sampleBytes,d=l.widthDivisor,f=l.heightDivisor,h={destinationOffset:0,destinationStride:0,sourceTop:0,sourceHeight:0,sourceLeftBytes:0,sourceWidthBytes:0};if(h.sourceTop=Math.ceil(Math.trunc(t.y||0)/f),h.sourceHeight=Math.ceil(Math.trunc(t.height||0)/f),h.sourceLeftBytes=Math.floor(Math.trunc(t.x||0)/d)*u,h.sourceWidthBytes=Math.ceil(Math.trunc(t.width||0)/d)*u,n!==void 0){let w=n[c];if(w.stride<h.sourceWidthBytes)throw new TypeError(`Stride for plane ${c} is too small.`);h.destinationOffset=w.offset,h.destinationStride=w.stride}else h.destinationOffset=s,h.destinationStride=h.sourceWidthBytes;let y=h.destinationStride*h.sourceHeight+h.destinationOffset;if(y>4294967295)throw new TypeError("Allocation size exceeds limit.");a.push(y),s=Math.max(s,y);for(let w=0;w<c;w++){let A=o[w];if(!(a[c]<=A.destinationOffset||a[w]<=h.destinationOffset))throw new TypeError("Planes overlap.")}o.push(h)}return{allocationSize:s,computedLayouts:o}};var wa=t=>{if(!t||typeof t!="object")throw new TypeError("Encoding config must be an object.");if(!tt.includes(t.codec))throw new TypeError(`Invalid video codec '${t.codec}'. Must be one of: ${tt.join(", ")}.`);let e=t.bitrate;if(t.quality===void 0&&e===void 0)throw new TypeError("config.quality must be provided.");if(t.quality!==void 0&&e!==void 0)throw new TypeError("config.quality and config.bitrate cannot both be provided.");if(t.quality!==void 0&&!(t.quality instanceof Gn))throw new TypeError("config.quality, when provided, must be a Quality.");if(e!==void 0&&!(e instanceof Gn)&&(!Number.isInteger(e)||e<=0))throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");if(t.keyFrameInterval!==void 0&&(!Number.isFinite(t.keyFrameInterval)||t.keyFrameInterval<0))throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");if(t.sizeChangeBehavior!==void 0&&!["deny","passThrough","fill","contain","cover"].includes(t.sizeChangeBehavior))throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");if(t.transform!==void 0){if(typeof t.transform!="object"||!t.transform)throw new TypeError("config.transform, when provided, must be an object.");if(t.transform.width!==void 0&&(!Number.isInteger(t.transform.width)||t.transform.width<=0))throw new TypeError("config.transform.width, when provided, must be a positive integer.");if(t.transform.height!==void 0&&(!Number.isInteger(t.transform.height)||t.transform.height<=0))throw new TypeError("config.transform.height, when provided, must be a positive integer.");if(t.transform.fit!==void 0&&!["fill","contain","cover"].includes(t.transform.fit))throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');if(t.transform.width!==void 0&&t.transform.height!==void 0&&t.transform.fit===void 0&&!["fill","contain","cover"].includes(t.sizeChangeBehavior))throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");if(t.transform.fit!==void 0&&["fill","contain","cover"].includes(t.sizeChangeBehavior)&&t.transform.fit!==t.sizeChangeBehavior)throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");if(t.transform.rotate!==void 0&&![0,90,180,270].includes(t.transform.rotate))throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");if(t.transform.flip!==void 0&&typeof t.transform.flip!="boolean")throw new TypeError("config.transform.flip, when provided, must be a boolean.");if(t.transform.crop!==void 0&&li(t.transform.crop,"config.transform."),t.transform.alpha!==void 0&&!["keep","discard"].includes(t.transform.alpha))throw new TypeError("config.transform.alpha, when provided, must be 'keep' or 'discard'.");if(t.transform.process!==void 0&&typeof t.transform.process!="function")throw new TypeError("config.transform.process, when provided, must be a function.");if(t.transform.frameRate!==void 0&&(!Number.isFinite(t.transform.frameRate)||t.transform.frameRate<=0))throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");if(t.transform.force!==void 0&&typeof t.transform.force!="boolean")throw new TypeError("config.transform.force, when provided, must be a boolean.")}if(t.onEncodedPacket!==void 0&&typeof t.onEncodedPacket!="function")throw new TypeError("config.onEncodedPacket, when provided, must be a function.");if(t.onEncoderConfig!==void 0&&typeof t.onEncoderConfig!="function")throw new TypeError("config.onEncoderConfig, when provided, must be a function.");if(t.onEncodedSample!==void 0&&typeof t.onEncodedSample!="function")throw new TypeError("config.onEncodedSample, when provided, must be a function.");tu(t.codec,t)},tu=(t,e)=>{if(!e||typeof e!="object")throw new TypeError("Encoding options must be an object.");if(e.alpha!==void 0&&!["discard","keep"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");let n=e.bitrateMode;if(n!==void 0&&!["constant","variable"].includes(n))throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");if(e.latencyMode!==void 0&&!["quality","realtime"].includes(e.latencyMode))throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");if(e.fullCodecString!==void 0&&typeof e.fullCodecString!="string")throw new TypeError("fullCodecString, when provided, must be a string.");if(e.fullCodecString!==void 0&&ui(e.fullCodecString)!==t)throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${t}).`);if(e.hardwareAcceleration!==void 0&&!["no-preference","prefer-hardware","prefer-software"].includes(e.hardwareAcceleration))throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");if(e.scalabilityMode!==void 0&&typeof e.scalabilityMode!="string")throw new TypeError("scalabilityMode, when provided, must be a string.");if(e.contentHint!==void 0&&typeof e.contentHint!="string")throw new TypeError("contentHint, when provided, must be a string.")},ba=t=>{let e=t.bitrateMode,n=t.quality._toVideoRateControl(t.codec,t.width,t.height,e),r=(s,o,a)=>({codec:t.fullCodecString??va(t.codec,t.width,t.height,a,t.alpha==="keep"),width:t.width,height:t.height,displayWidth:t.squarePixelWidth,displayHeight:t.squarePixelHeight,bitrate:s,bitrateMode:o,alpha:t.alpha??"discard",framerate:t.framerate,latencyMode:t.latencyMode,hardwareAcceleration:t.hardwareAcceleration,scalabilityMode:t.scalabilityMode,contentHint:t.contentHint,...Ta(t.codec)}),i=[];return n.quantizer!==null&&i.push({config:r(void 0,"quantizer",n.bitrate),quantizer:n.quantizer}),n.bitrateMode!=="quantizer"&&i.push({config:r(n.bitrate,n.bitrateMode,n.bitrate),quantizer:null}),x(i.length>0),i};var Gn=class{constructor(e){if((typeof e=="number"||typeof e=="string")&&(e={quality:e}),!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.bitrateMode!==void 0&&!["constant","variable"].includes(e.bitrateMode))throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");if("quality"in e){if(typeof e.quality=="string"?!Object.prototype.hasOwnProperty.call(ga,e.quality):typeof e.quality!="number"||Number.isNaN(e.quality))throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");if(e.preferBitrate!==void 0&&typeof e.preferBitrate!="boolean")throw new TypeError("options.preferBitrate, when provided, must be a boolean.");if("bitrate"in e||"quantizer"in e)throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");this._quality=typeof e.quality=="string"?ga[e.quality]:e.quality,this._preferBitrate=e.preferBitrate??!1,this._bitrate=void 0,this._quantizer=void 0}else{if(e.bitrate!==void 0&&(!Number.isInteger(e.bitrate)||e.bitrate<=0))throw new TypeError("options.bitrate, when provided, must be a positive integer.");if(e.quantizer!==void 0&&(!Number.isInteger(e.quantizer)||e.quantizer<0))throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");if(e.bitrate===void 0&&e.quantizer===void 0)throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");if("preferBitrate"in e)throw new TypeError("options.preferBitrate can only be combined with options.quality.");this._quality=void 0,this._preferBitrate=!1,this._bitrate=e.bitrate,this._quantizer=e.quantizer}this._bitrateMode=e.bitrateMode}_toVideoRateControl(e,n,r,i){let s=nu[e],o=null,a=this._bitrateMode??i??"variable";if(this._quantizer!==void 0){if(s)if(this._quantizer<s.min||this._quantizer>s.max){if(this._bitrate===void 0)throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${e}'; must be between ${s.min} and ${s.max}.`)}else o=this._quantizer,this._bitrate===void 0&&(a="quantizer");else if(this._bitrate===void 0)throw new Error(`Codec '${e}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)}else this._bitrate===void 0&&s&&!this._preferBitrate&&(x(this._quality!==void 0),o=Vn(Math.round(Ro(s.worst,s.best,this._quality)),s.min,s.max));let c;if(this._bitrate!==void 0)c=this._bitrate;else{let l=this._quality;l===void 0&&(x(o!==null&&s),l=Vn((o-s.worst)/(s.best-s.worst),0,1)),c=ya(e,n,r,ms(l))}return{quantizer:o,bitrate:c,bitrateMode:a}}_toVideoBitrate(e,n,r){return this._bitrate!==void 0?this._bitrate:(x(this._quality!==void 0),ya(e,n,r,ms(this._quality)))}_toAudioBitrate(e,n){if(We.includes(e)||e==="flac"||e==="truehd")return;if(this._bitrate!==void 0)return this._bitrate;if(this._quality===void 0)throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");let r=ms(this._quality),s={aac:128e3,opus:64e3,mp3:16e4,vorbis:64e3,ac3:384e3,eac3:192e3,dts:768e3}[e];if(!s)throw new Error(`Unhandled codec: ${e}`);let o=s*r;return(e==="opus"||e==="vorbis")&&(o*=n/2),e==="aac"?o=[96e3,128e3,16e4,192e3].reduce((c,l)=>Math.abs(l-o)<Math.abs(c-o)?l:c):e==="opus"||e==="vorbis"?o=Math.max(6e3,o):e==="mp3"&&(o=[8e3,16e3,24e3,32e3,4e4,48e3,64e3,8e4,96e3,112e3,128e3,16e4,192e3,224e3,256e3,32e4].reduce((c,l)=>Math.abs(l-o)<Math.abs(c-o)?l:c)),Math.round(o/1e3)*1e3}},ga={"very-low":0,low:.25,medium:.5,high:.75,"very-high":1},nu={avc:{min:0,max:51,worst:41,best:16},hevc:{min:0,max:51,worst:41,best:16},vp9:(Do()??1/0)<145?{min:0,max:63,worst:52,best:20}:{min:0,max:255,worst:208,best:80},av1:{min:0,max:255,worst:208,best:80}},ms=t=>.3*Math.exp(2.5538*t),ya=(t,e,n,r)=>{let i=e*n,s=1920*1080,o=3e6,a=Math.pow(i/s,.95),c=o*a,l={avc:1,hevc:.6,vp9:.6,av1:.4,vp8:1.2,prores:22e7/o},d=c*l[t]*r;return Math.ceil(d/1e3)*1e3},Aa=(t,e)=>{if(t==="avc")return{avc:{quantizer:e}};if(t==="hevc")return{hevc:{quantizer:e}};if(t==="vp9")return{vp9:{quantizer:e}};if(t==="av1")return{av1:{quantizer:e}};x(!1)};var xa=(t,e)=>{if(t!==void 0)return t;if(e!==void 0)return e instanceof Gn?e:new Gn({bitrate:e})};var Ea=[];var dn=class t{constructor(e,n,r,i,s){this.bytes=e,this.view=n,this.offset=r,this.start=i,this.end=s,this.bufferPos=i-r}static tempFromBytes(e){return new t(e,et(e),0,0,e.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(e){this.bufferPos=e-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(e){this.bufferPos+=e}slice(e,n=this.end-e){if(e<this.start||e+n>this.end)throw new RangeError("Slicing outside of original slice.");return new t(this.bytes,this.view,this.offset,e,e+n)}},Ca=(t,e)=>{if(e<0||t.filePos<t.start||t.filePos+e>t.end)throw new RangeError(`Tried reading [${t.filePos}, ${t.filePos+e}), but slice is [${t.start}, ${t.end}). This is likely an internal error, please report it alongside the file that caused it.`)},ka=(t,e)=>{Ca(t,e);let n=t.bytes.subarray(t.bufferPos,t.bufferPos+e);return t.bufferPos+=e,n};var Sa=t=>{Ca(t,2);let e=t.view.getUint16(t.bufferPos,!1);return t.bufferPos+=2,e};var fn=7,$n=9;var Xn=t=>{let e=t.filePos;if(t.remainingLength<fn)return null;let n=ka(t,fn),r=new ve(n);if(r.readBits(12)!==4095||(r.skipBits(1),r.readBits(2)!==0))return null;let o=r.readBits(1),a=r.readBits(2)+1,c=r.readBits(4);if(c>=Ht.length)return null;r.skipBits(1);let l=r.readBits(3);r.skipBits(1),r.skipBits(1),r.skipBits(1),r.skipBits(1);let u=r.readBits(13);r.skipBits(11);let d=r.readBits(2)+1;if(d!==1)return null;let f=null;if(o===0){if(t.remainingLength<2)return null;f=Sa(t)}return u<t.filePos-e?null:{objectType:a,samplingFrequencyIndex:c,channelConfiguration:l,frameLength:u,numberOfAacFrames:d,crcCheck:f,startPos:e}};var $t;(function(t){t[t.NON_IDR_SLICE=1]="NON_IDR_SLICE",t[t.SLICE_DPA=2]="SLICE_DPA",t[t.SLICE_DPB=3]="SLICE_DPB",t[t.SLICE_DPC=4]="SLICE_DPC",t[t.IDR=5]="IDR",t[t.SEI=6]="SEI",t[t.SPS=7]="SPS",t[t.PPS=8]="PPS",t[t.AUD=9]="AUD",t[t.SPS_EXT=13]="SPS_EXT"})($t||($t={}));var He;(function(t){t[t.RASL_N=8]="RASL_N",t[t.RASL_R=9]="RASL_R",t[t.BLA_W_LP=16]="BLA_W_LP",t[t.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",t[t.VPS_NUT=32]="VPS_NUT",t[t.SPS_NUT=33]="SPS_NUT",t[t.PPS_NUT=34]="PPS_NUT",t[t.AUD_NUT=35]="AUD_NUT",t[t.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",t[t.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"})(He||(He={}));var Qn=function*(t){let e=0,n=-1;for(;e<t.length-2;){let r=t.indexOf(0,e);if(r===-1||r>=t.length-2)break;e=r;let i=0;if(e+3<t.length&&t[e+1]===0&&t[e+2]===0&&t[e+3]===1?i=4:t[e+1]===0&&t[e+2]===1&&(i=3),i===0){e++;continue}n!==-1&&e>n&&(yield{offset:n,length:e-n}),n=e+i,e=n}n!==-1&&n<t.length&&(yield{offset:n,length:t.length-n})},Ia=function*(t,e){let n=0,r=new DataView(t.buffer,t.byteOffset,t.byteLength);for(;n+e<=t.length;){let i;e===1?i=r.getUint8(n):e===2?i=r.getUint16(n,!1):e===3?i=ns(r,n,!1):(x(e===4),i=r.getUint32(n,!1)),n+=e,yield{offset:n,length:i},n+=i}},su=(t,e)=>{if(e.description){let i=(Se(e.description)[4]&3)+1;return Ia(t,i)}else return Qn(t)},za=t=>t&31,di=t=>{let e=new Uint8Array(t.length),n=t.length,r=0;for(let i=0;i<n;i++)i+2<n&&t[i]===0&&t[i+1]===0&&t[i+2]===3?(e[r++]=0,e[r++]=0,i+=2):e[r++]=t[i];return e.subarray(0,r)};var Th=new Uint8Array([0,0,0,1]);var Oa=(t,e)=>{let n=t.reduce((s,o)=>s+e+o.byteLength,0),r=new Uint8Array(n),i=0;for(let s of t){let o=new DataView(r.buffer,r.byteOffset,r.byteLength);switch(e){case 1:o.setUint8(i,s.byteLength);break;case 2:o.setUint16(i,s.byteLength,!1);break;case 3:rs(o,i,s.byteLength,!1);break;case 4:o.setUint32(i,s.byteLength,!1);break}i+=e,r.set(s,i),i+=s.byteLength}return r};var fi=t=>{try{let e=[],n=[],r=[];for(let a of Qn(t)){let c=t.subarray(a.offset,a.offset+a.length),l=za(c[0]);l===$t.SPS&&e.length<31?e.push(c):l===$t.PPS&&n.length<255?n.push(c):l===$t.SPS_EXT&&r.length<255&&r.push(c)}if(e.length===0||n.length===0)return null;let i=e[0],s=Ua(i);if(!s)return null;let o=ys(s.profileIdc);return{configurationVersion:1,avcProfileIndication:s.profileIdc,profileCompatibility:s.constraintFlags,avcLevelIndication:s.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:e,pictureParameterSets:n,chromaFormat:o?s.chromaFormatIdc:null,bitDepthLumaMinus8:o?s.bitDepthLumaMinus8:null,bitDepthChromaMinus8:o?s.bitDepthChromaMinus8:null,sequenceParameterSetExt:o?r:null}}catch(e){return ze._error("Error building AVC Decoder Configuration Record:",e),null}},hi=t=>{let e=[];e.push(t.configurationVersion),e.push(t.avcProfileIndication),e.push(t.profileCompatibility),e.push(t.avcLevelIndication),e.push(252|t.lengthSizeMinusOne&3),e.push(224|t.sequenceParameterSets.length&31);for(let n of t.sequenceParameterSets){let r=n.byteLength;e.push(r>>8),e.push(r&255);for(let i=0;i<r;i++)e.push(n[i])}e.push(t.pictureParameterSets.length);for(let n of t.pictureParameterSets){let r=n.byteLength;e.push(r>>8),e.push(r&255);for(let i=0;i<r;i++)e.push(n[i])}if(ys(t.avcProfileIndication)&&t.chromaFormat!==null){x(t.bitDepthLumaMinus8!==null),x(t.bitDepthChromaMinus8!==null),x(t.sequenceParameterSetExt!==null),e.push(252|t.chromaFormat&3),e.push(248|t.bitDepthLumaMinus8&7),e.push(248|t.bitDepthChromaMinus8&7),e.push(t.sequenceParameterSetExt.length);for(let n of t.sequenceParameterSetExt){let r=n.byteLength;e.push(r>>8),e.push(r&255);for(let i=0;i<r;i++)e.push(n[i])}}return new Uint8Array(e)},gs=t=>{try{let e=et(t),n=0,r=e.getUint8(n++),i=e.getUint8(n++),s=e.getUint8(n++),o=e.getUint8(n++),a=e.getUint8(n++)&3,c=e.getUint8(n++)&31,l=[];for(let h=0;h<c;h++){let m=e.getUint16(n,!1);n+=2,l.push(t.subarray(n,n+m)),n+=m}let u=e.getUint8(n++),d=[];for(let h=0;h<u;h++){let m=e.getUint16(n,!1);n+=2,d.push(t.subarray(n,n+m)),n+=m}let f={configurationVersion:r,avcProfileIndication:i,profileCompatibility:s,avcLevelIndication:o,lengthSizeMinusOne:a,sequenceParameterSets:l,pictureParameterSets:d,chromaFormat:null,bitDepthLumaMinus8:null,bitDepthChromaMinus8:null,sequenceParameterSetExt:null};if(ys(i)&&n+4<=t.length){let h=e.getUint8(n++)&3,m=e.getUint8(n++)&7,y=e.getUint8(n++)&7,w=e.getUint8(n++);f.chromaFormat=h,f.bitDepthLumaMinus8=m,f.bitDepthChromaMinus8=y;let A=[];for(let S=0;S<w;S++){let b=e.getUint16(n,!1);n+=2,A.push(t.subarray(n,n+b)),n+=b}f.sequenceParameterSetExt=A}return f}catch(e){return ze._error("Error deserializing AVC Decoder Configuration Record:",e),null}},ys=t=>t!==66&&t!==77&&t!==88,Da={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Ua=t=>{try{let e=di(t),n=new ve(e);if(n.skipBits(1),n.skipBits(2),n.readBits(5)!==7)return null;let i=n.readAlignedByte(),s=n.readAlignedByte(),o=n.readAlignedByte();P(n);let a=1,c=0,l=0,u=0;if((i===100||i===110||i===122||i===244||i===44||i===83||i===86||i===118||i===128||i===138||i===139||i===134||i===135||i===144)&&(a=P(n),a===3&&(u=n.readBits(1)),c=P(n),l=P(n),n.skipBits(1),n.readBits(1))){for(let K=0;K<(a!==3?8:12);K++)if(n.readBits(1)){let Be=K<6?16:64,Fe=8,Te=8;for(let De=0;De<Be;De++){if(Te!==0){let Ce=Ft(n);Te=(Fe+Ce+256)%256}Fe=Te===0?Fe:Te}}}P(n);let d=P(n);if(d===0)P(n);else if(d===1){n.skipBits(1),Ft(n),Ft(n);let de=P(n);for(let K=0;K<de;K++)Ft(n)}let f=P(n);n.skipBits(1);let h=P(n),m=P(n),y=n.readBits(1);y||n.skipBits(1);let w=16*(h+1),A=16*(2-y)*(m+1),S=w,b=A;if(n.skipBits(1),n.readBits(1)){let de=P(n),K=P(n),Ae=P(n),Be=P(n),Fe,Te;if((u===0?a:0)===0)Fe=1,Te=2-y;else{let Ce=a===3?1:2,$=a===1?2:1;Fe=Ce,Te=$*(2-y)}S-=Fe*(de+K),b-=Te*(Ae+Be)}if(S<=0||b<=0)return null;let _=2,q=2,M=2,z=0,Z={num:1,den:1},R=null,J=null,Y=null,ce=null,ue=n.pos;if(n.readBits(1)){if(n.readBits(1)){let Ce=n.readBits(8);if(Ce===255)Z={num:n.readBits(16),den:n.readBits(16)};else{let $=Da[Ce];$&&(Z=$)}}n.readBits(1)&&n.skipBits(1),n.readBits(1)&&(n.skipBits(3),z=n.readBits(1),n.readBits(1)&&(_=n.readBits(8),q=n.readBits(8),M=n.readBits(8))),n.readBits(1)&&(P(n),P(n)),n.readBits(1)&&(n.skipBits(32),n.skipBits(32),n.skipBits(1));let Te=n.readBits(1);Te&&_a(n);let De=n.readBits(1);De&&_a(n),(Te||De)&&n.skipBits(1),n.skipBits(1),Y=n.pos,ce=n.readBits(1),ce&&(n.skipBits(1),P(n),P(n),P(n),P(n),R=Math.min(P(n),16),J=Math.min(P(n),16))}if(R===null){x(J===null);let de=s&16;if((i===44||i===86||i===100||i===110||i===122||i===244)&&de)R=0,J=0;else{let K=h+1,Ae=m+1,Be=(2-y)*Ae,Fe=o===11&&de&&(i===66||i===77||i===88),Te=Fr.find(Ce=>Ce.level>=(Fe?10:o))??Oe(Fr),De=Math.min(Math.floor(Te.maxDpbMbs/(K*Be)),16);R=De,J=Math.min(Math.max(De,f),16)}}return x(J!==null),{emulationUnpreventedBytes:e,profileIdc:i,constraintFlags:s,levelIdc:o,frameMbsOnlyFlag:y,chromaFormatIdc:a,bitDepthLumaMinus8:c,bitDepthChromaMinus8:l,codedWidth:w,codedHeight:A,displayWidth:S,displayHeight:b,pixelAspectRatio:Z,colourPrimaries:_,matrixCoefficients:M,transferCharacteristics:q,fullRangeFlag:z,numReorderFrames:R,maxDecFrameBuffering:J,vuiParametersFlagBitOffset:ue,bitstreamRestrictionFlagBitOffset:Y,bitstreamRestrictionFlag:ce}}catch(e){return ze._error("Error parsing AVC SPS:",e),null}},_a=t=>{let e=P(t);t.skipBits(4),t.skipBits(4);for(let n=0;n<=e;n++)P(t),P(t),t.skipBits(1);t.skipBits(5),t.skipBits(5),t.skipBits(5),t.skipBits(5)};var ou=(t,e)=>{if(e.description){let i=(Se(e.description)[21]&3)+1;return Ia(t,i)}else return Qn(t)},Va=t=>t>>1&63,Na=t=>{try{let e=new ve(di(t));e.skipBits(16),e.readBits(4);let n=e.readBits(3),r=e.readBits(1),{general_profile_space:i,general_tier_flag:s,general_profile_idc:o,general_profile_compatibility_flags:a,general_constraint_indicator_flags:c,general_level_idc:l}=au(e,n);P(e);let u=P(e),d=0;u===3&&(d=e.readBits(1));let f=P(e),h=P(e),m=f,y=h;if(e.readBits(1)){let ce=P(e),ue=P(e),re=P(e),de=P(e),K=1,Ae=1,Be=d===0?u:0;Be===1?(K=2,Ae=2):Be===2&&(K=2,Ae=1),m-=(ce+ue)*K,y-=(re+de)*Ae}if(m<=0||y<=0)return null;let w=P(e),A=P(e),S=P(e),C=e.readBits(1)?0:n,_=0;for(let ce=C;ce<=n;ce++)P(e),_=P(e),P(e);P(e),P(e),P(e),P(e),P(e),P(e),e.readBits(1)&&e.readBits(1)&&cu(e),e.skipBits(1),e.skipBits(1),e.readBits(1)&&(e.skipBits(4),e.skipBits(4),P(e),P(e),e.skipBits(1));let q=P(e);if(lu(e,q),e.readBits(1)){let ce=P(e);for(let ue=0;ue<ce;ue++)e.skipBits(S+4),e.skipBits(1)}e.skipBits(1),e.skipBits(1);let M=2,z=2,Z=2,R=0,J=0,Y={num:1,den:1};if(e.readBits(1)){let ce=du(e,n);Y=ce.pixelAspectRatio,M=ce.colourPrimaries,z=ce.transferCharacteristics,Z=ce.matrixCoefficients,R=ce.fullRangeFlag,J=ce.minSpatialSegmentationIdc}return{displayWidth:m,displayHeight:y,pixelAspectRatio:Y,colourPrimaries:M,transferCharacteristics:z,matrixCoefficients:Z,fullRangeFlag:R,maxDecFrameBuffering:Math.min(_+1,16),spsMaxSubLayersMinus1:n,spsTemporalIdNestingFlag:r,generalProfileSpace:i,generalTierFlag:s,generalProfileIdc:o,generalProfileCompatibilityFlags:a,generalConstraintIndicatorFlags:c,generalLevelIdc:l,chromaFormatIdc:u,bitDepthLumaMinus8:w,bitDepthChromaMinus8:A,minSpatialSegmentationIdc:J}}catch(e){return ze._error("Error parsing HEVC SPS:",e),null}},pi=t=>{try{let e=[],n=[],r=[],i=[],s=[];for(let d of Qn(t)){let f=t.subarray(d.offset,d.offset+d.length),h=Va(f[0]);h===He.VPS_NUT&&e.length<65535?e.push(f):h===He.SPS_NUT&&n.length<65535?n.push(f):h===He.PPS_NUT&&r.length<65535?r.push(f):h===He.PREFIX_SEI_NUT&&i.length<65535?i.push(f):h===He.SUFFIX_SEI_NUT&&s.length<65535&&s.push(f)}if(n.length===0||r.length===0)return null;let a=Na(n[0]);if(!a)return null;let c=0;if(r.length>0){let d=r[0],f=new ve(di(d));f.skipBits(16),P(f),P(f),f.skipBits(1),f.skipBits(1),f.skipBits(3),f.skipBits(1),f.skipBits(1),P(f),P(f),Ft(f),f.skipBits(1),f.skipBits(1),f.readBits(1)&&P(f),Ft(f),Ft(f),f.skipBits(1),f.skipBits(1),f.skipBits(1),f.skipBits(1);let h=f.readBits(1),m=f.readBits(1);!h&&!m?c=0:h&&!m?c=2:!h&&m?c=3:c=0}let l=[...e.length?[{arrayCompleteness:1,nalUnitType:He.VPS_NUT,nalUnits:e}]:[],...n.length?[{arrayCompleteness:1,nalUnitType:He.SPS_NUT,nalUnits:n}]:[],...r.length?[{arrayCompleteness:1,nalUnitType:He.PPS_NUT,nalUnits:r}]:[],...i.length?[{arrayCompleteness:0,nalUnitType:He.PREFIX_SEI_NUT,nalUnits:i}]:[],...s.length?[{arrayCompleteness:0,nalUnitType:He.SUFFIX_SEI_NUT,nalUnits:s}]:[]];return{configurationVersion:1,generalProfileSpace:a.generalProfileSpace,generalTierFlag:a.generalTierFlag,generalProfileIdc:a.generalProfileIdc,generalProfileCompatibilityFlags:a.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:a.generalConstraintIndicatorFlags,generalLevelIdc:a.generalLevelIdc,minSpatialSegmentationIdc:a.minSpatialSegmentationIdc,parallelismType:c,chromaFormatIdc:a.chromaFormatIdc,bitDepthLumaMinus8:a.bitDepthLumaMinus8,bitDepthChromaMinus8:a.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:a.spsMaxSubLayersMinus1+1,temporalIdNested:a.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:l}}catch(e){return ze._error("Error building HEVC Decoder Configuration Record:",e),null}},au=(t,e)=>{let n=t.readBits(2),r=t.readBits(1),i=t.readBits(5),s=0;for(let u=0;u<32;u++)s=s<<1|t.readBits(1);let o=new Uint8Array(6);for(let u=0;u<6;u++)o[u]=t.readBits(8);let a=t.readBits(8),c=[],l=[];for(let u=0;u<e;u++)c.push(t.readBits(1)),l.push(t.readBits(1));if(e>0)for(let u=e;u<8;u++)t.skipBits(2);for(let u=0;u<e;u++)c[u]&&t.skipBits(88),l[u]&&t.skipBits(8);return{general_profile_space:n,general_tier_flag:r,general_profile_idc:i,general_profile_compatibility_flags:s,general_constraint_indicator_flags:o,general_level_idc:a}},cu=t=>{for(let e=0;e<4;e++)for(let n=0;n<(e===3?2:6);n++)if(!t.readBits(1))P(t);else{let i=Math.min(64,1<<4+(e<<1));e>1&&Ft(t);for(let s=0;s<i;s++)Ft(t)}},lu=(t,e)=>{let n=[];for(let r=0;r<e;r++)n[r]=uu(t,r,e,n)},uu=(t,e,n,r)=>{let i=0,s=0,o=0;if(e!==0&&(s=t.readBits(1)),s){if(e===n){let c=P(t);o=e-(c+1)}else o=e-1;t.readBits(1),P(t);let a=r[o]??0;for(let c=0;c<=a;c++)(t.readBits(1)||t.readBits(1))&&i++}else{let a=P(t),c=P(t);for(let l=0;l<a;l++)P(t),t.readBits(1);for(let l=0;l<c;l++)P(t),t.readBits(1);i=a+c}return i},du=(t,e)=>{let n=2,r=2,i=2,s=0,o=0,a={num:1,den:1};if(t.readBits(1)){let c=t.readBits(8);if(c===255)a={num:t.readBits(16),den:t.readBits(16)};else{let l=Da[c];l&&(a=l)}}return t.readBits(1)&&t.readBits(1),t.readBits(1)&&(t.readBits(3),s=t.readBits(1),t.readBits(1)&&(n=t.readBits(8),r=t.readBits(8),i=t.readBits(8))),t.readBits(1)&&(P(t),P(t)),t.readBits(1),t.readBits(1),t.readBits(1),t.readBits(1)&&(P(t),P(t),P(t),P(t)),t.readBits(1)&&(t.readBits(32),t.readBits(32),t.readBits(1)&&P(t),t.readBits(1)&&fu(t,!0,e)),t.readBits(1)&&(t.readBits(1),t.readBits(1),t.readBits(1),o=P(t),P(t),P(t),P(t),P(t)),{pixelAspectRatio:a,colourPrimaries:n,transferCharacteristics:r,matrixCoefficients:i,fullRangeFlag:s,minSpatialSegmentationIdc:o}},fu=(t,e,n)=>{let r=!1,i=!1,s=!1;e&&(r=t.readBits(1)===1,i=t.readBits(1)===1,(r||i)&&(s=t.readBits(1)===1,s&&(t.readBits(8),t.readBits(5),t.readBits(1),t.readBits(5)),t.readBits(4),t.readBits(4),s&&t.readBits(4),t.readBits(5),t.readBits(5),t.readBits(5)));for(let o=0;o<=n;o++){let a=t.readBits(1)===1,c=!0;a||(c=t.readBits(1)===1);let l=!1;c?P(t):l=t.readBits(1)===1;let u=1;l||(u=P(t)+1),r&&Pa(t,u,s),i&&Pa(t,u,s)}},Pa=(t,e,n)=>{for(let r=0;r<e;r++)P(t),P(t),n&&(P(t),P(t)),t.readBits(1)},La=t=>{let e=[];e.push(t.configurationVersion),e.push((t.generalProfileSpace&3)<<6|(t.generalTierFlag&1)<<5|t.generalProfileIdc&31),e.push(t.generalProfileCompatibilityFlags>>>24&255),e.push(t.generalProfileCompatibilityFlags>>>16&255),e.push(t.generalProfileCompatibilityFlags>>>8&255),e.push(t.generalProfileCompatibilityFlags&255),e.push(...t.generalConstraintIndicatorFlags),e.push(t.generalLevelIdc&255),e.push(240|t.minSpatialSegmentationIdc>>8&15),e.push(t.minSpatialSegmentationIdc&255),e.push(252|t.parallelismType&3),e.push(252|t.chromaFormatIdc&3),e.push(248|t.bitDepthLumaMinus8&7),e.push(248|t.bitDepthChromaMinus8&7),e.push(t.avgFrameRate>>8&255),e.push(t.avgFrameRate&255),e.push((t.constantFrameRate&3)<<6|(t.numTemporalLayers&7)<<3|(t.temporalIdNested&1)<<2|t.lengthSizeMinusOne&3),e.push(t.arrays.length&255);for(let n of t.arrays){e.push((n.arrayCompleteness&1)<<7|0|n.nalUnitType&63),e.push(n.nalUnits.length>>8&255),e.push(n.nalUnits.length&255);for(let r of n.nalUnits){e.push(r.length>>8&255),e.push(r.length&255);for(let i=0;i<r.length;i++)e.push(r[i])}}return new Uint8Array(e)};var Ba;(function(t){t[t.audAllowed=0]="audAllowed",t[t.beforeFirstVcl=1]="beforeFirstVcl",t[t.afterFirstVcl=2]="afterFirstVcl",t[t.eoBitstreamAllowed=3]="eoBitstreamAllowed",t[t.noMoreDataAllowed=4]="noMoreDataAllowed"})(Ba||(Ba={}));var hu={1:{colourPrimaries:5,transferCharacteristics:6,matrixCoefficients:5},2:{colourPrimaries:1,transferCharacteristics:1,matrixCoefficients:1},3:{colourPrimaries:6,transferCharacteristics:6,matrixCoefficients:6},4:{colourPrimaries:7,transferCharacteristics:7,matrixCoefficients:7},5:{colourPrimaries:9,transferCharacteristics:14,matrixCoefficients:9},7:{colourPrimaries:1,transferCharacteristics:13,matrixCoefficients:0}},ja=t=>{let e=new ve(t);if(e.readBits(2)!==2)return null;let r=e.readBits(1),s=(e.readBits(1)<<1)+r;if(s===3&&e.skipBits(1),e.readBits(1)===1||e.readBits(1)!==0||(e.skipBits(2),e.readBits(24)!==4817730))return null;let l=8;s>=2&&(l=e.readBits(1)?12:10);let u=e.readBits(3),d=0,f=0;if(u!==7)if(f=e.readBits(1),s===1||s===3){let z=e.readBits(1),Z=e.readBits(1);d=!z&&!Z?3:z&&!Z?2:1,e.skipBits(1)}else d=1;else d=3,f=1,(s===1||s===3)&&e.skipBits(1);let h=e.readBits(16),m=e.readBits(16),y=h+1,w=m+1,A=y*w,S=Oe(Cn).level;for(let M of Cn)if(A<=M.maxPictureSize){S=M.level;break}let b=hu[u],C=b?.colourPrimaries??2,_=b?.transferCharacteristics??2,q=b?.matrixCoefficients??2;return{profile:s,level:S,bitDepth:l,chromaSubsampling:d,videoFullRangeFlag:f,colourPrimaries:C,transferCharacteristics:_,matrixCoefficients:q}};var qa=function*(t){let e=new ve(t),n=()=>{let r=0;for(let i=0;i<8;i++){let s=e.readAlignedByte();if(r+=(s&127)*2**(i*7),!(s&128))break;if(i===7&&s&128)return null}return r>2**32-1?null:r};for(;e.getBitsLeft()>=8;){e.skipBits(1);let r=e.readBits(4),i=e.readBits(1),s=e.readBits(1);e.skipBits(1),i&&e.skipBits(8);let o;if(s){let a=n();if(a===null)return;o=a}else o=Math.floor(e.getBitsLeft()/8);x(e.pos%8===0),yield{type:r,data:t.subarray(e.pos/8,e.pos/8+o)},e.skipBits(o*8)}},Wa=t=>{for(let{type:e,data:n}of qa(t)){if(e!==1)continue;let r=new ve(n),i=r.readBits(3),s=r.readBits(1),o=r.readBits(1),a=0,c=0,l=0;if(o)a=r.readBits(5);else{let R=r.readBits(1),J=0;if(R){if(r.skipBits(32),r.skipBits(32),r.readBits(1)){let re=0;for(;re<32&&!r.readBits(1);)re++;re<32&&r.skipBits(re)}J=r.readBits(1),J&&(l=r.readBits(5),r.skipBits(32),r.skipBits(5),r.skipBits(5))}let Y=r.readBits(1),ce=r.readBits(5);for(let ue=0;ue<=ce;ue++){r.skipBits(12);let re=r.readBits(5);if(ue===0&&(a=re),re>7){let de=r.readBits(1);ue===0&&(c=de)}if(J&&r.readBits(1)){let K=l+1;r.skipBits(K),r.skipBits(K),r.skipBits(1)}Y&&r.readBits(1)&&r.skipBits(4)}}let u=r.readBits(4),d=r.readBits(4),f=u+1;r.skipBits(f);let h=d+1;r.skipBits(h);let m=0;if(o?m=0:m=r.readBits(1),m&&(r.skipBits(4),r.skipBits(3)),r.skipBits(1),r.skipBits(1),r.skipBits(1),!o){r.skipBits(1),r.skipBits(1),r.skipBits(1),r.skipBits(1);let R=r.readBits(1);R&&(r.skipBits(1),r.skipBits(1));let J=r.readBits(1),Y=0;J?Y=2:Y=r.readBits(1),Y>0&&(r.readBits(1)||r.skipBits(1)),R&&r.skipBits(3)}r.skipBits(1),r.skipBits(1),r.skipBits(1);let y=r.readBits(1),w=8;i===2&&y?w=r.readBits(1)?12:10:i<=2&&(w=y?10:8);let A=0;i!==1&&(A=r.readBits(1));let S=2,b=2,C=2;r.readBits(1)&&(S=r.readBits(8),b=r.readBits(8),C=r.readBits(8));let q=0,M=1,z=1,Z=0;return A?q=r.readBits(1):S===1&&b===13&&C===0?(q=1,M=0,z=0):(q=r.readBits(1),i===0?(M=1,z=1):i===1?(M=0,z=0):w===12?(M=r.readBits(1),z=M?r.readBits(1):0):(M=1,z=0),M&&z&&(Z=r.readBits(2))),{profile:i,level:a,tier:c,bitDepth:w,monochrome:A,chromaSubsamplingX:M,chromaSubsamplingY:z,chromaSamplePosition:Z,videoFullRangeFlag:q,colourPrimaries:S,transferCharacteristics:b,matrixCoefficients:C}}return null},Ha=t=>t.colourPrimaries!==2||t.transferCharacteristics!==2||t.matrixCoefficients!==2;var ws=t=>{if(t.byteLength<19)throw new Error("Invalid Opus identification header: too short.");let e=et(t),n=e.getUint8(9),r=e.getUint16(10,!0),i=e.getUint32(12,!0),s=e.getInt16(16,!0),o=e.getUint8(18),a=null;return o&&(a=t.subarray(19)),{outputChannelCount:n,preSkip:r,inputSampleRate:i,outputGain:s,channelMappingFamily:o,channelMappingTable:a}},pu=[480,960,1920,2880,480,960,1920,2880,480,960,1920,2880,480,960,480,960,120,240,480,960,120,240,480,960,120,240,480,960,120,240,480,960],Ga=t=>{let e=t[0]>>3,n=t[0]&3,r;return n===0?r=1:n===1||n===2?r=2:r=t[1]&63,{durationInSamples:pu[e]*r}};var $a=(t,e,n)=>{switch(t){case"avc":{for(let r of su(n,e)){let i=n[r.offset],s=za(i);if(s>=$t.NON_IDR_SLICE&&s<=$t.SLICE_DPC)return"delta";if(s===$t.IDR)return"key";if(s===$t.SEI&&!Oo()){let o=n.subarray(r.offset,r.offset+r.length),a=di(o),c=1;do{let l=0;for(;;){let f=a[c++];if(f===void 0||(l+=f,f<255))break}let u=0;for(;;){let f=a[c++];if(f===void 0||(u+=f,f<255))break}if(l===6){let f=new ve(a);f.pos=8*c;let h=-1;try{h=P(f)}catch{}let m=f.readBits(1);if(h===0&&m===1)return"key"}c+=u}while(c<a.length-1)}}return"delta"}case"hevc":{for(let r of ou(n,e)){let i=Va(n[r.offset]);if(i<He.BLA_W_LP)return"delta";if(i<=He.RSV_IRAP_VCL23)return"key"}return"delta"}case"vp8":return(n[0]&1)===0?"key":"delta";case"vp9":{let r=new ve(n);if(r.readBits(2)!==2)return null;let i=r.readBits(1);return(r.readBits(1)<<1)+i===3&&r.skipBits(1),r.readBits(1)?null:r.readBits(1)===0?"key":"delta"}case"av1":{let r=!1;for(let{type:i,data:s}of qa(n))if(i===1){let o=new ve(s);o.skipBits(4),r=!!o.readBits(1)}else if(i===3||i===6||i===7){if(r)return"key";let o=new ve(s);if(o.readBits(1))return null;let c=o.readBits(2),l=o.readBits(1);return c===0&&l===1?"key":"delta"}return null}case"prores":return"key";default:Ne(t),x(!1)}};var Xa=(t,e)=>t==="truehd"?(e.byteLength>=8?et(e).getUint32(4):null)===4168249274?"key":"delta":"key";var Fa;(function(t){t[t.STREAMINFO=0]="STREAMINFO",t[t.VORBIS_COMMENT=4]="VORBIS_COMMENT",t[t.PICTURE=6]="PICTURE"})(Fa||(Fa={}));var Qa=t=>{if(t.length<7||t[0]!==11||t[1]!==119)return null;let e=new ve(t);e.skipBits(16),e.skipBits(16);let n=e.readBits(2);if(n===3)return null;let r=e.readBits(6),i=e.readBits(5);if(i>8)return null;let s=e.readBits(3),o=e.readBits(3);(o&1)!==0&&o!==1&&e.skipBits(2),(o&4)!==0&&e.skipBits(2),o===2&&e.skipBits(2);let a=e.readBits(1),c=Math.floor(r/2);return{fscod:n,bsid:i,bsmod:s,acmod:o,lfeon:a,bitRateCode:c}},Eh=[128,138,192,128,140,192,160,174,240,160,176,240,192,208,288,192,210,288,224,242,336,224,244,336,256,278,384,256,280,384,320,348,480,320,350,480,384,416,288*2,384,418,288*2,448,486,336*2,448,488,336*2,256*2,278*2,384*2,256*2,279*2,384*2,320*2,348*2,480*2,320*2,349*2,480*2,384*2,417*2,576*2,384*2,418*2,576*2,448*2,487*2,672*2,448*2,488*2,672*2,512*2,557*2,768*2,512*2,558*2,768*2,640*2,696*2,960*2,640*2,697*2,960*2,768*2,835*2,1152*2,768*2,836*2,1152*2,896*2,975*2,1344*2,896*2,976*2,1344*2,1024*2,1114*2,1536*2,1024*2,1115*2,1536*2,1152*2,1253*2,1728*2,1152*2,1254*2,1728*2,1280*2,1393*2,1920*2,1280*2,1394*2,1920*2];var Ch=new Uint8Array([5,4,65,67,45,51]),kh=new Uint8Array([5,4,69,65,67,51]),Ya=[1,2,3,6],Ka=t=>{if(t.length<6||t[0]!==11||t[1]!==119)return null;let e=new ve(t);e.skipBits(16);let n=e.readBits(2);if(e.skipBits(3),n!==0&&n!==2)return null;let r=e.readBits(11),i=e.readBits(2),s=0,o;i===3?(s=e.readBits(2),o=3):o=e.readBits(2);let a=e.readBits(3),c=e.readBits(1),l=e.readBits(5);if(l<11||l>16)return null;let u=Ya[o],d;i<3?d=Jo[i]/1e3:d=ea[s]/1e3;let f=Math.round((r+1)*d/(u*16)),h=0,m=0,y=0,w=2*(r+1);for(;w+2<=t.length&&(e.seekToByte(w),!(e.readBits(16)!==2935||e.readBits(2)!==1));){e.skipBits(3);let S=e.readBits(11);e.skipBits(4);let b=e.readBits(3);if(e.skipBits(11),e.readBits(1)&&e.skipBits(8),b===0&&(e.skipBits(5),e.readBits(1)&&e.skipBits(8)),e.readBits(1)){let C=e.readBits(16);for(let _=0;_<8;_++)C&1<<10-_&&(y|=1<<_);C&2&&(y|=256)}m++,w+=2*(S+1)}return{dataRate:f,substreams:[{fscod:i,fscod2:s,bsid:l,bsmod:h,acmod:a,lfeon:c,numDepSub:m,chanLoc:y}]}},Za=t=>{let e=[],n=0;for(;n<t.length;){if(n+6>t.length||t[n]!==11||t[n+1]!==119)return null;let r=t[n+2]>>6,i=(t[n+2]&7)<<8|t[n+3],o=t[n+4]>>6===3?3:t[n+4]>>4&3,a=t[n+5]>>3,c=2*(i+1);if(a<=10||n+c>t.length)return null;if(r===1){let l=Oe(e);if(!l)return null;l.size+=c}else e.push({offset:n,size:c,blockCount:Ya[o]});n+=c}return e};var mu=1683496997,gu=18,yu=10;var Ra=32,wu=20,bu=8,Au=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],xu=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],vu=[16,16,20,20,0,24,24,0],Ma=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Tu=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Eu=8;var Cu=[32e3,44100,48e3,0],ku=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Su=[512,1024,2048,4096],Ja=t=>{let e=_u(t),n=et(t),r=e?Math.ceil(e.frameSize/4)*4:0,i=null;for(;r+4<=t.length&&n.getUint32(r)===mu;){let o=Pu(t.subarray(r));if(!o)break;i??=o,r+=o.frameSize}if(e)return{frameSize:i?r:e.frameSize,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,sampleCount:e.sampleCount,channelLayout:e.channelLayout,pcmResolution:e.pcmResolution,bitRate:e.bitRate,core:e,hasExtensions:i!==null};if(!i?.asset)return null;let{asset:s}=i;return{frameSize:r,sampleRate:s.sampleRate,numberOfChannels:s.numberOfChannels,sampleCount:s.sampleCount,channelLayout:s.channelLayout,pcmResolution:s.pcmResolution,bitRate:0,core:null,hasExtensions:!0}};var _u=t=>{if(t.length<gu||t[0]!==127||t[1]!==254||t[2]!==128||t[3]!==1)return null;let e=new ve(t);if(e.skipBits(32),e.skipBits(1),e.readBits(5)!==Ra-1)return null;let n=e.readBits(1),r=e.readBits(7)+1;if(r%bu!==0)return null;let i=e.readBits(14)+1;if(i<96)return null;let s=e.readBits(6);if(s>=Ma.length)return null;let o=Au[e.readBits(4)];if(o===0)return null;let a=xu[e.readBits(5)];if(e.readBits(1)!==0)return null;e.skipBits(4);let c=e.readBits(3),l=e.readBits(1);e.skipBits(1);let u=e.readBits(2);if(u===3)return null;e.skipBits(1),n&&e.skipBits(16),e.skipBits(7);let d=vu[e.readBits(3)];if(d===0)return null;let f=u!==0;return{frameSize:i,sampleRate:o,numberOfChannels:Ma[s]+(f?1:0),sampleCount:r*Ra,channelLayout:Tu[s]|(f?Eu:0),amode:s,lfePresent:f,bitRate:a,pcmResolution:d,extAudioId:l?c:null}},Pu=t=>{if(t.length<yu||t[0]!==100||t[1]!==88||t[2]!==32||t[3]!==37)return null;let e=new ve(t);e.skipBits(32),e.skipBits(8);let n=e.readBits(2),r=e.readBits(1),i=8+4*r,s=16+4*r;e.skipBits(i);let o=e.readBits(s)+1,a={frameSize:o,asset:null};if(!e.readBits(1))return a;let c=Cu[e.readBits(2)],l=512*(e.readBits(3)+1);e.readBits(1)&&e.skipBits(36);let u=e.readBits(3)+1,d=e.readBits(3)+1,f=[];for(let A=0;A<u;A++)f.push(e.readBits(n+1));for(let A of f)e.skipBits(8*Mo(A));if(e.readBits(1)){e.skipBits(2);let A=e.readBits(2)+1<<2,S=e.readBits(2)+1;e.skipBits(S*A)}for(let A=0;A<d;A++)e.skipBits(s);e.skipBits(9),e.skipBits(3),e.readBits(1)&&e.skipBits(4),e.readBits(1)&&e.skipBits(24),e.readBits(1)&&e.skipBits(8*(e.readBits(10)+1));let h=e.readBits(5)+1,m=ku[e.readBits(4)],y=e.readBits(8)+1,w=0;if(e.readBits(1)&&(y>2&&e.skipBits(1),y>6&&e.skipBits(1),e.readBits(1))){let A=e.readBits(2)+1<<2;w=e.readBits(A)}return c===0||e.getBitsLeft()<0?a:{frameSize:o,asset:{sampleRate:m,numberOfChannels:y,sampleCount:Math.round(l*m/c),channelLayout:w,pcmResolution:h}}};var Bu={0:2,2:4,6:3},ec=t=>{let e=new Uint8Array(wu),n=et(e);n.setUint32(0,t.sampleRate),n.setUint32(4,t.bitRate),n.setUint32(8,t.bitRate),e[12]=t.pcmResolution;let r=0;if(t.core&&!t.hasExtensions){let{extAudioId:s}=t.core;r=s===null?1:Bu[s]??0}let i=new ve(e);return i.seekToByte(13),i.writeBits(2,Math.max(Su.indexOf(t.sampleCount),0)),i.writeBits(5,r),i.writeBits(1,t.core?.lfePresent?1:0),i.writeBits(6,t.core?.amode??0),i.writeBits(14,t.core?t.core.frameSize-1:0),i.writeBits(1,0),i.writeBits(3,0),i.writeBits(16,t.channelLayout),i.writeBits(1,0),i.writeBits(1,0),i.writeBits(1,0),i.writeBits(5,0),e};F();F();var Yn=/<(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})>/g;var Fu=/(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})/,tc=t=>{let e=Fu.exec(t);if(!e)throw new Error("Expected match.");return 3600*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])},gi=t=>{let e=Math.round(1e3*t),n=Math.floor(e/(3600*1e3)),r=Math.floor(e%(3600*1e3)/(60*1e3)),i=Math.floor(e%(60*1e3)/1e3),s=e%1e3;return n.toString().padStart(2,"0")+":"+r.toString().padStart(2,"0")+":"+i.toString().padStart(2,"0")+"."+s.toString().padStart(3,"0")};var Ru=function(t,e,n){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var r,i;if(n){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");r=e[Symbol.asyncDispose]}if(r===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");r=e[Symbol.dispose],n&&(i=r)}if(typeof r!="function")throw new TypeError("Object not disposable.");i&&(r=function(){try{i.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:r,async:n})}else n&&t.stack.push({async:!0});return e},Mu=(function(t){return function(e){function n(o){e.error=e.hasError?new t(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var r,i=0;function s(){for(;r=e.stack.pop();)try{if(!r.async&&i===1)return i=0,e.stack.push(r),Promise.resolve().then(s);if(r.dispose){var o=r.dispose.call(r.value);if(r.async)return i|=2,Promise.resolve(o).then(s,function(a){return n(a),s()})}else i|=1}catch(a){n(a)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,n){var r=new Error(n);return r.name="SuppressedError",r.error=t,r.suppressed=e,r}),Kn=class{constructor(){this._connectedTrack=null,this._closingPromise=null,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if(this._connectedTrack.output.state==="canceled")throw new Error("Output has been canceled.");if(this._connectedTrack.output.state==="finalizing"||this._connectedTrack.output.state==="finalized")throw new Error("Output has been finalized.");if(this._connectedTrack.output.state==="pending")throw new Error("Output has not started.");if(this._closingPromise)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(e){}close(){if(this._closingPromise)return;let e=this._connectedTrack;if(!e)throw new Error("Cannot call close without connecting the source to an output track.");if(e.output.state==="pending")throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),!(e.output.state==="finalizing"||e.output.state==="finalized")&&await e.output._muxer.onTrackClose(e)})(),this._closingPromise.catch(()=>{})}async _flushOrWaitForOngoingClose(e){return this._closingPromise??=this._flushAndClose(e)}},Zn=class extends Kn{constructor(e){if(super(),!tt.includes(e))throw new TypeError(`Invalid video codec '${e}'. Must be one of: ${tt.join(", ")}.`);this._codec=e}},nc=(t,e)=>{if(t.metadata.hasOnlyKeyPackets&&e.type!=="key")throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};var bs=class{setError(e){this.errorSet||(this.error=e,this.errorSet=!0)}constructor(e,n){this.source=e,this.encodingConfig=n,this.ensureEncoderPromise=null,this.encoderInitialized=!1,this.encoder=null,this.encoderConfig=null,this.encodersReclaimed=!1,this.muxer=null,this.lastMultipleOfKeyFrameInterval=null,this.emittedEncoderPackets=0,this.chunkTimestampsAreShiftedByDuration=!1,this.codedWidth=null,this.codedHeight=null,this.outputWidth=null,this.outputHeight=null,this.addMutex=new nn,this.frameRateLastSample=null,this.frameRateLastTimestamp=null,this.frameRateLastEndTimestamp=null,this.preciseTimings=[],this.customEncoder=null,this.customEncoderCallSerializer=new Yr,this.customEncoderQueueSize=0,this.defaultEncodeOptions={},this.alphaEncoder=null,this.splitter=null,this.splitterCreationFailed=!1,this.alphaFrameQueue=[],this.error=null,this.errorSet=!1,this.lastMuxerPromise=Promise.resolve(),this.closed=!1}async add(e,n,r){let i=e,s=null;try{if(this.checkForEncoderError(),s=await this.addMutex.acquire(),this.closed)return;let o=this.encodingConfig,a=o.sizeChangeBehavior??"deny",c=!1;if(this.codedWidth!==null&&this.codedHeight!==null){if((e.codedWidth!==this.codedWidth||e.codedHeight!==this.codedHeight)&&(c=!0,a==="deny"))throw new Error(`Video sample size must remain constant. Expected ${this.codedWidth}x${this.codedHeight}, got ${e.codedWidth}x${e.codedHeight}. To allow the sample size to change over time, set \`sizeChangeBehavior\` to a value other than 'deny' in the encoding options.`)}else this.codedWidth=e.codedWidth,this.codedHeight=e.codedHeight;if(o.transform?.width!==void 0||o.transform?.height!==void 0||o.transform?.rotate!==void 0||o.transform?.flip!==void 0||o.transform?.crop!==void 0||o.transform?.alpha==="discard"||o.transform?.force===!0||c&&a!=="passThrough"){let f=o.transform?.width,h=o.transform?.height,m=o.transform?.fit??"fill";a!=="deny"&&a!=="passThrough"&&(m=a),c&&a!=="passThrough"&&(x(this.outputWidth),x(this.outputHeight),f=this.outputWidth,h=this.outputHeight);let y=await e.transform({width:f,height:h,roundDimensionsTo:2,crop:o.transform?.crop,rotate:o.transform?.rotate,flip:o.transform?.flip,fit:m,alpha:o.transform?.alpha});(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=y.displayWidth,this.outputHeight=y.displayHeight),n&&e.close(),e=y,n=!0}else(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=e.codedWidth,this.outputHeight=e.codedHeight);let d=o.transform?.frameRate;if(d!==void 0){let f=e.timestamp+e.duration,h=is(e.timestamp,d);if(this.frameRateLastSample!==null)if(h<=this.frameRateLastTimestamp){this.frameRateLastSample.close(),this.frameRateLastSample=e.clone(),this.frameRateLastEndTimestamp=f;return}else await this.padFrameRate(h,r);if(e===i){let m=e.clone();n&&e.close(),e=m,n=!0}e.setTimestamp(h),e.setDuration(1/d),this.frameRateLastSample?.close(),this.frameRateLastSample=e.clone(),this.frameRateLastTimestamp=h,this.frameRateLastEndTimestamp=f}await this.processAndEncode(e,r)}finally{s?.(),n&&e.close()}}async processAndEncode(e,n){let r=this.encodingConfig,i;if(r.transform?.process){let s=r.transform.process(e);if(ut(s)&&(s=await s),s===null)return;Array.isArray(s)||(s=[s]);let o=[];try{for(let a of s)a instanceof ln?o.push(a):typeof VideoFrame<"u"&&a instanceof VideoFrame?o.push(new ln(a)):o.push(new ln(a,{timestamp:e.timestamp,duration:e.duration}))}catch(a){for(let c of o)c!==e&&c.close();for(let c of s)(c instanceof ln&&c!==e||typeof VideoFrame<"u"&&c instanceof VideoFrame)&&c.close();throw a}i=o}else i=[e];try{for(let s of i){if(this.encoderInitialized||(this.ensureEncoderPromise||this.ensureEncoder(s),this.encoderInitialized||await this.ensureEncoderPromise),x(this.encoderInitialized),this.closed)break;this.encodersReclaimed&&this.recreateWebCodecsEncoders();let o=this.encodingConfig.keyFrameInterval??2,a=Math.floor(s.timestamp/o),c={...this.defaultEncodeOptions,...s.encodeOptions,...n},l={...c,keyFrame:c.keyFrame!==void 0?c.keyFrame:o===0||a!==this.lastMultipleOfKeyFrameInterval};if(this.lastMultipleOfKeyFrameInterval=a,this.encodingConfig.onEncodedSample?.(s),this.customEncoder){this.customEncoderQueueSize++;let u=s.clone(),d=this.customEncoderCallSerializer.call(()=>this.customEncoder.encode(u,l)).catch(f=>this.setError(f)).finally(()=>{this.customEncoderQueueSize--,u.close()});this.customEncoderQueueSize>=4&&await d}else{x(this.encoder);let u=s.toVideoFrame(),d=ts(this.preciseTimings,u.timestamp,h=>h.microsecondTimestamp),f=d!==-1?this.preciseTimings[d]:null;if(f&&f.microsecondTimestamp===u.timestamp?(f.timestamp!==s.timestamp&&(f.timestampIsValid=!1),f.duration!==s.duration&&(f.durationIsValid=!1)):(this.preciseTimings.splice(d+1,0,{microsecondTimestamp:u.timestamp,timestamp:s.timestamp,duration:s.duration,timestampIsValid:!0,durationIsValid:!0}),this.preciseTimings.length>128&&this.preciseTimings.shift()),this.alphaEncoder)if(!!u.format&&!u.format.includes("A")||this.splitterCreationFailed){this.alphaFrameQueue.push(null);try{this.encoder.encode(u,l)}finally{u.close()}}else{this.splitter||(this.splitter=new As);let{colorFrame:m,alphaFrame:y}=await this.splitter.split(u);this.alphaFrameQueue.push(y);try{this.encoder.encode(m,l)}finally{m.close()}}else try{this.encoder.encode(u,l)}finally{u.close()}this.encoder.encodeQueueSize>=4&&await new Promise(h=>this.encoder.addEventListener("dequeue",h,{once:!0}))}await this.lastMuxerPromise}}finally{for(let s of i)s!==e&&s.close()}}async padFrameRate(e,n){let r=this.encodingConfig.transform.frameRate;x(this.frameRateLastSample);let i=Math.round((e-this.frameRateLastTimestamp)*r);for(let s=1;s<i;s++){let o={stack:[],error:void 0,hasError:!1};try{let a=Ru(o,this.frameRateLastSample.clone(),!1);a.setTimestamp(this.frameRateLastTimestamp+s/r),a.setDuration(1/r),await this.processAndEncode(a,n)}catch(a){o.error=a,o.hasError=!0}finally{Mu(o)}}}ensureEncoder(e){this.ensureEncoderPromise=(async()=>{let n=xa(this.encodingConfig.quality,this.encodingConfig.bitrate);x(n!==void 0);let r=ba({...this.encodingConfig,quality:n,width:e.codedWidth,height:e.codedHeight,squarePixelWidth:e.squarePixelWidth,squarePixelHeight:e.squarePixelHeight,framerate:this.source._connectedTrack?.metadata.frameRate}),i=null,s;for(let a of r){let c=a.config;if(this.encodingConfig.onEncoderConfig?.(c),s=Ea.find(u=>u.supports(this.encodingConfig.codec,c)),s){i=a;break}if(typeof VideoEncoder>"u")continue;if(c.alpha="discard",this.encodingConfig.alpha==="keep"&&(c.latencyMode="quality"),(c.width%2===1||c.height%2===1)&&(this.encodingConfig.codec==="avc"||this.encodingConfig.codec==="hevc"))throw new Error(`The dimensions ${c.width}x${c.height} are not supported for codec '${this.encodingConfig.codec}'; both width and height must be even numbers. Make sure to round your dimensions to the nearest even number.`);try{if((await VideoEncoder.isConfigSupported(c)).supported){i=a;break}}catch{}}if(!i){if(typeof VideoEncoder>"u")throw new Error(Uo("VideoEncoder"));let a=r[0].config,c=r.map(({config:l,quantizer:u})=>u!==null?`quantizer ${u}`:`${l.bitrate} bps`);throw new Error(`This specific encoder configuration (${a.codec}, ${c.join(" / ")}, ${a.width}x${a.height}, hardware acceleration: ${a.hardwareAcceleration??"no-preference"}) is not supported in this environment. Consider using another codec or changing your video parameters.`)}let o=i.config;i.quantizer!==null?this.defaultEncodeOptions=Aa(this.encodingConfig.codec,i.quantizer):this.source._nominalBitrate=o.bitrate??null,s?(this.customEncoder=new s,this.customEncoder.codec=this.encodingConfig.codec,this.customEncoder.config=o,this.customEncoder.onPacket=(a,c)=>{if(!(a instanceof an))throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");if(c!==void 0&&(!c||typeof c!="object"))throw new TypeError("The second argument passed to onPacket must be an object or undefined.");nc(this.source._connectedTrack,a),this.encodingConfig.onEncodedPacket?.(a,c),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,a,c).catch(l=>{this.setError(l)})},this.customEncoder.onError=a=>{this.setError(a)},await this.customEncoder.init()):(this.encoderConfig=o,this.encodingConfig.codec==="avc"&&Nn()&&(this.chunkTimestampsAreShiftedByDuration=await Iu()),this.createWebCodecsEncoders()),x(this.source._connectedTrack),this.muxer=this.source._connectedTrack.output._muxer,this.encoderInitialized=!0})(),this.ensureEncoderPromise.catch(n=>this.setError(n))}createWebCodecsEncoders(){let e=this.encoderConfig;x(e);let n=[],r=[],i=0,s=0,o=(c,l)=>{if(Vo(c)){this.encodersReclaimed=!0;return}c.stack=l,this.setError(c)},a=new Error("Encoding error").stack;if(this.encoder=new VideoEncoder({output:(c,l)=>{try{if(!this.alphaEncoder){this.addPacket(c,null,l);return}let u=this.alphaFrameQueue.shift();x(u!==void 0),u?(this.alphaEncoder.encode(u,{...this.defaultEncodeOptions,keyFrame:c.type==="key"}),s++,u.close(),n.push({chunk:c,meta:l})):s===0?this.addPacket(c,null,l):(r.push(i+s),n.push({chunk:c,meta:l}))}catch(u){this.setError(u)}},error:c=>o(c,a)}),this.encoder.configure(e),this.encodingConfig.alpha==="keep"){let c=new Error("Encoding error").stack;this.alphaEncoder=new VideoEncoder({output:(l,u)=>{try{s--;let d=n.shift();for(x(d!==void 0),this.addPacket(d.chunk,l,d.meta),i++;r.length>0&&r[0]===i;){r.shift();let f=n.shift();x(f!==void 0),this.addPacket(f.chunk,null,f.meta)}}catch(d){this.setError(d)}},error:l=>o(l,c)}),this.alphaEncoder.configure(e)}}addPacket(e,n,r){let i={};if(n){let d=new Uint8Array(n.byteLength);n.copyTo(d),i.alpha=d}let s=an.fromEncodedChunk(e,i),o=this.encoderConfig;if(x(o),r?.decoderConfig&&(r.decoderConfig.codec=ic({width:o.width,height:o.height,codec:this.encodingConfig.codec,codecDescription:r.decoderConfig.description?Se(r.decoderConfig.description):null,colorSpace:r.decoderConfig.colorSpace??null,avcType:o.codec.includes("avc1.")?1:o.codec.includes("avc3.")?3:null,avcCodecInfo:this.encodingConfig.codec==="avc"&&!r.decoderConfig.description?fi(s.data):null,hevcType:o.codec.includes("hev1.")?"hev1":o.codec.includes("hvc1.")?"hvc1":null,hevcCodecInfo:this.encodingConfig.codec==="hevc"&&!r.decoderConfig.description?pi(s.data):null,vp9CodecInfo:this.encodingConfig.codec==="vp9"?ja(s.data):null,av1CodecInfo:this.encodingConfig.codec==="av1"?Wa(s.data):null,proresFormat:null}),this.encodingConfig.codec==="avc"&&r.decoderConfig.description&&Nn())){let d=gs(Se(r.decoderConfig.description)),f=d?.sequenceParameterSets[0];if(f&&f[0]===f[1]){x(d),f=f.subarray(1);let h=d.pictureParameterSets[0];h&&(h=h.subarray(1));let m=hi({...d,sequenceParameterSets:[f],pictureParameterSets:h?[h]:[]});r.decoderConfig.description=m}}let a=e.timestamp;this.chunkTimestampsAreShiftedByDuration&&(a-=e.duration??0,s=s.clone({timestamp:a/1e6}));let c=ts(this.preciseTimings,a,d=>d.microsecondTimestamp),l=c!==-1?this.preciseTimings[c]:null,u=null;this.emittedEncoderPackets===0&&s.type==="delta"&&r?.decoderConfig&&(u=$a(this.encodingConfig.codec,r.decoderConfig,s.data)),(l&&l.microsecondTimestamp===a||u!==null)&&(s=s.clone({timestamp:l?.timestampIsValid?l.timestamp:void 0,duration:l?.durationIsValid?l.duration:void 0,type:u??void 0})),nc(this.source._connectedTrack,s),this.encodingConfig.onEncodedPacket?.(s,r),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,s,r).catch(d=>{this.setError(d)}),this.emittedEncoderPackets++}recreateWebCodecsEncoders(){x(this.encoder),this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(e=>e?.close()),this.alphaFrameQueue.length=0,this.encodersReclaimed=!1,this.lastMultipleOfKeyFrameInterval=null,this.createWebCodecsEncoders()}async flushAndClose(e){await this.ensureEncoderPromise?.catch(()=>{});try{if(!e){this.checkForEncoderError();let n=await this.addMutex.acquire();try{if(this.frameRateLastSample){let r=this.encodingConfig.transform.frameRate,i=is(this.frameRateLastEndTimestamp,r);await this.padFrameRate(i)}}finally{n()}}this.closed=!0,e||(this.customEncoder?this.customEncoderCallSerializer.call(()=>this.customEncoder.flush()).catch(n=>this.setError(n)):this.encoder&&!this.encodersReclaimed&&(await this.encoder.flush(),await this.alphaEncoder?.flush(),await Go(25)))}finally{this.closed=!0,this.frameRateLastSample?.close(),this.frameRateLastSample=null,this.customEncoder?await this.customEncoderCallSerializer.call(()=>this.customEncoder.close()).catch(n=>this.setError(n)):this.encoder&&(this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(n=>n?.close()),this.alphaFrameQueue.length=0,this.splitter?.close())}e||(await this.lastMuxerPromise,this.checkForEncoderError())}getQueueSize(){return this.customEncoder?this.addMutex.pending+this.customEncoderQueueSize:this.addMutex.pending+(this.encoder?.encodeQueueSize??0)}checkForEncoderError(){if(this.errorSet)throw this.error}},rc=null,Iu=()=>rc??=(async()=>{let t=null,e=new VideoEncoder({output:n=>{t??=n.timestamp},error:()=>{}});try{e.configure({codec:"avc1.64001f",width:1280,height:720});let n=new VideoFrame(new Uint8Array(1280*720*1.5),{format:"I420",codedWidth:1280,codedHeight:720,timestamp:0,duration:500});e.encode(n,{keyFrame:!0}),n.close(),await e.flush()}catch{return rc=null,!1}finally{e.state!=="closed"&&e.close()}return t===500})(),As=class{constructor(){this.worker=null,this.pendingRequests=new Map,this.nextRequestId=0}split(e){this.worker||(this.worker=Ho("color-alpha-splitter",zu),this.worker.addEventListener("message",i=>{let s=i.data,o=this.pendingRequests.get(s.id);o&&(this.pendingRequests.delete(s.id),"error"in s?o.reject(new Error(s.error)):o.resolve({colorFrame:s.colorFrame,alphaFrame:s.alphaFrame}))}),this.worker.addEventListener("error",i=>{let s=new Error(i.message||"Color/alpha splitter worker error.");for(let o of this.pendingRequests.values())o.reject(s);this.pendingRequests.clear()}));let n=this.nextRequestId++,r=sn();return this.pendingRequests.set(n,r),this.worker.postMessage({id:n,sourceFrame:e},{transfer:[e]}),r.promise}close(){this.worker?.terminate(),this.worker=null;let e=new Error("Color/alpha splitter closed.");for(let n of this.pendingRequests.values())n.reject(e);this.pendingRequests.clear()}},zu=()=>{let t=null,e=Promise.resolve();self.addEventListener("message",s=>{let{id:o,sourceFrame:a}=s.data;e=e.then(async()=>{try{let{colorFrame:c,alphaFrame:l}=await n(a);self.postMessage({id:o,colorFrame:c,alphaFrame:l},{transfer:[c,l]})}catch(c){self.postMessage({id:o,error:c.message})}finally{a.close()}})});let n=async s=>{let o=s.format;if(!o)throw new Error("CPU color/alpha splitting requires a known VideoFrame format.");let a=s.allocationSize();if((!t||t.byteLength!==a)&&(t=new Uint8Array(a)),await s.copyTo(t),o==="RGBA"||o==="BGRA")return r(t,o,s);if(o==="I420A"||o==="I420AP10"||o==="I420AP12"||o==="I422A"||o==="I422AP10"||o==="I422AP12"||o==="I444A"||o==="I444AP10"||o==="I444AP12")return i(t,o,s);throw new Error(`CPU color/alpha splitting does not support format '${o}'.`)},r=(s,o,a)=>{let c=a.visibleRect?.width??a.codedWidth,l=a.visibleRect?.height??a.codedHeight,u=c*l,d=Math.ceil(c/2),f=Math.ceil(l/2),h=u+d*f*2,m=new Uint8Array(h);for(let S=0,b=3;S<u;S++,b+=4)m[S]=s[b];m.fill(128,u);let y=new VideoFrame(s,{format:o==="RGBA"?"RGBX":"BGRX",codedWidth:c,codedHeight:l,timestamp:a.timestamp,duration:a.duration??void 0}),w={format:"I420",codedWidth:c,codedHeight:l,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[m.buffer]},A=new VideoFrame(m,w);return{colorFrame:y,alphaFrame:A}},i=(s,o,a)=>{let c=a.visibleRect?.width??a.codedWidth,l=a.visibleRect?.height??a.codedHeight,u=o.includes("P10"),d=o.includes("P12"),f=u||d?2:1,h,m;o.startsWith("I420")?(h=Math.ceil(c/2),m=Math.ceil(l/2)):o.startsWith("I422")?(h=Math.ceil(c/2),m=l):(h=c,m=l);let y=c*l,w=h*m,A=y*f,S=w*f,b=y*f,C=A+S*2,_=o.replace("A",""),q=Math.ceil(c/2),M=Math.ceil(l/2),z=q*M,Z=z*f,R=b+2*Z,J=new Uint8Array(R),Y=C;J.set(s.subarray(Y,Y+b),0);let ce=b,ue=u?512:d?2048:128;f===1?J.fill(ue,ce):new Uint16Array(J.buffer,ce,2*z).fill(ue);let re=u?"I420P10":d?"I420P12":"I420",de=new VideoFrame(s.subarray(0,C),{format:_,codedWidth:c,codedHeight:l,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:a.colorSpace}),K={format:re,codedWidth:c,codedHeight:l,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[J.buffer]},Ae=new VideoFrame(J,K);return{colorFrame:de,alphaFrame:Ae}}};var Rr=class extends Zn{constructor(e,n){if(!(typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement)&&!(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas))throw new TypeError("canvas must be an HTMLCanvasElement or OffscreenCanvas.");wa(n),super(n.codec),this._encoder=new bs(this,n),this._canvas=e}add(e,n=0,r){if(!Number.isFinite(e))throw new TypeError("timestamp must be a finite number.");if(!Number.isFinite(n)||n<0)throw new TypeError("duration must be a non-negative number.");this._ensureValidAdd();let i=new ln(this._canvas,{timestamp:e,duration:n});return this._encoder.add(i,!0,r)}_flushAndClose(e){return this._encoder.flushAndClose(e)}};var Mr=class extends Kn{constructor(e){if(super(),!un.includes(e))throw new TypeError(`Invalid audio codec '${e}'. Must be one of: ${un.join(", ")}.`);this._codec=e}};var Ir=class extends Kn{constructor(e){if(super(),!It.includes(e))throw new TypeError(`Invalid subtitle codec '${e}'. Must be one of: ${It.join(", ")}.`);this._codec=e}};var tt=["avc","hevc","vp9","av1","vp8","prores"],We=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Or=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts","truehd"],un=[...Or,...We],It=["webvtt"];var Fr=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],sc=[{maxPictureSize:36864,maxBitrate:128e3,tier:"L",level:30},{maxPictureSize:122880,maxBitrate:15e5,tier:"L",level:60},{maxPictureSize:245760,maxBitrate:3e6,tier:"L",level:63},{maxPictureSize:552960,maxBitrate:6e6,tier:"L",level:90},{maxPictureSize:983040,maxBitrate:1e7,tier:"L",level:93},{maxPictureSize:2228224,maxBitrate:12e6,tier:"L",level:120},{maxPictureSize:2228224,maxBitrate:3e7,tier:"H",level:120},{maxPictureSize:2228224,maxBitrate:2e7,tier:"L",level:123},{maxPictureSize:2228224,maxBitrate:5e7,tier:"H",level:123},{maxPictureSize:8912896,maxBitrate:25e6,tier:"L",level:150},{maxPictureSize:8912896,maxBitrate:1e8,tier:"H",level:150},{maxPictureSize:8912896,maxBitrate:4e7,tier:"L",level:153},{maxPictureSize:8912896,maxBitrate:16e7,tier:"H",level:153},{maxPictureSize:8912896,maxBitrate:6e7,tier:"L",level:156},{maxPictureSize:8912896,maxBitrate:24e7,tier:"H",level:156},{maxPictureSize:35651584,maxBitrate:6e7,tier:"L",level:180},{maxPictureSize:35651584,maxBitrate:24e7,tier:"H",level:180},{maxPictureSize:35651584,maxBitrate:12e7,tier:"L",level:183},{maxPictureSize:35651584,maxBitrate:48e7,tier:"H",level:183},{maxPictureSize:35651584,maxBitrate:24e7,tier:"L",level:186},{maxPictureSize:35651584,maxBitrate:8e8,tier:"H",level:186}],Cn=[{maxPictureSize:36864,maxBitrate:2e5,level:10},{maxPictureSize:73728,maxBitrate:8e5,level:11},{maxPictureSize:122880,maxBitrate:18e5,level:20},{maxPictureSize:245760,maxBitrate:36e5,level:21},{maxPictureSize:552960,maxBitrate:72e5,level:30},{maxPictureSize:983040,maxBitrate:12e6,level:31},{maxPictureSize:2228224,maxBitrate:18e6,level:40},{maxPictureSize:2228224,maxBitrate:3e7,level:41},{maxPictureSize:8912896,maxBitrate:6e7,level:50},{maxPictureSize:8912896,maxBitrate:12e7,level:51},{maxPictureSize:8912896,maxBitrate:18e7,level:52},{maxPictureSize:35651584,maxBitrate:18e7,level:60},{maxPictureSize:35651584,maxBitrate:24e7,level:61},{maxPictureSize:35651584,maxBitrate:48e7,level:62}],yi=[{maxPictureSize:147456,maxHSize:2048,maxVSize:1152,maxBitrate:15e5,tier:"M",level:0},{maxPictureSize:278784,maxHSize:2816,maxVSize:1584,maxBitrate:3e6,tier:"M",level:1},{maxPictureSize:665856,maxHSize:4352,maxVSize:2448,maxBitrate:6e6,tier:"M",level:4},{maxPictureSize:1065024,maxHSize:5504,maxVSize:3096,maxBitrate:1e7,tier:"M",level:5},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:12e6,tier:"M",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:3e7,tier:"H",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:2e7,tier:"M",level:9},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:5e7,tier:"H",level:9},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:3e7,tier:"M",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:1e8,tier:"H",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:4e7,tier:"M",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:16e7,tier:"H",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:15},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:15},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:6e7,tier:"M",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:24e7,tier:"H",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:1e8,tier:"M",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:48e7,tier:"H",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:19},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:19}],oc=".01.01.01.01.00",ac=".0.110.01.01.01.0",zr=["ap4x","ap4h","apch","apcn","apcs","apco"],xs=["dtsc","dtsh","dtsl","dtse"],Ou=[{fourCc:"apco",bitrate:45e6,alpha:!1},{fourCc:"apcs",bitrate:102e6,alpha:!1},{fourCc:"apcn",bitrate:147e6,alpha:!1},{fourCc:"apch",bitrate:22e7,alpha:!1},{fourCc:"ap4h",bitrate:33e7,alpha:!0},{fourCc:"ap4x",bitrate:5e8,alpha:!0}],va=(t,e,n,r,i)=>{if(t==="avc"){let s=vr(),o=s?66:100,a=Math.ceil(e/16)*Math.ceil(n/16),c=Fr.find(h=>a<=h.maxMacroblocks&&r<=h.maxBitrate)??Oe(Fr),l=c?c.level:0,u=o.toString(16).padStart(2,"0"),d=s?"40":"00",f=l.toString(16).padStart(2,"0");return`avc1.${u}${d}${f}`}else if(t==="hevc"){let c=e*n,l=sc.find(d=>c<=d.maxPictureSize&&r<=d.maxBitrate)??Oe(sc);return`hvc1.1.6.${l.tier}${l.level}.B0`}else{if(t==="vp8")return"vp8";if(t==="vp9"){let o=e*n;return`vp09.00.${(Cn.find(l=>o<=l.maxPictureSize&&r<=l.maxBitrate)??Oe(Cn)).level.toString().padStart(2,"0")}.08`}else if(t==="av1"){let o=e*n,a=yi.find(u=>o<=u.maxPictureSize&&e<=u.maxHSize&&n<=u.maxVSize&&r<=u.maxBitrate)??Oe(yi);return`av01.0.${a.level.toString().padStart(2,"0")}${a.tier}.08`}else if(t==="prores"){let o=Math.pow(e*n/2073600,.95),a=Ou.filter(u=>u.alpha===i),c=a[0].fourCc,l=1/0;for(let{fourCc:u,bitrate:d}of a){let f=Math.abs(d*o-r);f<l&&(l=f,c=u)}return c}else Ne(t)}throw new TypeError(`Unhandled codec '${String(t)}'.`)},cc=t=>{let e=t.split("."),n=Number(e[1]),r=Number(e[2]),i=Number(e[3]),s=e[4]?Number(e[4]):1;return[1,1,n,2,1,r,3,1,i,4,1,s]},wi=t=>{let e=t.split("."),i=(1<<7)+1,s=Number(e[1]),o=e[2],a=Number(o.slice(0,-1)),c=(s<<5)+a,l=o.slice(-1)==="H"?1:0,u=Number(e[3]),d=u===8?0:1,f=u===12?1:0,h=e[4]?Number(e[4]):0,m=e[5]?Number(e[5][0]):1,y=e[5]?Number(e[5][1]):1,w=e[5]?Number(e[5][2]):0,A=(l<<7)+(d<<6)+(f<<5)+(h<<4)+(m<<3)+(y<<2)+w;return[i,c,A,0]},ic=t=>{let{codec:e,codecDescription:n,colorSpace:r,avcCodecInfo:i,hevcCodecInfo:s,vp9CodecInfo:o,av1CodecInfo:a,proresFormat:c}=t;if(e==="avc"){if(x(t.avcType!==null),i){let l=new Uint8Array([i.avcProfileIndication,i.profileCompatibility,i.avcLevelIndication]);return`avc${t.avcType}.${Ji(l)}`}if(!n||n.byteLength<4)throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");return`avc${t.avcType}.${Ji(n.subarray(1,4))}`}else if(e==="hevc"){x(t.hevcType!==null);let l,u,d,f,h,m;if(s)l=s.generalProfileSpace,u=s.generalProfileIdc,d=es(s.generalProfileCompatibilityFlags),f=s.generalTierFlag,h=s.generalLevelIdc,m=[...s.generalConstraintIndicatorFlags];else{if(!n||n.byteLength<23)throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");let w=et(n),A=w.getUint8(1);l=A>>6&3,u=A&31,d=es(w.getUint32(2)),f=A>>5&1,h=w.getUint8(12),m=[];for(let S=0;S<6;S++)m.push(w.getUint8(6+S))}let y=`${t.hevcType}.`;for(y+=["","A","B","C"][l]+u,y+=".",y+=d.toString(16).toUpperCase(),y+=".",y+=f===0?"L":"H",y+=h;m.length>0&&m[m.length-1]===0;)m.pop();return m.length>0&&(y+=".",y+=m.map(w=>w.toString(16).toUpperCase()).join(".")),y}else{if(e==="vp8")return"vp8";if(e==="vp9"){let l=t.width*t.height,u=Oe(Cn).level;for(let C of Cn)if(l<=C.maxPictureSize){u=C.level;break}if(!o)return`vp09.00.${u.toString().padStart(2,"0")}.08`;let d=o.profile.toString().padStart(2,"0"),f=(o.level===0?u:o.level).toString().padStart(2,"0"),h=o.bitDepth.toString().padStart(2,"0"),m=o.chromaSubsampling.toString().padStart(2,"0"),y=o.colourPrimaries.toString().padStart(2,"0"),w=o.transferCharacteristics.toString().padStart(2,"0"),A=o.matrixCoefficients.toString().padStart(2,"0"),S=o.videoFullRangeFlag.toString().padStart(2,"0"),b=`vp09.${d}.${f}.${h}.${m}`;return b+=`.${y}.${w}.${A}.${S}`,b.endsWith(oc)&&(b=b.slice(0,-oc.length)),b}else if(e==="av1"){if(!a){let C=t.width*t.height,_=Oe(yi).level;for(let q of yi)if(C<=q.maxPictureSize&&t.width<=q.maxHSize&&t.height<=q.maxVSize){_=q.level;break}return`av01.0.${_.toString().padStart(2,"0")}M.08`}let l=a.profile,u=a.level.toString().padStart(2,"0"),d=a.tier?"H":"M",f=a.bitDepth.toString().padStart(2,"0"),h=a.monochrome?"1":"0",m=100*a.chromaSubsamplingX+10*a.chromaSubsamplingY+1*(a.chromaSubsamplingX&&a.chromaSubsamplingY?a.chromaSamplePosition:0),y,w,A,S;Ha(a)?(y=a.colourPrimaries,w=a.transferCharacteristics,A=a.matrixCoefficients,S=a.videoFullRangeFlag):(y=r?.primaries?bt[r.primaries]:1,w=r?.transfer?At[r.transfer]:1,A=r?.matrix?xt[r.matrix]:1,S=r?.fullRange?1:0);let b=`av01.${l}.${u}${d}.${f}`;return b+=`.${h}.${m.toString().padStart(3,"0")}`,b+=`.${y.toString().padStart(2,"0")}`,b+=`.${w.toString().padStart(2,"0")}`,b+=`.${A.toString().padStart(2,"0")}`,b+=`.${S}`,b.endsWith(ac)&&(b=b.slice(0,-ac.length)),b}else{if(e==="prores")return c??"apch";e!==null&&Ne(e)}}throw new TypeError(`Unhandled codec '${e}'.`)};var lc=(t,e)=>{switch(t){case"aac":{if(!e.description)return 1024/e.sampleRate;let n=ii(Se(e.description));if(n.coreSampleRate===null)throw new Error("Invalid AAC sampling frequency index.");return(n.sbrPresent?3:1)*n.frameLength/n.coreSampleRate}case"opus":return vs;case"mp3":{let{sampleRate:n,numberOfChannels:r}=e,i=n>=32e3,s=i?1152:576,o=i?32e3:8e3,a=i?511:255,c=i?r===1?17:32:r===1?9:17,u=Math.floor(s/8*o/n)-4-c;return(1+Math.ceil(a/u))*s/n}case"vorbis":{x(e.description);let n=Se(e.description),r=1,i=2;for(;i>0;)n[r++]<255&&i--;return(1<<(n[r+28]>>4))/2/e.sampleRate}case"ac3":case"eac3":return 256/e.sampleRate;case"dts":return 512/e.sampleRate;case"flac":case"truehd":case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":case"pcm-u8":case"pcm-s8":case"ulaw":case"alaw":return 0;default:Ne(t),x(!1)}};var mi=48e3,vs=.4,uc=/^pcm-([usf])(\d+)(be)?$/,nt=t=>{if(x(We.includes(t)),t==="ulaw")return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if(t==="alaw")return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};let e=uc.exec(t);x(e);let n;e[1]==="u"?n="unsigned":e[1]==="s"?n="signed":n="float";let r=Number(e[2])/8,i=e[3]!=="be",s=t==="pcm-u8"?2**7:0;return{dataType:n,sampleSize:r,littleEndian:i,silentValue:s}},ui=t=>t.startsWith("avc1")||t.startsWith("avc3")?"avc":t.startsWith("hev1")||t.startsWith("hvc1")?"hevc":t==="vp8"?"vp8":t.startsWith("vp09")?"vp9":t.startsWith("av01")?"av1":zr.includes(t)?"prores":t==="mp3"||t==="mp4a.69"||t==="mp4a.6B"||t==="mp4a.6b"||t==="mp4a.40.34"?"mp3":t.startsWith("mp4a.40.")||t==="mp4a.67"?"aac":t==="opus"||t==="Opus"?"opus":t==="vorbis"?"vorbis":t==="flac"||t==="fLaC"?"flac":t==="ac-3"||t==="ac3"?"ac3":t==="ec-3"||t==="eac3"?"eac3":xs.includes(t)?"dts":t==="mlpa"?"truehd":t==="ulaw"?"ulaw":t==="alaw"?"alaw":uc.test(t)?t:t==="webvtt"?"webvtt":null,Ta=t=>t==="avc"?{avc:{format:"avc"}}:t==="hevc"?{hevc:{format:"hevc"}}:{};var Du=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...zr],Uu=/^(avc1|avc3)\.[0-9a-fA-F]{6}$/,Vu=/^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,Nu=/^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,Lu=/^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,Jn=(t,e)=>{if(!t)throw new TypeError("Video chunk metadata must be provided.");if(typeof t!="object")throw new TypeError("Video chunk metadata must be an object.");if(!t.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if(typeof t.decoderConfig!="object")throw new TypeError("Video chunk metadata decoder configuration must be an object.");if(typeof t.decoderConfig.codec!="string")throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Du.some(n=>t.decoderConfig.codec.startsWith(n)))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(t.decoderConfig.codedWidth)||t.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(t.decoderConfig.codedHeight)||t.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(t.decoderConfig.displayAspectWidth!==void 0&&(!Number.isInteger(t.decoderConfig.displayAspectWidth)||t.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(t.decoderConfig.displayAspectHeight!==void 0&&(!Number.isInteger(t.decoderConfig.displayAspectHeight)||t.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(t.decoderConfig.displayAspectWidth!==void 0!=(t.decoderConfig.displayAspectHeight!==void 0))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(t.decoderConfig.description!==void 0&&!xr(t.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(t.decoderConfig.colorSpace!==void 0){let{colorSpace:n}=t.decoderConfig;if(typeof n!="object")throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");let r=Object.keys(bt);if(n.primaries!=null&&!r.includes(n.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${r.join(", ")}.`);let i=Object.keys(At);if(n.transfer!=null&&!i.includes(n.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${i.join(", ")}.`);let s=Object.keys(xt);if(n.matrix!=null&&!s.includes(n.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${s.join(", ")}.`);if(n.fullRange!=null&&typeof n.fullRange!="boolean")throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(t.decoderConfig.codec.startsWith("avc1")||t.decoderConfig.codec.startsWith("avc3")){if(!Uu.test(t.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(t.decoderConfig.codec.startsWith("hev1")||t.decoderConfig.codec.startsWith("hvc1")){if(!Vu.test(t.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(t.decoderConfig.codec.startsWith("vp8")){if(t.decoderConfig.codec!=="vp8")throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')}else if(t.decoderConfig.codec.startsWith("vp09")){if(!Nu.test(t.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')}else if(t.decoderConfig.codec.startsWith("av01")){if(!Lu.test(t.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')}else if(zr.some(n=>t.decoderConfig.codec.startsWith(n))&&!zr.some(n=>t.decoderConfig.codec===n))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${zr.join(", ")}.`);if(e!==null&&ui(t.decoderConfig.codec)!==e)throw new TypeError(`Video chunk metadata decoder configuration codec string '${t.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},ju=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts","mlpa"],er=(t,e)=>{if(!t)throw new TypeError("Audio chunk metadata must be provided.");if(typeof t!="object")throw new TypeError("Audio chunk metadata must be an object.");if(!t.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if(typeof t.decoderConfig!="object")throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if(typeof t.decoderConfig.codec!="string")throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!ju.some(n=>t.decoderConfig.codec.startsWith(n)))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(t.decoderConfig.sampleRate)||t.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(t.decoderConfig.numberOfChannels)||t.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(t.decoderConfig.description!==void 0&&!xr(t.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(t.decoderConfig.codec.startsWith("mp4a")&&t.decoderConfig.codec!=="mp4a.69"&&t.decoderConfig.codec!=="mp4a.6B"&&t.decoderConfig.codec!=="mp4a.6b"){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.40.42","mp4a.67"].includes(t.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(t.decoderConfig.codec.startsWith("mp3")||t.decoderConfig.codec.startsWith("mp4a")){if(t.decoderConfig.codec!=="mp3"&&t.decoderConfig.codec!=="mp4a.69"&&t.decoderConfig.codec!=="mp4a.6B"&&t.decoderConfig.codec!=="mp4a.6b")throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')}else if(t.decoderConfig.codec.startsWith("opus")){if(t.decoderConfig.codec!=="opus")throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');if(t.decoderConfig.description&&t.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(t.decoderConfig.codec.startsWith("vorbis")){if(t.decoderConfig.codec!=="vorbis")throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');if(!t.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(t.decoderConfig.codec.startsWith("flac")){if(t.decoderConfig.codec!=="flac")throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');if(!t.decoderConfig.description||t.decoderConfig.description.byteLength<42)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(t.decoderConfig.codec.startsWith("ac-3")||t.decoderConfig.codec.startsWith("ac3")){if(t.decoderConfig.codec!=="ac-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')}else if(t.decoderConfig.codec.startsWith("ec-3")||t.decoderConfig.codec.startsWith("eac3")){if(t.decoderConfig.codec!=="ec-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')}else if(t.decoderConfig.codec.startsWith("dts")){if(!xs.includes(t.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${xs.join(", ")}.`)}else if(t.decoderConfig.codec.startsWith("mlpa")){if(t.decoderConfig.codec!=="mlpa")throw new TypeError('Audio chunk metadata decoder configuration codec string for TrueHD must be "mlpa".')}else if((t.decoderConfig.codec.startsWith("pcm")||t.decoderConfig.codec.startsWith("ulaw")||t.decoderConfig.codec.startsWith("alaw"))&&!We.includes(t.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${We.join(", ")}).`);if(e!==null&&ui(t.decoderConfig.codec)!==e)throw new TypeError(`Audio chunk metadata decoder configuration codec string '${t.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},bi=t=>{if(!t)throw new TypeError("Subtitle metadata must be provided.");if(typeof t!="object")throw new TypeError("Subtitle metadata must be an object.");if(!t.config)throw new TypeError("Subtitle metadata must include a config object.");if(typeof t.config!="object")throw new TypeError("Subtitle metadata config must be an object.");if(typeof t.config.description!="string")throw new TypeError("Subtitle metadata config description must be a string.")};F();var tr=class{constructor(e){this.mutex=new nn,this.trackPacketOrderValidators=new WeakMap,this.output=e}async onTrackClose(e){}validateTimestamp(e,n,r){let i=this.trackPacketOrderValidators.get(e);i||(i=new Ts,this.trackPacketOrderValidators.set(e,i));let s=r?"key":"delta";if(i.digest(n,s))return;if(i.maxTimestamp===null)throw new Error("First packet must be a key packet.");let o=s==="key"?i.maxTimestamp:i.maxTimestampBeforeLastKeyPacket;throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${n}s, but largest timestamp is ${o}s.`)}},Ts=class{constructor(){this.maxTimestamp=null,this.maxTimestampBeforeLastKeyPacket=null}check(e,n){if(this.maxTimestamp===null)return n==="key";let r=n==="key"?this.maxTimestamp:this.maxTimestampBeforeLastKeyPacket;return r===null||e>=r}digest(e,n){return this.check(e,n)?(n==="key"&&(this.maxTimestampBeforeLastKeyPacket=this.maxTimestamp),this.maxTimestamp=Math.max(this.maxTimestamp??-1/0,e),!0):!1}};F();F();var kn=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(e){this.helperView.setUint32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(e){this.helperView.setUint32(0,Math.floor(e/2**32),!1),this.helperView.setUint32(4,e,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(e){for(let n=0;n<e.length;n++)this.helperView.setUint8(n%8,e.charCodeAt(n)),n%8===7&&this.writer.write(this.helper);e.length%8!==0&&this.writer.write(this.helper.subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.writer.getPos()),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.writer.write(e.contents);else{let n=this.writer.getPos();if(this.writeBoxHeader(e,0),e.contents&&this.writer.write(e.contents),e.children)for(let s of e.children)s&&this.writeBox(s);let r=this.writer.getPos(),i=e.size??r-n;this.writer.seek(n),this.writeBoxHeader(e,i),this.writer.seek(r)}}writeBoxHeader(e,n){this.writeU32(e.largeSize?1:n),this.writeAscii(e.type),e.largeSize&&this.writeU64(n)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let n=this.offsets.get(e);x(n!==void 0);let r=this.writer.getPos();this.writer.seek(n),this.writeBox(e),this.writer.seek(r)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let n=this.measureBoxHeader(e);if(e.contents&&(n+=e.contents.byteLength),e.children)for(let r of e.children)r&&(n+=this.measureBox(r));return n}}},X=new Uint8Array(8),rt=new DataView(X.buffer),_e=t=>[(t%256+256)%256],U=t=>(rt.setUint16(0,t,!1),[X[0],X[1]]),Dr=t=>(rt.setInt16(0,t,!1),[X[0],X[1]]),pc=t=>(rt.setUint32(0,t,!1),[X[1],X[2],X[3]]),E=t=>(rt.setUint32(0,t,!1),[X[0],X[1],X[2],X[3]]),Tt=t=>(rt.setInt32(0,t,!1),[X[0],X[1],X[2],X[3]]),Et=t=>(rt.setUint32(0,Math.floor(t/2**32),!1),rt.setUint32(4,t,!1),[X[0],X[1],X[2],X[3],X[4],X[5],X[6],X[7]]),dc=t=>(rt.setInt32(0,Math.floor(t/2**32),!1),rt.setUint32(4,t,!1),[X[0],X[1],X[2],X[3],X[4],X[5],X[6],X[7]]),qu=t=>(rt.setFloat64(0,t,!1),[X[0],X[1],X[2],X[3],X[4],X[5],X[6],X[7]]),mc=t=>(rt.setInt16(0,2**8*t,!1),[X[0],X[1]]),ft=t=>(rt.setInt32(0,2**16*t,!1),[X[0],X[1],X[2],X[3]]),Es=t=>(rt.setInt32(0,2**30*t,!1),[X[0],X[1],X[2],X[3]]),Cs=(t,e)=>{let n=[],r=t;do{let i=r&127;r>>=7,n.length>0&&(i|=128),n.push(i),e!==void 0&&e--}while(r>0||e);return n.reverse()},me=(t,e=!1)=>{let n=Array(t.length).fill(null).map((r,i)=>t.charCodeAt(i));return e&&n.push(0),n},gc=t=>[ft(t[0]),ft(t[1]),Es(t[2]),ft(t[3]),ft(t[4]),Es(t[5]),ft(t[6]),ft(t[7]),Es(t[8])],V=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),ae=(t,e,n,r,i)=>V(t,[_e(e),pc(n),r??[]],i),yc=t=>t.isQuickTime?V("ftyp",[me("qt  "),E(512),me("qt  ")]):t.fragmented?t.cmaf?V("ftyp",[me("iso5"),E(512),me("iso5"),me("iso6"),me("mp41"),me("cmfc"),me("dash")]):V("ftyp",[me("iso5"),E(512),me("iso5"),me("iso6"),me("mp41")]):V("ftyp",[me("isom"),E(512),me("isom"),t.holdsAvc?me("avc1"):[],me("mp41")]),Ss=()=>V("styp",[me("iso5"),E(0),me("iso5"),me("iso6"),me("mp41"),me("cmfc"),me("dash")]),_s=(t,e)=>{x(e<2**31);let n=Math.max(0,t.minWrittenTimestamp),r=Math.max(0,t.maxWrittenEndTimestamp-n);Number.isFinite(r)||(r=0);let i=ge(r,Xe);if(i>=2**32)throw new Error("CMAF segments must be shorter than 20.712612 hours.");return ae("sidx",1,0,[E(1),E(Xe),Et(ge(n,Xe)),Et(0),U(0),U(1),E(e),E(i),E(0)])},Ur=t=>({type:"mdat",largeSize:t}),wc=t=>({type:"free",size:t}),nr=t=>V("moov",void 0,[Wu(t.creationTime,t.trackDatas),...t.trackDatas.map(e=>Hu(e,t.creationTime)),t.isFragmented?Fd(t.trackDatas):null,Nd(t)]),Wu=(t,e)=>{let n=Math.max(0,...e.map(o=>Math.max(0,ge(Sn(o),Xe)+ge(o.startTimestampOffset??0,Xe)))),r=Math.max(0,...e.map(o=>o.track.id))+1,i=!Bt(t)||!Bt(n),s=i?Et:E;return ae("mvhd",+i,0,[s(t),s(t),E(Xe),s(n),ft(1),mc(1),Array(10).fill(0),gc(Ki),Array(24).fill(0),E(r)])},Hu=(t,e)=>{let n=Bc(t),r=t.startTimestampOffset!==null&&t.startTimestampOffset!==0;return V("trak",void 0,[Gu(t,e),r?$u(t):null,Xu(t,e),n.name!==void 0?V("udta",void 0,[V("name",[...Ie.encode(n.name)])]):null])},Gu=(t,e)=>{let n=Math.max(0,ge(Sn(t),Xe)+ge(t.startTimestampOffset??0,Xe)),r=!Bt(e)||!Bt(n),i=r?Et:E,s;if(t.type==="video"&&t.track.metadata.transformationMatrix)s=t.track.metadata.transformationMatrix;else if(t.type==="video"){let{rotation:c,flip:l}=t.track.metadata,u=Un(Zr(c??0),Bo(l?-1:1,1));s=_o(u,t.info.width,t.info.height)}else s=Ki;let o=2;t.track.metadata.disposition?.default!==!1&&(o|=1);let a=t.type==="video"?0:t.type==="audio"?1:t.type==="subtitle"?2:Ne(t);return ae("tkhd",+r,o,[i(e),i(e),E(t.track.id),E(0),i(n),Array(8).fill(0),U(0),U(a),mc(t.type==="audio"?1:0),U(0),gc(s),ft(t.type==="video"?t.info.width:0),ft(t.type==="video"?t.info.height:0)])},$u=t=>{let e=t.startTimestampOffset;if(x(e!==null),e>0){let n=ge(e,Xe),r=ge(Sn(t),Xe),i=!Bt(n)||!Bt(r),s=i?Et:E,o=i?dc:Tt;return V("edts",void 0,[ae("elst",i?1:0,0,[E(2),s(n),o(-1),ft(1),s(r),o(0),ft(1)])])}else{let n=ge(-e,t.timescale),r=Math.max(0,ge(Sn(t),Xe)+ge(e,Xe)),i=!Zi(n)||!Bt(r),s=i?Et:E,o=i?dc:Tt;return V("edts",void 0,[ae("elst",i?1:0,0,[E(1),s(r),o(n),ft(1)])])}},Xu=(t,e)=>V("mdia",void 0,[Qu(t,e),Ps(!0,Yu[t.type],Ku[t.type],void 0,t.muxer.isQuickTime),Zu(t)]),Qu=(t,e)=>{let n=ge(Sn(t),t.timescale),r=!Bt(e)||!Bt(n),i=r?Et:E;return ae("mdhd",+r,0,[i(e),i(e),E(t.timescale),i(n),U(Pc(t.track.metadata.languageCode??ei)),U(0)])},Yu={video:"vide",audio:"soun",subtitle:"text"},Ku={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Ps=(t,e,n,r="\0\0\0\0",i=!1)=>ae("hdlr",0,0,[t?me("mhlr"):E(0),me(e),me(r),E(0),E(0),i?[_e(n.length),me(n)]:me(n,!0)]),Zu=t=>V("minf",void 0,[nd[t.type](),rd(),od(t)]),Ju=()=>ae("vmhd",0,1,[U(0),U(0),U(0),U(0)]),ed=()=>ae("smhd",0,0,[U(0),U(0)]),td=()=>ae("nmhd",0,0),nd={video:Ju,audio:ed,subtitle:td},rd=()=>V("dinf",void 0,[id()]),id=()=>ae("dref",0,0,[E(1)],[sd()]),sd=()=>ae("url ",0,1),od=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return V("stbl",void 0,[ad(t),Ed(t),e?Pd(t):null,e?Bd(t):null,kd(t),Sd(t),_d(t),Cd(t),...xc(t.samples,!1)])},ad=t=>{let e;if(t.type==="video")e=cd(Hd(t.track.source._codec,t.info.decoderConfig.codec),t);else if(t.type==="audio"){let n=_c(t.track.source._codec,t.info.decoderConfig.codec,t.muxer.isQuickTime);x(n),e=pd(n,t)}else t.type==="subtitle"&&(e=vd(Xd[t.track.source._codec],t));return x(e),ae("stsd",0,0,[E(1)],[e])},cd=(t,e)=>V(t,[Array(6).fill(0),U(1),U(0),U(0),Array(12).fill(0),U(e.info.width),U(e.info.height),E(4718592),E(4718592),E(0),U(1),_e(Tn.length),me(Tn),Array(31-Tn.length).fill(0),U(e.info.hasAlphaChannel?32:24),Dr(65535)],[Gd[e.track.source._codec]?.(e)??null,ld(e),Jr(e.info.decoderConfig.colorSpace)?null:ud(e),Bs(e)]),Bs=t=>t.avgBitrate===0&&t.maxBitrate===0?null:V("btrt",[E(0),E(t.maxBitrate),E(t.avgBitrate)]),ld=t=>t.info.pixelAspectRatio.num===t.info.pixelAspectRatio.den?null:V("pasp",[E(t.info.pixelAspectRatio.num),E(t.info.pixelAspectRatio.den)]),ud=t=>{let e=t.info.decoderConfig.colorSpace;return V("colr",[me(t.muxer.isQuickTime?"nclc":"nclx"),U(e?.primaries!=null?bt[e.primaries]:2),U(e?.transfer!=null?At[e.transfer]:2),U(e?.matrix!=null?xt[e.matrix]:2),t.muxer.isQuickTime?[]:_e((e?.fullRange?1:0)<<7)])},dd=t=>t.info.decoderConfig&&V("avcC",[...Se(t.info.decoderConfig.description)]),fd=t=>t.info.decoderConfig&&V("hvcC",[...Se(t.info.decoderConfig.description)]),fc=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig,n=e.codec.split("."),r=Number(n[1]),i=Number(n[2]),s=n[3]?Number(n[3]):8,o=n[4]?Number(n[4]):1,a=n[8]?Number(n[8]):Number(e.colorSpace?.fullRange??0),c=(s<<4)+(o<<1)+a,l=n[5]?Number(n[5]):e.colorSpace?.primaries?bt[e.colorSpace.primaries]:1,u=n[6]?Number(n[6]):e.colorSpace?.transfer?At[e.colorSpace.transfer]:1,d=n[7]?Number(n[7]):e.colorSpace?.matrix?xt[e.colorSpace.matrix]:1;return ae("vpcC",1,0,[_e(r),_e(i),_e(c),_e(l),_e(u),_e(d),U(0)])},hd=t=>V("av1C",wi(t.info.decoderConfig.codec)),pd=(t,e)=>{let n=0,r,i=16,s=e.info.sampleRate,o=$d(e.track.source._codec,e.muxer.isQuickTime)?.(e)??null,a=We.includes(e.track.source._codec);if(a){let c=e.track.source._codec,{sampleSize:l}=nt(c);i=8*l}else if(e.track.source._codec==="flac"){let c=e.info.decoderConfig?.description;x(c);let l=new ve(Se(c));for(l.skipBits(167),i=l.readBits(5)+1;s>=2**16;)s=Math.floor(s/2)}if(e.muxer.isQuickTime&&e.track.source._codec!=="truehd"&&(n=e.info.sampleRate<2**16&&e.info.numberOfChannels<=2?1:2),n===0)r=[Array(6).fill(0),U(1),U(n),U(0),E(0),U(e.info.numberOfChannels),U(i),U(0),U(0),e.track.source._codec==="truehd"?E(e.info.sampleRate):[U(s<2**16?s:0),U(0)]];else if(n===1){let c=a?0:-2;r=[Array(6).fill(0),U(1),U(n),U(0),E(0),U(e.info.numberOfChannels),U(Math.min(i,16)),Dr(c),U(0),U(e.info.sampleRate<2**16?e.info.sampleRate:0),U(0),a?[E(1),E(i/8),E(e.info.numberOfChannels*i/8)]:[E(0),E(0),E(0)],E(2)]}else if(n===2){let c=0;if(a){let{dataType:l,littleEndian:u}=nt(e.track.source._codec);l!=="ulaw"&&l!=="alaw"&&(t="lpcm",o=null,c=(l==="float"?1:0)|(u?0:2)|(l==="signed"?4:0)|8)}r=[Array(6).fill(0),U(1),U(n),U(0),E(0),U(3),U(16),Dr(-2),U(0),E(65536),E(72),qu(e.info.sampleRate),E(e.info.numberOfChannels),E(2130706432),a?[E(i),E(c),E(e.info.numberOfChannels*i/8),E(1)]:[E(0),E(0),E(0),E(0)]]}else Ne(n),x(!1);return V(t,r,[(t==="ipcm"||t==="fpcm")&&e.info.sampleRate>=2**16?md(e):null,o,Bs(e)])},md=t=>ae("srat",0,0,[E(t.info.sampleRate)]),ks=t=>{let e;switch(t.track.source._codec){case"aac":e=64;break;case"mp3":e=107;break;case"vorbis":e=221;break;default:throw new Error(`Unhandled audio codec: ${t.track.source._codec}`)}let n=[..._e(e),..._e(21),...pc(0),...E(t.maxBitrate),...E(t.avgBitrate)];if(t.info.decoderConfig.description){let r=Se(t.info.decoderConfig.description);n=[...n,..._e(5),...Cs(r.byteLength),...r]}return n=[...U(1),..._e(0),..._e(4),...Cs(n.length),...n,..._e(6),..._e(1),..._e(2)],n=[..._e(3),...Cs(n.length),...n],ae("esds",0,0,n)},zt=t=>V("wave",void 0,[gd(t),t.track.source._codec==="ac3"?bc(t):t.track.source._codec==="eac3"?Ac(t):yd(t),V("\0\0\0\0")]),gd=t=>V("frma",[me(_c(t.track.source._codec,t.info.decoderConfig.codec,t.muxer.isQuickTime))]),yd=t=>{let{littleEndian:e}=nt(t.track.source._codec);return V("enda",[U(+e)])},wd=t=>{let e=t.info.numberOfChannels,n=312,r=t.info.sampleRate,i=0,s=0,o=new Uint8Array(0),a=t.info.decoderConfig?.description;if(a){x(a.byteLength>=18);let c=Se(a),l=ws(c);e=l.outputChannelCount,n=l.preSkip,r=l.inputSampleRate,i=l.outputGain,s=l.channelMappingFamily,l.channelMappingTable&&(o=l.channelMappingTable)}return V("dOps",[_e(0),_e(e),U(n),E(r),Dr(i),_e(s),...o])},bd=t=>{let e=t.info.decoderConfig?.description;x(e);let n=Se(e);return ae("dfLa",0,0,[...n.subarray(4)])},Ot=t=>{let{littleEndian:e,sampleSize:n}=nt(t.track.source._codec),r=+e;return ae("pcmC",0,0,[_e(r),_e(8*n)])},bc=t=>{x(t.info.primingPacket);let e=Qa(t.info.primingPacket.data);if(!e)throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");let n=new Uint8Array(3),r=new ve(n);return r.writeBits(2,e.fscod),r.writeBits(5,e.bsid),r.writeBits(3,e.bsmod),r.writeBits(3,e.acmod),r.writeBits(1,e.lfeon),r.writeBits(5,e.bitRateCode),r.writeBits(5,0),V("dac3",[...n])},Ac=t=>{x(t.info.primingPacket);let e=Ka(t.info.primingPacket.data);if(!e)throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let n=16;for(let o of e.substreams)n+=23,o.numDepSub>0?n+=9:n+=1;let r=Math.ceil(n/8),i=new Uint8Array(r),s=new ve(i);s.writeBits(13,e.dataRate),s.writeBits(3,e.substreams.length-1);for(let o of e.substreams)s.writeBits(2,o.fscod),s.writeBits(5,o.bsid),s.writeBits(1,0),s.writeBits(1,0),s.writeBits(3,o.bsmod),s.writeBits(3,o.acmod),s.writeBits(1,o.lfeon),s.writeBits(3,0),s.writeBits(4,o.numDepSub),o.numDepSub>0?s.writeBits(9,o.chanLoc):s.writeBits(1,0);return V("dec3",[...i])},Ad=t=>{x(t.info.primingPacket);let e=Ja(t.info.primingPacket.data);if(!e)throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return V("ddts",[...ec(e)])},xd=t=>{x(t.info.primingPacket);let e=t.info.primingPacket.data;if(Xa("truehd",e)!=="key")throw new Error("Couldn't extract TrueHD stream info from the audio packet. Ensure the first packet is an access unit carrying a major sync.");let n=et(e),r=n.getUint32(8),i=n.getUint16(18)&32767;return V("dmlp",[E(r),U(i<<1),E(0)])},vd=(t,e)=>V(t,[Array(6).fill(0),U(1)],[Qd[e.track.source._codec](e),Bs(e)]),Td=t=>V("vttC",[...Ie.encode(t.info.config.description)]);var Ed=t=>ae("stts",0,0,[E(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[E(e.sampleCount),E(e.sampleDelta)])]),Cd=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return ae("stss",0,0,[E(e.length),e.map(([n])=>E(n+1))])},kd=t=>ae("stsc",0,0,[E(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[E(e.firstChunk),E(e.samplesPerChunk),E(1)])]),Sd=t=>{if(t.type==="audio"&&t.info.requiresPcmTransformation){let{sampleSize:e}=nt(t.track.source._codec);return ae("stsz",0,0,[E(e*t.info.numberOfChannels),E(t.samples.reduce((n,r)=>n+ge(r.duration,t.timescale),0))])}return ae("stsz",0,0,[E(0),E(t.samples.length),t.samples.map(e=>E(e.size))])},_d=t=>t.finalizedChunks.length>0&&Oe(t.finalizedChunks).offset>=2**32?ae("co64",0,0,[E(t.finalizedChunks.length),t.finalizedChunks.map(e=>Et(e.offset))]):ae("stco",0,0,[E(t.finalizedChunks.length),t.finalizedChunks.map(e=>E(e.offset))]),Pd=t=>ae("ctts",1,0,[E(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[E(e.sampleCount),Tt(e.sampleCompositionTimeOffset)])]),Bd=t=>{if(x(t.compositionTimeOffsetTable.length>0),t.samples.length===0)return null;let e=1/0,n=-1/0,r=1/0,i=-1/0;for(let o=0;o<t.compositionTimeOffsetTable.length;o++){let a=t.compositionTimeOffsetTable[o];e=Math.min(e,a.sampleCompositionTimeOffset),n=Math.max(n,a.sampleCompositionTimeOffset)}for(let o=0;o<t.samples.length;o++){let a=t.samples[o];r=Math.min(r,ge(a.timestamp,t.timescale)),i=Math.max(i,ge(a.timestamp+a.duration,t.timescale))}let s=Math.max(-e,0);return i>=2**31?null:ae("cslg",0,0,[Tt(s),Tt(e),Tt(n),Tt(r),Tt(i)])},xc=(t,e)=>{let n=[];for(let s of t)if(n.length===0)n.push({sampleCount:1,prerollSamples:s.prerollSamples});else{let o=n[n.length-1];o.prerollSamples===s.prerollSamples?o.sampleCount++:n.push({sampleCount:1,prerollSamples:s.prerollSamples})}let r=n.filter(s=>s.prerollSamples!==0);if(r.length===0)return[];let i=e?65537:1;return[ae("sgpd",1,0,[me("roll"),E(2),E(r.length),...r.map(s=>Dr(s.prerollSamples))]),ae("sbgp",0,0,[me("roll"),E(n.length),...n.map(s=>[E(s.sampleCount),E(s.prerollSamples!==0?i++:0)])])]},Fd=t=>V("mvex",void 0,t.map(Rd)),Rd=t=>ae("trex",0,0,[E(t.track.id),E(1),E(0),E(0),E(0)]),Fs=(t,e)=>V("moof",void 0,[Md(t),...e.map(Id)]),Md=t=>ae("mfhd",0,0,[E(t)]),vc=t=>{let e=0,n=0,r=0,i=0,s=t.type==="delta";return n|=+s,s?e|=1:e|=2,e<<24|n<<16|r<<8|i},Id=t=>V("traf",void 0,[zd(t),Od(t),Dd(t),...xc(t.currentChunk.samples,!0)]),zd=t=>{x(t.currentChunk);let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],r={duration:n.timescaleUnitsToNextSample,size:n.size,flags:vc(n)};return ae("tfhd",0,e,[E(t.track.id),E(r.duration),E(r.size),E(r.flags)])},Od=t=>(x(t.currentChunk),ae("tfdt",1,0,[Et(ge(t.currentChunk.samples[0].decodeTimestamp,t.timescale))])),Dd=t=>{x(t.currentChunk);let e=t.currentChunk.offset-t.currentChunk.moofOffset||0;x(Zi(e));let n=t.currentChunk.samples.map(w=>w.timescaleUnitsToNextSample),r=t.currentChunk.samples.map(w=>w.size),i=t.currentChunk.samples.map(vc),s=t.currentChunk.samples.map(w=>ge(w.timestamp-w.decodeTimestamp,t.timescale)),o=new Set(n),a=new Set(r),c=new Set(i),l=new Set(s),u=c.size===2&&i.lastIndexOf(i[0])===0,d=o.size>1,f=a.size>1,h=!u&&c.size>1,m=l.size>1||[...l].some(w=>w!==0),y=0;return y|=1,y|=4*+u,y|=256*+d,y|=512*+f,y|=1024*+h,y|=2048*+m,ae("trun",1,y,[E(t.currentChunk.samples.length),Tt(e),u?E(i[0]):[],t.currentChunk.samples.map((w,A)=>[d?E(n[A]):[],f?E(r[A]):[],h?E(i[A]):[],m?Tt(s[A]):[]])])},Tc=t=>V("mfra",void 0,[...t.map(Ud),Vd()]),Ud=t=>ae("tfra",1,0,[E(t.track.id),E(63),E(t.tfraEntries.length),t.tfraEntries.map(n=>[Et(ge(n.timestamp,t.timescale)),Et(n.moofOffset),E(n.trafIndex+1),E(1),E(n.sampleIndex+1)])]),Vd=()=>ae("mfro",0,0,[E(0)]),Ec=()=>V("vtte"),Cc=(t,e,n,r,i)=>V("vttc",void 0,[i!==null?V("vsid",[Tt(i)]):null,n!==null?V("iden",[...Ie.encode(n)]):null,e!==null?V("ctim",[...Ie.encode(gi(e))]):null,r!==null?V("sttg",[...Ie.encode(r)]):null,V("payl",[...Ie.encode(t)])]),kc=t=>V("vtta",[...Ie.encode(t)]),Nd=t=>{let e=[],n=t.format._options.metadataFormat??"auto",r=t.output._metadataTags;if(n==="mdir"||n==="auto"&&!t.isQuickTime){let i=qd(r);i&&e.push(i)}else if(n==="mdta"){let i=Wd(r);i&&e.push(i)}else(n==="udta"||n==="auto"&&t.isQuickTime)&&Ld(e,t.output._metadataTags);return e.length===0?null:V("udta",void 0,e)},Ld=(t,e)=>{for(let{key:n,value:r}of Ln(e))switch(n){case"title":t.push(Dt("\xA9nam",r));break;case"description":t.push(Dt("\xA9des",r));break;case"artist":t.push(Dt("\xA9ART",r));break;case"album":t.push(Dt("\xA9alb",r));break;case"albumArtist":t.push(Dt("albr",r));break;case"genre":t.push(Dt("\xA9gen",r));break;case"date":t.push(Dt("\xA9day",r.toISOString().slice(0,10)));break;case"comment":t.push(Dt("\xA9cmt",r));break;case"lyrics":t.push(Dt("\xA9lyr",r));break;case"raw":break;case"creationTime":break;case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Ne(n)}if(e.raw)for(let n in e.raw){let r=e.raw[n];r==null||n.length!==4||t.some(i=>i.type===n)||(typeof r=="string"?t.push(Dt(n,r)):r instanceof Uint8Array&&t.push(V(n,Array.from(r))))}},Dt=(t,e)=>{let n=Ie.encode(e);return V(t,[U(n.length),U(Pc("und")),Array.from(n)])},hc={"image/jpeg":13,"image/png":14,"image/bmp":27},jd=new Set(["HMMT","loci","chpl"]),Sc=(t,e)=>{let n=[];for(let{key:r,value:i}of Ln(t))switch(r){case"title":n.push({key:e?"title":"\xA9nam",value:vt(i)});break;case"description":n.push({key:e?"description":"\xA9des",value:vt(i)});break;case"artist":n.push({key:e?"artist":"\xA9ART",value:vt(i)});break;case"album":n.push({key:e?"album":"\xA9alb",value:vt(i)});break;case"albumArtist":n.push({key:e?"album_artist":"aART",value:vt(i)});break;case"comment":n.push({key:e?"comment":"\xA9cmt",value:vt(i)});break;case"genre":n.push({key:e?"genre":"\xA9gen",value:vt(i)});break;case"beatsPerMinute":e||n.push({key:"tmpo",value:V("data",[E(21),E(0),U(i)])});break;case"lyrics":n.push({key:e?"lyrics":"\xA9lyr",value:vt(i)});break;case"date":n.push({key:e?"date":"\xA9day",value:vt(i.toISOString().slice(0,10))});break;case"images":for(let s of i)s.kind==="coverFront"&&n.push({key:"covr",value:V("data",[E(hc[s.mimeType]??0),E(0),Array.from(s.data)])});break;case"trackNumber":if(e){let s=t.tracksTotal!==void 0?`${i}/${t.tracksTotal}`:i.toString();n.push({key:"track",value:vt(s)})}else n.push({key:"trkn",value:V("data",[E(0),E(0),U(0),U(i),U(t.tracksTotal??0),U(0)])});break;case"discNumber":e||n.push({key:"disk",value:V("data",[E(0),E(0),U(0),U(i),U(t.discsTotal??0),U(0)])});break;case"tracksTotal":case"discsTotal":break;case"raw":break;case"creationTime":break;default:Ne(r)}if(t.raw)for(let r in t.raw){let i=t.raw[r];i==null||!e&&(r.length!==4||jd.has(r))||n.some(s=>s.key===r)||(typeof i=="string"?n.push({key:r,value:vt(i)}):i instanceof Uint8Array?n.push({key:r,value:V("data",[E(0),E(0),Array.from(i)])}):i instanceof Tr&&n.push({key:r,value:V("data",[E(hc[i.mimeType]??0),E(0),Array.from(i.data)])}))}return n},qd=t=>{let e=Sc(t,!1);return e.length===0?null:ae("meta",0,0,void 0,[Ps(!1,"mdir","","appl"),V("ilst",void 0,e.map(n=>V(n.key,void 0,[n.value])))])},Wd=t=>{let e=Sc(t,!0);return e.length===0?null:V("meta",void 0,[Ps(!1,"mdta",""),ae("keys",0,0,[E(e.length)],e.map(n=>V("mdta",[...Ie.encode(n.key)]))),V("ilst",void 0,e.map((n,r)=>{let i=String.fromCharCode(...E(r+1));return V(i,void 0,[n.value])}))])},vt=t=>V("data",[E(1),E(0),...Ie.encode(t)]),Hd=(t,e)=>{switch(t){case"avc":return e.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return e}},Gd={avc:dd,hevc:fd,vp8:fc,vp9:fc,av1:hd,prores:null},_c=(t,e,n)=>{switch(t){case"aac":return"mp4a";case"mp3":return n?".mp3":"mp4a";case"opus":return"Opus";case"vorbis":return"mp4a";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return e;case"truehd":return"mlpa"}if(n)switch(t){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":return"in24";case"pcm-s24be":return"in24";case"pcm-s32":return"in32";case"pcm-s32be":return"in32";case"pcm-f32":return"fl32";case"pcm-f32be":return"fl32";case"pcm-f64":return"fl64";case"pcm-f64be":return"fl64"}else switch(t){case"pcm-s16":return"ipcm";case"pcm-s16be":return"ipcm";case"pcm-s24":return"ipcm";case"pcm-s24be":return"ipcm";case"pcm-s32":return"ipcm";case"pcm-s32be":return"ipcm";case"pcm-f32":return"fpcm";case"pcm-f32be":return"fpcm";case"pcm-f64":return"fpcm";case"pcm-f64be":return"fpcm"}},$d=(t,e)=>{switch(t){case"aac":return ks;case"mp3":return e?null:ks;case"opus":return wd;case"vorbis":return ks;case"flac":return bd;case"ac3":return e?zt:bc;case"eac3":return e?zt:Ac;case"dts":return Ad;case"truehd":return xd}if(e)switch(t){case"pcm-s24":return zt;case"pcm-s24be":return zt;case"pcm-s32":return zt;case"pcm-s32be":return zt;case"pcm-f32":return zt;case"pcm-f32be":return zt;case"pcm-f64":return zt;case"pcm-f64be":return zt}else switch(t){case"pcm-s16":return Ot;case"pcm-s16be":return Ot;case"pcm-s24":return Ot;case"pcm-s24be":return Ot;case"pcm-s32":return Ot;case"pcm-s32be":return Ot;case"pcm-f32":return Ot;case"pcm-f32be":return Ot;case"pcm-f64":return Ot;case"pcm-f64be":return Ot}return null},Xd={webvtt:"wvtt"},Qd={webvtt:Td},Pc=t=>{x(t.length===3);let e=0;for(let n=0;n<3;n++)e<<=5,e+=t.charCodeAt(n)-96;return e};F();var _n=class{constructor(e,n){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,e._writerAcquired)throw new Error("Can't have multiple Writers for the same Target.");if(e._closed)throw new Error("Can't create a Writer for a Target that has already been closed.");this.target=e,e._setMonotonicity(n),e._writerAcquired=!0}start(){x(!this.started),this.target._start(),this.started=!0}write(e){x(this.started&&!this.finalized),this.maybeTrackWrites(e),this.target._write(e,this.pos),this.pos+=e.byteLength}seek(e){this.pos=e}getPos(){return this.pos}async flush(){return x(this.started&&!this.finalized),this.target._flush()}async finalize(){x(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(e){if(!this.trackedWrites)return;let n=this.getPos();if(n<this.trackedStart){if(n+e.byteLength<=this.trackedStart)return;e=e.subarray(this.trackedStart-n),n=this.trackedStart}let r=n+e.byteLength-this.trackedStart,i=this.trackedWrites.byteLength;for(;i<r;)i*=2;if(i!==this.trackedWrites.byteLength){let s=new Uint8Array(i);s.set(this.trackedWrites,0),this.trackedWrites=s}this.trackedWrites.set(e,n-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,n+e.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(2**10),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");let n={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,n}};F();var vp=Ys(ca(),1);var Qe=class extends rn{constructor(){super(...arguments),this._writerAcquired=!1,this._closed=!1,this._monotonicity=null,this.onwrite=null}_close(){return this._closed=!0,this._release()}_setMonotonicity(e){this._monotonicity!==!1&&(this._monotonicity=e)}_dispatchWrite(e,n){this.onwrite?.(e,n),this._emit("write",{start:e,end:n})}slice(e){if(!Number.isInteger(e)||e<0)throw new TypeError("offset must be a non-negative integer.");return new Ai(this,e)}},Rs=2**16,Ms=2**32,Xt=class extends Qe{constructor(e={}){if(super(),this.buffer=null,this._maxPos=0,!e||typeof e!="object")throw new TypeError("BufferTarget options, when provided, must be an object.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=e,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Rs,{maxByteLength:Ms})}catch{this._buffer=new ArrayBuffer(Rs),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Rs);this._bytes=new Uint8Array(this._buffer)}_ensureSize(e){x(this._buffer),x(this._bytes);let n=this._buffer.byteLength;for(;n<e;)n*=2;if(n!==this._buffer.byteLength){if(n>Ms)throw new Error(`ArrayBuffer exceeded maximum size of ${Ms} bytes. Please consider using another target.`);if(this._supportsResize)this._buffer.resize(n);else{let r=new ArrayBuffer(n),i=new Uint8Array(r);i.set(this._bytes,0),this._buffer=r,this._bytes=i}}}_start(){}_write(e,n){x(this._bytes),this._ensureSize(n+e.byteLength),this._bytes.set(e,n),this._maxPos=Math.max(this._maxPos,n+e.byteLength),this._dispatchWrite(n,n+e.byteLength)}async _flush(){}async _finalize(){x(this._buffer),"transferToFixedLength"in this._buffer?this.buffer=this._buffer.transferToFixedLength(this._maxPos):this.buffer=this._buffer.slice(0,this._maxPos),this._buffer=null,this._bytes=null,this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _release(){}_getSlice(e,n){return x(this._bytes),this._bytes.slice(e,n)}},Ep=2**24;var Ai=class extends Qe{constructor(e,n){super(),this._baseTarget=e,this._offset=n}_start(){}_write(e,n){this._baseTarget._write(e,this._offset+n),this._dispatchWrite(n,n+e.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _release(){}_setMonotonicity(e){super._setMonotonicity(e),this._baseTarget._setMonotonicity(e)}},Pn=class{constructor(e,n){if(this.rootPath=e,this.getTarget=n,typeof e!="string")throw new TypeError("rootPath must be a string.");if(typeof n!="function")throw new TypeError("getTarget must be a function.")}};var Xe=57600,Fc=.5,Bc=t=>{let e={},n=t.track;return n.metadata.name!==void 0&&(e.name=n.metadata.name),e},ge=(t,e,n=!0)=>{let r=t*e;return n?Math.round(r):r},Sn=t=>{if(t.samples.length===0)return 0;let e=1/0,n=-1/0;for(let r=0;r<t.samples.length;r++){let i=t.samples[r];i.timestamp<e&&(e=i.timestamp),i.timestamp+i.duration>n&&(n=i.timestamp+i.duration)}return e===1/0?0:n-e},xi=class extends tr{constructor(e,n){super(e),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Xt,this.auxWriter=new _n(this.auxTarget,!1),this.auxBoxWriter=new kn(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=sn(),this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=n,this.formatOptions={...n._options},this.isQuickTime=n instanceof ir,this.isCmaf=n instanceof rr,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(n instanceof rr?1/0:1),this.auxWriter.start()}async start(){let e=await this.mutex.acquire();try{let n=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime;if(this.creationTime=n?Math.floor(n.getTime()/1e3)+na:0,n&&this.creationTime<=0)throw new Error("creationTime must be after 1904-01-01T00:00:00Z for MP4/QuickTime files.");if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter(i=>this.formatOptions.fastStart!==void 0?this.formatOptions.fastStart==="in-memory"||this.formatOptions.fastStart==="fragmented":i instanceof Xt),this.boxWriter=new kn(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Xt?"in-memory":!1),this.isFragmented=this.fastStart==="fragmented"),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");let i=await this.output._getInitTarget(),s=new _n(i,!0);s.start(),this.initWriter=s,this.initBoxWriter=new kn(s)}let r=this.output.tracks.some(i=>i.isVideoTrack()&&i.source._codec==="avc");{let i=this.initBoxWriter??this.boxWriter;if(x(i),this.formatOptions.onFtyp&&i.writer.startTrackingWrites(),i.writeBox(yc({isQuickTime:this.isQuickTime,holdsAvc:r,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){let{data:s,start:o}=i.writer.stopTrackingWrites();this.formatOptions.onFtyp(s,o)}this.ftypSize=i.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if(this.fastStart!=="in-memory")if(this.fastStart==="reserve")for(let i of this.output.tracks){if(i.metadata.maximumPacketCount===void 0)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.");if(i.metadata.maximumPacketCount>2**32-1)throw new Error(`Track #${i.id} has a maximumPacketCount of ${i.metadata.maximumPacketCount}, which exceeds the maximum of ${2**32-1} packets per track that a non-fragmented file can hold.`)}else this.isFragmented||(x(this.writer),x(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Ur(!0),this.boxWriter.writeBox(this.mdat));await this.writer?.flush();for(let i of this.output.tracks)i.isVideoTrack()&&i.metadata.decoderConfig?this.getVideoTrackData(i,i.metadata.primingPacket??null,{decoderConfig:i.metadata.decoderConfig}):i.isAudioTrack()&&i.metadata.decoderConfig&&this.getAudioTrackData(i,i.metadata.primingPacket??null,{decoderConfig:i.metadata.decoderConfig})}finally{e()}}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(n=>n.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(n=>n.type==="video"||n.type==="audio"?n.info.decoderConfig.codec:{webvtt:"wvtt"}[n.track.source._codec]);return ra({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some(n=>n.type==="video"),hasAudio:this.trackDatas.some(n=>n.type==="audio"),codecStrings:e})}getVideoTrackData(e,n,r){let i=this.trackDatas.find(h=>h.track===e);if(i)return i;Jn(r,e.source._codec),x(r),x(r.decoderConfig);let s={...r.decoderConfig};x(s.codedWidth!==void 0),x(s.codedHeight!==void 0);let o=!1;if(e.source._codec==="avc"&&!s.description){if(!n)throw new Error("No AVC description provided; you must therefore provide a priming packet.");let h=fi(n.data);if(!h)throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");s.description=hi(h),o=!0}else if(e.source._codec==="hevc"&&!s.description){if(!n)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");let h=pi(n.data);if(!h)throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");s.description=La(h),o=!0}let a=zo(1/(e.metadata.frameRate??Xe),1e6).den,c=s.displayAspectWidth,l=s.displayAspectHeight,u=c===void 0||l===void 0?{num:1,den:1}:jn({num:c*s.codedHeight,den:l*s.codedWidth}),d=s.codec==="ap4h"||s.codec==="ap4x",f={muxer:this,track:e,type:"video",info:{width:s.codedWidth,height:s.codedHeight,pixelAspectRatio:u,decoderConfig:s,requiresAnnexBTransformation:o,hasAlphaChannel:d},timescale:a,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(f),this.trackDatas.sort((h,m)=>h.track.id-m.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),f}getAudioTrackData(e,n,r){let i=this.trackDatas.find(c=>c.track===e);if(i)return i;er(r,e.source._codec),x(r),x(r.decoderConfig);let s={...r.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!n)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let c=Xn(dn.tempFromBytes(n.data));if(!c)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let l,u=null;if(c.channelConfiguration===0){let d=c.crcCheck===null?fn:$n,f=Wn(n.data.subarray(d));if(!f)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=f.programConfigElement,l=Cr(u)}else l=qn[c.channelConfiguration];s.description=si({objectType:c.objectType,outputSampleRate:Ht[c.samplingFrequencyIndex],outputNumberOfChannels:l,programConfigElement:u}),o=!0}if(!n){if(e.source._codec==="ac3"||e.source._codec==="eac3")throw new Error("AC-3/E-AC-3 require a priming packet.");if(e.source._codec==="dts")throw new Error("DTS requires a priming packet.");if(e.source._codec==="truehd")throw new Error("TrueHD requires a priming packet.")}let a={muxer:this,track:e,type:"audio",info:{numberOfChannels:r.decoderConfig.numberOfChannels,sampleRate:r.decoderConfig.sampleRate,decoderConfig:s,requiresPcmTransformation:!this.isFragmented&&We.includes(e.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:o,primingPacket:n,pendingEac3Packets:[],preroll:{packetCount:0,accumulatedAudioSamples:0,audioSampleDurationHistory:[]}},timescale:s.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(a),this.trackDatas.sort((c,l)=>c.track.id-l.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,n){let r=this.trackDatas.find(s=>s.track===e);if(r)return r;bi(n),x(n),x(n.config);let i={muxer:this,track:e,type:"subtitle",info:{config:n.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(i),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),i}async addEncodedVideoPacket(e,n,r){let i=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,n,r),o=n.data;if(s.info.requiresAnnexBTransformation){let c=[...Qn(o)].map(l=>o.subarray(l.offset,l.offset+l.length));if(c.length===0)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");o=Oa(c,4)}this.validateTimestamp(s.track,n.timestamp,n.type==="key");let a=this.createSampleForTrack(s,o,n.timestamp,n.duration,n.type,0);await this.registerSample(s,a)}finally{i()}}async addEncodedAudioPacket(e,n,r){let i=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,n,r),o=n.data;if(s.info.requiresAdtsStripping){let f=Xn(dn.tempFromBytes(o));if(!f)throw new Error("Expected ADTS frame, didn't get one.");let h=f.crcCheck===null?fn:$n;if(o=o.subarray(h),f.channelConfiguration===0){let m=Wn(o);m&&(o=o.subarray(m.size))}}if(this.validateTimestamp(s.track,n.timestamp,n.type==="key"),e.source._codec==="eac3"){let f=Za(o),h=f?f.reduce((w,A)=>w+A.blockCount,0):6,m=s.info.pendingEac3Packets,y=m.reduce((w,A)=>w+A.blockCount,0)+h;if(y>6)throw new Error("E-AC-3 frames must add up to exactly six blocks to be muxed into MP4 samples.");m.push({packet:n,blockCount:h}),y===6&&await this.writePendingEac3Packets(s);return}let a=n.timestamp,c=n.duration;if(s.info.requiresPcmTransformation){let h=nt(s.info.decoderConfig.codec).sampleSize*s.info.numberOfChannels;if(c=o.byteLength/h/s.info.sampleRate,s.info.expectedNextPcmPacketTimestamp!==null){let m=a-s.info.expectedNextPcmPacketTimestamp;if(m<.01)a=s.info.expectedNextPcmPacketTimestamp;else{let y=await this.padWithSilence(s,s.info.expectedNextPcmPacketTimestamp,m);a=s.info.expectedNextPcmPacketTimestamp+y}}s.info.expectedNextPcmPacketTimestamp=a+c}let{preroll:l}=s.info,u=0;if(e.source._codec==="aac"||e.source._codec==="vorbis")u=-Math.min(1,l.packetCount);else if(e.source._codec==="mp3")u=-Math.min(2,l.packetCount);else if(e.source._codec==="opus"){let f=Math.round(vs*mi);u=-l.audioSampleDurationHistory.length;let h=Ga(o);for(l.accumulatedAudioSamples+=h.durationInSamples,l.audioSampleDurationHistory.push(h.durationInSamples);l.accumulatedAudioSamples-l.audioSampleDurationHistory[0]>=f;)l.accumulatedAudioSamples-=l.audioSampleDurationHistory.shift(),x(l.audioSampleDurationHistory.length>0)}l.packetCount++;let d=this.createSampleForTrack(s,o,a,c,n.type,u);await this.registerSample(s,d)}finally{i()}}async padWithSilence(e,n,r){let i=ge(r,e.timescale),{sampleSize:s,silentValue:o}=nt(e.info.decoderConfig.codec),a=s*e.info.numberOfChannels,c=new Uint8Array(a*Math.min(i,e.timescale)).fill(o);for(let l=0;l<i;l+=e.timescale){let u=Math.min(i-l,e.timescale),d=this.createSampleForTrack(e,c.subarray(0,a*u),n+l/e.timescale,u/e.timescale,"key",0);await this.registerSample(e,d)}return i/e.timescale}async addSubtitleCue(e,n,r){let i=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,r);if(this.validateTimestamp(s.track,n.timestamp,!0),e.source._codec==="webvtt"){let o=ge(n.timestamp,s.timescale)/s.timescale,a=ge(n.timestamp+n.duration,s.timescale)/s.timescale;a>o&&s.cueQueue.push({cue:n,start:o,end:a}),await this.processWebVTTCues(s,o)}}finally{i()}}async processWebVTTCues(e,n){for(;e.cueQueue.length>0;){e.lastCueEndTimestamp??=Math.min(0,e.cueQueue[0].start);let r=new Set([]);for(let{start:l,end:u}of e.cueQueue)x(l<=n),x(e.lastCueEndTimestamp<=u),r.add(Math.max(l,e.lastCueEndTimestamp)),r.add(u);let i=[...r].sort((l,u)=>l-u),s=i[0],o=i[1]??s;if(n<o)break;if(e.lastCueEndTimestamp<s){this.auxWriter.seek(0);let l=Ec();this.auxBoxWriter.writeBox(l);let u=this.auxTarget._getSlice(0,this.auxWriter.getPos()),d=this.createSampleForTrack(e,u,e.lastCueEndTimestamp,s-e.lastCueEndTimestamp,"key",0);await this.registerSample(e,d),e.lastCueEndTimestamp=s}this.auxWriter.seek(0);for(let l=0;l<e.cueQueue.length;l++){let{cue:u,start:d,end:f}=e.cueQueue[l];if(d>=o)break;Yn.lastIndex=0;let h=Yn.test(u.text),m=e.cueToSourceId.get(u);if(m===void 0&&o<f&&(m=e.nextSourceId++,e.cueToSourceId.set(u,m)),u.notes){let w=kc(u.notes);this.auxBoxWriter.writeBox(w)}let y=Cc(u.text,h?s:null,u.identifier??null,u.settings??null,m??null);this.auxBoxWriter.writeBox(y),f===o&&e.cueQueue.splice(l--,1)}let a=this.auxTarget._getSlice(0,this.auxWriter.getPos()),c=this.createSampleForTrack(e,a,s,o-s,"key",0);await this.registerSample(e,c),e.lastCueEndTimestamp=o}}createSampleForTrack(e,n,r,i,s,o){return{timestamp:r,decodeTimestamp:r,duration:i,data:n,size:n.byteLength,type:s,timescaleUnitsToNextSample:ge(i,e.timescale),prerollSamples:o}}processTimestamps(e,n){if(e.timestampProcessingQueue.length===0)return;if(e.type==="audio"&&e.info.requiresPcmTransformation){x(!this.isFragmented),e.startTimestampOffset??=e.timestampProcessingQueue[0].timestamp;let c=0;for(let l=0;l<e.timestampProcessingQueue.length;l++){let u=e.timestampProcessingQueue[l],d=ge(u.duration,e.timescale);c+=d}if(e.timeToSampleTable.length===0)e.timeToSampleTable.push({sampleCount:c,sampleDelta:1});else{let l=Oe(e.timeToSampleTable);l.sampleCount+=c}e.timestampProcessingQueue.length=0;return}let r=e.timestampProcessingQueue,i=r.map(c=>c.timestamp).sort((c,l)=>c-l),s=ge(i[0],e.timescale);this.isFragmented?e.startTimestampOffset??=Math.min(i[0],0):e.startTimestampOffset??=i[0];let o;e.lastTimescaleUnits===null?o=s:(x(e.lastSample),o=Math.round(e.lastTimescaleUnits)+e.lastSample.timescaleUnitsToNextSample);let a=0;for(let c=0;c<r.length;c++){let l=r[c],u=o+ge(i[c],e.timescale)-s;l.decodeTimestamp=u/e.timescale;let d=ge(l.timestamp,e.timescale)-u,f=ge(l.duration,e.timescale);if(e.lastTimescaleUnits!==null){x(e.lastSample);let h=ge(l.decodeTimestamp,e.timescale,!1),m=Math.round(h-e.lastTimescaleUnits);if(x(m>=0),e.lastTimescaleUnits+=m,e.lastSample.timescaleUnitsToNextSample=m,a=m,!this.isFragmented){let y=Oe(e.timeToSampleTable);if(x(y),y.sampleCount===1){y.sampleDelta=m;let A=e.timeToSampleTable[e.timeToSampleTable.length-2];A&&A.sampleDelta===m&&(A.sampleCount++,e.timeToSampleTable.pop(),y=A)}else y.sampleDelta!==m&&(y.sampleCount--,e.timeToSampleTable.push(y={sampleCount:1,sampleDelta:m}));y.sampleDelta===f?y.sampleCount++:e.timeToSampleTable.push({sampleCount:1,sampleDelta:f});let w=Oe(e.compositionTimeOffsetTable);x(w),w.sampleCompositionTimeOffset===d?w.sampleCount++:e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:d})}}else e.lastTimescaleUnits=ge(l.decodeTimestamp,e.timescale,!1),this.isFragmented||(e.timeToSampleTable.push({sampleCount:1,sampleDelta:f}),e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:d}));e.lastSample=l}if(e.timestampProcessingQueue.length=0,x(e.lastSample),x(e.lastTimescaleUnits!==null),n){let l=ge(n.timestamp,e.timescale)-Math.round(e.lastTimescaleUnits);e.lastSample.timescaleUnitsToNextSample=l>0?l:a}}async registerSample(e,n){n.type==="key"&&this.processTimestamps(e,n),e.timestampProcessingQueue.push(n),e.sampleQueue.push(n),await this.interleaveSamples()}async addSampleToTrack(e,n){if(!this.isFragmented&&(e.samples.push(n),this.fastStart==="reserve")){let i=e.track.metadata.maximumPacketCount;if(x(i!==void 0),e.samples.length>i)throw new Error(`Track #${e.track.id} has already reached the maximum packet count (${i}). Either add fewer packets or increase the maximum packet count.`)}let r=!1;if(!e.currentChunk)r=!0;else{e.currentChunk.startTimestamp=Math.min(e.currentChunk.startTimestamp,n.timestamp);let i=n.timestamp-e.currentChunk.startTimestamp;if(this.isFragmented){let s=this.trackDatas.every(a=>{if(e===a)return n.type==="key";let c=a.sampleQueue[0];return c?c.type==="key":this.closedTracks.has(a.track)}),o=this.wroteFragmentedHeader||this.trackDatas.every(a=>a.startTimestampOffset!==null||this.closedTracks.has(a.track));i>=this.minimumFragmentDuration&&s&&n.timestamp>this.maxWrittenTimestamp&&o&&(r=!0,await this.finalizeFragment())}else r=i>=Fc}if(r){if(!this.isFragmented){let i=this.trackDatas.filter(s=>s.currentChunk&&n.timestamp-s.currentChunk.startTimestamp>=Fc).sort((s,o)=>s.currentChunk.startTimestamp-o.currentChunk.startTimestamp);for(let s of i)await this.finalizeCurrentChunk(s)}e.currentChunk={startTimestamp:n.timestamp,samples:[],offset:null,moofOffset:null}}x(e.currentChunk),e.currentChunk.samples.push(n),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,n.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,n.timestamp+n.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,n.timestamp))}async finalizeCurrentChunk(e){x(!this.isFragmented),x(this.writer);let n=e.currentChunk;x(n),e.currentChunk=null,e.finalizedChunks.push(n);let r=n.samples.length;if(e.type==="audio"&&e.info.requiresPcmTransformation&&(r=n.samples.reduce((i,s)=>i+ge(s.duration,e.timescale),0)),(e.compactlyCodedChunkTable.length===0||Oe(e.compactlyCodedChunkTable).samplesPerChunk!==r)&&e.compactlyCodedChunkTable.push({firstChunk:e.finalizedChunks.length,samplesPerChunk:r}),this.fastStart==="in-memory"){n.offset=0,this.finalizedChunks.push(n);return}n.offset=this.writer.getPos();for(let i of n.samples)x(i.data),this.writer.write(i.data),i.data=null;n.samples.length=0,await this.writer.flush()}async interleaveSamples(e=!1){if(!(!e&&!this.allTracksAreKnown())){this.fastStart==="reserve"&&!this.mdat&&await this.createFastStartReserveMdat();e:for(;;){let n=null,r=1/0;for(let s of this.trackDatas){if(!e&&s.sampleQueue.length===0&&!this.closedTracks.has(s.track))break e;s.sampleQueue.length>0&&s.sampleQueue[0].timestamp<r&&(n=s,r=s.sampleQueue[0].timestamp)}if(!n)break;let i=n.sampleQueue.shift();await this.addSampleToTrack(n,i)}}}async finalizeFragment(e=!this.isCmaf){if(x(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;let h=this.initBoxWriter??this.boxWriter;x(h),this.formatOptions.onMoov&&h.writer.startTrackingWrites(),this.ensureOneEnabledTrack();let m=nr(this);if(h.writeBox(m),this.formatOptions.onMoov){let{data:y,start:w}=h.writer.stopTrackingWrites();this.formatOptions.onMoov(y,w)}if(this.isCmaf){x(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new kn(this.writer);let y=this.boxWriter.measureBox(Ss()),w=this.boxWriter.measureBox(_s(this,0));this.segmentHeaderSize=y+w,this.writer.seek(this.segmentHeaderSize)}}x(this.writer),x(this.boxWriter);let n=this.trackDatas.filter(h=>h.currentChunk);if(n.length===0){e&&await this.writer.flush();return}let r=this.nextFragmentNumber++,i=Fs(r,n),s=this.writer.getPos(),o=s+this.boxWriter.measureBox(i),a=o+kr,c=1/0;for(let h=0;h<n.length;h++){let m=n[h];x(m.currentChunk),x(m.startTimestampOffset!==null),c=Math.min(c,m.currentChunk.startTimestamp),m.currentChunk.offset=a,m.currentChunk.moofOffset=s,m.currentChunk.startTimestamp-=m.startTimestampOffset;for(let y of m.currentChunk.samples)a+=y.size,y.timestamp-=m.startTimestampOffset,y.decodeTimestamp-=m.startTimestampOffset}let l=a-o,u=l>=2**32;if(u){for(let h of n)h.currentChunk.offset+=oi-kr;l+=oi-kr}if(Oe(n).currentChunk.offset-s>=2**31)throw new Error("The data of a fragment's track must start less than 2 GiB after its moof box; use shorter fragments.");this.formatOptions.onMoof&&this.writer.startTrackingWrites();let d=Fs(r,n);if(this.boxWriter.writeBox(d),this.formatOptions.onMoof){let{data:h,start:m}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(h,m,c)}x(this.writer.getPos()===o),this.formatOptions.onMdat&&this.writer.startTrackingWrites();let f=Ur(u);f.size=l,this.boxWriter.writeBox(f),this.writer.seek(o+(u?oi:kr));for(let h of n)for(let m of h.currentChunk.samples)this.writer.write(m.data),m.data=null;if(this.formatOptions.onMdat){let{data:h,start:m}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(h,m)}for(let h=0;h<n.length;h++){let m=n[h];if(x(m.currentChunk),!this.isCmaf){let y=m.currentChunk.samples.findIndex(w=>w.type==="key");y!==-1&&m.tfraEntries.push({timestamp:m.currentChunk.samples[y].timestamp,moofOffset:s,trafIndex:h,sampleIndex:y})}m.currentChunk=null}e&&await this.writer.flush()}async createFastStartReserveMdat(){x(this.writer),x(this.boxWriter),this.ensureOneEnabledTrack();let e=nr(this),r=this.boxWriter.measureBox(e)+this.computeSampleTableSizeUpperBound()+4096;x(this.ftypSize!==null),this.writer.seek(this.ftypSize+r),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Ur(!0),this.boxWriter.writeBox(this.mdat)}computeSampleTableSizeUpperBound(){x(this.fastStart==="reserve");let e=0;for(let n of this.trackDatas){let r=n.track.metadata.maximumPacketCount;x(r!==void 0),e+=8*Math.ceil(2/3*r),e+=4*r,e+=8*Math.ceil(2/3*r),e+=12*Math.ceil(2/3*r),e+=4*r,e+=8*r,n.type==="audio"&&(e+=2*r,e+=8*r)}return e}async onTrackClose(e){let n=await this.mutex.acquire();try{let r=this.trackDatas.find(i=>i.track===e);r?.type==="subtitle"&&e.source._codec==="webvtt"&&await this.processWebVTTCues(r,1/0),r?.type==="audio"&&r.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(r),this.closedTracks.add(e),r&&this.processTimestamps(r),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveSamples()}finally{n()}}ensureOneEnabledTrack(){for(let e of["video","audio","subtitle"]){let n=this.trackDatas.filter(i=>i.type===e);if(n.length===0)continue;if(!n.some(i=>i.track.metadata.disposition?.default!==!1)){let i=n[0];i.track.metadata.disposition={...i.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){x(this.isFragmented);let e=await this.mutex.acquire();try{for(let n of this.trackDatas)n.type==="subtitle"&&n.track.source._codec==="webvtt"&&await this.processWebVTTCues(n,1/0),this.processTimestamps(n);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{e()}}async writePendingEac3Packets(e){let n=e.info.pendingEac3Packets.map(o=>o.packet);e.info.pendingEac3Packets.length=0;let r=n[0].data;if(n.length>1){r=new Uint8Array(n.reduce((a,c)=>a+c.data.byteLength,0));let o=0;for(let a of n)r.set(a.data,o),o+=a.data.byteLength}let i=n.reduce((o,a)=>o+a.duration,0),s=this.createSampleForTrack(e,r,n[0].timestamp,i,"key",0);await this.registerSample(e,s)}async finalize(){let e=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack();for(let n of this.trackDatas)n.type==="subtitle"&&n.track.source._codec==="webvtt"&&await this.processWebVTTCues(n,1/0),n.type==="audio"&&n.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(n),this.closedTracks.add(n.track),this.processTimestamps(n);if(await this.interleaveSamples(!0),this.isFragmented)await this.finalizeFragment(!1);else{let n=this.trackDatas.filter(r=>r.currentChunk).sort((r,i)=>r.currentChunk.startTimestamp-i.currentChunk.startTimestamp);for(let r of n)await this.finalizeCurrentChunk(r);for(let r of this.trackDatas){let i=Sn(r);if(i>0){let c=0;for(let l of r.samples)c+=l.size;r.avgBitrate=Math.round(8*c/i)}else r.avgBitrate=0;let s=0,o=0,a=0;for(let c=0;c<r.samples.length;c++){let l=r.samples[c];for(o+=l.size;l.decodeTimestamp-r.samples[s].decodeTimestamp>=1;)o-=r.samples[s].size,s++;a=Math.max(a,o)}if(r.maxBitrate=8*a,r.startTimestampOffset!==null)for(let c=0;c<r.samples.length;c++){let l=r.samples[c];l.timestamp-=r.startTimestampOffset,l.decodeTimestamp-=r.startTimestampOffset}}}if(x(this.writer),x(this.boxWriter),this.fastStart==="in-memory"){this.mdat=Ur(!1);let n,r=null;for(;;){let s=this.boxWriter.measureBox(nr(this)),o=this.boxWriter.measureBox(this.mdat),a=s+o;if(a===r)break;r=a,n=o;let c=this.writer.getPos()+a;for(let l of this.finalizedChunks){l.offset=c;for(let{data:u}of l.samples)x(u),c+=u.byteLength,n+=u.byteLength}n>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();let i=nr(this);if(this.boxWriter.writeBox(i),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=n,this.boxWriter.writeBox(this.mdat);for(let s of this.finalizedChunks){for(let o of s.samples)x(o.data),this.writer.write(o.data),o.data=null;await this.writer.flush()}if(this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}}else if(this.isFragmented)if(this.isCmaf){let n=this.segmentHeaderSize!==null?this.writer.getPos()-this.segmentHeaderSize:0;if(n>=2**31)throw new Error("CMAF segments must be smaller than 2 GiB, as their sidx box can't index anything larger.");this.writer.seek(0),this.boxWriter.writeBox(Ss()),this.boxWriter.writeBox(_s(this,n))}else{let n=this.writer.getPos(),r=Tc(this.trackDatas);this.boxWriter.writeBox(r);let i=this.writer.getPos()-n;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(i)}else{x(this.mdat);let n=this.boxWriter.offsets.get(this.mdat);x(n!==void 0);let r=this.writer.getPos()-n;if(this.mdat.size=r,this.mdat.largeSize=r>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}let i=nr(this);if(this.fastStart==="reserve"){x(this.ftypSize!==null);let s=this.boxWriter.offsets.get(this.mdat)-this.ftypSize,o=this.boxWriter.measureBox(i);if(o+8>s)throw new Error(`The moov box (${o} bytes) plus a free box (8 bytes) exceed the space reserved for them (${s} bytes) with fastStart: 'reserve'. This is a bug; please report it.`);this.writer.seek(this.ftypSize+o),this.boxWriter.writeBox(wc(s-o)),this.writer.seek(this.ftypSize)}if(this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(i),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}}e()}};F();var Yd=-(2**15),Kd=2**15-1,Rc=6,Zd=6,Jd={video:1,audio:2,subtitle:17},vi=class extends tr{constructor(e,n){super(e),this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=sn(),this.segment=null,this.segmentInfo=null,this.seekHead=null,this.tracksElement=null,this.tagsElement=null,this.attachmentsElement=null,this.segmentDuration=null,this.cues=null,this.currentClusterBlocks=[],this.currentClusterStartMsTimestamp=null,this.currentClusterMaxMsTimestamp=null,this.endTimestamp=-1/0,this.warnedAboutTooNegativeTimestamp=!1,this.format=n}async start(){let e=await this.mutex.acquire();try{this.writer=await this.output._getRootWriter(!!this.format._options.appendOnly),this.ebmlWriter=new ci(this.writer),this.writeEBMLHeader(),this.createSegmentInfo(),this.createCues(),await this.writer.flush();for(let n of this.output.tracks)n.isVideoTrack()&&n.metadata.decoderConfig?this.getVideoTrackData(n,n.metadata.primingPacket??null,{decoderConfig:n.metadata.decoderConfig}):n.isAudioTrack()&&n.metadata.decoderConfig&&this.getAudioTrackData(n,n.metadata.primingPacket??null,{decoderConfig:n.metadata.decoderConfig})}finally{e()}}writeEBMLHeader(){this.format._options.onEbmlHeader&&this.writer.startTrackingWrites();let e={id:T.EBML,data:[{id:T.EBMLVersion,data:1},{id:T.EBMLReadVersion,data:1},{id:T.EBMLMaxIDLength,data:4},{id:T.EBMLMaxSizeLength,data:8},{id:T.DocType,data:this.format instanceof ht?"webm":"matroska"},{id:T.DocTypeVersion,data:4},{id:T.DocTypeReadVersion,data:2}]};if(this.ebmlWriter.writeEBML(e),this.format._options.onEbmlHeader){let{data:n,start:r}=this.writer.stopTrackingWrites();this.format._options.onEbmlHeader(n,r)}}maybeCreateSeekHead(e){if(this.format._options.appendOnly)return;let n=new Uint8Array([28,83,187,107]),r=new Uint8Array([21,73,169,102]),i=new Uint8Array([22,84,174,107]),s=new Uint8Array([25,65,164,105]),o=new Uint8Array([18,84,195,103]),a={id:T.SeekHead,data:[{id:T.Seek,data:[{id:T.SeekID,data:r},{id:T.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.segmentInfo)-this.segmentDataOffset:0}]},{id:T.Seek,data:[{id:T.SeekID,data:i},{id:T.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tracksElement)-this.segmentDataOffset:0}]},this.attachmentsElement?{id:T.Seek,data:[{id:T.SeekID,data:s},{id:T.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.attachmentsElement)-this.segmentDataOffset:0}]}:null,this.tagsElement?{id:T.Seek,data:[{id:T.SeekID,data:o},{id:T.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tagsElement)-this.segmentDataOffset:0}]}:null,{id:T.Seek,data:[{id:T.SeekID,data:n},{id:T.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.cues)-this.segmentDataOffset:0}]}]};this.seekHead=a}createSegmentInfo(){let e={id:T.Duration,data:new En(0)};this.segmentDuration=e;let n=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime,r=null;if(n){let s=1000000n*BigInt(n.getTime()-sa);if(BigInt.asIntN(64,s)!==s)throw new Error("creationTime is out of the range representable by Matroska files.");r={id:T.DateUTC,size:8,data:BigInt.asUintN(64,s)}}let i={id:T.Info,data:[{id:T.TimestampScale,data:1e6},this.format._options.appendOnly?null:e,r,{id:T.MuxingApp,data:Tn},{id:T.WritingApp,data:Tn}]};this.segmentInfo=i}createTracks(){let e={id:T.Tracks,data:[]};this.tracksElement=e;for(let n of this.trackDatas){let r=oa[n.track.source._codec];x(r),n.type==="audio"&&n.track.source._codec==="dts"?n.info.decoderConfig.codec==="dtse"?r="A_DTS/EXPRESS":n.info.decoderConfig.codec==="dtsl"&&(r="A_DTS/LOSSLESS"):n.type==="subtitle"&&this.format instanceof ht&&(r="D_WEBVTT/SUBTITLES");let i=0;if(n.type==="audio"){let s=lc(n.track.source._codec,n.info.decoderConfig);i=Math.round(1e9*s)}e.data.push({id:T.TrackEntry,data:[{id:T.TrackNumber,data:n.track.id},{id:T.TrackUID,data:n.track.id},{id:T.TrackType,data:Jd[n.type]},n.track.metadata.disposition?.default===!1?{id:T.FlagDefault,data:0}:null,n.track.metadata.disposition?.forced?{id:T.FlagForced,data:1}:null,n.track.metadata.disposition?.hearingImpaired?{id:T.FlagHearingImpaired,data:1}:null,n.track.metadata.disposition?.visuallyImpaired?{id:T.FlagVisualImpaired,data:1}:null,n.track.metadata.disposition?.original?{id:T.FlagOriginal,data:1}:null,n.track.metadata.disposition?.commentary?{id:T.FlagCommentary,data:1}:null,{id:T.FlagLacing,data:0},n.type==="video"&&n.info.alphaMode||n.type==="subtitle"&&!(this.format instanceof ht)?{id:T.MaxBlockAdditionID,data:1}:null,{id:T.Language,data:n.track.metadata.languageCode??ei},{id:T.CodecID,data:r},n.codecPrivate?{id:T.CodecPrivate,data:Se(n.codecPrivate)}:null,n.type==="audio"&&n.info.codecDelay?{id:T.CodecDelay,data:Math.round(1e9*n.info.codecDelay)}:null,i>0?{id:T.SeekPreRoll,data:i}:null,n.track.metadata.name!==void 0?{id:T.Name,data:new dt(n.track.metadata.name)}:null,n.type==="video"?this.videoSpecificTrackInfo(n):null,n.type==="audio"?this.audioSpecificTrackInfo(n):null,n.type==="subtitle"?this.subtitleSpecificTrackInfo(n):null]})}}videoSpecificTrackInfo(e){let{frameRate:n,transformationMatrix:r}=e.track.metadata,i=[n?{id:T.DefaultDuration,data:Math.round(1e9/n)}:null],s,o,a;if(r){s=Po(r);let m=Un(Zr(-s),r);o=Math.sign(m[0]),a=Math.sign(m[4]),a===-1&&(a=1,o=-o,s=Ar(s+180))}else s=e.track.metadata.rotation??0,o=e.track.metadata.flip?-1:1,a=1;let c=s?Ar(o===-1?s:-s):0,l=Math.round(Math.acos(o)*Kr),u=Math.round(Math.acos(a)*Kr),d=!!e.info.aspectRatio&&e.info.aspectRatio.num*e.info.height!==e.info.aspectRatio.den*e.info.width,f=e.info.decoderConfig.colorSpace,h={id:T.Video,data:[{id:T.PixelWidth,data:e.info.width},{id:T.PixelHeight,data:e.info.height},d?{id:T.DisplayWidth,data:e.info.aspectRatio.num}:null,d?{id:T.DisplayHeight,data:e.info.aspectRatio.den}:null,d?{id:T.DisplayUnit,data:3}:null,e.info.alphaMode?{id:T.AlphaMode,data:1}:null,Jr(f)?null:{id:T.Colour,data:[{id:T.MatrixCoefficients,data:f?.matrix!=null?xt[f.matrix]:2},{id:T.TransferCharacteristics,data:f?.transfer!=null?At[f.transfer]:2},{id:T.Primaries,data:f?.primaries!=null?bt[f.primaries]:2},{id:T.Range,data:f?.fullRange!=null?f.fullRange?2:1:0}]},c||l||u?{id:T.Projection,data:[{id:T.ProjectionType,data:0},l?{id:T.ProjectionPoseYaw,data:new Mt(l)}:null,u?{id:T.ProjectionPosePitch,data:new Mt(u)}:null,c?{id:T.ProjectionPoseRoll,data:new Mt((c+180)%360-180)}:null]}:null]};return i.push(h),i}audioSpecificTrackInfo(e){let n=We.includes(e.track.source._codec)?nt(e.track.source._codec):null,r=e.info.sampleRate;return e.track.source._codec==="aac"&&(x(e.codecPrivate),r=ii(Se(e.codecPrivate)).coreSampleRate??r),[{id:T.Audio,data:[{id:T.SamplingFrequency,data:new Mt(r)},r!==e.info.sampleRate?{id:T.OutputSamplingFrequency,data:new Mt(e.info.sampleRate)}:null,{id:T.Channels,data:e.info.numberOfChannels},n?{id:T.BitDepth,data:8*n.sampleSize}:null]}]}subtitleSpecificTrackInfo(e){return[]}maybeCreateTags(){let e=[],n=(s,o)=>{e.push({id:T.SimpleTag,data:[{id:T.TagName,data:new dt(s)},typeof o=="string"?{id:T.TagString,data:new dt(o)}:{id:T.TagBinary,data:o}]})},r=this.output._metadataTags,i=new Set;for(let{key:s,value:o}of Ln(r))switch(s){case"title":n("TITLE",o),i.add("TITLE");break;case"description":n("DESCRIPTION",o),i.add("DESCRIPTION");break;case"artist":n("ARTIST",o),i.add("ARTIST");break;case"album":n("ALBUM",o),i.add("ALBUM");break;case"albumArtist":n("ALBUM_ARTIST",o),i.add("ALBUM_ARTIST");break;case"genre":n("GENRE",o),i.add("GENRE");break;case"beatsPerMinute":n("BPM",o.toString()),i.add("BPM");break;case"comment":n("COMMENT",o),i.add("COMMENT");break;case"lyrics":n("LYRICS",o),i.add("LYRICS");break;case"date":n("DATE",o.toISOString().slice(0,10)),i.add("DATE");break;case"trackNumber":{let a=r.tracksTotal!==void 0?`${o}/${r.tracksTotal}`:o.toString();n("PART_NUMBER",a),i.add("PART_NUMBER")}break;case"discNumber":{let a=r.discsTotal!==void 0?`${o}/${r.discsTotal}`:o.toString();n("DISC",a),i.add("DISC")}break;case"tracksTotal":case"discsTotal":break;case"images":case"raw":case"creationTime":break;default:Ne(s)}if(r.raw)for(let s in r.raw){let o=r.raw[s];o==null||i.has(s)||(typeof o=="string"||o instanceof Uint8Array)&&n(s,o)}e.length!==0&&(this.tagsElement={id:T.Tags,data:[{id:T.Tag,data:[{id:T.Targets,data:[{id:T.TargetTypeValue,data:50},{id:T.TargetType,data:"MOVIE"}]},...e]}]})}maybeCreateAttachments(){let e=this.output._metadataTags,n=[],r=new Set,i=e.images??[];for(let s of i){let o=s.name;o===void 0&&(o=(s.kind==="coverFront"?"cover":s.kind==="coverBack"?"back":"image")+(No(s.mimeType)??""));let a;for(;;){a=0n;for(let c=0;c<8;c++)a<<=8n,a|=BigInt(Math.floor(Math.random()*256));if(a!==0n&&!r.has(a))break}r.add(a),n.push({id:T.AttachedFile,data:[s.description!==void 0?{id:T.FileDescription,data:new dt(s.description)}:null,{id:T.FileName,data:new dt(o)},{id:T.FileMediaType,data:s.mimeType},{id:T.FileData,data:s.data},{id:T.FileUID,data:a}]})}for(let[s,o]of Object.entries(e.raw??{}))!(o instanceof Er)||!/^\d+$/.test(s)||i.find(c=>c.mimeType===o.mimeType&&Lo(c.data,o.data))||n.push({id:T.AttachedFile,data:[o.description!==void 0?{id:T.FileDescription,data:new dt(o.description)}:null,{id:T.FileName,data:new dt(o.name??"")},{id:T.FileMediaType,data:o.mimeType??""},{id:T.FileData,data:o.data},{id:T.FileUID,data:BigInt(s)}]});n.length!==0&&(this.attachmentsElement={id:T.Attachments,data:n})}createSegment(){this.createTracks(),this.maybeCreateTags(),this.maybeCreateAttachments(),this.maybeCreateSeekHead(!1);let e={id:T.Segment,size:this.format._options.appendOnly?-1:Rc,data:[this.seekHead,this.segmentInfo,this.tracksElement,this.attachmentsElement,this.tagsElement]};if(this.segment=e,this.format._options.onSegmentHeader&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(e),this.format._options.onSegmentHeader){let{data:n,start:r}=this.writer.stopTrackingWrites();this.format._options.onSegmentHeader(n,r)}}createCues(){this.cues={id:T.Cues,data:[]}}get segmentDataOffset(){return x(this.segment),this.ebmlWriter.dataOffsets.get(this.segment)}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(n=>n.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(n=>n.type==="video"||n.type==="audio"?n.info.decoderConfig.codec:{webvtt:"wvtt"}[n.track.source._codec]);return aa({isWebM:this.format instanceof ht,hasVideo:this.trackDatas.some(n=>n.type==="video"),hasAudio:this.trackDatas.some(n=>n.type==="audio"),codecStrings:e})}getVideoTrackData(e,n,r){let i=this.trackDatas.find(l=>l.track===e);if(i)return i;Jn(r,e.source._codec),x(r),x(r.decoderConfig),x(r.decoderConfig.codedWidth!==void 0),x(r.decoderConfig.codedHeight!==void 0);let s=r.decoderConfig.displayAspectWidth,o=r.decoderConfig.displayAspectHeight,a=s===void 0||o===void 0?null:jn({num:s,den:o}),c={track:e,type:"video",info:{width:r.decoderConfig.codedWidth,height:r.decoderConfig.codedHeight,aspectRatio:a,decoderConfig:r.decoderConfig,alphaMode:e.metadata.canBeTransparent||(n?!!n.sideData.alpha:null)},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:r.decoderConfig.description??null};return e.source._codec==="vp9"?c.codecPrivate=new Uint8Array(cc(c.info.decoderConfig.codec)):e.source._codec==="av1"?c.codecPrivate=new Uint8Array(wi(c.info.decoderConfig.codec)):e.source._codec==="prores"&&(c.codecPrivate=Ie.encode(r.decoderConfig.codec)),this.trackDatas.push(c),this.trackDatas.sort((l,u)=>l.track.id-u.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),c}getAudioTrackData(e,n,r){let i=this.trackDatas.find(c=>c.track===e);if(i)return i;er(r,e.source._codec),x(r),x(r.decoderConfig);let s={...r.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!n)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let c=Xn(dn.tempFromBytes(n.data));if(!c)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let l,u=null;if(c.channelConfiguration===0){let d=c.crcCheck===null?fn:$n,f=Wn(n.data.subarray(d));if(!f)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=f.programConfigElement,l=Cr(u)}else l=qn[c.channelConfiguration];s.description=si({objectType:c.objectType,outputSampleRate:Ht[c.samplingFrequencyIndex],outputNumberOfChannels:l,programConfigElement:u}),o=!0}let a={track:e,type:"audio",info:{numberOfChannels:r.decoderConfig.numberOfChannels,sampleRate:r.decoderConfig.sampleRate,decoderConfig:s,requiresAdtsStripping:o,codecDelay:null},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:s.description??null};return this.trackDatas.push(a),this.trackDatas.sort((c,l)=>c.track.id-l.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,n){let r=this.trackDatas.find(s=>s.track===e);if(r)return r;bi(n),x(n),x(n.config);let i={track:e,type:"subtitle",info:{config:n.config},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:Ie.encode(n.config.description)};return this.trackDatas.push(i),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),i}async addEncodedVideoPacket(e,n,r){let i=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,n,r);s.info.alphaMode??=!!n.sideData.alpha;let o=n.data;if(e.source._codec==="prores"){if(o.byteLength<8)throw new Error("ProRes packet too small, expected at least 8 bytes.");o=o.subarray(8)}let a=n.type==="key";this.validateTimestamp(s.track,n.timestamp,a);let c=n.timestamp,l=n.duration;e.metadata.frameRate!==void 0&&(c=ni(c,e.metadata.frameRate),l=ni(l,e.metadata.frameRate));let u=s.info.alphaMode?n.sideData.alpha??null:null,d=this.createInternalChunk(o,c,l,n.type,u);s.chunkQueue.push(d),await this.interleaveChunks()}finally{i()}}async addEncodedAudioPacket(e,n,r){let i=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,n,r),o=n.data;if(s.info.requiresAdtsStripping){let l=Xn(dn.tempFromBytes(o));if(!l)throw new Error("Expected ADTS frame, didn't get one.");let u=l.crcCheck===null?fn:$n;if(o=o.subarray(u),l.channelConfiguration===0){let d=Wn(o);d&&(o=o.subarray(d.size))}}let a=n.type==="key";this.validateTimestamp(s.track,n.timestamp,a),s.info.codecDelay??=Math.max(-n.timestamp,0);let c=this.createInternalChunk(o,n.timestamp+s.info.codecDelay,n.duration,n.type);s.chunkQueue.push(c),await this.interleaveChunks()}finally{i()}}async addSubtitleCue(e,n,r){let i=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,r);this.validateTimestamp(s.track,n.timestamp,!0);let o=n.text,a=Math.round(n.timestamp*1e3);Yn.lastIndex=0,o=o.replace(Yn,l=>{let d=tc(l.slice(1,-1))-a;return`<${gi(d/1e3)}>`});let c;if(this.format instanceof ht){let l=Ie.encode(`${n.identifier??""}
${n.settings??""}
${o}`);c=this.createInternalChunk(l,n.timestamp,n.duration,"key")}else{let l=Ie.encode(o),u=`${n.settings??""}
${n.identifier??""}
${n.notes??""}`;c=this.createInternalChunk(l,n.timestamp,n.duration,"key",u.trim()?Ie.encode(u):null)}s.chunkQueue.push(c),await this.interleaveChunks()}finally{i()}}async interleaveChunks(e=!1){if(!(!e&&!this.allTracksAreKnown())){e:for(;;){let n=null,r=1/0;for(let s of this.trackDatas){if(!e&&s.chunkQueue.length===0&&!this.closedTracks.has(s.track))break e;s.chunkQueue.length>0&&s.chunkQueue[0].timestamp<r&&(n=s,r=s.chunkQueue[0].timestamp)}if(!n)break;let i=n.chunkQueue.shift();this.addBlock(n,i)}e||await this.writer.flush()}}createInternalChunk(e,n,r,i,s=null){return{data:e,type:i,timestamp:n,duration:r,additions:s}}addBlock(e,n){this.segment||this.createSegment();let r=Math.round(1e3*n.timestamp),i=this.trackDatas.every(a=>{if(e===a)return n.type==="key";let c=a.chunkQueue[0];return c?c.type==="key":this.closedTracks.has(a.track)}),s=!1;if(this.currentClusterStartMsTimestamp===null)s=!0;else{x(this.currentClusterMaxMsTimestamp!==null);let a=r-this.currentClusterStartMsTimestamp;s=i&&r>this.currentClusterMaxMsTimestamp&&a>=1e3*(this.format._options.minimumClusterDuration??1)||a>Kd}if(s&&this.startNewCluster(r),r-this.currentClusterStartMsTimestamp<Yd){if(!this.warnedAboutTooNegativeTimestamp){let a=this.format instanceof ht?"WebM":"Matroska";ze._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${a}.`),this.warnedAboutTooNegativeTimestamp=!0}return}this.currentClusterBlocks.push({trackData:e,chunk:n,msTimestamp:r,previousMsTimestamp:e.lastWrittenMsTimestamp}),this.endTimestamp=Math.max(this.endTimestamp,r+Math.round(1e3*n.duration)),e.lastWrittenMsTimestamp=r,this.currentClusterMaxMsTimestamp=Math.max(this.currentClusterMaxMsTimestamp,r)}startNewCluster(e){this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster();let n=Math.max(0,e);this.currentClusterStartMsTimestamp=n,this.currentClusterMaxMsTimestamp=n}writeCurrentCluster(){x(this.currentClusterStartMsTimestamp!==null);let e=this.currentClusterStartMsTimestamp,n=new Map,r=new Map;for(let u of this.currentClusterBlocks){u.chunk.type==="key"&&!n.has(u.trackData)&&n.set(u.trackData,u);let d=r.get(u.trackData);(!d||u.msTimestamp>=d.msTimestamp)&&r.set(u.trackData,u)}let i=new Map;for(let u of this.currentClusterBlocks)i.set(u,this.createBlockElement(u,e,r.get(u.trackData)===u));let s={id:T.Cluster,size:this.format._options.appendOnly?-1:Zd,data:[{id:T.Timestamp,data:e},...i.values()]};if(this.format._options.onCluster&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(s),this.currentClusterBlocks=[],this.format._options.onCluster){let{data:u,start:d}=this.writer.stopTrackingWrites();this.format._options.onCluster(u,d,e/1e3)}let o=this.ebmlWriter.offsets.get(s)-this.segmentDataOffset,a=this.ebmlWriter.dataOffsets.get(s),c=new Map;for(let u of n.values())c.has(u.msTimestamp)||c.set(u.msTimestamp,[]),c.get(u.msTimestamp).push(u);let l=[...c.entries()].sort((u,d)=>u[0]-d[0]);for(let[u,d]of l)x(this.cues),this.cues.data.push({id:T.CuePoint,data:[{id:T.CueTime,data:Math.max(0,u)},...d.map(f=>{let h=this.ebmlWriter.offsets.get(i.get(f));return{id:T.CueTrackPositions,data:[{id:T.CueTrack,data:f.trackData.track.id},{id:T.CueClusterPosition,data:o},{id:T.CueRelativePosition,data:h-a}]}})]})}createBlockElement(e,n,r){let{trackData:i,chunk:s,msTimestamp:o}=e,a=new Uint8Array(4),c=new DataView(a.buffer);c.setUint8(0,128|i.track.id),c.setInt16(1,o-n,!1);let l=Math.round(1e3*s.duration);return!!s.additions||i.type==="subtitle"||r&&l>0?{id:T.BlockGroup,data:[{id:T.Block,data:[a,s.data]},s.type==="delta"?{id:T.ReferenceBlock,data:new Hn(e.previousMsTimestamp-o)}:null,s.additions?{id:T.BlockAdditions,data:[{id:T.BlockMore,data:[{id:T.BlockAddID,data:1},{id:T.BlockAdditional,data:s.additions}]}]}:null,l>0?{id:T.BlockDuration,data:l}:null]}:(c.setUint8(3,+(s.type==="key")<<7),{id:T.SimpleBlock,data:[a,s.data]})}async onTrackClose(e){let n=await this.mutex.acquire();try{this.closedTracks.add(e),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveChunks()}finally{n()}}async finalize(){let e=await this.mutex.acquire();try{this.allTracksKnown.resolve();for(let n of this.trackDatas)this.closedTracks.add(n.track);if(this.segment||this.createSegment(),await this.interleaveChunks(!0),this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster(),x(this.cues),this.ebmlWriter.writeEBML(this.cues),!this.format._options.appendOnly){let n=this.writer.getPos()-this.segmentDataOffset;this.writer.seek(this.ebmlWriter.offsets.get(this.segment)+4),this.ebmlWriter.writeVarInt(n,Rc);let r=Math.max(this.endTimestamp,0);this.segmentDuration.data=new En(r),this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)),this.ebmlWriter.writeEBML(this.segmentDuration),x(this.seekHead),this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)),this.maybeCreateSeekHead(!0),this.ebmlWriter.writeEBML(this.seekHead)}}finally{e()}}};var Bn=class{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}get requiresMaximumPacketCount(){return!1}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter(e=>tt.includes(e))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter(e=>un.includes(e))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter(e=>It.includes(e))}_codecUnsupportedHint(e){return""}_isFragmentedIsobmff(){return!1}_withoutXingHeader(){return this}},sr=class extends Bn{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.fastStart!==void 0&&![!1,"in-memory","reserve","fragmented"].includes(e.fastStart))throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");if(e.minimumFragmentDuration!==void 0&&(!ss(e.minimumFragmentDuration)||e.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(e.onFtyp!==void 0&&typeof e.onFtyp!="function")throw new TypeError("options.onFtyp, when provided, must be a function.");if(e.onMoov!==void 0&&typeof e.onMoov!="function")throw new TypeError("options.onMoov, when provided, must be a function.");if(e.onMdat!==void 0&&typeof e.onMdat!="function")throw new TypeError("options.onMdat, when provided, must be a function.");if(e.onMoof!==void 0&&typeof e.onMoof!="function")throw new TypeError("options.onMoof, when provided, must be a function.");if(e.metadataFormat!==void 0&&!["mdir","mdta","udta","auto"].includes(e.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");super(),this._options=e}getSupportedTrackCounts(){return{video:{min:0,max:4294967295},audio:{min:0,max:4294967295},subtitle:{min:0,max:4294967295},total:{min:0,max:4294967295}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}get requiresMaximumPacketCount(){return this._options.fastStart==="reserve"}_createMuxer(e){return new xi(e,this)}_isFragmentedIsobmff(){return this._options.fastStart==="fragmented"}},or=class extends sr{constructor(e){super(e)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...tt,...Or,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...It]}_codecUnsupportedHint(e){return new ir().getSupportedCodecs().includes(e)?" Switching to MOV will grant support for this codec.":""}},rr=class extends sr{constructor(e){super(e)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...tt,...Or,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...It]}},ir=class extends sr{constructor(e){super(e)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...tt,...un]}_codecUnsupportedHint(e){return new or().getSupportedCodecs().includes(e)?" Switching to MP4 will grant support for this codec.":""}},Vr=class extends Bn{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.appendOnly!==void 0&&typeof e.appendOnly!="boolean")throw new TypeError("options.appendOnly, when provided, must be a boolean.");if(e.minimumClusterDuration!==void 0&&(!ss(e.minimumClusterDuration)||e.minimumClusterDuration<0))throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");if(e.onEbmlHeader!==void 0&&typeof e.onEbmlHeader!="function")throw new TypeError("options.onEbmlHeader, when provided, must be a function.");if(e.onSegmentHeader!==void 0&&typeof e.onSegmentHeader!="function")throw new TypeError("options.onSegmentHeader, when provided, must be a function.");if(e.onCluster!==void 0&&typeof e.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");super(),this._options=e}_createMuxer(e){return new vi(e,this)}get _name(){return"Matroska"}getSupportedTrackCounts(){return{video:{min:0,max:127},audio:{min:0,max:127},subtitle:{min:0,max:127},total:{min:0,max:127}}}get fileExtension(){return".mkv"}get mimeType(){return"video/x-matroska"}getSupportedCodecs(){return[...tt,...Or,...We.filter(e=>!["pcm-s8","pcm-f32be","pcm-f64be","ulaw","alaw"].includes(e)),...It]}get supportsVideoTransformationMetadata(){return!1}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"prefer-non-negative"}},ht=class extends Vr{constructor(e){super(e)}getSupportedCodecs(){return[...tt.filter(e=>["vp8","vp9","av1"].includes(e)),...un.filter(e=>["opus","vorbis"].includes(e)),...It]}get _name(){return"WebM"}get fileExtension(){return".webm"}get mimeType(){return"video/webm"}_codecUnsupportedHint(e){return new Vr().getSupportedCodecs().includes(e)?" Switching to MKV will grant support for this codec.":""}};var Mc=["video","audio","subtitle"],ar=class t{constructor(e,n,r,i,s){this.id=e,this.output=n,this.type=r,this.source=i,this.metadata=s}isVideoTrack(){return this.type==="video"}isAudioTrack(){return this.type==="audio"}isSubtitleTrack(){return this.type==="subtitle"}canBePairedWith(e){if(!(e instanceof t))throw new TypeError("other must be an OutputTrack.");if(this===e)return!1;let n=ri(this.metadata.group),r=ri(e.metadata.group);for(let i of n)if(this.type!==e.type&&r.some(a=>i===a)||r.some(a=>i._pairedGroups.has(a)))return!0;return!1}},Ti=class extends ar{constructor(e,n,r,i){super(e,n,"video",r,i)}},Ei=class extends ar{constructor(e,n,r,i){super(e,n,"audio",r,i)}},Ci=class extends ar{constructor(e,n,r,i){super(e,n,"subtitle",r,i)}},cr=class t{constructor(){this._pairedGroups=new Set}pairWith(e){if(!(e instanceof t))throw new TypeError("other must be an OutputTrackGroup.");if(this===e)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(e),e._pairedGroups.add(this)}},Is=t=>{if(!t||typeof t!="object")throw new TypeError("metadata must be an object.");if(t.languageCode!==void 0&&!Io(t.languageCode))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");if(t.name!==void 0&&typeof t.name!="string")throw new TypeError("metadata.name, when provided, must be a string.");if(t.disposition!==void 0&&Qo(t.disposition),t.maximumPacketCount!==void 0&&(!Number.isInteger(t.maximumPacketCount)||t.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(t.bitrate!==void 0&&(!Number.isFinite(t.bitrate)||t.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(t.averageBitrate!==void 0&&(!Number.isFinite(t.averageBitrate)||t.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(t.group!==void 0&&!(t.group instanceof cr)&&(!Array.isArray(t.group)||t.group.some(e=>!(e instanceof cr))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")},Nr=class extends rn{get target(){let e="Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";if(this._rootTargetPromise)throw new TypeError(e);let n=this._getRootTarget();if(ut(n))throw n.catch(()=>{}),new TypeError(e);return n}constructor(e){if(super(),this.state="pending",this.defaultTrackGroup=new cr,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._targetsClosed=!1,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._canceled=sn(),this._finalizePromise=null,this._mutex=new nn,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!e||typeof e!="object")throw new TypeError("options must be an object.");if(!(e.format instanceof Bn))throw new TypeError("options.format must be an OutputFormat.");if(!(e.target instanceof Qe||e.target instanceof Pn))throw new TypeError("options.target must be a Target or a PathedTarget.");if(e.target instanceof Qe&&this._rememberTarget(e.target),e.initTarget!==void 0&&!(e.initTarget instanceof Qe)&&typeof e.initTarget!="function")throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=e.format,this._target=e.target,this._onFinalize=e.onFinalize??null,this._initTarget=e.initTarget??null,this._initTarget instanceof Qe&&this._rememberTarget(this._initTarget),this._muxer=e.format._createMuxer(this)}_getTargetValidated(e){x(this._target instanceof Pn);let n=this._target.getTarget(e),r=i=>{if(!(i instanceof Qe))throw new TypeError("getTarget must return a Target.");return i};return ut(n)?n.then(r):r(n)}async _getTarget(e){x(this._target instanceof Pn);let n=await this._getTargetValidated(e);if(this._emit("target",{target:n,request:e,isRoot:e.isRoot}),this._targetsClosed)throw await n._close(),new Error(this.state==="canceled"?"Output has been canceled.":"Output has already been finalized.");return this._rememberTarget(n),n}_rememberTarget(e){this._unfinalizedTargets.add(e),e.on("finalized",()=>this._unfinalizedTargets.delete(e),{once:!0})}async _getInitTarget(){if(x(this._initTarget!==null),this._initTarget instanceof Qe)return this._initTarget;let e=await this._initTarget();if(!(e instanceof Qe))throw new TypeError("initTarget must return or resolve to a Target.");return this._targetsClosed?await e._close():this._rememberTarget(e),e}_hasInitTarget(){return this._initTarget!==null}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof Qe)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;let e={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},n=this._getTargetValidated(e),r=i=>(this._targetsClosed?i._close().catch(()=>{}):this._rememberTarget(i),this._emit("target",{target:i,request:e,isRoot:!0}),this._rootTarget=i,i);return ut(n)?this._rootTargetPromise=n.then(r):r(n)}_getRootWriter(e){return this._rootWriterPromise??=(async()=>{let n=await this._getRootTarget(),r=new _n(n,typeof e=="boolean"?e:e(n));return r.start(),r})()}addVideoTrack(e,n={}){if(!(e instanceof Zn))throw new TypeError("source must be a VideoSource.");if(Is(n),n.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw new TypeError(`Invalid video rotation: ${n.rotation}. Has to be 0, 90, 180 or 270.`);if(n.flip!==void 0&&typeof n.flip!="boolean")throw new TypeError("metadata.flip, when provided, must be a boolean.");if(n.transformationMatrix!==void 0&&(!Array.isArray(n.transformationMatrix)||n.transformationMatrix.length!==9||!n.transformationMatrix.every(i=>Number.isFinite(i))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(n.frameRate!==void 0&&(!Number.isFinite(n.frameRate)||n.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.frameRate}. Must be a positive number.`);if(n.hasOnlyKeyPackets!==void 0&&typeof n.hasOnlyKeyPackets!="boolean")throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(n.canBeTransparent!==void 0&&typeof n.canBeTransparent!="boolean")throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(n.decoderConfig!==void 0&&Jn({decoderConfig:n.decoderConfig},e._codec),n.primingPacket!==void 0){if(!(n.primingPacket instanceof an))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(n.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let r={...n};return r.group??=this.defaultTrackGroup,this._addTrack(new Ti(this.tracks.length+1,this,e,r))}addAudioTrack(e,n={}){if(!(e instanceof Mr))throw new TypeError("source must be an AudioSource.");if(Is(n),n.decoderConfig!==void 0&&er({decoderConfig:n.decoderConfig},e._codec),n.primingPacket!==void 0){if(!(n.primingPacket instanceof an))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(n.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let r={...n};return r.group??=this.defaultTrackGroup,this._addTrack(new Ei(this.tracks.length+1,this,e,r))}addSubtitleTrack(e,n={}){if(!(e instanceof Ir))throw new TypeError("source must be a SubtitleSource.");Is(n);let r={...n};return r.group??=this.defaultTrackGroup,this._addTrack(new Ci(this.tracks.length+1,this,e,r))}setMetadataTags(e){if(Xo(e),this.state!=="pending")throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=e}_addTrack(e){if(this.state!=="pending")throw new Error("Cannot add track after output has been started or canceled.");if(e.source._connectedTrack)throw new Error("Source is already used for a track.");let n=this.format.getSupportedTrackCounts(),r=this.tracks.reduce((o,a)=>o+(a.type===e.type?1:0),0),i=n[e.type].max;if(r===i)throw new Error(i===0?`${this.format._name} does not support ${e.type} tracks.`:`${this.format._name} does not support more than ${i} ${e.type} track${i===1?"":"s"}.`);let s=n.total.max;if(this.tracks.length===s)throw new Error(`${this.format._name} does not support more than ${s} track${s===1?"":"s"} in total.`);if(e.isVideoTrack()){let o=this.format.getSupportedVideoCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isAudioTrack()){let o=this.format.getSupportedAudioCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isSubtitleTrack()){let o=this.format.getSupportedSubtitleCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}return this.tracks.push(e),e.source._connectedTrack=e,e}hasEnoughTracks(){let e=this.format.getSupportedTrackCounts();for(let r of Mc){let i=this.tracks.reduce((o,a)=>o+(a.type===r?1:0),0),s=e[r].min;if(i<s)return!1}let n=e.total.min;return!(this.tracks.length<n)}async start(){let e=this.format.getSupportedTrackCounts();for(let r of Mc){let i=this.tracks.reduce((o,a)=>o+(a.type===r?1:0),0),s=e[r].min;if(i<s)throw new Error(s===e[r].max?`${this.format._name} requires exactly ${s} ${r} track${s===1?"":"s"}.`:`${this.format._name} requires at least ${s} ${r} track${s===1?"":"s"}.`)}let n=e.total.min;if(this.tracks.length<n)throw new Error(n===e.total.max?`${this.format._name} requires exactly ${n} track${n===1?"":"s"}.`:`${this.format._name} requires at least ${n} track${n===1?"":"s"}.`);if(this._cancelPromise||this.state==="canceled")throw new Error("Output has been canceled.");return this._startPromise?(ze._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";let r=this._mutex.acquire();try{try{await this._muxer.start();let i=this.tracks.map(s=>s.source._start());await Promise.all(i)}finally{(await r)()}}catch(i){throw await this.cancel(),i}})()}getMimeType(){return Promise.race([this._muxer.getMimeType(),this._canceled.promise.then(()=>{throw new Error("Output has been canceled.")})])}async cancel(){if(this._cancelPromise||this.state==="canceled")return this._cancelPromise??void 0;if(this.state==="finalized"){ze._warn("Output has already been finalized.");return}else if(this._finalizePromise)return this._finalizePromise.catch(()=>{});return this._cancelPromise=(async()=>{let e=await this._mutex.acquire();try{this.state="canceled",this._canceled.resolve();let n=this.tracks.map(r=>r.source._flushOrWaitForOngoingClose(!0).catch(()=>{}));await Promise.all(n),this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(r=>r._close().catch(()=>{}))),this._unfinalizedTargets.clear()}finally{e()}})()}async finalize(){if(this.state==="pending")throw new Error("Cannot finalize before starting.");if(this._cancelPromise||this.state==="canceled")throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(ze._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{let e=await this._mutex.acquire();try{this.state="finalizing";let n=this.tracks.map(r=>r.source._flushOrWaitForOngoingClose(!1));if(await Promise.all(n),await this._muxer.finalize(),this._rootWriterPromise){let r=await this._rootWriterPromise;r.finalized||(await r.flush(),await r.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(n){throw this.state="canceled",this._canceled.resolve(),n}finally{this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(n=>n._close().catch(()=>{}))),this._unfinalizedTargets.clear(),e()}})()}};var Ic=Symbol.for("mediabunny loaded");globalThis[Ic]&&ze._error(`[WARNING]
Mediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly.`);globalThis[Ic]=!0;F();F();F();var zc={look:"\u89C2\u5BDF",curious:"\u597D\u5947",doubt:"\u6000\u7591",puzzle:"\u56F0\u60D1",happy:"\u5F00\u5FC3",blink:"\u7728\u773C",wink:"\u7728\u5355\u773C",nod:"\u70B9\u5934",shake:"\u6447\u5934",surprise:"\u60CA\u8BB6",jump:"\u5F39\u8DF3",spin:"\u8F6C\u5708",idle:"\u5F85\u673A",listen:"\u503E\u542C",think:"\u601D\u8003",work:"\u5DE5\u4F5C",talk:"\u8BF4\u8BDD"};var Os={wide:[-1,1.5],smile:[0,1],squint:[0,1],blink:[0,1],...Object.fromEntries(["L","R"].flatMap(t=>Object.entries({tilt:[-90,90],bend:[-.9,.9],width:[.35,1.6],length:[.15,1.7],close:[0,1],up:[-.12,.12],out:[-.08,.08]}).map(([e,n])=>[e+t,n])))},ef={yaw:[-1080,1080],pitch:[-90,90],roll:[-360,360],turn:[-1080,1080],scale:[.25,1.18],stretch:[-.32,.32],lift:[-150,150],shift:[-150,150],lookX:[-1,1],lookY:[-1,1],...Os},ki={smooth:t=>t*t*(3-2*t),linear:t=>t,in:t=>t*t*t,out:t=>1-(1-t)**3,hold:t=>t<1?0:1},tf=/^user_[a-z0-9_]{1,48}$/,zs=t=>({yaw:"a",pitch:"b",roll:"c"})[t]??t,nf=t=>["yaw","pitch","roll","turn"].includes(t)?Math.PI/180:t.startsWith("tilt")?1/90:1;function Si(t){return Object.fromEntries(Object.entries(t).map(([e,n])=>[zs(e),n*nf(e)]))}function be(t,e){if(!t)throw Error(e)}function Lr(t,e){be(t&&typeof t=="object"&&!Array.isArray(t),"\u9700\u8981\u4E00\u4E2A\u5BF9\u8C61");for(let n of Object.keys(t))be(e.includes(n),`\u4E0D\u652F\u6301\u5C5E\u6027 ${n}`)}function Oc(t){be(typeof t.id=="string"&&tf.test(t.id),"\u81EA\u5B9A\u4E49 ID \u9700\u8981\u4EE5 user_ \u5F00\u5934\uFF0C\u540E\u9762\u4F7F\u7528\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u4E0B\u5212\u7EBF"),be(typeof t.label=="string"&&t.label.trim()&&t.label.length<=40,"\u8BF7\u586B\u5199 1\u201340 \u5B57\u7684\u540D\u79F0")}function Dc(t,e){Lr(t,Object.keys(e));for(let[n,r]of Object.entries(t)){let[i,s]=e[n];be(Number.isFinite(r)&&r>=i&&r<=s,`${n} \u9700\u5728 ${i} \u5230 ${s} \u4E4B\u95F4`)}}function Uc(t){Lr(t,["id","label","values"]),Oc(t),Dc(t.values,Os),be(Object.keys(t.values).length>0,"\u8BF7\u81F3\u5C11\u586B\u5199\u4E00\u9879\u773C\u775B\u53C2\u6570")}function rf(t,e){Lr(t,["id","label","durationMs","loop","keyframes","clips"]),Oc(t);let{durationMs:n,loop:r,keyframes:i=[],clips:s=[]}=t;be(Number.isInteger(n)&&n>=100&&n<=6e4,"\u52A8\u4F5C\u65F6\u957F\u9700\u4E3A 100\u201360000 ms"),be(typeof r=="boolean","\u9700\u8981\u6307\u5B9A\u662F\u5426\u5FAA\u73AF"),be(Array.isArray(i)&&i.length<=256&&Array.isArray(s)&&s.length<=32,"\u6700\u591A\u5141\u8BB8 256 \u5E27\u548C 32 \u6BB5\u52A8\u4F5C"),be(i.length||s.length,"\u9700\u8981\u5173\u952E\u5E27\u6216\u52A8\u4F5C\u7247\u6BB5");let o=-1;for(let c of i)Lr(c,["atMs","ease","values","expression"]),be(Number.isInteger(c.atMs)&&c.atMs>o&&c.atMs<=n,"\u5173\u952E\u5E27\u65F6\u95F4\u9700\u9012\u589E\u4E14\u5728\u52A8\u4F5C\u65F6\u957F\u5185"),o=c.atMs,be(c.ease===void 0||typeof c.ease=="string"&&Object.hasOwn(ki,c.ease),"\u4E0D\u652F\u6301\u8BE5\u7F13\u52A8\u66F2\u7EBF"),Dc(c.values??{},ef),c.expression!==void 0&&be(typeof c.expression=="string"&&Object.hasOwn(e,c.expression),`\u627E\u4E0D\u5230\u8868\u60C5 ${c.expression}`),be(c.expression||Object.keys(c.values??{}).length,"\u5173\u952E\u5E27\u9700\u8981\u8868\u60C5\u6216\u53C2\u6570");let a=0;for(let c of s)Lr(c,["motion","atMs","durationMs"]),be(typeof c.motion=="string"&&Object.hasOwn(zc,c.motion),"\u7247\u6BB5\u53EA\u80FD\u5F15\u7528\u5185\u7F6E\u52A8\u4F5C"),be(Number.isInteger(c.atMs)&&Number.isInteger(c.durationMs)&&c.durationMs>=100&&c.atMs>=a&&c.atMs+c.durationMs<=n,"\u7247\u6BB5\u9700\u6309\u65F6\u95F4\u6392\u5217\u3001\u4E92\u4E0D\u91CD\u53E0\u4E14\u5728\u52A8\u4F5C\u65F6\u957F\u5185"),a=c.atMs+c.durationMs}function Vc(t,e,n,r){rf(t,e);let i=new Map,s=Object.fromEntries(Object.keys(Os).map(o=>[zs(o),r[zs(o)]]));for(let{atMs:o,ease:a="smooth",expression:c,values:l={}}of t.keyframes??[]){let u=c?{...s,...e[c],...Si(l)}:Si(l);for(let[d,f]of Object.entries(u))i.has(d)||i.set(d,[]),i.get(d).push({atMs:o,v:f,ease:ki[a]})}return[t.durationMs,(o,a)=>{let c=t.clips?.find(u=>a>=u.atMs&&a<u.atMs+u.durationMs);if(c){let[u,d]=n[c.motion],f=a-c.atMs,h={...o};d(o,f/c.durationMs*u);let m=ki.smooth(Math.min(1,Math.min(f,c.durationMs-f)/Math.min(100,c.durationMs*.12)));for(let y of Object.keys(h)){let w=o[y]-h[y];y==="a"&&(w=Math.atan2(Math.sin(w),Math.cos(w))),o[y]=h[y]+w*m}}let l=o.blink;o.turn=0;for(let[u,d]of i){let f=0,h=o[u],m=o[u],y=t.durationMs,w=ki.smooth;for(let A of d){if(A.atMs>a){y=A.atMs,m=A.v,w=A.ease;break}f=A.atMs,h=A.v}o[u]=f===y?h:h+(m-h)*w((a-f)/(y-f))}o.a+=o.turn,o.blink=Math.max(l,o.blink),delete o.turn}]}F();function Nc(t,e,n){let r=t.getContext("2d"),i=()=>e,s=e.color,o=e.opacity??100,[a,c,l]=[e.yaw,e.pitch,e.roll].map(p=>p*Math.PI/180),u,d,{min:f,max:h,abs:m,sqrt:y,sin:w,cos:A,PI:S}=Math,b=768,C=b/2,_=C-3;function q(p,g){let v=new Float32Array(b*b),k=new Float64Array(b),B=new Float64Array(b+1),D=new Int32Array(b);for(let j=0;j<v.length;j++)v[j]=p[j]===g?0:1e8;for(let j of[1,b])for(let O=0;O<b;O++){let oe=j===1?O*b:O;for(let N=0;N<b;N++)k[N]=v[oe+N*j];let H=0;D[0]=0,B[0]=-1/0,B[1]=1/0;for(let N=1;N<b;N++){let I;for(;;){let ne=D[H];if(I=(k[N]-k[ne]+N*N-ne*ne)/(2*(N-ne)),I>B[H])break;H--}D[++H]=N,B[H]=I,B[H+1]=1/0}H=0;for(let N=0;N<b;N++){for(;B[H+1]<N;)H++;let I=D[H];v[oe+N*j]=k[I]+(N-I)**2}}return v}function M(p){let g;for(let B=48;B<=b;B*=2){let D=new Float32Array(B*B),j=new Int32Array(B*B),O=b/B,oe=0;for(let I=1;I<B-1;I++)for(let ne=1;ne<B-1;ne++){let le=I*B+ne;if(!(p[(I*O+(O>>1))*b+ne*O+(O>>1)]>=0)&&(j[oe++]=le,g)){let ee=(I>>1)*(B/2)+(ne>>1),Q=ee+(ne%2?1:-1),G=(I%2?1:-1)*B/2;D[le]=(9*g[ee]+3*g[Q]+3*g[ee+G]+g[Q+G])/16}}let H=(O/_)**2,N=B===48?1.85:1.68;for(let I=0;I<(B===48?95:B===b?6:20);I++)for(let ne=0;ne<oe;ne++){let le=j[ne];D[le]+=N*((D[le-1]+D[le+1]+D[le-B]+D[le+B])*.25+H-D[le])}g=D}let v=0,k=new Float32Array(257);for(let B=0;B<g.length;B++){let D=g[B]=h(0,f(g[B],-2.4*p[B]));if(!D)continue;v=h(v,D);let j=f(256,Math.ceil(D*128));k[j]=h(k[j],((B%b+.5-C)**2+(C-(B/b|0)-.5)**2)/_**2)}return{pressure:g,peak:y(v),bounds:k}}function z(p){let g=document.createElement("canvas");g.width=g.height=b;let v=g.getContext("2d",{willReadFrequently:!0}),k=b/h(p.width,p.height),B=p.width*k,D=p.height*k;v.drawImage(p,0,0,B,D);let j=v.getImageData(0,0,b,b).data,O=b,oe=b,H=-1,N=-1,I=0;for(let W=3;W<j.length;W+=4)I=h(I,j[W]);if(!I)throw Error("\u6CA1\u6709\u627E\u5230\u53EF\u89C1\u56FE\u5F62\uFF0C\u8BF7\u68C0\u67E5\u586B\u5145\u548C\u5916\u90E8\u8D44\u6E90\u3002");for(let W=0;W<b;W++)for(let he=0;he<b;he++)j[(W*b+he)*4+3]>=I*.5&&(O=f(O,he),H=h(H,he),oe=f(oe,W),N=h(N,W));let ne=2*_/h(H-O+1,N-oe+1);v.clearRect(0,0,b,b),v.drawImage(p,C-ne*(O+H+1)/2,C-ne*(oe+N+1)/2,B*ne,D*ne);let le=v.getImageData(0,0,b,b).data,ee=new Uint8Array(b*b),Q=0;for(let W=0;W<ee.length;W++)le[W*4+3]>=I*.5&&(ee[W]=1,Q=h(Q,(W%b-C)**2+(C-(W/b|0))**2));if(!Q)throw Error("\u8F6E\u5ED3\u592A\u5C0F\uFF0C\u8BF7\u653E\u5927\u4E3B\u4F53\u518D\u8BD5\u3002");let G=q(ee,1),te=q(ee,0),pe=-1/0,Pe=0,fe=0,ke=0;for(let W=0;W<G.length;W++){if(G[W]=(ee[W]?.5-y(te[W]):y(G[W])-.5)/_,!ee[W])continue;let he=(W%b+.5-C)/_,Ge=(C-(W/b|0)-.5)/_,je=-G[W]-.38*(he*he+(Ge-.055)**2);je>pe&&(pe=je,Pe=he,fe=Ge,ke=-G[W])}return{field:G,cx:Pe,cy:fe,room:ke,radius:y(Q)/_,...M(G)}}async function Z(p,g){let v=new DOMParser().parseFromString(p,"image/svg+xml"),k=v.documentElement;if(k.localName!=="svg"||v.querySelector("parsererror"))throw Error("\u65E0\u6CD5\u8BFB\u53D6 SVG\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u683C\u5F0F\u3002");k.querySelectorAll("script,foreignObject,animate,animateTransform,animateMotion,set").forEach(N=>N.remove());let B=(k.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),D=N=>{let I=k.getAttribute(N)||"";return I.includes("%")?0:parseFloat(I)},j=D("width")||B[2]||300,O=D("height")||B[3]||150;if(!(j>0&&O>0))throw Error("\u8BF7\u68C0\u67E5 SVG \u7684\u5BBD\u9AD8\u3002");k.hasAttribute("viewBox")||k.setAttribute("viewBox",`0 0 ${j} ${O}`),k.setAttribute("width",1536*j/h(j,O)),k.setAttribute("height",1536*O/h(j,O)),k.getAttribute("xmlns")||k.setAttribute("xmlns","http://www.w3.org/2000/svg");let oe=new Image,H=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(k)],{type:"image/svg+xml"}));try{return oe.src=H,await oe.decode(),g()?z(oe):null}finally{URL.revokeObjectURL(H)}}function R(p,g,v){let k=C-.5+g*_,B=C-.5-v*_,D=k|0,j=B|0,O=k-D,oe=B-j,H=j*b+D;return(p[H]*(1-O)+p[H+1]*O)*(1-oe)+(p[H+b]*(1-O)+p[H+b+1]*O)*oe}let J=document.createElement("canvas"),Y=J.getContext("2d");function ce({field:p,pressure:g},[v,k,B]){let D=12473;function j(){return D=Math.imul(D,1664525)+1013904223>>>0,D/4294967296}let O=new Float32Array(12*18e4),oe=0;function H(ee,Q,G,te,pe,Pe){let fe=12*oe++;if(fe===O.length){let Ue=new Float32Array(O.length*2);Ue.set(O),O=Ue}let ke=14*ee+w(11*Q+3*G),W=13*Q+w(14*G-9*ee),he=15*G+w(12*ee+7*Q),Ge=w(W+2.5*w(ke))+w(he*1.9-ke*1.3)*.52+w(ke*3.75+W*2.1)*.35,je=j()*2*S,st=.13+.51*j(),Ee=.5*Ge+.23*w(4*Q+G)+A(je)*st,ie=-.73+.4*A(ke-2*w(he))+.22*w(W*3-he)+w(je)*st,we=.43*A(W+ke*1.4)+.27*w(he*3+W*3)+.72*(j()-.5),Me=Ee*te+ie*pe+we*Pe;Ee-=Me*te,ie-=Me*pe,we-=Me*Pe,O[fe]=ee,O[fe+1]=Q,O[fe+2]=G,O[fe+3]=te,O[fe+4]=pe,O[fe+5]=Pe,O[fe+6]=Ee,O[fe+7]=ie,O[fe+8]=we,O[fe+9]=.54+j()*.52+j()**15*.52+.09*Ge,O[fe+10]=.55*j()+.45*j(),O[fe+11]=.5*w(ke*2.1+W-he)+.31*A(W*4.8+he*3.7)+.19*w(he*8.4+ke*7.2)}let N=16500,I=1/_,ne=I*3;function le(ee,Q){let G=h(0,R(p,ee,Q)+k);return v-k+y(h(0,k*k+B*R(g,ee,Q)-G*G))}for(let ee=3;ee<b-3;ee+=2)for(let Q=3;Q<b-3;Q+=2){let G=(Q+1-C)*I,te=(C-ee-1)*I,pe=R(p,G,te);if(pe>1.5*I)continue;let Pe=h(-1,G-ne),fe=f(1,G+ne),ke=h(-1,te-ne),W=f(1,te+ne),he=(le(Pe,te)-le(fe,te))/(fe-Pe),Ge=(le(G,ke)-le(G,W))/(W-ke),je=y(1+he*he+Ge*Ge),st=2*N*(2*I)**2*je;for(let Ee=j();Ee<st;Ee++){let ie=G+I*(2*j()-1),we=te+I*(2*j()-1);if(m(ie)>1||m(we)>1||R(p,ie,we)>0)continue;let Me=j()<.5?-1:1;H(ie,we,Me*le(ie,we),he/je,Ge/je,Me/je)}if(m(pe)<I){let Ee=R(p,fe,te)-R(p,Pe,te),ie=R(p,G,W)-R(p,G,ke),we=Math.hypot(Ee,ie)||1,Me=Ee/we,Ue=ie/we,Ct=v-k+y(.0018*B+.001*k);for(let Ye=j();Ye<4*I*Ct*N;Ye++){let kt=I*(2*j()-1);H(G-Me*pe+Ue*kt,te-Ue*pe-Me*kt,(2*j()-1)*Ct,Me,Ue,0)}}}return O.subarray(0,oe*12)}function ue(p,g,v,k,B,D,j){if(v<0)return 4;let O=k[p>B?1:0],oe=O.axis,H=m(p-B)-j-oe[2],N=g-D-oe[3],I=m(H*oe[0]+N*oe[1]),ne=N*oe[0]-H*oe[1];if(m(O.bend)>1e-4){let le=m(O.bend),ee=ne*Math.sign(O.bend),Q=(O.h**2+le**2)/(2*le),G=ee+Q-le*.5;return(I*(Q-le)<G*O.h?m(Math.hypot(I,G)-Q):Math.hypot(I-O.h,ee+le*.5))-O.r}return y(h(0,I-O.h)**2+ne*ne)-O.r}let re;function de(p,g,v,k,B,D,j,O,oe,H,N,I,ne,le){let ee=v.join(",");(re?.key!==ee||re.owner!==u)&&(re={key:ee,owner:u,roots:ce(u,v)});let Q=re.roots,G=A(D.a),te=w(D.a),pe=A(D.b),Pe=w(D.b),fe=A(D.c),ke=w(D.c),W=1+D.stretch,he=1/y(W),Ge=k/900,je=y(24)/B,st=[fe*G,fe*te*-Pe+ke*pe,fe*te*pe+ke*Pe,-ke*G,ke*te*Pe+fe*pe,-ke*te*pe+fe*Pe,-te,-G*Pe,G*pe];function Ee(ie,we,Me,Ue){return st[ie]*we+st[ie+1]*Me+st[ie+2]*Ue}for(let ie=0;ie<Q.length;ie+=12){let we=Q[ie],Me=Q[ie+1],Ue=Q[ie+2],Ct=Q[ie+3],Ye=Q[ie+4],kt=Q[ie+5],Rn=Ee(6,Ct,Ye,kt);if(Rn<-.28)continue;let Qt=ue(we,Me,Ue,j,O,oe,H);if(Qt<=0)continue;let dr=f(1,Qt/(.023+N*1.17)),Mn=N*Q[ie+9]*dr,In=(Ct+Q[ie+6]*.73)*Mn*he,mn=(Ye+Q[ie+7]*.73)*Mn*W,gn=(kt+Q[ie+8]*.73)*Mn*he,yn=Ee(0,we*he,Me*W,Ue*he),wn=Ee(3,we*he,Me*W,Ue*he),Ut=Ee(6,we*he,Me*W,Ue*he),bn=Ut+Ee(6,In,mn,gn),Vt=je/(5-Ut),pt=je/(5-bn),ot=(yn+Ee(0,In,mn,gn))*pt-yn*Vt,at=wn*Vt-(wn+Ee(3,In,mn,gn))*pt,St=k/2+Ge*D.shift+yn*Vt,Nt=k/2-Ge*D.lift-wn*Vt,mt=f(1,h(0,.41-.36*Ee(0,Ct,Ye,kt)+.46*Ee(3,Ct,Ye,kt)+.26*Rn)),An=.03+.16*mt*mt+.14*(1-Rn)**2,fr=.64+.31*mt+.45*(Q[ie+10]-.5)+.095*Q[ie+11],gt=h(1,Math.ceil(h(m(ot),m(at))));for(let Lt=0;Lt<=gt;Lt++){let yt=Lt/gt,ct=Math.floor(St+ot*yt),$e=Math.floor(Nt+at*yt);if(ct<0||$e<0||ct>=k||$e>=k)continue;let hr=Ut+(bn-Ut)*yt,Yt=fr+.18*yt,zn=yt<.68?3:1;for(let Ke=0;Ke<zn;Ke++){let pr=m(ot)<=m(at);if(Ke&&pr&&(ct===0||ct===k-1))continue;let Kt=$e*k+ct+(Ke===0?0:(Ke===1?-1:1)*(pr?1:k));if(Kt<0||Kt>=g.length||hr<g[Kt])continue;let wt=Kt*4,xe=Ke===0?.94-.42*yt*yt:.44,qe=(1-xe)*p[wt+3]/255,lt=xe+qe,Ze=Yt*(1-An)*xe,_t=Yt*An*xe*245;p[wt]=(p[wt]*qe+I*Ze+_t)/lt,p[wt+1]=(p[wt+1]*qe+ne*Ze+_t)/lt,p[wt+2]=(p[wt+2]*qe+le*Ze+_t)/lt,p[wt+3]=lt*255,yt>.95&&(g[Kt]=hr)}}}}let K=`
 uniform mat3 inversePose;
 uniform vec4 camera,body,face,axisL,axisR;
 uniform vec3 ink,eyeL,eyeR;
 uniform float pile;
 float eyeDistance(vec3 q){
  if(q.z<0.)return 4.;
  bool right=q.x>face.x;
  vec3 eye=right?eyeR:eyeL;
  vec4 axis=right?axisR:axisL;
  vec2 local=vec2(abs(q.x-face.x)-face.z-axis.z,q.y-face.y-axis.w);
  float u=abs(dot(local,axis.xy)),v=dot(local,vec2(-axis.y,axis.x));
  float dist=length(vec2(max(u-eye.y,0.),v));
  if(abs(eye.z)>.0001){
   v*=sign(eye.z);eye.z=abs(eye.z);
   float radius=(eye.y*eye.y+eye.z*eye.z)/(2.*eye.z);
   float h=v+radius-.5*eye.z;
   dist=u*(radius-eye.z)<h*eye.y?abs(length(vec2(u,h))-radius):length(vec2(u-eye.y,v+.5*eye.z));
  }
  return dist-eye.x;
 }
 vec3 fiberColor(vec3 n,vec3 view,float root,float variance){
  float light=smoothstep(-.74,1.,dot(n,vec3(-.56,.72,.41)));
  float rim=pow(1.-clamp(dot(n,view),0.,1.),2.5);
  vec3 base=ink*mix(vec3(.80,.50,.54),vec3(1.09,1.25,1.18),light);
  float sheen=(.025+.16*light*light+.35*rim)*(.48+.52*root);
  return mix(base,vec3(1.,.93,.83),sheen)*(.75+.32*root+variance);
 }`;function Ae(p,g,v){let k=g(`precision highp float;
  ${K}
  layout(location=0) in vec3 anchor;
  layout(location=1) in vec3 normal;
  layout(location=2) in vec3 groom;
  layout(location=3) in vec3 variation;
  uniform float viewport;
  out vec3 tint;
  out vec2 strand;
  void main(){
   mat3 model=inverse(inversePose);
   vec3 base=model*anchor;
   vec3 view=normalize(vec3(0.,0.,5.)-base);
   vec3 n=normalize(transpose(inversePose)*normal);
   float eye=eyeDistance(anchor);
   if(dot(view,n)<-.38 || eye<-.002){gl_Position=vec4(-3.,0.,0.,1.);return;}
   float t=float(gl_VertexID/2)/3.;
   float side=gl_VertexID%2==0?-1.:1.;
   float guard=smoothstep(.002,.023+pile*1.05,eye);
   float len=pile*variation.x*guard;
   vec3 tuft=normalize(normal+groom*.74);
   vec3 curl=cross(normal,groom)*(.18*variation.z+.26*(variation.y-.5));
   vec3 bend=groom*.42+curl;
   vec3 q=base+model*(len*t*(tuft+bend*(t-.52)));
   vec3 tangent=model*(tuft+bend*(2.*t-.52));
   float depth=5.-q.z;
   vec2 direction=tangent.xy+tangent.z*q.xy/depth;
   vec2 across=vec2(-direction.y,direction.x)/max(.0001,length(direction));
   float magnification=camera.w/(depth*camera.z);
   float width=max(1.,magnification*.00385)*(.95+.32*variation.y)*(1.-.79*t);
   vec2 screen=camera.xy+q.xy*magnification+side*width*across;
   gl_Position=vec4(2.*screen/viewport-1.,-q.z/3.,1.);
   strand=vec2(side,t);
   vec3 fil=normalize(n+.22*model*groom);
   tint=fiberColor(fil,view,t,(variation.y-.5)*.47+variation.z*.104)*(.87+.13*guard);
  }`,`precision highp float;
   in vec3 tint;
   in vec2 strand;
   out vec4 pixel;
   void main(){
    float opacity=(1.-smoothstep(.38,1.,abs(strand.x)))*(1.-smoothstep(.72,1.,strand.y));
    if(opacity<.04)discard;
    pixel=vec4(tint,opacity*.9);
   }`),B=v(k),D=p.getUniformLocation(k,"viewport"),j=p.createVertexArray(),O=p.createBuffer();p.bindVertexArray(j),p.bindBuffer(p.ARRAY_BUFFER,O);for(let I=0;I<4;I++)p.enableVertexAttribArray(I),p.vertexAttribPointer(I,3,p.FLOAT,!1,48,12*I),p.vertexAttribDivisor(I,1);p.bindVertexArray(null);let oe,H,N;return(I,ne,le,ee,Q,G,te,pe)=>{let Pe=ee.join(",");if(oe!==u||H!==Pe){let fe=ce(u,ee);p.bindBuffer(p.ARRAY_BUFFER,O),p.bufferData(p.ARRAY_BUFFER,fe,p.STATIC_DRAW),N=fe.length/12,oe=u,H=Pe}B(ne,le,ee,Q,G,te,pe),p.uniform1f(D,I),p.bindVertexArray(j),p.enable(p.BLEND),p.blendFuncSeparate(p.SRC_ALPHA,p.ONE_MINUS_SRC_ALPHA,p.ONE,p.ONE_MINUS_SRC_ALPHA),p.depthMask(!1),p.drawArraysInstanced(p.TRIANGLE_STRIP,0,6,N),p.depthMask(!0),p.drawArraysInstanced(p.TRIANGLE_STRIP,4,4,N),p.disable(p.BLEND),p.bindVertexArray(null)}}function Be(){let p=document.createElement("canvas"),g=p.getContext("webgl2",{antialias:!1,depth:!0});if(!g)return null;function v(H,N){let I=g.createProgram();for(let[ne,le]of[[g.VERTEX_SHADER,H],[g.FRAGMENT_SHADER,N]]){let ee=g.createShader(ne);if(g.shaderSource(ee,`#version 300 es
`+le),g.compileShader(ee),!g.getShaderParameter(ee,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(ee));g.attachShader(I,ee),g.deleteShader(ee)}if(g.linkProgram(I),!g.getProgramParameter(I,g.LINK_STATUS))throw Error(g.getProgramInfoLog(I));return I}let k=v(`void main(){
  vec2 corner=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(corner*2.-1.,0.,1.);
 }`,`precision highp float;
 uniform highp sampler2D fields;
 ${K}
 out vec4 pixel;
 vec2 readField(vec2 p){return textureLod(fields,.5+p*vec2(${_/b},-${_/b}),0.).rg;}
 void main(){
  pixel=vec4(0.);
  gl_FragDepth=1.;
  float unit=camera.z;
  vec3 origin=inversePose*vec3(0.,0.,5.);
  vec3 dir=inversePose*vec3((gl_FragCoord.xy-camera.xy)*unit,-camera.w);
  vec3 inv=1./mix(dir,vec3(1e-8),lessThan(abs(dir),vec3(1e-8)));
  vec3 center=-origin*inv, extent=abs(inv)*vec3(1.,1.,body.w);
  vec3 lo=center-extent,hi=center+extent;
  float t=max(lo.x,max(lo.y,lo.z)),last=min(hi.x,min(hi.y,hi.z));
  float dt=.86/length(dir),lateral=length(dir.xy);
  for(int i=0;i<160;i++){
   if(t>last)return;
   vec3 q=origin+t*dir;
   vec2 field=readField(q.xy);
   if(field.r>.00065){t+=max(unit*.48,field.r)*dt;continue;}
   float m=max(0.,field.r+body.y),n=max(0.,abs(q.z)-body.x+body.y);
   float gap=m*m+n*n-body.y*body.y-body.z*field.g;
   if(gap>.00045*(m+n+body.y+.001)){
    float rate=2.*n*abs(dir.z)+(2.*m+2.6*body.z)*lateral;
    t+=max(unit*.48*dt,gap/max(rate,.00001));continue;
   }
   float eye=eyeDistance(q),white=clamp(.5-eye/unit,0.,1.);
   if(pile<=0.){pixel=vec4(mix(ink,vec3(1.),white),1.);return;}
   gl_FragDepth=.5-(5.-t*camera.w)/6.;
   vec2 du=vec2(.004,0.);
   vec2 grad=vec2(max(m,.0001),-.5*body.z);
   vec3 normal=vec3(dot(grad,readField(q.xy+du)-readField(q.xy-du)),
     dot(grad,readField(q.xy+du.yx)-readField(q.xy-du.yx)),.008*sign(q.z)*max(n,.0001));
   vec3 surfaceNormal=normalize(transpose(inversePose)*normal);
   vec3 view=normalize(-inverse(inversePose)*dir);
   vec3 under=fiberColor(surfaceNormal,view,.26,0.)*(.87+.13*smoothstep(0.,.045,eye));
   vec3 felt=mix(vec3(.93,.84,.79),vec3(1.,.993,.965),smoothstep(0.,.014,-eye));
   pixel=vec4(mix(under,felt,white),1.);return;
  }
 }`);function B(H){let N=Object.fromEntries(["inversePose","camera","body","face","ink","eyeL","eyeR","axisL","axisR","pile"].map(I=>[I,g.getUniformLocation(H,I)]));return(I,ne,le,ee,Q,G,te)=>{g.useProgram(H),g.uniform1f(N.pile,te),g.uniformMatrix3fv(N.inversePose,!1,I),g.uniform4fv(N.camera,ne),g.uniform4fv(N.body,le),g.uniform4fv(N.face,ee),g.uniform3fv(N.ink,Q),G.forEach(({r:pe,h:Pe,bend:fe,axis:ke},W)=>{g.uniform3f(W?N.eyeR:N.eyeL,pe,Pe,fe),g.uniform4fv(W?N.axisR:N.axisL,ke)})}}let D=B(k);g.bindTexture(g.TEXTURE_2D,g.createTexture());for(let H of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,H,g.LINEAR);let j,O;p.onwebglcontextlost=()=>{Fe=null,De(d||hn())};function oe(H,N,I,ne,le,ee,Q,G){if(j!==u){let te=new Float32Array(2*b*b);for(let pe=0;pe<b*b;pe++)te[2*pe]=u.field[pe],te[2*pe+1]=u.pressure[pe];g.texImage2D(g.TEXTURE_2D,0,g.RG16F,b,b,0,g.RG,g.FLOAT,te),j=u}return p.width!==H&&(p.width=p.height=H),g.viewport(0,0,H,H),G?(g.enable(g.DEPTH_TEST),g.depthFunc(g.LEQUAL),g.clear(g.DEPTH_BUFFER_BIT)):g.disable(g.DEPTH_TEST),D(N,I,ne,le,ee,Q,G),g.drawArrays(g.TRIANGLES,0,3),G&&(O??=Ae(g,v,B),O(H,N,I,ne,le,ee,Q,G)),p}return oe.dispose=()=>{p.onwebglcontextlost=null,g.getExtension("WEBGL_lose_context")?.loseContext()},oe}let Fe;try{Fe=Be()}catch(p){console.warn(p)}async function Te(p=1024){if(!u||!d)throw Error("\u8BF7\u7B49\u89D2\u8272\u52A0\u8F7D\u5B8C\u6210\u518D\u5BFC\u51FA");if(!Number.isInteger(p)||p<1||p>2048)throw Error("PNG \u8FB9\u957F\u5E94\u4E3A 1\u20132048 \u7684\u6574\u6570");let g=document.createElement("canvas"),v=g.getContext("2d");if(!v)throw Error("\u65E0\u6CD5\u521B\u5EFA\u5BFC\u51FA\u753B\u5E03");return De(d,v,p),new Promise((k,B)=>g.toBlob(D=>{D?k(D):B(Error("PNG \u7F16\u7801\u5931\u8D25\uFF0C\u8BF7\u5C1D\u8BD5\u8F83\u5C0F\u5C3A\u5BF8"))},"image/png"))}function De(p,g=r,v=h(1,Math.round(t.getBoundingClientRect().width*devicePixelRatio)),k=!1){if(!u)return;let{a:B,b:D,c:j,blink:O,lift:oe,stretch:H,lookX:N,lookY:I,wink:ne,wide:le,smile:ee,squint:Q}=p,G=g.canvas;(G.width!==v||G.height!==v)&&(G.width=G.height=v);let te=v,pe=v/900,{field:Pe,cx:fe,cy:ke,room:W,radius:he,pressure:Ge,peak:je,bounds:st}=u,Ee=i(),ie=Ee.depth/100,we=f(ie,.35)*Ee.bevel/100,Me=Ee.puff/100,Ue=Me*(Me+2*we/h(.01,je)),Ct=h(1e-5,ie+Me*je),Ye=f(1.12,W*1.46),kt=Ee.eyeSize/100,Rn=Ye*kt,Qt=Ye*.302*(.45+.55*kt),dr=.164*Rn*(1+.14*le),Mn=.19*Rn*(1+.22*le),In=f(.17*Ye,h(0,W-Math.hypot(Qt,Mn)-dr)),mn=fe+In*N,gn=ke+In*I,yn=["L","R"].map((xe,qe)=>{let lt=h(O,qe?ne:0,p["close"+xe]),Ze=p["tilt"+xe],_t=ee*p["joy"+xe],On=(Ze+_t+Q)*S/2,mr=dr*p["width"+xe]*(1-.53*lt)*h(.18,1-.5*_t-.39*Q-.35*f(1,m(Ze))),jt=Qt*.92-mr,Pt=f(Mn*p["length"+xe]*(1-lt)*(1-.16*Q-.1*m(Ze)),h(0,jt)/h(.01,m(w(On)))),Zt=Pt*h(-.95,f(.95,.57*_t+.12*m(Ze)+p["bend"+xe]));return{r:mr,h:Pt,bend:Zt,axis:[w(On),A(On),p["out"+xe]*Ye,p["up"+xe]*Ye]}}),wn=k?0:parseInt(s.slice(1),16),Ut=wn>>16,bn=wn>>8&255,Vt=wn&255,pt=A(B),ot=w(B),at=A(D),St=w(D),Nt=A(j),mt=w(j),An=he*he+ie*ie;for(let xe=1;xe<st.length;xe++)st[xe]&&(An=h(An,st[xe]+(ie-we+y(we*we+Ue*xe/128))**2));let fr=!k&&Ee.material==="plush"?.028+.00135*Ee.furLength:0,gt=5,Lt=y(gt*gt-1),yt=h(1.33,1.04*Lt*y(An/(gt*gt-An)))/p.scale,ct=1+H,$e=y(ct);if(g.clearRect(0,0,v,v),g.globalAlpha=k?1:o/100,Fe){let xe=Math.ceil(1.5*v),qe=xe/900,lt=[pt*Nt*$e,(at*mt-St*ot*Nt)/ct,(St*mt+at*ot*Nt)*$e,-pt*mt*$e,(at*Nt+St*ot*mt)/ct,(St*Nt-at*ot*mt)*$e,-ot*$e,-St*pt/ct,at*pt*$e],Ze=Fe(xe,lt,[(450+p.shift)*qe,(450+oe)*qe,2*yt/(720*qe),Lt],[ie,we,Ue,Ct],[mn,gn,Qt,dr],[Ut/255,bn/255,Vt/255],yn,fr);g.drawImage(Ze,0,0,v,v);return}J.width!==te&&(J.width=J.height=te);let hr=Y.createImageData(te,te),Yt=hr.data,zn=fr?new Float32Array(te*te).fill(-1/0):null,Ke=2*yt/(720*pe),pr=-ot*gt*$e,Kt=-St*pt*gt/ct,wt=at*pt*gt*$e;for(let xe=0;xe<te;xe++)for(let qe=0;qe<te;qe++){let lt=(qe+.5-te/2-p.shift*pe)*Ke,Ze=(te/2+oe*pe-xe-.5)*Ke,_t=lt*Nt-Ze*mt,On=lt*mt+Ze*Nt,mr=ot*_t-pt*Lt,jt=(pt*_t+ot*Lt)*$e,Pt=(at*On-St*mr)/ct,Zt=(St*On+at*mr)*$e,Ds=-pr/jt,Us=-Kt/Pt,Vs=-wt/Zt,Ns=m(1/jt),Ls=m(1/Pt),js=m(Ct/Zt),Jt=h(Ds-Ns,Us-Ls,Vs-js),qs=f(Ds+Ns,Us+Ls,Vs+js);if(Jt>qs)continue;let Ws=.86/y(jt*jt+Pt*Pt+Zt*Zt),jc=y(jt*jt+Pt*Pt);for(let Hs=0;Hs<160&&Jt<=qs;Hs++){let Bi=pr+Jt*jt,Fi=Kt+Jt*Pt,Gs=wt+Jt*Zt,Ri=R(Pe,Bi,Fi);if(Ri>65e-5){Jt+=h(Ke*.48,Ri)*Ws;continue}let jr=h(0,Ri+we),qr=h(0,m(Gs)-ie+we),$s=jr*jr+qr*qr-we*we-Ue*R(Ge,Bi,Fi);if($s>45e-5*(jr+qr+we+.001)){let qc=2*qr*m(Zt)+(2*jr+2.6*Ue)*jc;Jt+=h(Ke*.48*Ws,$s/h(qc,1e-5));continue}let Mi=h(0,f(1,.5-ue(Bi,Fi,Gs,yn,mn,gn,Qt)/Ke));zn&&(zn[xe*te+qe]=gt-Jt*Lt);let Wr=(xe*te+qe)*4;Yt[Wr]=Ut+(255-Ut)*Mi,Yt[Wr+1]=bn+(255-bn)*Mi,Yt[Wr+2]=Vt+(255-Vt)*Mi,Yt[Wr+3]=255;break}}zn&&de(Yt,zn,[ie,we,Ue],te,Ke,p,yn,mn,gn,Qt,fr,Ut,bn,Vt),Y.putImageData(hr,0,0),g.drawImage(J,0,0)}function Ce(p,g,v){let k=f(1,h(0,(p-g)/(v-g)));return k*k*(3-2*k)}let $=(p,g,v,k)=>Ce(p,g,v)-Ce(p,v,k),L=(p,g,v,k,B)=>Ce(p,g,v)-Ce(p,k,B),it=(p,g,v)=>p>g&&p<v?4*(p-g)*(v-p)/(v-g)**2:0,Re=(p,g)=>$(p,g-95,g,g+120);function hn(p=!1){return{a:p?a:0,b:p?c:0,c:p?l:0,scale:1,bendL:0,bendR:0,closeL:0,closeR:0,blink:0,wink:0,wide:0,smile:0,squint:0,lookX:0,lookY:0,lift:0,shift:0,stretch:0,tiltL:0,tiltR:0,widthL:1,widthR:1,lengthL:1,lengthR:1,upL:0,upR:0,outL:0,outR:0,joyL:1,joyR:1}}let _i={blink:[780,(p,g)=>{p.blink=h(Re(g,150),Re(g,446)),p.b-=p.blink*.065,p.c+=.12*$(g,0,420,780)}],wink:[1080,(p,g)=>{let v=L(g,0,260,530,960);p.c-=.29*v,p.a-=.16*v,p.wink=L(g,170,277,468,625),p.lift=20*$(g,55,294,590),p.wide=.45*v}],look:[3130,(p,g)=>{let v=L(g,125,580,1240,1690),k=L(g,1700,2120,2690,3130),B=L(g,1240,1690,1700,2120);p.a+=-.36*v+.38*k,p.b+=.23*v+.08*k+.31*B,p.c+=.16*v-.21*k,p.lookX=-.82*L(g,0,171,1110,1450)+.66*L(g,1560,1730,2630,2990),p.lookY=.45*L(g,60,270,1100,1330)-.28*k+.17*L(g,2300,2420,2670,2830),p.blink=Re(g,776),p.shift=-13*v+9*k}],doubt:[2400,(p,g)=>{let v=L(g,0,285,1810,2400),k=L(g,820,1220,1670,2130);p.lookX=-.5*L(g,0,145,1730,2170),p.lookY=.25*v-.88*k,p.a-=.12*v,p.b+=.27*v-.29*k,p.c+=.19*v-.34*L(g,370,688,1460,2010),p.tiltL=.95*L(g,366,535,1660,1950),p.tiltR=.78*L(g,401,570,1710,2010),p.upR=.055*L(g,534,781,1480,1730),p.lengthR-=.23*k,p.widthL-=.17*k,p.lift=-14*k,p.blink=Re(g,1910)}],puzzle:[2580,(p,g)=>{let v=L(g,165,548,904,1270),k=L(g,1050,1520,2e3,2580);p.a+=-.18*v+.21*k,p.c+=.36*v-.4*k,p.lookX=-.58*L(g,0,151,848,1040)+.52*L(g,983,1130,1910,2270),p.lookY=.28*v-.23*k;let B=L(g,210,389,908,1110),D=L(g,1175,1420,1850,2260);p.tiltL=.82*B,p.lengthL+=.16*D-.21*B,p.upL=.067*D-.032*B,p.tiltR=.79*D,p.lengthR+=.2*B-.18*D,p.upR=.074*B-.038*D,p.blink=Re(g,1030),p.shift=-19*v+26*k,p.lift=12*v-7*k}],curious:[2120,(p,g)=>{let v=L(g,0,210,1540,1950),k=L(g,140,660,1650,2120);p.lookX=-.59*v,p.lookY=.45*v,p.a-=.29*k,p.b+=.32*k,p.c+=.42*k+.06*$(g,370,620,820),p.shift=-32*k,p.wide=v,p.blink=Re(g,1150)}],happy:[1870,(p,g)=>{let v=L(g,235,315,1520,1600),k=it(g,356,875)+.39*it(g,973,1260),B=$(g,137,302,406)+.84*$(g,820,912,1010)+.4*$(g,1210,1300,1460);p.wide=.8*$(g,0,130,235),p.smile=v,p.blink=h(L(g,150,237,295,394),L(g,1430,1530,1595,1740)),p.upR=.044*$(g,310,437,684),p.upL=.036*v,p.upR+=.036*v,p.outL=p.outR=.016*v,p.b+=.1*k-.16*B,p.c+=.27*$(g,182,602,1080)-.09*$(g,965,1260,1750),p.lift=59*k-19*B,p.stretch=.048*k-.091*B}],nod:[1230,(p,g)=>{let v=$(g,144,348,604)+.63*$(g,590,760,1100);p.b+=.11*$(g,0,118,270)-.55*v+.06*$(g,940,1080,1230),p.lookY=-.48*v,p.lift=-22*v,p.blink=Re(g,345),p.stretch=-.044*v}],shake:[1320,(p,g)=>{let v=w(4*S*g/1320)*L(g,0,140,890,1320);p.a+=.55*v,p.c-=.09*v,p.shift=17*v,p.squint=.76*L(g,0,165,845,1240),p.lookX=-.42*v}],jump:[1260,(p,g)=>{let v=it(g,210,795)+.25*it(g,893,1140),k=$(g,0,155,240)+$(g,743,843,958)+.34*$(g,1100,1160,1260);p.lift=85*v-28*k,p.stretch=.075*v-.13*k,p.b+=.23*v-.15*k,p.c-=.19*$(g,210,450,820),p.blink=Re(g,840),p.lookY=.65*v}],spin:[1570,(p,g)=>{let v=Ce(g,210,1280);p.a+=2*S*v-.25*$(g,0,215,440)+.14*$(g,1100,1270,1570),p.c+=.17*w(2*S*v),p.lift=36*it(g,200,1300),p.blink=Re(g,1360)}],surprise:[1360,(p,g)=>{let v=L(g,65,220,780,1240);p.wide=1.2*v,p.lookY=.45*v,p.b+=.18*v,p.c-=.13*v,p.lift=50*$(g,55,232,490)+9*$(g,500,625,770),p.stretch=.08*$(g,70,183,366)-.065*$(g,374,490,613),p.blink=Re(g,988)}],idle:[6400,(p,g)=>{let v=w(4*S*g/6400),k=L(g,1460,1890,2750,3280);p.lift=9*v,p.stretch=.018*v,p.lookX=-.72*k,p.lookY=.32*k,p.c+=.05*w(2*S*g/6400),p.a-=.14*L(g,1620,2200,2800,3420),p.blink=h(Re(g,2350),Re(g,5580))}],listen:[3720,(p,g)=>{let v=$(g,1250,1470,1840)+.58*$(g,1950,2140,2430);p.a=.09,p.c=.26+.05*w(2*S*g/3720),p.b=.16-.17*v,p.lift=8-11*v,p.lookX=.31,p.wide=.45,p.blink=Re(g,2900)}],think:[7460,(p,g)=>{let v=L(g,551,1060,2160,2590),k=L(g,2260,2740,4270,4960),B=L(g,4540,5060,5480,5870),D=L(g,5730,5940,6470,7220);p.a=-.32*v+.23*k+.09*B,p.b=.06+.27*v+.14*k-.24*B+.21*D,p.c=.18*v-.19*k+.06*B-.06*D,p.lookX=-.67*L(g,367,520,2040,2220)+.58*L(g,2110,2270,4010,4300),p.lookY=.5*L(g,390,632,3230,3700)-.52*B+.42*D,p.blink=h(Re(g,1490),Re(g,5470),Re(g,6890)),p.tiltL=.9*L(g,2940,3120,4840,5130),p.tiltR=.81*L(g,2990,3210,4040,4320),p.upR=.052*L(g,4030,4280,4670,5100),p.lengthR+=.18*B,p.wide=D,p.lift=-9*B+19*D+12*$(g,5710,5970,6190),p.stretch=.05*$(g,5710,5920,6210)}],work:[3200,(p,g)=>{let v=g%1600,k=Ce(v,0,1250)-Ce(v,1250,1600);p.lookX=1.56*k-.78,p.lookY=-.32,p.a=.48*k-.24,p.b=-.13-.09*w(2*S*g/3200),p.c=.06-.12*k,p.squint=.43,p.blink=Re(g,2960)}],talk:[2800,(p,g)=>{let v=$(g,0,162,356)+.48*$(g,350,500,650)+.82*$(g,645,853,1120)+$(g,1460,1680,1930)+.56*$(g,1940,2090,2300);p.a=.08*w(2*S*g/2800),p.c=-.1*A(2*S*g/2800),p.b=.18+.1*v,p.stretch=.069*v,p.wide=.6*v,p.lift=17*v,p.blink=Re(g,2500)}]},Fn="auto",pn="auto",ur={neutral:{},bright:{wide:1},focused:{squint:.82},happy:{smile:1,upL:.036,upR:.036},curious:{lengthL:1.18,upL:.06,lengthR:.84},doubt:{tiltL:.95,tiltR:.78,upR:.055},puzzled:{tiltL:.82,lengthL:.79,lengthR:1.2,upR:.074},wink:{wink:1},closed:{blink:1}};function Pi(p){if(Fn!=="auto"){let g=hn();for(let v of["wink","wide","smile","squint","tiltL","tiltR","bendL","bendR","closeL","closeR","widthL","widthR","lengthL","lengthR","upL","upR","outL","outR","joyL","joyR"])p[v]=g[v];Object.assign(p,ur[Fn])}return pn!=="auto"&&(p.lookX=pn.x,p.lookY=pn.y),p}return{expressions:ur,library:_i,rest:hn,exportPNG:Te,async load(p,g){u=await Z(p,g)},paint(p){Fn=e.expression,pn=e.gaze,d=Pi(p),De(d,r,n)},dispose(){Fe?.dispose(),Fe=null,u=null}}}function Lc(t,e,{renderSize:n}={}){be(t?.getContext&&t.getContext("2d"),"\u9700\u8981\u53EF\u7528\u7684 2D canvas"),be(e?.version===1&&typeof e.svg=="string","\u9700\u8981 Persona Studio v1 \u9879\u76EE");let r=structuredClone(e.controls);be(/^#[0-9a-f]{6}$/i.test(r.color),"\u65E0\u6548\u989C\u8272"),r.material??="flat",r.furLength??=55,be(["flat","plush"].includes(r.material),"\u65E0\u6548\u6750\u8D28");for(let[b,C,_]of[["eyeSize",35,130],["depth",0,100],["bevel",0,100],["puff",0,100],["furLength",0,100],["yaw",-180,180],["pitch",-90,90],["roll",-180,180]]){let q=r[b];be(Number.isFinite(q)&&q>=C&&q<=_,`\u65E0\u6548\u53C2\u6570 ${b}`)}let i=Nc(t,r,n),s=new Set(["idle","listen","think","work","talk"]),o=b=>be(Object.hasOwn(i.library,b),`\u672A\u77E5\u52A8\u4F5C ${b}`),a=b=>be(b==="auto"||Object.hasOwn(i.expressions,b),`\u672A\u77E5\u773C\u795E ${b}`),c=b=>be(b==="auto"||[b?.x,b?.y].every(C=>Number.isFinite(C)&&Math.abs(C)<=1),"\u89C6\u7EBF\u5750\u6807\u5E94\u5728 -1 \u5230 1 \u4E4B\u95F4");try{for(let b of e.expressions??[])Uc(b),i.expressions[b.id]=Si(b.values);for(let b of structuredClone(e.motions??[])){let C=Vc(b,i.expressions,i.library,i.rest());i.library[b.id]=C,b.loop&&s.add(b.id)}a(r.expression),c(r.gaze)}catch(b){throw i.dispose(),b}let l=!1,u=!1,d=0,f=null,h=null;function m(){if(!l||u)return;let b=i.rest(!h);h&&i.library[h.name][1](b,h.time),i.paint(b)}function y(b){if(!l||u||!h?.running)return;f??=b;let C=i.library[h.name][0],_=(b-f)*h.speed;if(_>=C&&!h.loop){let{name:q}=h;h=null,m(),t.dispatchEvent(new CustomEvent("personaend",{detail:{name:q}}));return}h.time=_%C,m(),d=requestAnimationFrame(y)}let w=new ResizeObserver(m);function A(){u||(u=!0,cancelAnimationFrame(d),w.disconnect(),window.removeEventListener("resize",m),i.dispose())}let S=i.load(e.svg,()=>!u).then(()=>{u||(l=!0,n||(w.observe(t),window.addEventListener("resize",m)),m(),h?.running&&(d=requestAnimationFrame(y)))}).catch(b=>{throw A(),b});return{ready:S,motions:Object.keys(i.library),async exportPNG(b=1024){return l||await S,be(!u,"\u64AD\u653E\u5668\u5DF2\u9500\u6BC1"),i.exportPNG(b)},play(b=e.selected,{loop:C=s.has(b),speed:_=1}={}){o(b),be(Number.isFinite(_)&&_>0,"speed \u9700\u5927\u4E8E 0"),cancelAnimationFrame(d),f=null,h={name:b,time:0,loop:C,speed:_,running:!0},l&&!u&&(d=requestAnimationFrame(y))},stop(){cancelAnimationFrame(d),h=null,m()},seek(b,C){o(b),be(Number.isFinite(C)&&C>=0&&C<=i.library[b][0],"\u65F6\u95F4\u8D85\u51FA\u52A8\u4F5C\u8303\u56F4"),cancelAnimationFrame(d),h={name:b,time:C,running:!1},m()},setExpression(b="auto"){a(b),r.expression=b,m()},setMaterial(b,C=r.furLength){be(["flat","plush"].includes(b)&&Number.isFinite(C)&&C>=0&&C<=100,"\u8BF7\u4F7F\u7528 flat \u6216 plush\uFF0C\u7ED2\u957F\u8303\u56F4\u4E3A 0\u2013100"),r.material=b,r.furLength=C,m()},lookAt(b,C){let _=b===void 0&&C===void 0?"auto":{x:b,y:C};c(_),r.gaze=_,m()},destroy:A}}function c0(t,e){let n={...se},r=JSON.stringify(t,null,2);n["bot.persona.json"]=r,n["index.html"]=n["index.html"].replace("/* PROJECT */",()=>r.replaceAll("<","\\u003c")),e!=="React"&&(delete n["Persona.jsx"],delete n["Persona.d.ts"],n["README.md"]=n["README.md"].replace(/^## React \/ Vite[\s\S]*?(?=^## )/m,""));let i=Object.entries(n).map(([s,o])=>["Avatar/"+s,Qr(o)]);return new Blob([Co(Object.fromEntries(i))],{type:"application/zip"})}async function l0(t,e,n,r,i,s,o,a){let c=document.createElement("canvas"),l=c.getContext("2d",{willReadFrequently:r==="GIF"}),u=Lc(c,t,{renderSize:i}),d=Math.ceil(n*s/1e3),f=n/d/1e3,h,m,y;try{await u.ready;let w=r==="WebM";if(r==="GIF")y=(0,lr.GIFEncoder)();else{if(!window.VideoEncoder)throw Error("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u89C6\u9891\u7F16\u7801\uFF0C\u8BF7\u4F7F\u7528\u684C\u9762\u7248 Chrome");h=new Nr({format:w?new ht:new or({fastStart:"in-memory"}),target:new Xt}),m=new Rr(c,{codec:w?"vp9":"avc",alpha:w?"keep":"discard",bitrate:Math.max(8e5,i*i*6)}),h.addVideoTrack(m),await h.start()}for(let A=0;A<d;A++){if(o.throwIfAborted(),u.seek(e,A*n/d),w||(l.save(),l.globalAlpha=1,l.globalCompositeOperation="destination-over",l.fillStyle="#fff",l.fillRect(0,0,i,i),l.restore()),y){let S=l.getImageData(0,0,i,i).data,b=(0,lr.quantize)(S,256),C=10*(Math.round((A+1)*f*100)-Math.round(A*f*100));y.writeFrame((0,lr.applyPalette)(S,b),i,i,{palette:b,delay:C,repeat:0})}else await m.add(A*f,f);a(Math.round(100*(A+1)/d)),A%3===0&&await new Promise(S=>setTimeout(S,0))}return y?(y.finish(),new Blob([y.bytesView()],{type:"image/gif"})):(m.close(),await h.finalize(),new Blob([h.target.buffer],{type:w?"video/webm":"video/mp4"}))}finally{u.destroy(),h?.state==="started"&&await h.cancel()}}export{l0 as animation,c0 as developer};
/*! Bundled license information:

mediabunny/dist/modules/src/misc.js:
mediabunny/dist/modules/src/logging.js:
mediabunny/dist/modules/src/metadata.js:
mediabunny/dist/modules/shared/bitstream.js:
mediabunny/dist/modules/shared/aac-misc.js:
mediabunny/dist/modules/shared/ac3-misc.js:
mediabunny/dist/modules/src/version.js:
mediabunny/dist/modules/src/packet.js:
mediabunny/dist/modules/src/isobmff/isobmff-misc.js:
mediabunny/dist/modules/src/isobmff/isobmff-reader.js:
mediabunny/dist/modules/src/matroska/ebml.js:
mediabunny/dist/modules/src/matroska/matroska-misc.js:
mediabunny/dist/modules/src/sample.js:
mediabunny/dist/modules/src/encode.js:
mediabunny/dist/modules/src/custom-coder.js:
mediabunny/dist/modules/src/reader.js:
mediabunny/dist/modules/src/adts/adts-reader.js:
mediabunny/dist/modules/src/codec-data.js:
mediabunny/dist/modules/src/subtitles.js:
mediabunny/dist/modules/src/media-source.js:
mediabunny/dist/modules/src/codec.js:
mediabunny/dist/modules/src/muxer.js:
mediabunny/dist/modules/src/isobmff/isobmff-boxes.js:
mediabunny/dist/modules/src/writer.js:
mediabunny/dist/modules/src/target.js:
mediabunny/dist/modules/src/isobmff/isobmff-muxer.js:
mediabunny/dist/modules/src/matroska/matroska-muxer.js:
mediabunny/dist/modules/src/output-format.js:
mediabunny/dist/modules/src/output.js:
mediabunny/dist/modules/src/index.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)
*/
