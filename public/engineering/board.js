// The board: 576 keys drawn in one WebGL call, no libraries and no model files.
// Sections name a scene with data-scene; the keys rise into that picture as the section arrives.
(() => {
const canvas = document.querySelector("#board"), N = 24, CELLS = N * N;
let gl;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = matchMedia("(max-width: 899px)");
const at = (x, z) => z * N + x;
document.documentElement.classList.add("js");

/* ---------- pictures ---------- */
const WHITE = [.955, .96, .965], BLUE = [.12, .29, .78], AMBER = [.96, .62, .1], INK = [.13, .16, .2], GREY = [.74, .77, .8];
const COLOURS = { "#": BLUE, "o": AMBER, "x": INK, "-": GREY };
const blank = () => ({ h: new Float32Array(CELLS).fill(.5), c: Array(CELLS).fill(WHITE) });
const put = (s, x, z, colour, height = 1.7) => { if (x >= 0 && z >= 0 && x < N && z < N) { s.h[at(x, z)] = height; s.c[at(x, z)] = colour; } };
const block = (s, x, z, w, d, colour, height) => { for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) put(s, x + i, z + j, colour, height); };
const draw = (s, art, x, z, scale = 1, height) => art.split("/").forEach((row, j) => [...row].forEach((mark, i) => COLOURS[mark] && block(s, x + i * scale, z + j * scale, scale, scale, COLOURS[mark], height)));
const picture = (fill) => { const s = blank(); fill(s); return s; };
const DIGIT = { 0: " ### /#   #/#  ##/# # #/##  #/#   #/ ### ", 4: "   # /  ## / # # /#  # /#####/   # /   # ", 6: " ### /#    /#    /#### /#   #/#   #/ ### ", 8: " ### /#   #/#   #/ ### /#   #/#   #/ ### ", H: "#   #/#   #/#   #/#####/#   #/#   #/#   #", I: "###/ # / # / # / # / # /###" };

const scenes = {
  wave: blank(),
  // Ledger rows matched left to right; one has no partner and is flagged.
  ledger: picture((s) => { for (let k = 0; k < 6; k++) { const z = 3 + k * 3, lost = k === 3; block(s, 2, z, 8, 2, lost ? AMBER : BLUE, lost ? 2.4 : 1.5); if (!lost) { block(s, 14, z, 8, 2, BLUE, 1.5); block(s, 10, z, 4, 1, GREY, .9); } } }),
  rupee: picture((s) => draw(s, "##############/##############/      ####    /       ####   /##############/##############/       ####   /      ####    /#########     /#####         / ####         /   ####       /     ####     /       ####   /         ####", 5, 4, 1, 1.9)),
  price: picture((s) => { draw(s, DIGIT[4], 3, 4); draw(s, DIGIT[8], 9, 4); draw(s, DIGIT[0], 15, 4); for (let k = 0; k < 4; k++) { block(s, 2 + k * 5, 15, 4, 4, AMBER, 1.1); block(s, 3 + k * 5, 16, 2, 2, AMBER, 2); } }),
  day: picture((s) => { [[2, 5, 0], [9, 4, 0], [16, 5, 0], [4, 7, 1], [13, 3, 0], [2, 3, 0], [7, 6, 0], [15, 4, 0], [3, 4, 0], [9, 8, 0], [2, 8, 0], [12, 3, 1], [17, 4, 0]].forEach(([z, d, hot], k) => block(s, 2 + [0, 0, 0, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4][k] * 4, z, 3, d, hot ? AMBER : BLUE, hot ? 2.3 : 1.4)); }),
  dino: picture((s) => draw(s, "            ######## /           ##o#######/           ##########/           ##########/           #####     /           ######## /#         ######     /#        #######     /##     ##########    /###   ######## #     /#############        /#############        / ############        /  ##########         /   ########          /    ### ##           /    ##   #           /    #    #           /    ##   ##          ", 2, 3, 1, 1.9)),
  race: picture((s) => { block(s, 2, 3, 12, 4, GREY, 1.1); block(s, 2, 10, 20, 4, BLUE, 2.4); block(s, 2, 17, 8, 4, GREY, 1.1); block(s, 19, 10, 3, 4, AMBER, 3); }),
  sky: picture((s) => { for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { const q = (x > 11 ? 1 : 0) + (z > 11 ? 2 : 0), a = x % 12 - 5.5, b = z % 12 - 5.5, r = Math.hypot(a, b); if (x % 12 === 11 || z % 12 === 11) continue; put(s, x, z, r < 2 ? AMBER : [BLUE, INK, GREY, BLUE][q], q === 3 ? .7 + (x * 7 + z * 3) % 5 * .35 : q === 2 ? 1 + Math.sin(b * 1.2) * .5 : Math.max(.6, 2.2 - r * .3)); } }),
  // Two rows of bays seen from above: cars in blue, the free slot in amber.
  park: picture((s) => { for (let k = 0; k < 5; k++) for (const [z, far] of [[2, true], [15, false]]) { const x = 2 + k * 4, free = far ? k === 3 : k === 1; block(s, x - 1, z, 1, 7, GREY, .95); if (free) block(s, x, z, 3, 7, AMBER, .72); else { block(s, x, z + 1, 3, 5, far && k === 1 ? INK : BLUE, 1.5); block(s, x, z + 2, 3, 3, far && k === 1 ? INK : BLUE, 2.3); } } block(s, 21, 2, 1, 7, GREY, .95); block(s, 21, 15, 1, 7, GREY, .95); }),
  six: picture((s) => draw(s, DIGIT[6], 4, 2, 3, 2)),
  hello: picture((s) => { draw(s, DIGIT.H, 2, 5, 2, 1.9); draw(s, DIGIT.I.replaceAll("#", "o"), 15, 5, 2, 1.9); }),
};

/* ---------- words ---------- */
// Each letter is seven keys tall: its name, then one two-digit hex number per column, top key first.
const LETTERS = Object.fromEntries("A7e09097e B7f494936 C3e414141 D7f41413e E7f494941 F7f090901 G3e414979 H7f08087f I417f41 J2040413f K7f081463 L7f404040 M7f020c027f N7f06187f O3e41413e P7f090906 Q3e41215e R7f091966 S46494931 T01017f0101 U3f40403f V0f3040300f W7f2018207f X77080877 Y0304780403 Z61594543 03e49453e 1427f40 262514946 341494936 40f08087f 527454539 63e494930 701710907 836494936 90649493e".split(" ").map((s) => [s[0], s.slice(1).match(/../g).map((n) => parseInt(n, 16))]));
LETTERS[" "] = [0, 0];
const wide = (word) => [...word].reduce((sum, mark) => sum + LETTERS[mark].length + 1, -1);
function spell(text) {
  const lines = [];
  for (let word of text.toUpperCase().split(/\s+/)) {
    word = [...word].filter((mark) => LETTERS[mark]).join("");
    while (word) {
      const lastLine = lines.at(-1);
      if (lastLine && wide(lastLine) + 4 + wide(word) <= N) { lines[lines.length - 1] = `${lastLine} ${word}`; break; }
      let end = word.length; while (wide(word.slice(0, end)) > N) end--;
      lines.push(word.slice(0, end)); word = word.slice(end).trim();
    }
  }
  if (!lines.length) return null;
  const shown = lines.slice(0, 3), size = shown.length === 1 && wide(shown[0]) * 2 <= N ? 2 : 1;
  return picture((s) => shown.forEach((line, row) => {
    let x = Math.floor((N - wide(line) * size) / 2); const z = Math.floor((N - (shown.length * 8 - 1) * size) / 2) + row * 8 * size;
    for (const mark of line) { LETTERS[mark].forEach((column, i) => { for (let j = 0; j < 7; j++) if (column >> j & 1) block(s, x + i * size, z + j * size, size, size, row % 2 ? AMBER : BLUE, 1.9); }); x += (LETTERS[mark].length + 1) * size; }
  }));
}

/* ---------- drum machine ---------- */
const beat = [[1, 0, 0, 1, 1, 0, 0, 0], [0, 0, 1, 0, 0, 0, 1, 0], [1, 1, 1, 1, 1, 1, 1, 1], [0, 0, 0, 1, 0, 1, 0, 0]];
const shared = /[?&]beat=([0-9a-f]{8})\b/.exec(location.search); // someone's own beat, two hex digits for each row
if (shared) beat.forEach((row, r) => { const bits = parseInt(shared[1].slice(r * 2, r * 2 + 2), 16); row.forEach((_, k) => { row[k] = bits >> 7 - k & 1; }); });
let audio, noise, playing = false, step = -1, timer, nextAt = 0;
function wakeAudio() {
  if (!audio) {
    audio = new AudioContext();
    noise = audio.createBuffer(1, audio.sampleRate * .3, audio.sampleRate);
    noise.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() * 2 - 1; });
  }
  audio.resume();
}
function tone(type, from, to, length, volume, when) {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = type; o.frequency.setValueAtTime(from, when); o.frequency.exponentialRampToValueAtTime(to, when + length * .6);
  g.gain.setValueAtTime(.0001, when); g.gain.exponentialRampToValueAtTime(volume, when + .004); g.gain.exponentialRampToValueAtTime(.0001, when + length);
  o.connect(g).connect(audio.destination); o.start(when); o.stop(when + length);
}
function hiss(cut, length, volume, when) {
  const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
  s.buffer = noise; f.type = "highpass"; f.frequency.value = cut; g.gain.setValueAtTime(volume, when); g.gain.exponentialRampToValueAtTime(.0001, when + length);
  s.connect(f).connect(g).connect(audio.destination); s.start(when); s.stop(when + length);
}
const SCALE = [0, 2, 4, 5, 7, 9, 11, 12]; // C major, one octave, for keys pressed on the board
const note = (semitone, when) => { const f = 261.63 * 2 ** (semitone / 12); tone("triangle", f, f, .55, .22, when); tone("sine", f * 2, f * 2, .3, .06, when); };
const voices = [(t) => tone("sine", 150, 44, .28, .8, t), (t) => { hiss(1400, .16, .3, t); tone("triangle", 210, 140, .1, .25, t); }, (t) => hiss(7500, .05, .13, t), (t) => note(step % 8 === 3 ? 4 : 7, t)];
function sequencer() {
  const s = blank();
  beat.forEach((row, r) => row.forEach((on, k) => block(s, k * 3, 1 + r * 6, 2, 4, on ? (r === 3 ? AMBER : BLUE) : GREY, (on ? 1.5 : .8) + (playing && step === k ? (on ? 1.3 : .35) : 0))));
  scenes.beat = s; if (scene === "beat") wake();
}
function tick() {
  while (nextAt < audio.currentTime + .1) {
    const k = step = (step + 1) % 8, when = nextAt;
    beat.forEach((row, r) => row[k] && voices[r](when));
    nextAt += 60 / 100 / 2; sequencer();
  }
}
function toggleBeat() {
  wakeAudio(); playing = !playing; clearInterval(timer);
  if (playing) { step = -1; nextAt = audio.currentTime + .06; timer = setInterval(tick, 25); } else step = -1;
  sequencer();
  document.querySelectorAll("[data-beat]").forEach((b) => { b.setAttribute("aria-pressed", playing); b.querySelector("span").textContent = playing ? "Stop the beat" : "Play the beat"; });
}

/* ---------- drawing ---------- */
let scene = document.body.dataset.scene || "wave", running = false, last = 0, clock = 0, ripples = [], hover = null, tilt = [0, 0], aim = [0, 0], view, turn = [0, 0], push = 0, grip = null, going = false;
const now = new Float32Array(CELLS).fill(.5), speed = new Float32Array(CELLS), data = new Float32Array(CELLS * 4), shade = new Float32Array(CELLS * 3).map((_, i) => WHITE[i % 3]);
let program, u = {};

const VERTEX = `#version 300 es
precision highp float;uniform highp sampler2D T;uniform vec3 E,R,U,F;uniform vec4 S;out vec3 P,K,C;out vec2 Q;out float H;
void main(){int v=gl_VertexID,f=v/6,i=gl_InstanceID;vec2 q=vec2[6](vec2(-1),vec2(1,-1),vec2(1),vec2(-1),vec2(1),vec2(-1,1))[v%6];
vec3 p=f==0?vec3(q.x,1,q.y):f==1?vec3(q.x,q.y*.5+.5,1):f==2?vec3(q.x,q.y*.5+.5,-1):f==3?vec3(1,q.y*.5+.5,q.x):vec3(-1,q.y*.5+.5,q.x);
K=f==0?vec3(0,1,0):f==1?vec3(0,0,1):f==2?vec3(0,0,-1):f==3?vec3(1,0,0):vec3(-1,0,0);Q=q;
if(i==${CELLS}){P=vec3(p.x*12.7,p.y*1.1-1.1,p.z*12.7);C=vec3(.6,.64,.68);H=0.;}
else{vec4 t=texelFetch(T,ivec2(i%${N},i/${N}),0);H=t.a;C=t.rgb;P=vec3(float(i%${N})-11.5+p.x*.455,p.y*t.a,float(i/${N})-11.5+p.z*.455);}
vec3 d=P-E;float z=dot(d,F);gl_Position=vec4(dot(d,R)*S.x+S.z*z,dot(d,U)*S.y+S.w*z,z*1.6667-53.333,z);}`;
// Shadows are found by walking from each point towards the light and asking whether a taller key is in the way.
const FRAGMENT = `#version 300 es
precision highp float;uniform highp sampler2D T;in vec3 P,K,C;in vec2 Q;in float H;out vec4 O;
float tall(vec2 g){ivec2 c=ivec2(floor(g+12.));return any(lessThan(c,ivec2(0)))||any(greaterThan(c,ivec2(${N - 1})))?0.:texelFetch(T,c,0).a;}
void main(){vec3 L=normalize(vec3(-.55,.95,-.42));float lit=max(dot(K,L),0.),s=0.;vec3 p=P+K*.03;
for(int i=1;i<14;i++){vec3 r=p+L*float(i)*.24;s=max(s,smoothstep(0.,.12,tall(r.xz)-r.y));}
float low=K.y>.5?0.:smoothstep(1.3,0.,P.y)*.28;vec2 e=abs(Q);float rim=K.y>.5&&H>0.?smoothstep(.8,.96,max(e.x,e.y)):0.;
vec3 c=C*(.56+.24*max(K.z,0.)+lit*.62*(1.-s*.72)-low)+rim*.07;O=vec4(c,1);}`;

function setup() {
  program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(program, s); });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
  gl.useProgram(program); "TERUFS".split("").forEach((k) => { u[k] = gl.getUniformLocation(program, k); });
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST));
  gl.bindVertexArray(gl.createVertexArray()); gl.enable(gl.DEPTH_TEST);
  return true;
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function look() {
  const w = canvas.width, h = canvas.height, wide = canvas.dataset.place === "side" && !small.matches, flat = scene === "wave";
  const yaw = (flat ? -.5 : -.3) + tilt[0] * .16 + turn[0], pitch = (flat ? .72 : .98) + tilt[1] * .1 + turn[1];
  const far = 46, f = [Math.sin(yaw) * -Math.cos(pitch), -Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
  const r = [Math.cos(yaw), 0, -Math.sin(yaw)], up = cross(r, f);
  // Fit the board to the free area: the right side on computers, the whole canvas otherwise.
  const room = wide ? w * .58 : w, corner = 1 + .13 * Math.abs(Math.sin(turn[0])), zoom = Math.min(room / 36, h / (flat ? 31 : 34) / corner) * far; // a turned board shows its corners, so it steps back a little
  view = { e: f.map((k) => -k * far), f, r, up, sx: 2 * zoom / w, sy: 2 * zoom / h, ox: wide ? .39 : 0, oy: wide ? 0 : -.02 };
}
function cellAt(event) {
  const b = canvas.getBoundingClientRect(), nx = ((event.clientX - b.left) / b.width * 2 - 1 - view.ox) / view.sx, ny = (1 - (event.clientY - b.top) / b.height * 2 - view.oy) / view.sy;
  const d = view.f.map((k, i) => k + view.r[i] * nx + view.up[i] * ny);
  // Walk down the line of sight and stop at the first key tall enough to be in the way.
  for (let y = 4; y > 0; y -= .1) {
    const t = (y - view.e[1]) / d[1], x = Math.floor(view.e[0] + d[0] * t + 12), z = Math.floor(view.e[2] + d[2] * t + 12);
    if (x >= 0 && z >= 0 && x < N && z < N && now[at(x, z)] >= y) return [x, z];
  }
  return null;
}
function frame(time) {
  // On a slow device, draw fewer pixels instead of fewer frames.
  slow = time - last > 30 ? slow + 1 : Math.max(0, slow - 1); if (slow > 24 && sharp > .7) { sharp *= .75; slow = 0; resize(); }
  const dt = Math.min(.04, (time - last) / 1000 || .016); last = time; if (!calm) clock += dt;
  const goal = scenes[scene] || scenes.wave, wave = scene === "wave"; let busy = (wave || ripples.length) && !calm;
  ripples = ripples.filter((r) => (r.t += dt) < 1.6);
  tilt = tilt.map((k, i) => { const d = aim[i] - k; if (Math.abs(d) > .004) busy = true; return k + d * Math.min(1, dt * 5); });
  // A turned board keeps a little of its speed when let go, and faces front again for the next picture.
  if (!grip) {
    if (going) { turn = turn.map((k) => k * Math.exp(-dt * 5)); if (Math.hypot(...turn) < .003) { turn = [0, 0]; going = false; } else busy = true; }
    else if (Math.abs(push) > .02) { turn[0] += push * dt; push *= Math.exp(-dt * 2.6); busy = true; }
  }
  for (let i = 0; i < CELLS; i++) {
    const x = i % N, z = i / N | 0; let h = goal.h[i], c = goal.c[i];
    if (wave) {
      const a = Math.sin(x * .42 + clock * 1.1) + Math.sin(z * .36 - clock * .8) + Math.sin((x + z) * .24 + clock * .6);
      h = 1.25 + a * .42; if (a > 2.05) c = AMBER; else if (a > 1.25) c = BLUE;
    }
    for (const r of ripples) { const d = Math.hypot(x - r.x, z - r.z) - r.t * 17; h += Math.exp(-d * d * .35) * 1.2 * (1.6 - r.t) / 1.6; }
    if (hover) { const d = Math.hypot(x - hover[0], z - hover[1]); if (d < 2.4) h += (2.4 - d) * .22; }
    if (calm) { now[i] = h; speed[i] = 0; } else { speed[i] += ((h - now[i]) * 130 - speed[i] * 15) * dt; now[i] += speed[i] * dt; if (Math.abs(speed[i]) > .01 || Math.abs(h - now[i]) > .004) busy = true; }
    for (let k = 0; k < 3; k++) { const j = i * 3 + k; shade[j] += (c[k] - shade[j]) * (calm ? 1 : Math.min(1, dt * 7)); data[i * 4 + k] = shade[j]; }
    data[i * 4 + 3] = Math.max(.12, now[i]);
  }
  look();
  gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, N, N, 0, gl.RGBA, gl.FLOAT, data);
  gl.uniform3fv(u.E, view.e); gl.uniform3fv(u.R, view.r); gl.uniform3fv(u.U, view.up); gl.uniform3fv(u.F, view.f); gl.uniform4f(u.S, view.sx, view.sy, view.ox, view.oy);
  gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, CELLS + 1);
  // Nothing moving means nothing drawn: the loop stops until something changes.
  running = busy && !document.hidden && onScreen;
  if (running) requestAnimationFrame(frame);
}
let onScreen = true, sharp = 1.5, slow = 0;
function wake() { if (gl && program && !running && !document.hidden && onScreen) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
function resize() { const d = Math.min(devicePixelRatio, sharp), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d); if (w && h && (w !== canvas.width || h !== canvas.height)) { canvas.width = w; canvas.height = h; wake(); } }
const splash = (x, z) => { if (!calm) { ripples.push({ x, z, t: 0 }); wake(); } };
const show = (name) => { if (name !== scene || name === "word") { scene = name; faceFront(); wake(); } };
const faceFront = () => { push = 0; if (calm) turn = [0, 0]; else { turn[0] = Math.atan2(Math.sin(turn[0]), Math.cos(turn[0])); going = Boolean(turn[0] || turn[1]); } };

// The page makes room for the board at once, but the words are painted before the graphics start up.
sequencer();
if (canvas && window.WebGL2RenderingContext) { document.documentElement.classList.add("has-board"); requestAnimationFrame(() => setTimeout(start)); }
function start() {
  gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl || !setup()) { program = null; document.documentElement.classList.remove("has-board"); return; }
  new ResizeObserver(resize).observe(canvas); resize(); wake();
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener("visibilitychange", () => { if (document.hidden && playing) toggleBeat(); wake(); });
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); program = null; running = false; });
  canvas.addEventListener("webglcontextrestored", () => { setup(); wake(); });
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || grip) return;
    if (!calm) aim = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1];
    const cell = e.target === canvas && view ? cellAt(e) : null; if (String(cell) !== String(hover)) hover = cell;
    canvas.style.cursor = cell ? "pointer" : canvas.closest("a") ? "" : "grab"; wake();
  }, { passive: true });
  // Drag sideways to turn the board. On touch screens an up or down swipe still scrolls the page.
  let dragged = false;
  if (!canvas.closest("a")) {
    canvas.addEventListener("pointerdown", (e) => { if (e.button) return; dragged = false; grip = { x: e.clientX, y: e.clientY, at: e.timeStamp }; going = false; push = 0; });
    canvas.addEventListener("pointermove", (e) => {
      if (!grip) return;
      const dx = e.clientX - grip.x, dy = e.clientY - grip.y;
      if (!dragged) { if (Math.hypot(dx, dy) < 7) return; dragged = true; hover = null; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing"; }
      const time = Math.max(8, e.timeStamp - grip.at) / 1000;
      turn = [turn[0] + dx * .009, e.pointerType === "mouse" ? Math.max(-.45, Math.min(.4, turn[1] + dy * .005)) : turn[1]];
      push = calm ? 0 : Math.max(-7, Math.min(7, dx * .009 / time)); grip = { x: e.clientX, y: e.clientY, at: e.timeStamp }; wake();
    });
    ["pointerup", "pointercancel"].forEach((type) => canvas.addEventListener(type, (e) => { if (grip && e.timeStamp - grip.at > 90) push = 0; grip = null; canvas.style.cursor = ""; wake(); }));
  }
  canvas.addEventListener("click", (e) => {
    if (dragged || canvas.closest("a")) return;
    const cell = cellAt(e); if (!cell) return;
    wakeAudio();
    const [x, z] = cell, row = Math.floor((z - 1) / 6), k = Math.floor(x / 3);
    if (scene === "beat" && row >= 0 && row < 4) { beat[row][k] ^= 1; if (beat[row][k]) voices[row](audio.currentTime); sequencer(); }
    else { note(SCALE[k], audio.currentTime); splash(x, z); }
  });
}

/* ---------- page ---------- */
const sections = [...document.querySelectorAll("section[data-scene]")];
if (sections.length) {
  const watch = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { show(e.target.dataset.scene); if (e.target.dataset.scene !== "beat" && playing) toggleBeat(); } }), { rootMargin: small.matches ? "-56% 0px -43% 0px" : "-50% 0px -49% 0px" });
  sections.forEach((s) => watch.observe(s));
}
document.querySelectorAll("[data-beat]").forEach((b) => b.addEventListener("click", toggleBeat));
// A mouse plays on the way down, like a real key. Touch waits for the tap: iPhones allow sound only then, and a scroll must not play.
const piano = document.querySelector(".piano"), notes = {};
document.querySelectorAll("[data-note]").forEach((b, i) => {
  const hit = () => { wakeAudio(); note(i, audio.currentTime); splash(Math.round(i * 1.75) + 1, 21); };
  notes[b.dataset.note] = { b, hit };
  let played = false;
  b.addEventListener("pointerdown", (e) => { played = e.pointerType === "mouse"; if (played) hit(); });
  b.addEventListener("click", () => { if (!played) hit(); played = false; });
});
// On a computer the letter keys play it too, while the piano is on screen and nobody is typing in a field.
if (piano) {
  addEventListener("keydown", (e) => {
    const key = notes[e.key.toUpperCase()];
    if (!key || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input,textarea,select,dialog")) return;
    const box = piano.getBoundingClientRect(); if (box.bottom < 0 || box.top > innerHeight) return;
    key.hit(); key.b.classList.add("down");
  });
  const lift = (key) => key && key.b.classList.remove("down");
  addEventListener("keyup", (e) => lift(notes[e.key.toUpperCase()]));
  addEventListener("blur", () => Object.values(notes).forEach(lift));
}
document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; } catch { b.textContent = b.dataset.copy; } }));
document.querySelectorAll("[data-say]").forEach((form) => {
  const field = form.querySelector("input"), hint = form.querySelector("output"), first = form.closest("section");
  const say = () => {
    const typed = field.value.trim(), word = typed && spell(typed);
    if (word) scenes.word = word;
    first.dataset.scene = word ? "word" : "wave";
    hint.textContent = typed && !word ? "The board knows A to Z and numbers." : "";
    show(first.dataset.scene);
  };
  field.addEventListener("input", say);
  form.addEventListener("submit", (e) => { e.preventDefault(); say(); field.blur(); });
});
document.querySelectorAll("[data-share]").forEach((b) => b.addEventListener("click", async () => {
  const url = `${location.origin}/engineering?beat=${beat.map((row) => parseInt(row.join(""), 2).toString(16).padStart(2, "0")).join("")}#music`;
  if (navigator.share && matchMedia("(hover: none)").matches) { navigator.share({ title: "A beat I made on Edwin Aby’s board", url }).catch(() => {}); return; }
  try { await navigator.clipboard.writeText(url); b.textContent = "Link copied"; } catch { b.textContent = url; }
  setTimeout(() => { b.textContent = "Share my beat"; }, 2600);
}));
const stage = document.querySelector("dialog");
if (stage) {
  document.querySelectorAll("[data-game]").forEach((a) => a.addEventListener("click", (e) => { if (!matchMedia("(hover: hover)").matches || e.ctrlKey || e.metaKey) return; e.preventDefault(); stage.querySelector("div").innerHTML = `<iframe src="${a.href}" title="T-Rex Runner" allow="autoplay; fullscreen"></iframe>`; stage.showModal(); stage.querySelector("iframe").focus(); }));
  stage.addEventListener("close", () => { stage.querySelector("div").innerHTML = ""; });
}
// How much was really downloaded for this page, asked of the browser itself.
addEventListener("load", () => setTimeout(() => {
  const total = [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")].reduce((sum, r) => sum + (r.transferSize || 0), 0);
  if (total) document.querySelectorAll("[data-weight]").forEach((p) => { p.querySelector("b").textContent = `${Math.round(total / 1024)} KB`; p.hidden = false; });
}, 1200));
})();
