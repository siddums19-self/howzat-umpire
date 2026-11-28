import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * Cricket gear sized for the CC0 body, in the driver joint frames (y up the bone,
 * +z forward). Dimensions come from the model's measured head / hand / foot extents
 * (head ±0.111 wide, 0.229 tall; hand paddle 0.2 long along -y with the thumb on +z;
 * foot 0.31 long, sole 0.068 below the ankle).
 */

// ---------------------------------------------------------------------------
// Helmet
// ---------------------------------------------------------------------------
const H_R = new THREE.Vector3(0.13, 0.136, 0.152); // shell radii
const H_C = new THREE.Vector3(0, 0.114, 0.0); // shell centre (head frame)
const H_TILT = -0.38; // tilted back: brow edge high, nape edge low
const H_PHI = 0.58 * Math.PI; // shell coverage from the crown

function shellPoint(theta: number, phi: number, out = new THREE.Vector3()): THREE.Vector3 {
  out.set(Math.sin(theta) * Math.sin(phi), Math.cos(theta), Math.sin(theta) * Math.cos(phi));
  out.multiply(H_R);
  const c = Math.cos(H_TILT);
  const s = Math.sin(H_TILT);
  const y = out.y * c - out.z * s;
  const z = out.y * s + out.z * c;
  out.set(out.x, y, z).add(H_C);
  return out;
}

/** Indexed, with position / normal / uv only, matching the rig's other body parts. */
function plain(g: THREE.BufferGeometry): THREE.BufferGeometry {
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
  if (!g.attributes.normal) g.computeVertexNormals();
  const n = g.attributes.position.count;
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
  if (!g.index) {
    const ix: number[] = [];
    for (let i = 0; i < n; i++) ix.push(i);
    g.setIndex(ix);
  }
  return g;
}

function merge(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return mergeGeometries(list.map(plain))!;
}

function tubeThrough(pts: THREE.Vector3[], r: number, closed = false, radial = 6): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(pts, closed, 'centripetal');
  return new THREE.TubeGeometry(curve, Math.max(8, pts.length * 3), r, radial, closed);
}

export interface HelmetGeos {
  shell: THREE.BufferGeometry;
  trim: THREE.BufferGeometry;
  grille: THREE.BufferGeometry;
}

export function buildHelmet(): HelmetGeos {
  // Shell: a smooth ellipsoidal dome + a short neck guard, then the peak
  const dome = new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, 0, H_PHI);
  const p = dome.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const th = Math.acos(THREE.MathUtils.clamp(v.y, -1, 1));
    const ph = Math.atan2(v.x, v.z);
    shellPoint(th, ph, v);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  dome.computeVertexNormals();

  // Peak: a curved brim continuing the brow edge forward and slightly down
  const N = 26;
  const pv: number[] = [];
  const idx: number[] = [];
  const E = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    const ph = -1.05 + (2.1 * i) / N;
    shellPoint(H_PHI - 0.03, ph, E);
    const d = new THREE.Vector3(E.x - H_C.x, 0, E.z - H_C.z).normalize();
    const w = 0.062 * Math.pow(Math.cos((ph / 1.05) * (Math.PI / 2)), 0.6);
    const O = E.clone().addScaledVector(d, w);
    O.y -= w * 0.28;
    pv.push(E.x, E.y, E.z, O.x, O.y, O.z);
    if (i < N) {
      const a = i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const peak = new THREE.BufferGeometry();
  peak.setAttribute('position', new THREE.Float32BufferAttribute(pv, 3));
  peak.setIndex(idx);
  peak.computeVertexNormals();

  const shell = merge([dome, peak]);

  // Rubber edge trim around the shell rim and the peak's lip
  const rim: THREE.Vector3[] = [];
  for (let i = 0; i < 40; i++) rim.push(shellPoint(H_PHI, (i / 40) * Math.PI * 2 - Math.PI));
  const lip: THREE.Vector3[] = [];
  for (let i = 0; i <= 14; i++) {
    const ph = -1.0 + (2.0 * i) / 14;
    const e = shellPoint(H_PHI - 0.03, ph);
    const d = new THREE.Vector3(e.x - H_C.x, 0, e.z - H_C.z).normalize();
    const w = 0.062 * Math.pow(Math.cos((ph / 1.05) * (Math.PI / 2)), 0.6);
    lip.push(e.clone().addScaledVector(d, w).add(new THREE.Vector3(0, -w * 0.28, 0)));
  }
  const trim = merge([tubeThrough(rim, 0.0055, true, 6), tubeThrough(lip, 0.0035, false, 5)]);

  // Steel face guard: curved horizontal bars in front of the face, vertical struts,
  // and side mounts bolted onto the shell
  const bars: [number, number, number][] = [
    // y, radius, half-span (radians around the head's vertical axis)
    [0.112, 0.176, 0.9],
    [0.074, 0.18, 0.86],
    [0.036, 0.175, 0.8],
    [-0.006, 0.158, 0.74],
  ];
  const arc = (y: number, r: number, a0: number, a1: number): THREE.Vector3[] => {
    const out: THREE.Vector3[] = [];
    for (let i = 0; i <= 10; i++) {
      const a = a0 + ((a1 - a0) * i) / 10;
      out.push(new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r - 0.012));
    }
    return out;
  };
  const parts: THREE.BufferGeometry[] = [];
  for (const [y, r, span] of bars) parts.push(tubeThrough(arc(y, r, -span, span), 0.0042));
  // vertical struts (centre, either side, and the outer ends that join the bars)
  for (const frac of [0, 0.42, -0.42, 1, -1]) {
    const pts = bars.map(([y, r, span]) => {
      const a = frac * span;
      return new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r - 0.012);
    });
    parts.push(tubeThrough(pts, Math.abs(frac) === 1 ? 0.0048 : 0.0038));
  }
  // side mounts: short stays from the top bar ends back onto the shell sides
  for (const sx of [-1, 1]) {
    const a = 0.9 * sx;
    const end = new THREE.Vector3(Math.sin(a) * 0.176, 0.112, Math.cos(a) * 0.176 - 0.012);
    const onShell = shellPoint(H_PHI - 0.08, (Math.PI / 2 - 0.55) * sx);
    parts.push(tubeThrough([end, end.clone().lerp(onShell, 0.5), onShell], 0.0055));
    const plate = new THREE.CylinderGeometry(0.013, 0.013, 0.008, 12);
    plate.rotateZ(Math.PI / 2);
    plate.translate(onShell.x + sx * 0.002, onShell.y, onShell.z);
    parts.push(plate);
  }
  const grille = merge(parts);
  return { shell, trim, grille };
}

// ---------------------------------------------------------------------------
// Gloves (wrist frame: the hand runs down -y, thumb on +z, back of hand on -x/+x)
// ---------------------------------------------------------------------------
export interface GloveGeos {
  /** on the wrist joint */
  hand: THREE.BufferGeometry;
  /** on the elbow joint (gauntlet over the end of the forearm) */
  cuff: THREE.BufferGeometry;
  /** accent band (kit trim colour) on the cuff */
  band: THREE.BufferGeometry;
}

function cuffGeos(forearm: number, r: number, len: number): { cuff: THREE.BufferGeometry; band: THREE.BufferGeometry } {
  const cuff = new THREE.CylinderGeometry(r * 0.94, r, len, 18, 1, false);
  cuff.scale(0.9, 1, 1.05);
  cuff.translate(0, -forearm + len * 0.42, 0);
  const band = new THREE.TorusGeometry(r * 0.97, 0.0065, 6, 22);
  band.rotateX(Math.PI / 2);
  band.scale(0.9, 1, 1.05);
  band.translate(0, -forearm + len * 0.88, 0);
  return { cuff, band };
}

export function buildBattingGlove(forearm: number): GloveGeos {
  const parts: THREE.BufferGeometry[] = [];
  // padded back of the hand / palm, enclosing the model's hand (and the bat handle)
  const back = new RoundedBoxGeometry(0.078, 0.125, 0.128, 3, 0.026);
  back.translate(0, -0.05, 0.006);
  parts.push(back);
  // four padded finger rolls ("sausages")
  for (let f = 0; f < 4; f++) {
    const roll = new THREE.CapsuleGeometry(0.0168, 0.07, 4, 10);
    roll.rotateX(-0.08);
    roll.translate(0.003, -0.146, -0.047 + f * 0.031);
    parts.push(roll);
  }
  // thumb with its protective roll
  const thumb = new THREE.CapsuleGeometry(0.019, 0.055, 4, 10);
  thumb.rotateX(0.55);
  thumb.translate(0.004, -0.07, 0.076);
  parts.push(thumb);
  const hand = merge(parts);
  const { cuff, band } = cuffGeos(forearm, 0.05, 0.09);
  return { hand, cuff: plain(cuff), band: plain(band) };
}

export function buildKeepingGlove(forearm: number): GloveGeos {
  const parts: THREE.BufferGeometry[] = [];
  const back = new RoundedBoxGeometry(0.082, 0.13, 0.15, 3, 0.03);
  back.translate(0, -0.055, 0.008);
  parts.push(back);
  // big padded finger mitt
  const mitt = new RoundedBoxGeometry(0.066, 0.11, 0.165, 3, 0.03);
  mitt.translate(0.006, -0.165, -0.004);
  parts.push(mitt);
  // thumb, with webbing between thumb and fingers
  const thumb = new THREE.CapsuleGeometry(0.024, 0.07, 4, 10);
  thumb.rotateX(0.5);
  thumb.translate(0.006, -0.08, 0.092);
  parts.push(thumb);
  const web = new THREE.SphereGeometry(0.05, 12, 8);
  web.scale(0.4, 1.1, 0.75);
  web.translate(0.012, -0.135, 0.07);
  parts.push(web);
  const hand = merge(parts);
  const { cuff, band } = cuffGeos(forearm, 0.056, 0.1);
  return { hand, cuff: plain(cuff), band: plain(band) };
}

// ---------------------------------------------------------------------------
// Cricket shoe (ankle frame: +z toward the toe, sole bottom 0.07 below the ankle)
// ---------------------------------------------------------------------------
export interface ShoeGeos {
  upper: THREE.BufferGeometry;
  sole: THREE.BufferGeometry;
  laces: THREE.BufferGeometry;
}

const S_HEEL = -0.08;
const S_TOE = 0.24;
const S_BOTTOM = -0.07;
const S_SOLE = 0.02;

/** half-width of the footprint at u (0 heel .. 1 toe) */
function footHalfWidth(u: number): number {
  const base = 0.043 + 0.016 * Math.exp(-(((u - 0.68) / 0.26) ** 2));
  const end = u < 0.5 ? 1 - (1 - 2 * u) ** 8 : 1 - (2 * u - 1) ** 3.2;
  return base * Math.sqrt(Math.max(0, end));
}

/** height of the upper above the sole top at u */
function upperHeight(u: number): number {
  const ss = (a: number, b: number, x: number) => {
    const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  let h = 0.104 - 0.05 * ss(0.36, 0.8, u) - 0.022 * ss(0.8, 1.0, u);
  if (u > 0.9) h *= Math.sqrt(Math.max(0, 1 - ((u - 0.9) / 0.1) ** 2)) * 0.6 + 0.4;
  if (u < 0.08) h *= 0.9 + 0.1 * (u / 0.08);
  return h;
}

export function buildShoe(): ShoeGeos {
  const zOf = (u: number) => S_HEEL + (S_TOE - S_HEEL) * u;
  const y0 = S_BOTTOM + S_SOLE - 0.002;

  // Upper: lofted arches along the foot (closed at heel and toe where width -> 0)
  const NU = 28;
  const NT = 16;
  const pos: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= NU; i++) {
    const u = i / NU;
    const w = Math.max(0.0015, footHalfWidth(u) * 0.97);
    const h = upperHeight(u);
    const z = zOf(u);
    for (let j = 0; j <= NT; j++) {
      const t = (j / NT) * Math.PI;
      const st = Math.sin(t);
      // superellipse arch: fuller sides, rounded top
      const x = -Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), 0.75) * w;
      const y = y0 + Math.pow(st, 0.6) * h;
      pos.push(x, y, z);
    }
  }
  const row = NT + 1;
  for (let i = 0; i < NU; i++) {
    for (let j = 0; j < NT; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const upper = new THREE.BufferGeometry();
  upper.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  upper.setIndex(index);
  upper.computeVertexNormals();

  // Sole: the footprint, extruded with a soft bevel (slightly proud of the upper)
  const shape = new THREE.Shape();
  const NS = 30;
  for (let i = 0; i <= NS; i++) {
    const u = i / NS;
    const x = footHalfWidth(u) * 1.05 + 0.002;
    if (i === 0) shape.moveTo(x, zOf(u));
    else shape.lineTo(x, zOf(u));
  }
  for (let i = NS; i >= 0; i--) {
    const u = i / NS;
    shape.lineTo(-(footHalfWidth(u) * 1.05 + 0.002), zOf(u));
  }
  const sole = new THREE.ExtrudeGeometry(shape, {
    depth: S_SOLE - 0.006,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 2,
    curveSegments: 4,
  });
  // shape (x, y=z) extruded along +z -> rotate so y_shape -> +z and extrusion -> -y
  sole.rotateX(Math.PI / 2);
  sole.translate(0, S_BOTTOM + S_SOLE - 0.003, 0);
  sole.computeVertexNormals();

  // Laces across the vamp + a heel tab
  const lp: THREE.BufferGeometry[] = [];
  for (const u of [0.44, 0.51, 0.58, 0.65]) {
    const h = upperHeight(u);
    const lace = new THREE.CapsuleGeometry(0.0028, 0.03, 2, 6);
    lace.rotateZ(Math.PI / 2);
    lace.translate(0, y0 + h + 0.0012, zOf(u));
    lp.push(lace);
  }
  const tab = new THREE.BoxGeometry(0.022, 0.03, 0.006);
  tab.translate(0, y0 + upperHeight(0) - 0.012, zOf(0) - 0.001);
  lp.push(tab);
  const laces = merge(lp);

  return { upper: plain(upper), sole: plain(sole), laces };
}
