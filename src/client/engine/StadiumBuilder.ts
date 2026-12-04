import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  CREASE_HALF_WIDTH,
  HALF_STUMP_WIDTH,
  PITCH_LENGTH,
  POPPING_CREASE_DIST,
  STUMP_HEIGHT,
  STUMP_RADIUS,
  WIDE_OFF_OFFSET,
} from '@shared/constants';
import { Conditions, MatchFormat, PitchType, Vec3 } from '@shared/types';

/** Ground centre (pitch midpoint). The oval is built around it. */
const GC_Z = PITCH_LENGTH / 2;
const OVAL_Z = 1.12; // the bowl is slightly longer along the pitch axis
const PITCH_W = 3.05;
const PITCH_Z0 = -2.3;
const PITCH_Z1 = PITCH_LENGTH + 2.3;

// Deterministic pseudo-random for decoration (keeps visuals stable between loads)
function mulberry(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTex(c: HTMLCanvasElement, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// ---------------------------------------------------------------------------
// Textures
// ---------------------------------------------------------------------------
function createNoiseTexture(): THREE.CanvasTexture {
  const S = 256;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(S, S);
  const rnd = mulberry(7);
  // value noise at a few octaves, tileable by wrapping lattice
  const octave = (cells: number) => {
    const lat = new Float32Array(cells * cells);
    for (let i = 0; i < lat.length; i++) lat[i] = rnd();
    return (x: number, y: number) => {
      const fx = (x / S) * cells;
      const fy = (y / S) * cells;
      const x0 = Math.floor(fx);
      const y0 = Math.floor(fy);
      const tx = fx - x0;
      const ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx);
      const sy = ty * ty * (3 - 2 * ty);
      const g = (ix: number, iy: number) => lat[((iy % cells) + cells) % cells * cells + (((ix % cells) + cells) % cells)];
      const a = g(x0, y0) + (g(x0 + 1, y0) - g(x0, y0)) * sx;
      const b = g(x0, y0 + 1) + (g(x0 + 1, y0 + 1) - g(x0, y0 + 1)) * sx;
      return a + (b - a) * sy;
    };
  };
  const o1 = octave(8);
  const o2 = octave(32);
  const o3 = octave(128);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const n1 = o1(x, y);
      const n2 = o2(x, y);
      const n3 = o3(x, y);
      const i = (y * S + x) * 4;
      img.data[i] = Math.round((n3 * 0.55 + n2 * 0.3 + rnd() * 0.15) * 255);
      img.data[i + 1] = Math.round((n1 * 0.7 + n2 * 0.3) * 255);
      img.data[i + 2] = Math.round(n2 * 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = canvasTex(c, false);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

function createPitchTexture(pitch: PitchType): THREE.CanvasTexture {
  const W = 512;
  const H = 2048;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  const rnd = mulberry(pitch.length * 977 + 13);
  const L = PITCH_Z1 - PITCH_Z0;
  const zy = (z: number) => ((z - PITCH_Z0) / L) * H; // world z -> canvas y
  const xx = (x: number) => ((x + PITCH_W / 2) / PITCH_W) * W; // world x -> canvas x
  const pxPerM = W / PITCH_W;

  const base: Record<PitchType, string> = {
    green: '#8a9a5c',
    dusty: '#cdb07c',
    bouncy: '#d7c79a',
    flat: '#bfa373',
  };
  ctx.fillStyle = base[pitch];
  ctx.fillRect(0, 0, W, H);

  // Large tonal variation
  for (let i = 0; i < 60; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const r = 40 + rnd() * 140;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rnd() < 0.5;
    g.addColorStop(0, dark ? 'rgba(90,70,40,0.10)' : 'rgba(255,245,215,0.10)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine grain
  const specks = pitch === 'dusty' ? 26000 : 18000;
  for (let i = 0; i < specks; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const d = rnd();
    ctx.fillStyle = d < 0.5 ? `rgba(80,60,35,${0.08 + rnd() * 0.12})` : `rgba(255,248,225,${0.06 + rnd() * 0.1})`;
    ctx.fillRect(x, y, 1 + rnd() * 1.5, 1 + rnd() * 2.5);
  }

  // Grass cover
  const grassAmt = pitch === 'green' ? 26000 : pitch === 'bouncy' ? 8500 : pitch === 'flat' ? 1500 : 900;
  for (let i = 0; i < grassAmt; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const g = 90 + Math.floor(rnd() * 70);
    ctx.strokeStyle = `rgba(${50 + Math.floor(rnd() * 40)},${g},${30 + Math.floor(rnd() * 25)},${pitch === 'green' ? 0.55 : 0.35})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 2, y + 3 + rnd() * 6);
    ctx.stroke();
  }

  // Cracks
  const cracks = pitch === 'dusty' ? 140 : pitch === 'flat' ? 12 : pitch === 'bouncy' ? 10 : 6;
  ctx.lineCap = 'round';
  for (let i = 0; i < cracks; i++) {
    let x = rnd() * W;
    let y = rnd() * H;
    ctx.strokeStyle = `rgba(70,50,30,${pitch === 'dusty' ? 0.5 : 0.3})`;
    ctx.lineWidth = pitch === 'dusty' ? 1.6 : 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const segs = 4 + Math.floor(rnd() * 8);
    for (let s = 0; s < segs; s++) {
      x += (rnd() - 0.5) * 26;
      y += (rnd() - 0.5) * 40;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Bouncy: subtle rolled sheen
  if (pitch === 'bouncy') {
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, 'rgba(255,252,240,0.16)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  // Wear: footholds at both ends, good-length scuffs, rough outside off for spinners
  const wear = (x: number, z: number, rx: number, rz: number, a: number) => {
    const g = ctx.createRadialGradient(xx(x), zy(z), 0, xx(x), zy(z), Math.max(rx, rz) * pxPerM);
    g.addColorStop(0, `rgba(110,82,48,${a})`);
    g.addColorStop(1, 'rgba(110,82,48,0)');
    ctx.save();
    ctx.translate(xx(x), zy(z));
    ctx.scale(rx / Math.max(rx, rz), (rz / Math.max(rx, rz)) * (H / L / pxPerM));
    ctx.translate(-xx(x), -zy(z));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(xx(x), zy(z), Math.max(rx, rz) * pxPerM, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  const roughA = pitch === 'dusty' ? 0.55 : 0.28;
  for (const end of [0, PITCH_LENGTH]) {
    const dir = end === 0 ? 1 : -1;
    // batsman guard / crease scuffing
    wear(0.05, end + dir * 1.2, 0.35, 0.35, 0.3);
    // bowlers' footmarks just behind the popping crease either side
    wear(-0.55, end + dir * 1.0, 0.35, 0.6, roughA);
    wear(0.55, end + dir * 1.0, 0.35, 0.6, roughA);
    // rough outside the line, a few metres down
    wear(-0.85, end + dir * 2.6, 0.32, 1.2, roughA * 0.8);
    wear(0.85, end + dir * 2.6, 0.32, 1.2, roughA * 0.8);
  }
  // good-length area, slightly scuffed
  wear(0, 4.5, 0.6, 2.2, 0.12);
  wear(0, PITCH_LENGTH - 4.5, 0.6, 2.2, 0.12);
  // ball marks
  for (let i = 0; i < 26; i++) {
    const z = 2.5 + rnd() * 5;
    const x = (rnd() - 0.5) * 0.9;
    ctx.fillStyle = 'rgba(80,58,34,0.35)';
    ctx.beginPath();
    ctx.ellipse(xx(x), zy(z), 3, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Edges: soft fade into grass
  const edge = ctx.createLinearGradient(0, 0, 14, 0);
  edge.addColorStop(0, 'rgba(90,120,60,0.55)');
  edge.addColorStop(1, 'rgba(90,120,60,0)');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, 14, H);
  ctx.save();
  ctx.translate(W, 0);
  ctx.scale(-1, 1);
  ctx.fillRect(0, 0, 14, H);
  ctx.restore();

  // Crease markings (painted, crisp)
  ctx.fillStyle = 'rgba(250,250,246,0.95)';
  const lineW = 0.05;
  const hLine = (x0: number, x1: number, z: number) => {
    const y = zy(z);
    const h = Math.max(3, lineW * (H / L));
    ctx.fillRect(xx(x0), y - h / 2, xx(x1) - xx(x0), h);
  };
  const vLine = (x: number, z0: number, z1: number) => {
    const w = Math.max(3, lineW * pxPerM);
    const ya = zy(Math.min(z0, z1));
    const yb = zy(Math.max(z0, z1));
    ctx.fillRect(xx(x) - w / 2, ya, w, yb - ya);
  };
  for (const end of [0, PITCH_LENGTH]) {
    const dir = end === 0 ? 1 : -1;
    hLine(-CREASE_HALF_WIDTH, CREASE_HALF_WIDTH, end); // bowling crease
    hLine(-PITCH_W / 2, PITCH_W / 2, end + dir * POPPING_CREASE_DIST); // popping crease
    vLine(-CREASE_HALF_WIDTH, end + dir * POPPING_CREASE_DIST, end - dir * 1.22);
    vLine(CREASE_HALF_WIDTH, end + dir * POPPING_CREASE_DIST, end - dir * 1.22);
  }
  // Striker's end wide guidelines
  vLine(-WIDE_OFF_OFFSET, POPPING_CREASE_DIST, -1.22);
  vLine(WIDE_OFF_OFFSET, POPPING_CREASE_DIST, -1.22);
  return canvasTex(c);
}

function createSkyTexture(cond: Conditions): THREE.CanvasTexture {
  const W = 1024;
  const H = 256;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, W, H);
  const rnd = mulberry(cond === 'overcast' ? 99 : 42);
  if (cond === 'night') {
    for (let i = 0; i < 500; i++) {
      const a = rnd() * 0.8 + 0.1;
      ctx.fillStyle = `rgba(255,255,255,${a * 0.7})`;
      ctx.fillRect(rnd() * W, rnd() * H * 0.75, 1, 1);
    }
    return canvasTex(c);
  }
  const blobs = cond === 'overcast' ? 900 : 260;
  for (let i = 0; i < blobs; i++) {
    const x = rnd() * W;
    const yNorm = Math.pow(rnd(), 0.8);
    const y = 20 + yNorm * (H * 0.82);
    const r = (cond === 'overcast' ? 26 : 14) + rnd() * (cond === 'overcast' ? 60 : 34) * (0.4 + yNorm);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const shade = cond === 'overcast' ? 150 + Math.floor(rnd() * 60) : 235 + Math.floor(rnd() * 20);
    const alpha = cond === 'overcast' ? 0.22 : 0.18 + rnd() * 0.12;
    g.addColorStop(0, `rgba(${shade},${shade},${shade + 4},${alpha})`);
    g.addColorStop(1, `rgba(${shade},${shade},${shade},0)`);
    ctx.fillStyle = g;
    // clusters for cumulus feel
    if (cond === 'day' && rnd() < 0.7 && i % 6 !== 0) continue;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    if (cond === 'day') {
      for (let k = 0; k < 7; k++) {
        const ox = x + (rnd() - 0.5) * r * 2.4;
        const oy = y + (rnd() - 0.6) * r * 0.6;
        const rr = r * (0.5 + rnd() * 0.6);
        const g2 = ctx.createRadialGradient(ox, oy, 0, ox, oy, rr);
        g2.addColorStop(0, `rgba(255,255,255,${0.35 + rnd() * 0.2})`);
        g2.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g2;
        ctx.fillRect(ox - rr, oy - rr, rr * 2, rr * 2);
      }
    }
  }
  const t = canvasTex(c);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

const BRANDS = [
  { name: 'HOWZAT ARENA', bg: '#1d1d2b', fg: '#fbbf24', accent: '#f472b6' },
  { name: 'ORBITAL', bg: '#101820', fg: '#5eead4', accent: '#5eead4' },
  { name: 'SCANT', bg: '#0f3d7a', fg: '#ffffff', accent: '#ffcc33' },
  { name: 'HOWZAT ARENA', bg: '#7c2d12', fg: '#fde68a', accent: '#fde68a' },
  { name: 'ORBITAL', bg: '#0b6e4f', fg: '#ffffff', accent: '#a7f3d0' },
  { name: 'SCANT', bg: '#c8102e', fg: '#fff6e0', accent: '#ffd166' },
  { name: 'HOWZAT ARENA', bg: '#1b4f9c', fg: '#e0f2fe', accent: '#7dd3fc' },
  { name: 'ORBITAL', bg: '#1d1d2b', fg: '#5eead4', accent: '#fbbf24' },
];

function createAdAtlas(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const w = c.width / BRANDS.length;
  BRANDS.forEach((b, i) => {
    const x = i * w;
    const g = ctx.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, b.bg);
    g.addColorStop(1, shadeHex(b.bg, 0.75));
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, w, 64);
    ctx.fillStyle = b.accent;
    ctx.fillRect(x + 8, 10, 8, 44);
    ctx.fillStyle = b.fg;
    ctx.font = 'bold 34px "Arial Black", Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText(b.name, x + w / 2 + 6, 34, w - 36);
  });
  return canvasTex(c);
}

function shadeHex(hex: string, f: number): string {
  const col = new THREE.Color(hex).multiplyScalar(f);
  return `#${col.getHexString()}`;
}

function createSeatTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#3a4250';
  ctx.fillRect(0, 0, 64, 64);
  for (let r = 0; r < 4; r++) {
    const y = r * 16;
    ctx.fillStyle = '#2a303b';
    ctx.fillRect(0, y, 64, 5); // step riser shadow
    ctx.fillStyle = r % 2 === 0 ? '#5b6b85' : '#56657d';
    for (let s = 0; s < 8; s++) ctx.fillRect(s * 8 + 1, y + 6, 6, 8);
  }
  const t = canvasTex(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

function createCrowdAtlas(): THREE.CanvasTexture {
  // 8 figures x 2 rows (row 0: seated/idle, row 1: standing, arms raised)
  const FW = 64;
  const FH = 128;
  const c = document.createElement('canvas');
  c.width = FW * 8;
  c.height = FH * 2;
  const ctx = c.getContext('2d')!;
  const shirts = ['#e11d48', '#2563eb', '#f8fafc', '#facc15', '#16a34a', '#f97316', '#7c3aed', '#0ea5e9'];
  const skins = ['#f0c6a0', '#c98e63', '#8d5a38', '#e0ac80', '#5f3b24', '#b97c52', '#f3d2b0', '#7a4a2e'];
  const hairs = ['#1b1512', '#3b2a1e', '#0f0d0c', '#6b4a2b', '#1b1512', '#d6b370', '#2b1d14', '#111'];
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 8; i++) {
      const x0 = i * FW;
      const y0 = row * FH;
      const cx = x0 + FW / 2;
      const raised = row === 1;
      const top = y0 + (raised ? 22 : 36);
      ctx.fillStyle = shirts[i];
      // torso
      ctx.beginPath();
      ctx.moveTo(cx - 17, top + 30);
      ctx.quadraticCurveTo(cx - 19, top + 70, cx - 15, top + 92);
      ctx.lineTo(cx + 15, top + 92);
      ctx.quadraticCurveTo(cx + 19, top + 70, cx + 17, top + 30);
      ctx.quadraticCurveTo(cx, top + 22, cx - 17, top + 30);
      ctx.fill();
      // arms
      ctx.strokeStyle = shirts[i];
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (raised) {
        ctx.moveTo(cx - 14, top + 34);
        ctx.lineTo(cx - 24, top + 6);
        ctx.lineTo(cx - 22, top - 14);
        ctx.moveTo(cx + 14, top + 34);
        ctx.lineTo(cx + 24, top + 6);
        ctx.lineTo(cx + 22, top - 14);
      } else {
        ctx.moveTo(cx - 15, top + 34);
        ctx.lineTo(cx - 19, top + 62);
        ctx.lineTo(cx - 10, top + 74);
        ctx.moveTo(cx + 15, top + 34);
        ctx.lineTo(cx + 19, top + 62);
        ctx.lineTo(cx + 10, top + 74);
      }
      ctx.stroke();
      // hands
      ctx.fillStyle = skins[i];
      ctx.beginPath();
      if (raised) {
        ctx.arc(cx - 22, top - 17, 5, 0, Math.PI * 2);
        ctx.arc(cx + 22, top - 17, 5, 0, Math.PI * 2);
      } else {
        ctx.arc(cx - 9, top + 75, 4.5, 0, Math.PI * 2);
        ctx.arc(cx + 9, top + 75, 4.5, 0, Math.PI * 2);
      }
      ctx.fill();
      // neck + head
      ctx.fillRect(cx - 4, top + 18, 8, 10);
      ctx.beginPath();
      ctx.ellipse(cx, top + 8, 11, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      // hair / caps / flags
      ctx.fillStyle = hairs[i];
      ctx.beginPath();
      ctx.ellipse(cx, top + 1, 11.5, 7.5, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      if (i === 2 || i === 6) {
        ctx.fillStyle = i === 2 ? '#1d4ed8' : '#dc2626';
        ctx.fillRect(cx - 12, top - 6, 24, 6);
        ctx.fillRect(cx - 2, top - 2, 16, 4);
      }
      if (raised && (i === 1 || i === 5)) {
        // flag
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(cx + 21, y0 + 2, 2, 22);
        ctx.fillStyle = i === 1 ? '#f59e0b' : '#10b981';
        ctx.fillRect(cx + 23, y0 + 2, 18, 12);
      }
      // legs (only standing row)
      if (raised) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 13, top + 90, 11, 16);
        ctx.fillRect(cx + 2, top + 90, 11, 16);
      }
    }
  }
  const t = canvasTex(c);
  t.generateMipmaps = true;
  return t;
}

// ---------------------------------------------------------------------------
// Crowd shader (one draw call, animated entirely on the GPU)
// ---------------------------------------------------------------------------
const CROWD_VERT = /* glsl */ `
#include <common>
#include <fog_pars_vertex>
attribute float aVariant;
attribute float aPhase;
attribute float aAngle;
uniform float uTime;
uniform float uSurge;
uniform float uWaveAngle;
uniform float uWaveOn;
varying vec2 vUv;
varying float vShade;
void main() {
  vec3 p = position;
  float idle = sin(uTime * 1.7 + aPhase * 6.283) * 0.02;
  float d = abs(mod(aAngle - uWaveAngle + 3.14159, 6.28318) - 3.14159);
  float wave = uWaveOn * (1.0 - smoothstep(0.0, 0.28, d));
  float surge = uSurge * (0.22 + 0.16 * abs(sin(uTime * 7.0 + aPhase * 12.0)));
  float raise = max(wave, step(0.45, fract(aPhase * 7.13)) * uSurge);
  p.y += idle + surge + wave * 0.42;
  float row = raise > 0.4 ? 1.0 : 0.0;
  vUv = vec2((uv.x + aVariant) / 8.0, (uv.y + (1.0 - row)) / 2.0);
  vShade = 0.82 + 0.3 * fract(aPhase * 3.7);
  #ifdef USE_INSTANCING_COLOR
    vShade *= instanceColor.r;
  #endif
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`;
const CROWD_FRAG = /* glsl */ `
#include <common>
#include <fog_pars_fragment>
uniform sampler2D uMap;
uniform float uLight;
uniform float uDesat;
varying vec2 vUv;
varying float vShade;
void main() {
  vec4 c = texture2D(uMap, vUv);
  if (c.a < 0.5) discard;
  vec3 col = c.rgb * uLight * vShade;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(l), uDesat);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;

// ---------------------------------------------------------------------------
export class StadiumBuilder {
  private scene: THREE.Scene;
  private pitchMesh!: THREE.Mesh;
  private outfieldMat!: THREE.MeshStandardMaterial;
  private scoreGroup!: THREE.Group;
  private sightscreenMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.9 });
  private hemiLight!: THREE.HemisphereLight;
  private sunLight!: THREE.DirectionalLight;
  private fillLight!: THREE.DirectionalLight;
  private skyMat!: THREE.ShaderMaterial;
  private cloudMat!: THREE.MeshBasicMaterial;
  private floodHeadMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.4, emissive: 0x000000 });
  private floodGlows: THREE.Sprite[] = [];
  private noiseTex = createNoiseTexture();
  private skyTextures: Partial<Record<Conditions, THREE.CanvasTexture>> = {};
  private appliedPitch: PitchType | null = null;
  private appliedConditions: Conditions | null = null;

  private crowdMesh: THREE.InstancedMesh | null = null;
  private crowdMat: THREE.ShaderMaterial;
  private seatSlots: { x: number; y: number; z: number; ang: number }[] = [];
  private crowdSurgeUntil = 0;
  private crowdSurgeStart = 0;
  private waveStart = -1e9;
  private nextWaveAt = 25000;

  private scoreCanvas = document.createElement('canvas');
  private scoreTex: THREE.CanvasTexture;
  private lastScoreText = '';

  // Striker's stumps (can be dislodged in the replay)
  private strikerStumps: THREE.Group[] = [];
  private strikerBails: { mesh: THREE.Mesh; home: THREE.Vector3; vel: THREE.Vector3; spin: THREE.Vector3; flying: boolean }[] = [];
  private stumpTilt = [0, 0, 0];
  private stumpTiltTarget = [0, 0, 0];
  private stumpLean = [0, 0, 0];

  // Dust puff
  private dustGroup = new THREE.Group();
  private dustSprites: THREE.Sprite[] = [];
  private dustMat: THREE.SpriteMaterial;
  private dustTime = -1;
  private pitchMark: THREE.Mesh;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.crowdMat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uMap: { value: createCrowdAtlas() },
          uTime: { value: 0 },
          uSurge: { value: 0 },
          uWaveAngle: { value: 0 },
          uWaveOn: { value: 0 },
          uLight: { value: 1 },
          uDesat: { value: 0.35 },
        },
      ]),
      vertexShader: CROWD_VERT,
      fragmentShader: CROWD_FRAG,
      fog: true,
    });
    this.scoreCanvas.width = 512;
    this.scoreCanvas.height = 256;
    this.scoreTex = canvasTex(this.scoreCanvas);

    const dustTex = (() => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d')!;
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,0.9)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
      return canvasTex(c);
    })();
    this.dustMat = new THREE.SpriteMaterial({ map: dustTex, color: 0xd9c49a, transparent: true, depthWrite: false });

    const markMat = new THREE.MeshBasicMaterial({ color: 0x5a4126, transparent: true, opacity: 0.45, depthWrite: false });
    this.pitchMark = new THREE.Mesh(new THREE.CircleGeometry(0.05, 14), markMat);
    this.pitchMark.rotation.x = -Math.PI / 2;
    this.pitchMark.scale.set(1, 1.6, 1);
    this.pitchMark.visible = false;
    this.scene.add(this.pitchMark);

    this.buildSky();
    this.buildLights();
    this.buildGround();
    this.buildStumps();
    this.buildStands();
    this.buildBoundary();
    this.buildFloodlights();
    this.buildScreens();
    this.buildDustPuff();
    this.updateScoreboard('1.0', 0, null);
  }

  // -------------------------------------------------------------------------
  private buildSky(): void {
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: {
        uTop: { value: new THREE.Color(0x3f86d1) },
        uHorizon: { value: new THREE.Color(0xcfe6f5) },
        uSunDir: { value: new THREE.Vector3(0.4, 0.6, 0.5).normalize() },
        uSunColor: { value: new THREE.Color(0xfff1d0) },
        uSunAmt: { value: 1 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_Position = p.xyww;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uSunAmt;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uTop, pow(h, 0.55));
          float s = max(dot(normalize(vDir), uSunDir), 0.0);
          col += uSunColor * (pow(s, 600.0) * 4.0 + pow(s, 12.0) * 0.25) * uSunAmt;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), this.skyMat);
    sky.position.set(0, 0, GC_Z);
    sky.renderOrder = -10;
    sky.frustumCulled = false;
    this.scene.add(sky);

    // cloud layer: a cylinder band textured with soft cloud sprites
    this.cloudMat = new THREE.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      side: THREE.BackSide,
    });
    const clouds = new THREE.Mesh(new THREE.CylinderGeometry(420, 420, 230, 48, 1, true), this.cloudMat);
    clouds.position.set(0, 120, GC_Z);
    clouds.renderOrder = -9;
    clouds.frustumCulled = false;
    this.scene.add(clouds);
  }

  private buildLights(): void {
    this.hemiLight = new THREE.HemisphereLight(0xdcecff, 0x4a6b3a, 1.1);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff2dc, 2.6);
    this.sunLight.position.set(26, 42, GC_Z + 24);
    this.sunLight.target.position.set(0, 0, 6);
    this.scene.add(this.sunLight.target);
    this.sunLight.shadow.mapSize.set(2048, 2048);
    const cam = this.sunLight.shadow.camera;
    cam.near = 10;
    cam.far = 120;
    cam.left = -21;
    cam.right = 21;
    cam.top = 26;
    cam.bottom = -26;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.025;
    this.sunLight.shadow.radius = 3;
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight(0xe8f0ff, 0);
    this.fillLight.position.set(-30, 40, GC_Z - 30);
    this.fillLight.target.position.set(0, 0, 6);
    this.scene.add(this.fillLight.target);
    this.fillLight.shadow.mapSize.set(1024, 1024);
    const fc = this.fillLight.shadow.camera;
    fc.near = 10;
    fc.far = 120;
    fc.left = -18;
    fc.right = 18;
    fc.top = 22;
    fc.bottom = -22;
    this.fillLight.shadow.bias = -0.0005;
    this.fillLight.shadow.normalBias = 0.03;
    this.scene.add(this.fillLight);
  }

  public setShadowMapSize(size: number): void {
    if (this.sunLight.shadow.mapSize.x === size) return;
    this.sunLight.shadow.mapSize.set(size, size);
    this.sunLight.shadow.map?.dispose();
    this.sunLight.shadow.map = null;
  }

  private buildGround(): void {
    this.outfieldMat = new THREE.MeshStandardMaterial({ color: 0x3d8a3a, roughness: 0.92, metalness: 0 });
    const noise = this.noiseTex;
    this.outfieldMat.onBeforeCompile = (shader) => {
      shader.uniforms.uNoise = { value: noise };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vGPos;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vGPos;\nuniform sampler2D uNoise;')
        .replace(
          '#include <map_fragment>',
          /* glsl */ `
          vec2 gp = vGPos.xz;
          float stripe = smoothstep(0.42, 0.5, fract(gp.x / 8.0)) - smoothstep(0.92, 1.0, fract(gp.x / 8.0));
          float cross = smoothstep(0.45, 0.5, fract((gp.y - ${GC_Z.toFixed(2)}) / 16.0)) * 0.25;
          vec3 n1 = texture2D(uNoise, gp * 0.31).rgb;
          vec3 n2 = texture2D(uNoise, gp * 0.021).rgb;
          float shade = mix(0.86, 1.08, clamp(stripe + cross * 0.2, 0.0, 1.0));
          shade *= 0.86 + 0.28 * n1.r;
          shade *= 0.9 + 0.2 * n2.g;
          diffuseColor.rgb *= shade;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.0, 0.82), (n2.b - 0.45) * 0.35);
          // the square: slightly drier, closer-mown grass around the pitch
          float sq = (1.0 - smoothstep(9.0, 12.0, abs(gp.x))) * (1.0 - smoothstep(12.0, 15.0, abs(gp.y - ${GC_Z.toFixed(2)})));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.04, 0.86), sq * 0.45);
          `
        );
    };
    const outfield = new THREE.Mesh(new THREE.CircleGeometry(80, 72), this.outfieldMat);
    outfield.rotation.x = -Math.PI / 2;
    outfield.scale.set(1, OVAL_Z, 1);
    outfield.position.set(0, 0, GC_Z);
    outfield.receiveShadow = true;
    this.scene.add(outfield);

    // Pitch strip
    const pitchMat = new THREE.MeshStandardMaterial({
      roughness: 0.92,
      metalness: 0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    this.pitchMesh = new THREE.Mesh(new THREE.PlaneGeometry(PITCH_W, PITCH_Z1 - PITCH_Z0), pitchMat);
    this.pitchMesh.rotation.x = -Math.PI / 2;
    this.pitchMesh.position.set(0, 0.008, (PITCH_Z0 + PITCH_Z1) / 2);
    this.pitchMesh.receiveShadow = true;
    this.scene.add(this.pitchMesh);

    // Popping crease extensions beyond the strip (one merged mesh)
    const parts: THREE.BufferGeometry[] = [];
    const ext = 3.66 / 2 - PITCH_W / 2;
    for (const end of [0, PITCH_LENGTH]) {
      const dir = end === 0 ? 1 : -1;
      for (const sx of [-1, 1]) {
        const g = new THREE.PlaneGeometry(ext, 0.05);
        g.rotateX(-Math.PI / 2);
        g.translate(sx * (PITCH_W / 2 + ext / 2), 0.012, end + dir * POPPING_CREASE_DIST);
        parts.push(g);
      }
    }
    const lines = new THREE.Mesh(
      mergeGeometries(parts)!,
      new THREE.MeshBasicMaterial({
        color: 0xf5f5f0,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      })
    );
    this.scene.add(lines);

    // 30-yard circle markers (instanced discs)
    const discGeo = new THREE.CircleGeometry(0.18, 10);
    discGeo.rotateX(-Math.PI / 2);
    const count = 72;
    const discs = new THREE.InstancedMesh(discGeo, new THREE.MeshBasicMaterial({ color: 0xf2f2ee }), count);
    const m = new THREE.Matrix4();
    let k = 0;
    const R = 27.4;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      // two semicircles around each wicket joined by straight lines (approximated as stadium shape)
      const x = Math.cos(a) * R;
      let z = Math.sin(a) * R;
      z += z > 0 ? PITCH_LENGTH : 0;
      m.makeTranslation(x, 0.012, z);
      discs.setMatrixAt(k++, m);
    }
    discs.instanceMatrix.needsUpdate = true;
    this.scene.add(discs);
  }

  private buildStumps(): void {
    const stumpGeo = new THREE.CylinderGeometry(STUMP_RADIUS, STUMP_RADIUS, STUMP_HEIGHT, 12);
    const stumpMat = new THREE.MeshStandardMaterial({ color: 0xf1e2bd, roughness: 0.45 });
    const bailGeo = new THREE.CapsuleGeometry(0.0105, HALF_STUMP_WIDTH - 0.03, 2, 8);
    bailGeo.rotateZ(Math.PI / 2);
    const bailMat = new THREE.MeshStandardMaterial({ color: 0xd8b267, roughness: 0.45 });
    for (const endZ of [0, PITCH_LENGTH]) {
      for (const x of [-HALF_STUMP_WIDTH + STUMP_RADIUS, 0, HALF_STUMP_WIDTH - STUMP_RADIUS]) {
        // pivot at the base so a struck stump can be knocked back
        const pivot = new THREE.Group();
        pivot.position.set(x, 0, endZ);
        const stump = new THREE.Mesh(stumpGeo, stumpMat);
        stump.position.y = STUMP_HEIGHT / 2;
        stump.castShadow = true;
        pivot.add(stump);
        this.scene.add(pivot);
        if (endZ === 0) this.strikerStumps.push(pivot);
      }
      for (const bx of [-HALF_STUMP_WIDTH / 2, HALF_STUMP_WIDTH / 2]) {
        const bail = new THREE.Mesh(bailGeo, bailMat);
        bail.position.set(bx, STUMP_HEIGHT + 0.012, endZ);
        bail.castShadow = true;
        this.scene.add(bail);
        if (endZ === 0) this.strikerBails.push({ mesh: bail, home: bail.position.clone(), vel: new THREE.Vector3(), spin: new THREE.Vector3(), flying: false });
      }
    }
  }

  /** Point on the oval at angle a (0 = +z behind bowler's end) and radius r. */
  private oval(a: number, r: number, out: THREE.Vector3, y = 0): THREE.Vector3 {
    return out.set(Math.sin(a) * r, y, GC_Z + Math.cos(a) * r * OVAL_Z);
  }

  private buildStands(): void {
    const seatTex = createSeatTexture();
    const seg = 96;
    const tiers = [
      { r0: 77, r1: 97, y0: 1.2, y1: 14, rows: 24 },
      { r0: 99, r1: 116, y0: 17, y1: 31, rows: 20 },
    ];
    const standMat = new THREE.MeshLambertMaterial({ map: seatTex });
    const wallMat = new THREE.MeshLambertMaterial({ color: 0x2a313d });
    const roofMat = new THREE.MeshLambertMaterial({ color: 0xd5dbe3, side: THREE.DoubleSide });
    const tmp = new THREE.Vector3();

    for (const t of tiers) {
      const pos: number[] = [];
      const uv: number[] = [];
      const idx: number[] = [];
      for (let i = 0; i <= seg; i++) {
        const a = (i / seg) * Math.PI * 2;
        this.oval(a, t.r0, tmp, t.y0);
        pos.push(tmp.x, tmp.y, tmp.z);
        uv.push((i / seg) * 220, 0);
        this.oval(a, t.r1, tmp, t.y1);
        pos.push(tmp.x, tmp.y, tmp.z);
        uv.push((i / seg) * 220, t.rows / 4);
      }
      for (let i = 0; i < seg; i++) {
        const a = i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, standMat);
      this.scene.add(mesh);

      // front fascia wall
      const wall = new THREE.Mesh(this.ovalBand(t.r0 - 0.05, t.y0 - (t === tiers[0] ? 1.2 : 2.6), t.y0, seg), wallMat);
      this.scene.add(wall);

      // seat slots for the crowd
      const rnd = mulberry(t.r0 | 0);
      for (let row = 0; row < t.rows; row++) {
        const f = (row + 0.5) / t.rows;
        const r = t.r0 + (t.r1 - t.r0) * f;
        const y = t.y0 + (t.y1 - t.y0) * f + 0.15;
        const circ = 2 * Math.PI * r * 1.06;
        const n = Math.floor(circ / 0.62);
        for (let s = 0; s < n; s++) {
          const a = (s / n) * Math.PI * 2 + (row % 2) * 0.004;
          // keep the sightscreen sectors behind each end clear
          const behind = Math.min(Math.abs(Math.atan2(Math.sin(a), Math.cos(a))), Math.abs(Math.atan2(Math.sin(a - Math.PI), Math.cos(a - Math.PI))));
          if (behind < 0.09) continue;
          if (rnd() < 0.08) continue;
          this.oval(a, r, tmp, y);
          this.seatSlots.push({ x: tmp.x, y: tmp.y, z: tmp.z, ang: a });
        }
      }
    }
    // upper fascia LED band between tiers (fictional brands)
    const adTex = createAdAtlas();
    adTex.wrapS = THREE.RepeatWrapping;
    adTex.repeat.set(6, 1);
    const led = new THREE.Mesh(
      this.ovalBand(98.2, 14.4, 16.6, seg, true),
      new THREE.MeshBasicMaterial({ map: adTex, side: THREE.DoubleSide, color: 0xc4c4c4 })
    );
    this.scene.add(led);

    // back wall & roof canopy (with a slight upward sweep)
    this.scene.add(new THREE.Mesh(this.ovalBand(117, 30, 36, seg), wallMat));
    const roofPos: number[] = [];
    const roofIdx: number[] = [];
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      this.oval(a, 121, tmp, 37.5);
      roofPos.push(tmp.x, tmp.y, tmp.z);
      this.oval(a, 92, tmp, 41);
      roofPos.push(tmp.x, tmp.y, tmp.z);
    }
    for (let i = 0; i < seg; i++) {
      const a = i * 2;
      roofIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const roofGeo = new THREE.BufferGeometry();
    roofGeo.setAttribute('position', new THREE.Float32BufferAttribute(roofPos, 3));
    roofGeo.setIndex(roofIdx);
    roofGeo.computeVertexNormals();
    this.scene.add(new THREE.Mesh(roofGeo, roofMat));

    // roof support columns (merged)
    const cols: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2 + 0.05;
      this.oval(a, 118.5, tmp, 0);
      const c = new THREE.CylinderGeometry(0.45, 0.6, 40, 6);
      c.translate(tmp.x, 20, tmp.z);
      cols.push(c);
    }
    this.scene.add(new THREE.Mesh(mergeGeometries(cols)!, wallMat));
  }

  /** Vertical band around the oval (for fascias, LED boards, walls). */
  private ovalBand(r: number, y0: number, y1: number, seg: number, uvs = false): THREE.BufferGeometry {
    const pos: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    const tmp = new THREE.Vector3();
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      this.oval(a, r, tmp, y0);
      pos.push(tmp.x, tmp.y, tmp.z);
      this.oval(a, r, tmp, y1);
      pos.push(tmp.x, tmp.y, tmp.z);
      // u runs against the angle so text reads correctly from inside the bowl
      if (uvs) uv.push(1 - i / seg, 0, 1 - i / seg, 1);
      else uv.push(0, 0, 0, 1);
    }
    for (let i = 0; i < seg; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  private buildBoundary(): void {
    // rope
    const rope = new THREE.Mesh(
      new THREE.TorusGeometry(63, 0.09, 6, 160),
      new THREE.MeshStandardMaterial({ color: 0xf8f8f2, roughness: 0.7 })
    );
    rope.rotation.x = Math.PI / 2;
    rope.scale.set(1, OVAL_Z, 1);
    rope.position.set(0, 0.09, GC_Z);
    this.scene.add(rope);

    // LED advertising boards (single strip mesh, faces the field)
    const adTex = createAdAtlas();
    adTex.wrapS = THREE.RepeatWrapping;
    adTex.repeat.set(9, 1);
    const board = new THREE.Mesh(
      this.ovalBand(66.5, 0, 0.95, 160, true),
      new THREE.MeshBasicMaterial({ map: adTex, side: THREE.DoubleSide, color: 0xc4c4c4 })
    );
    this.scene.add(board);
    // board backing (dark, slight lean)
    const back = new THREE.Mesh(this.ovalBand(66.9, 0, 1.05, 80), new THREE.MeshLambertMaterial({ color: 0x1b1f27 }));
    this.scene.add(back);

    // Sightscreens behind both ends
    for (const end of [-1, 1]) {
      const g = new THREE.Group();
      const screen = new THREE.Mesh(new THREE.BoxGeometry(18, 7.5, 0.35), this.sightscreenMat);
      screen.position.y = 4.4;
      g.add(screen);
      const legMat = new THREE.MeshLambertMaterial({ color: 0x3a3f48 });
      for (const lx of [-7, 0, 7]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.8, 0.25), legMat);
        leg.position.set(lx, 0.4, 0);
        g.add(leg);
      }
      g.position.set(0, 0, GC_Z + end * 73 * OVAL_Z);
      this.scene.add(g);
    }
  }

  private buildFloodlights(): void {
    const towerMat = new THREE.MeshLambertMaterial({ color: 0x7b8594 });
    const glowTex = (() => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d')!;
      const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.2, 'rgba(255,250,235,0.55)');
      g.addColorStop(1, 'rgba(255,240,210,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return canvasTex(c);
    })();
    const panelTex = (() => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 64;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#3b4250';
      ctx.fillRect(0, 0, 128, 64);
      for (let y = 0; y < 4; y++)
        for (let x = 0; x < 8; x++) {
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.arc(8 + x * 16, 8 + y * 16, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      return canvasTex(c);
    })();
    this.floodHeadMat.map = panelTex;
    this.floodHeadMat.emissiveMap = panelTex;

    const angles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const tmp = new THREE.Vector3();
    const towerParts: THREE.BufferGeometry[] = [];
    for (const a of angles) {
      this.oval(a, 128, tmp);
      const tower = new THREE.CylinderGeometry(0.7, 1.5, 62, 8);
      tower.translate(tmp.x, 31, tmp.z);
      towerParts.push(tower);
      const head = new THREE.Mesh(new THREE.BoxGeometry(12, 6, 0.8), this.floodHeadMat);
      head.position.set(tmp.x, 63, tmp.z);
      head.lookAt(0, 0, GC_Z);
      head.rotateX(-0.12);
      this.scene.add(head);
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: glowTex, color: 0xfff6e5, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
      );
      glow.position.set(tmp.x * 0.985, 63, GC_Z + (tmp.z - GC_Z) * 0.985);
      glow.scale.set(34, 34, 1);
      glow.visible = false;
      this.scene.add(glow);
      this.floodGlows.push(glow);
    }
    this.scene.add(new THREE.Mesh(mergeGeometries(towerParts)!, towerMat));
  }

  private buildScreens(): void {
    // Big screen above the stands behind the striker's end (visible from the umpire)
    const frame = new THREE.Mesh(new THREE.BoxGeometry(30, 15.5, 1.2), new THREE.MeshLambertMaterial({ color: 0x15181f }));
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(28, 14), new THREE.MeshBasicMaterial({ map: this.scoreTex, fog: false }));
    screen.position.z = 0.62;
    const g = new THREE.Group();
    g.add(frame, screen);
    g.position.set(-34, 33, GC_Z - 112);
    g.lookAt(0, 8, GC_Z);
    this.scoreGroup = g;
    this.scene.add(g);
  }

  /** Center the big-screen scoreboard above the sight screen in portrait mode so it stays in frame. */
  public setPortrait(portrait: boolean): void {
    if (!this.scoreGroup) return;
    this.scoreGroup.position.set(portrait ? 0 : -34, 33, GC_Z - 112);
    this.scoreGroup.lookAt(0, 8, GC_Z);
  }

  /** Big-screen scoreboard: over.ball, umpire points and the decision timer. */
  public updateScoreboard(overBall: string, points: number, timer: number | null, speedKmh: number | null = null): void {
    const timerText = timer === null ? '--' : `${timer.toFixed(1)}s`;
    const speedText = speedKmh === null ? '--' : `${speedKmh.toFixed(1)} km/h`;
    const key = `${overBall}|${points}|${timerText}|${speedText}`;
    if (key === this.lastScoreText) return;
    this.lastScoreText = key;
    const ctx = this.scoreCanvas.getContext('2d')!;
    const W = 512;
    const H = 256;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b1730');
    g.addColorStop(1, '#050a16');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("HOWZAT! THE UMPIRE'S CALL", W / 2, 46);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(24, 62, W - 48, 2);
    ctx.textAlign = 'left';
    ctx.font = 'bold 30px Arial, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 26px Arial, sans-serif';
    ctx.fillText('OVER', 40, 102);
    ctx.fillText('LAST BALL', 40, 144);
    ctx.fillText('UMPIRE PTS', 40, 186);
    ctx.fillText('DECISION', 40, 228);
    ctx.textAlign = 'right';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(overBall, W - 40, 104);
    ctx.fillStyle = '#fde68a';
    ctx.fillText(speedText, W - 40, 146);
    ctx.fillStyle = '#4ade80';
    ctx.fillText(String(points), W - 40, 188);
    ctx.fillStyle = timer !== null && timer <= 2 ? '#f87171' : '#38bdf8';
    ctx.fillText(timerText, W - 40, 230);
    this.scoreTex.needsUpdate = true;
  }

  // -------------------------------------------------------------------------
  // Crowd
  // -------------------------------------------------------------------------
  public buildCrowd(count: number): void {
    if (this.crowdMesh) {
      this.scene.remove(this.crowdMesh);
      this.crowdMesh.geometry.dispose();
      this.crowdMesh.dispose();
    }
    const slots = this.seatSlots;
    const n = Math.min(count, slots.length);
    const geo = new THREE.PlaneGeometry(0.62, 1.24);
    geo.translate(0, 0.5, 0);
    const variant = new Float32Array(n);
    const phase = new Float32Array(n);
    const angle = new Float32Array(n);
    const mesh = new THREE.InstancedMesh(geo, this.crowdMat, n);
    const dummy = new THREE.Object3D();
    const rnd = mulberry(1234);
    const step = slots.length / n;
    const col = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const s = slots[Math.floor(i * step + rnd() * (step - 1e-3))];
      dummy.position.set(s.x, s.y, s.z);
      dummy.lookAt(0, s.y, GC_Z);
      const sc = 0.92 + rnd() * 0.16;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      variant[i] = Math.floor(rnd() * 8);
      phase[i] = rnd();
      angle[i] = s.ang;
      const b = 0.85 + rnd() * 0.25;
      mesh.setColorAt(i, col.setRGB(b, b, b));
    }
    geo.setAttribute('aVariant', new THREE.InstancedBufferAttribute(variant, 1));
    geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phase, 1));
    geo.setAttribute('aAngle', new THREE.InstancedBufferAttribute(angle, 1));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    this.crowdMesh = mesh;
    this.scene.add(mesh);
  }

  public triggerCrowdSurge(nowMs: number): void {
    this.crowdSurgeStart = nowMs;
    this.crowdSurgeUntil = nowMs + 2200;
  }

  public updateCrowd(nowMs: number): void {
    const u = this.crowdMat.uniforms;
    u.uTime.value = nowMs / 1000;
    let surge = 0;
    if (nowMs < this.crowdSurgeUntil) {
      const t = (nowMs - this.crowdSurgeStart) / (this.crowdSurgeUntil - this.crowdSurgeStart);
      surge = Math.min(1, t * 6) * (1 - Math.max(0, (t - 0.6) / 0.4));
    }
    u.uSurge.value = surge;
    // occasional Mexican wave (~ every 25-45 s), travels once round the ground
    if (nowMs > this.nextWaveAt) {
      this.waveStart = nowMs;
      this.nextWaveAt = nowMs + 25000 + ((nowMs * 7.3) % 20000);
    }
    const wt = (nowMs - this.waveStart) / 9000;
    if (wt >= 0 && wt <= 1) {
      u.uWaveOn.value = Math.min(1, wt * 8, (1 - wt) * 8);
      u.uWaveAngle.value = wt * Math.PI * 2;
    } else {
      u.uWaveOn.value = 0;
    }
  }

  // -------------------------------------------------------------------------
  // Pitch FX
  // -------------------------------------------------------------------------
  private buildDustPuff(): void {
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Sprite(this.dustMat);
      s.scale.setScalar(0.1);
      this.dustSprites.push(s);
      this.dustGroup.add(s);
    }
    this.dustGroup.visible = false;
    this.scene.add(this.dustGroup);
  }

  public triggerDustPuff(pos: Vec3): void {
    this.dustGroup.position.set(pos.x, 0.02, pos.z);
    this.dustGroup.visible = true;
    this.dustTime = 0;
  }

  /**
   * Knock the striker's stumps over where the predicted ball meets them.
   * clip=true (umpire's call): only the nearest bail is dislodged and the stump wobbles.
   */
  public dislodgeStumps(ballX: number, ballY: number, clip: boolean): void {
    const xs = [-HALF_STUMP_WIDTH + STUMP_RADIUS, 0, HALF_STUMP_WIDTH - STUMP_RADIUS];
    let hit = 0;
    for (let i = 1; i < 3; i++) if (Math.abs(xs[i] - ballX) < Math.abs(xs[hit] - ballX)) hit = i;
    const lowHit = ballY < STUMP_HEIGHT * 0.5 ? 1 : 0.75;
    for (let i = 0; i < 3; i++) {
      const d = Math.abs(i - hit);
      this.stumpTiltTarget[i] = clip ? (d === 0 ? 0.07 : 0) : d === 0 ? 0.62 * lowHit : d === 1 ? 0.16 : 0.04;
      this.stumpLean[i] = clip ? 0 : (xs[i] - ballX) * 1.2;
    }
    this.strikerBails.forEach((b, i) => {
      const nearest = Math.abs(b.home.x - ballX) <= Math.abs(this.strikerBails[1 - i].home.x - ballX);
      if (clip && !nearest) return;
      b.flying = true;
      b.vel.set((b.home.x - ballX) * 6 + (i ? 0.5 : -0.5), clip ? 1.5 : 2.3 + Math.random() * 0.5, -(clip ? 1.2 : 2.6));
      b.spin.set(8 + Math.random() * 6, Math.random() * 4, 10 + Math.random() * 8);
    });
  }

  public updateStumps(dt: number): void {
    for (let i = 0; i < 3; i++) {
      const k = 1 - Math.exp(-dt * 14);
      this.stumpTilt[i] += (this.stumpTiltTarget[i] - this.stumpTilt[i]) * k;
      // tips backwards (toward the keeper, -z) and a little sideways
      this.strikerStumps[i]?.rotation.set(-this.stumpTilt[i], 0, this.stumpLean[i] * this.stumpTilt[i]);
    }
    for (const b of this.strikerBails) {
      if (!b.flying) continue;
      b.vel.y -= 9.81 * dt;
      b.mesh.position.addScaledVector(b.vel, dt);
      b.mesh.rotation.x += b.spin.x * dt;
      b.mesh.rotation.y += b.spin.y * dt;
      b.mesh.rotation.z += b.spin.z * dt;
      if (b.mesh.position.y <= 0.012) {
        b.mesh.position.y = 0.012;
        b.vel.multiplyScalar(0.35);
        b.vel.y = Math.abs(b.vel.y) * 0.25;
        b.spin.multiplyScalar(0.4);
        if (b.vel.lengthSq() < 0.02) {
          b.flying = false;
          b.mesh.rotation.set(0, b.mesh.rotation.y, Math.PI / 2 * 0);
        }
      }
    }
  }

  public resetStumps(): void {
    for (let i = 0; i < 3; i++) {
      this.stumpTilt[i] = this.stumpTiltTarget[i] = 0;
      this.stumpLean[i] = 0;
      this.strikerStumps[i]?.rotation.set(0, 0, 0);
    }
    for (const b of this.strikerBails) {
      b.flying = false;
      b.mesh.position.copy(b.home);
      b.mesh.rotation.set(0, 0, 0);
    }
  }

  public showPitchMark(pos: Vec3): void {
    this.pitchMark.position.set(pos.x, 0.007, pos.z);
    this.pitchMark.visible = true;
  }

  public hidePitchMark(): void {
    this.pitchMark.visible = false;
  }

  public updateDust(dt: number): void {
    if (this.dustTime < 0) return;
    this.dustTime += dt;
    const D = 0.9;
    if (this.dustTime > D) {
      this.dustGroup.visible = false;
      this.dustTime = -1;
      return;
    }
    const p = this.dustTime / D;
    this.dustMat.opacity = 0.55 * (1 - p) * Math.min(1, p * 8);
    for (let i = 0; i < this.dustSprites.length; i++) {
      const a = (i / this.dustSprites.length) * Math.PI * 2 + i * 0.37;
      const r = (0.15 + (i % 3) * 0.08) * Math.sqrt(p) * 1.4;
      const sp = this.dustSprites[i];
      sp.position.set(Math.cos(a) * r, 0.05 + p * (0.18 + (i % 4) * 0.05), Math.sin(a) * r * 1.3 - p * 0.25);
      sp.scale.setScalar(0.12 + p * 0.38);
    }
  }

  // -------------------------------------------------------------------------
  // Conditions / pitch / format
  // -------------------------------------------------------------------------
  public applyEnvironment(
    conditions: Conditions,
    pitch: PitchType,
    format: MatchFormat,
    shadowsEnabled: boolean,
    highQuality = false
  ): void {
    if (this.appliedPitch !== pitch) {
      const pMat = this.pitchMesh.material as THREE.MeshStandardMaterial;
      pMat.map?.dispose();
      const tex = createPitchTexture(pitch);
      pMat.map = tex;
      pMat.roughness = pitch === 'bouncy' ? 0.55 : pitch === 'green' ? 0.85 : 0.92;
      pMat.needsUpdate = true;
      this.appliedPitch = pitch;
    }

    this.sightscreenMat.color.setHex(format === 'test' ? 0xf4f4f0 : 0x111418);

    if (this.appliedConditions !== conditions) {
      let sky = this.skyTextures[conditions];
      if (!sky) {
        sky = createSkyTexture(conditions);
        this.skyTextures[conditions] = sky;
      }
      this.cloudMat.map = sky;
      this.cloudMat.needsUpdate = true;
      this.appliedConditions = conditions;
    }

    const su = this.skyMat.uniforms;
    const crowd = this.crowdMat.uniforms;
    if (conditions === 'day') {
      su.uTop.value.setHex(0x5a87b8);
      su.uHorizon.value.setHex(0xd5e0e8);
      su.uSunAmt.value = 1;
      this.cloudMat.opacity = 1;
      this.cloudMat.color.setHex(0xffffff);
      this.scene.fog = new THREE.Fog(0xd5e0e8, 140, 420);
      this.hemiLight.color.setHex(0xe2eaf2);
      this.hemiLight.groundColor.setHex(0x5a6b52);
      this.hemiLight.intensity = 1.05;
      this.sunLight.color.setHex(0xfff4e6);
      this.sunLight.intensity = 2.5;
      this.sunLight.position.set(26, 42, GC_Z + 24);
      this.sunLight.castShadow = shadowsEnabled;
      this.sunLight.shadow.radius = 2.5;
      this.fillLight.intensity = 0;
      this.fillLight.castShadow = false;
      this.floodHeadMat.emissive.setHex(0x000000);
      this.floodGlows.forEach((g) => (g.visible = false));
      this.outfieldMat.roughness = 0.92;
      this.outfieldMat.color.setHex(0x55804c);
      crowd.uLight.value = 0.95;
      crowd.uDesat.value = 0.45;
    } else if (conditions === 'night') {
      su.uTop.value.setHex(0x02040b);
      su.uHorizon.value.setHex(0x1b2540);
      su.uSunAmt.value = 0;
      this.cloudMat.opacity = 1;
      this.cloudMat.color.setHex(0xffffff);
      this.scene.fog = new THREE.Fog(0x141c30, 150, 430);
      this.hemiLight.color.setHex(0xdbeafe);
      this.hemiLight.groundColor.setHex(0x476842);
      this.hemiLight.intensity = 1.25;
      // floodlights: balanced ambient fill + softer key/fill lights to avoid blown highlights & harsh black shadows
      this.sunLight.color.setHex(0xf1f5ff);
      this.sunLight.intensity = 1.35;
      this.sunLight.position.set(34, 50, GC_Z + 34);
      this.sunLight.castShadow = shadowsEnabled;
      this.sunLight.shadow.radius = 5;
      this.fillLight.color.setHex(0xf1f5ff);
      this.fillLight.intensity = 1.05;
      this.fillLight.position.set(-34, 50, GC_Z - 34);
      this.fillLight.castShadow = shadowsEnabled && highQuality;
      this.fillLight.shadow.radius = 5;
      this.floodHeadMat.emissive.setHex(0xffffff);
      this.floodHeadMat.emissiveIntensity = 2.2;
      this.floodGlows.forEach((g) => (g.visible = true));
      // dew sheen
      this.outfieldMat.roughness = 0.58;
      this.outfieldMat.color.setHex(0x3f803c);
      crowd.uLight.value = 0.72;
      crowd.uDesat.value = 0.3;
    } else {
      su.uTop.value.setHex(0x7d8794);
      su.uHorizon.value.setHex(0xb8c0c9);
      su.uSunAmt.value = 0;
      this.cloudMat.opacity = 1;
      this.cloudMat.color.setHex(0xe5e7eb);
      this.scene.fog = new THREE.Fog(0xb4bcc6, 110, 380);
      this.hemiLight.color.setHex(0xe6ebf2);
      this.hemiLight.groundColor.setHex(0x55704a);
      this.hemiLight.intensity = 1.7;
      this.sunLight.color.setHex(0xeef2f7);
      this.sunLight.intensity = 0.9;
      this.sunLight.position.set(10, 50, GC_Z + 8);
      this.sunLight.castShadow = shadowsEnabled;
      this.sunLight.shadow.radius = 8;
      this.fillLight.intensity = 0;
      this.fillLight.castShadow = false;
      this.floodHeadMat.emissive.setHex(0x222222);
      this.floodGlows.forEach((g) => (g.visible = false));
      this.outfieldMat.roughness = 0.95;
      this.outfieldMat.color.setHex(0x4d7647);
      crowd.uLight.value = 0.82;
      crowd.uDesat.value = 0.45;
    }
  }
}
