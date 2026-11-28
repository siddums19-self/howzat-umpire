import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ModelBody, ModelTemplate, smoothNormals } from './ModelBody';
import { buildBattingGlove, buildHelmet, buildKeepingGlove, buildShoe } from './Gear';
import { C, J, JOINT_COUNT, mirrorPose, Pose, POSE_SIZE } from './Pose';

/**
 * Procedural, stylised-but-natural human rig.
 *
 * Built from smooth lathe-profiled body parts (no boxes) on a 17-joint skeleton.
 * Supports FK from pose data plus analytic two-bone IK for planted feet and for
 * both hands on the bat, which is what makes the batting and keeping read naturally.
 */

// ---------------------------------------------------------------------------
// Dimensions (metres)
// ---------------------------------------------------------------------------
export const BODY = {
  thigh: 0.42,
  shin: 0.41,
  upperArm: 0.29,
  forearm: 0.25,
  hipX: 0.092,
  hipY: -0.05,
  shoulderX: 0.175,
  shoulderY: 0.235,
  ankleY: 0.08,
};

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------
function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

/** Organic limb that hangs from its joint (y = 0) down to y = -len. */
function limbGeometry(
  len: number,
  rTop: number,
  rMid: number,
  rBot: number,
  midAt = 0.35,
  radial = 12,
  rows = 9
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  // top cap (pole -> equator)
  for (let k = 0; k <= 3; k++) {
    const a = (k / 3) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.0001, rTop * Math.sin(a)), rTop * 0.75 * Math.cos(a)));
  }
  for (let i = 1; i < rows; i++) {
    const s = i / rows;
    const r =
      s < midAt
        ? rTop + (rMid - rTop) * smooth(s / midAt)
        : rMid + (rBot - rMid) * smooth((s - midAt) / (1 - midAt));
    pts.push(new THREE.Vector2(r, -len * s));
  }
  for (let k = 0; k <= 3; k++) {
    const a = Math.PI / 2 + (k / 3) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.0001, rBot * Math.sin(a)), -len + rBot * 0.75 * Math.cos(a)));
  }
  pts.reverse(); // lathe expects bottom -> top
  return new THREE.LatheGeometry(pts, radial);
}

/** Closed lathe from (radius, y) pairs listed bottom -> top. */
function profileGeometry(profile: [number, number][], radial = 16): THREE.LatheGeometry {
  return new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y)),
    radial
  );
}

function arcTube(
  radius: number,
  y: number,
  from: number,
  to: number,
  tube: number
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 8; i++) {
    const a = from + ((to - from) * i) / 8;
    pts.push(new THREE.Vector3(Math.sin(a) * radius, y, Math.cos(a) * radius));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, tube, 4, false);
}

function vTube(radius: number, a: number, y0: number, y1: number, tube: number): THREE.TubeGeometry {
  const pts = [
    new THREE.Vector3(Math.sin(a) * radius, y0, Math.cos(a) * radius),
    new THREE.Vector3(Math.sin(a) * (radius + 0.004), (y0 + y1) / 2, Math.cos(a) * (radius + 0.004)),
    new THREE.Vector3(Math.sin(a) * radius, y1, Math.cos(a) * radius),
  ];
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 4, tube, 4, false);
}

interface GeoSet {
  pelvis: THREE.BufferGeometry;
  abdomen: THREE.BufferGeometry;
  chest: THREE.BufferGeometry;
  collar: THREE.BufferGeometry;
  neck: THREE.BufferGeometry;
  skull: THREE.BufferGeometry;
  nose: THREE.BufferGeometry;
  ear: THREE.BufferGeometry;
  hair: THREE.BufferGeometry;
  deltoid: THREE.BufferGeometry;
  upperArm: THREE.BufferGeometry;
  sleeve: THREE.BufferGeometry;
  forearm: THREE.BufferGeometry;
  hand: THREE.BufferGeometry;
  thumb: THREE.BufferGeometry;
  thumbR: THREE.BufferGeometry;
  batGlove: THREE.BufferGeometry;
  keeperGlove: THREE.BufferGeometry;
  thigh: THREE.BufferGeometry;
  shin: THREE.BufferGeometry;
  shoe: THREE.BufferGeometry;
  pad: THREE.BufferGeometry;
  kneeRoll: THREE.BufferGeometry;
  helmetShell: THREE.BufferGeometry;
  helmetPeak: THREE.BufferGeometry;
  grille: THREE.BufferGeometry;
  capCrown: THREE.BufferGeometry;
  capBrim: THREE.BufferGeometry;
  batBlade: THREE.BufferGeometry;
  batHandle: THREE.BufferGeometry;
}

const geoCache: Partial<Record<'high' | 'low', GeoSet>> = {};

function buildGeometries(detail: 'high' | 'low'): GeoSet {
  const hi = detail === 'high';
  const rad = hi ? 14 : 8;
  const rows = hi ? 9 : 5;

  const pelvis = profileGeometry(
    [
      [0, -0.135],
      [0.085, -0.125],
      [0.13, -0.085],
      [0.148, -0.02],
      [0.145, 0.05],
      [0.132, 0.1],
      [0.0, 0.11],
    ],
    rad + 2
  );
  pelvis.scale(1.1, 1, 0.78);

  const abdomen = profileGeometry(
    [
      [0, -0.02],
      [0.133, -0.01],
      [0.136, 0.08],
      [0.146, 0.17],
      [0.152, 0.24],
      [0, 0.25],
    ],
    rad + 2
  );
  abdomen.scale(1.08, 1, 0.74);

  const chest = profileGeometry(
    [
      [0, -0.05],
      [0.15, -0.04],
      [0.163, 0.06],
      [0.172, 0.16],
      [0.168, 0.22],
      [0.14, 0.27],
      [0.085, 0.3],
      [0.0, 0.31],
    ],
    rad + 2
  );
  chest.scale(1.13, 1, 0.72);

  const collar = new THREE.TorusGeometry(0.056, 0.013, 6, rad + 2);
  collar.rotateX(Math.PI / 2);
  collar.scale(1.05, 1, 0.92);

  const neck = new THREE.CylinderGeometry(0.046, 0.054, 0.12, rad, 1, true);
  neck.translate(0, 0.04, 0);

  const skull = new THREE.SphereGeometry(0.1, hi ? 24 : 12, hi ? 18 : 9);
  skull.scale(0.9, 1.1, 1.0);
  skull.translate(0, 0.09, 0);

  const nose = new THREE.SphereGeometry(0.02, 8, 6);
  nose.scale(0.8, 1.35, 1.0);
  nose.translate(0, 0.075, 0.094);

  const ear = new THREE.SphereGeometry(0.024, 8, 6);
  ear.scale(0.45, 1.15, 0.8);

  const hair = new THREE.SphereGeometry(0.106, hi ? 20 : 10, hi ? 12 : 7, 0, Math.PI * 2, 0, Math.PI * 0.5);
  hair.rotateX(-0.5);
  hair.scale(0.95, 1.12, 1.05);
  hair.translate(0, 0.093, -0.01);

  const deltoid = new THREE.SphereGeometry(0.06, rad, Math.max(6, rad - 4));
  deltoid.scale(1.0, 1.0, 0.9);
  deltoid.translate(0, -0.015, 0);

  const upperArm = limbGeometry(BODY.upperArm, 0.05, 0.048, 0.037, 0.3, rad, rows);
  const sleeve = limbGeometry(0.15, 0.062, 0.058, 0.054, 0.5, rad, 3);
  const forearm = limbGeometry(BODY.forearm, 0.038, 0.041, 0.027, 0.3, rad, rows);

  const hand = new THREE.SphereGeometry(0.03, 10, 8);
  hand.scale(1.15, 1.9, 0.72);
  hand.translate(0, -0.055, 0.005);
  const thumb = new THREE.CapsuleGeometry(0.011, 0.035, 2, 6);
  thumb.rotateZ(0.5);
  thumb.translate(0.022, -0.04, 0.018);
  const thumbR = new THREE.CapsuleGeometry(0.011, 0.035, 2, 6);
  thumbR.rotateZ(-0.5);
  thumbR.translate(-0.022, -0.04, 0.018);

  // Batting glove: padded cuff, padded back-of-hand, four sausage finger rolls + thumb
  const gParts: THREE.BufferGeometry[] = [];
  const cuff = new THREE.CylinderGeometry(0.044, 0.04, 0.07, 12);
  cuff.translate(0, -0.005, 0);
  gParts.push(cuff);
  const back = new THREE.CapsuleGeometry(0.036, 0.05, 4, 10);
  back.scale(0.85, 1, 1.25);
  back.translate(0, -0.075, 0);
  gParts.push(back);
  for (let f = 0; f < 4; f++) {
    const roll = new THREE.CapsuleGeometry(0.0125, 0.06, 3, 8);
    roll.rotateX(-0.25);
    roll.translate(0, -0.15, -0.036 + f * 0.024);
    gParts.push(roll);
  }
  const gThumb = new THREE.CapsuleGeometry(0.013, 0.045, 3, 8);
  gThumb.rotateX(0.6);
  gThumb.translate(0.012, -0.095, 0.05);
  gParts.push(gThumb);
  const batGlove = mergeGeometries(gParts)!;

  // Keeping glove: big padded mitt with webbing between thumb and fingers
  const kParts: THREE.BufferGeometry[] = [];
  const kCuff = new THREE.CylinderGeometry(0.05, 0.046, 0.07, 12);
  kParts.push(kCuff);
  const mitt = new THREE.CapsuleGeometry(0.05, 0.08, 4, 12);
  mitt.scale(0.7, 1, 1.45);
  mitt.translate(0, -0.11, 0);
  kParts.push(mitt);
  for (let f = 0; f < 4; f++) {
    const fin = new THREE.CapsuleGeometry(0.016, 0.05, 3, 8);
    fin.translate(0, -0.18, -0.048 + f * 0.032);
    kParts.push(fin);
  }
  const web = new THREE.SphereGeometry(0.045, 10, 8);
  web.scale(0.45, 1, 0.9);
  web.translate(0.0, -0.08, 0.07);
  kParts.push(web);
  const kThumb = new THREE.CapsuleGeometry(0.02, 0.05, 3, 8);
  kThumb.rotateX(0.7);
  kThumb.translate(0, -0.08, 0.09);
  kParts.push(kThumb);
  const keeperGlove = mergeGeometries(kParts)!;

  const thigh = limbGeometry(BODY.thigh, 0.088, 0.078, 0.056, 0.3, rad, rows);
  const shin = limbGeometry(BODY.shin, 0.056, 0.058, 0.04, 0.28, rad, rows);

  const shoe = new THREE.CapsuleGeometry(0.043, 0.15, 4, rad);
  shoe.rotateX(Math.PI / 2);
  shoe.scale(1.05, 0.72, 1);
  shoe.translate(0, -0.04, 0.045);

  const pad = new THREE.CapsuleGeometry(0.083, 0.4, 4, rad + 2);
  pad.scale(1.08, 1, 0.82);
  pad.translate(0, -0.2, 0.03);

  const kneeRoll = new THREE.SphereGeometry(0.088, rad, 8);
  kneeRoll.scale(1.08, 0.78, 0.88);
  kneeRoll.translate(0, 0.03, 0.035);

  const helmetShell = new THREE.SphereGeometry(
    0.121,
    hi ? 22 : 12,
    hi ? 12 : 7,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.56
  );
  helmetShell.rotateX(-0.22);
  helmetShell.scale(0.95, 1.04, 1.06);
  helmetShell.translate(0, 0.098, -0.012);

  const helmetPeak = new THREE.CylinderGeometry(0.135, 0.135, 0.008, 18, 1, false, -0.95, 1.9);
  helmetPeak.scale(0.92, 1, 1.12);
  helmetPeak.rotateX(0.2);
  helmetPeak.translate(0, 0.138, 0.012);

  const gr = 0.122;
  const grille = mergeGeometries([
    arcTube(gr, 0.098, -0.95, 0.95, 0.0042),
    arcTube(gr + 0.004, 0.06, -0.85, 0.85, 0.0042),
    arcTube(gr - 0.002, 0.022, -0.7, 0.7, 0.0042),
    vTube(gr, 0, 0.018, 0.1, 0.0038),
    vTube(gr, 0.45, 0.02, 0.1, 0.0038),
    vTube(gr, -0.45, 0.02, 0.1, 0.0038),
  ])!;
  grille.translate(0, 0, 0.004);

  const capCrown = new THREE.SphereGeometry(0.108, hi ? 18 : 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  capCrown.scale(0.95, 0.8, 1.04);
  capCrown.translate(0, 0.128, -0.006);
  const capBrim = new THREE.CylinderGeometry(0.12, 0.12, 0.006, 16, 1, false, -0.85, 1.7);
  capBrim.scale(0.85, 1, 1.25);
  capBrim.rotateX(-0.08);
  capBrim.translate(0, 0.136, 0.02);

  // Bat: pivot at top-hand grip; handle above/below grip, blade below.
  const blade = new THREE.BoxGeometry(0.108, 0.56, 0.036, 1, 4, 1);
  blade.translate(0, -0.25 - 0.28, 0);
  const spine = new THREE.CylinderGeometry(0.03, 0.022, 0.5, 8, 1, false, Math.PI / 2, Math.PI);
  spine.scale(1.4, 1, 0.9);
  spine.translate(0, -0.25 - 0.3, -0.016);
  const batBlade = mergeGeometries([blade, spine])!;
  const batHandle = new THREE.CylinderGeometry(0.017, 0.016, 0.31, 10);
  batHandle.translate(0, -0.09, 0);

  return {
    pelvis,
    abdomen,
    chest,
    collar,
    neck,
    skull,
    nose,
    ear,
    hair,
    deltoid,
    upperArm,
    sleeve,
    forearm,
    hand,
    thumb,
    thumbR,
    batGlove,
    keeperGlove,
    thigh,
    shin,
    shoe,
    pad,
    kneeRoll,
    helmetShell,
    helmetPeak,
    grille,
    capCrown,
    capBrim,
    batBlade,
    batHandle,
  };
}

function geos(detail: 'high' | 'low'): GeoSet {
  let g = geoCache[detail];
  if (!g) {
    g = buildGeometries(detail);
    geoCache[detail] = g;
  }
  return g;
}

// ---------------------------------------------------------------------------
// Faces & materials
// ---------------------------------------------------------------------------
/** Fair complexions, with a little variation between players. */
export const SKIN_TONES = ['#f7dcc6', '#f3d0b4', '#eec6a6', '#e9bc99', '#e3b28d'];
export const HAIR_COLORS = ['#1b1512', '#2b1d14', '#4a3020', '#0f0d0c', '#6b4a2b'];

function shade(hex: string, f: number): string {
  const c = new THREE.Color(hex);
  c.multiplyScalar(f);
  return `#${c.getHexString()}`;
}

function createFaceTexture(skin: string, hair: string, beard: boolean): THREE.CanvasTexture {
  // Equirectangular map for SphereGeometry: u = 0.25 faces +Z.
  const W = 256;
  const H = 128;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = skin;
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.25; // face centre column
  // Soft facial shading: cheeks warm, temples darker
  const g = ctx.createRadialGradient(cx, 66, 6, cx, 66, 60);
  g.addColorStop(0, shade(skin, 1.06));
  g.addColorStop(0.6, skin);
  g.addColorStop(1, shade(skin, 0.86));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Back of head slightly darker (hair shadow)
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.fillRect(cx + 64, 0, 128, H);

  // Cheek blush
  ctx.fillStyle = 'rgba(200, 80, 70, 0.09)';
  ctx.beginPath();
  ctx.ellipse(cx - 17, 76, 8, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 17, 76, 8, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye sockets
  ctx.fillStyle = shade(skin, 0.82);
  ctx.beginPath();
  ctx.ellipse(cx - 11, 61, 8, 4.6, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 11, 61, 8, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  for (const ex of [cx - 11, cx + 11]) {
    ctx.fillStyle = '#f4f1ea';
    ctx.beginPath();
    ctx.ellipse(ex, 62, 5.2, 2.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3b2a1e';
    ctx.beginPath();
    ctx.arc(ex, 62, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0b0908';
    ctx.beginPath();
    ctx.arc(ex, 62, 1.1, 0, Math.PI * 2);
    ctx.fill();
    // upper lid line
    ctx.strokeStyle = 'rgba(30,20,15,0.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(ex, 62, 5.4, 2.9, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
  }

  // Eyebrows
  ctx.strokeStyle = hair;
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - 17, 55.5);
  ctx.quadraticCurveTo(cx - 11, 52.5, cx - 5, 54.5);
  ctx.moveTo(cx + 5, 54.5);
  ctx.quadraticCurveTo(cx + 11, 52.5, cx + 17, 55.5);
  ctx.stroke();

  // Nose shading
  ctx.strokeStyle = shade(skin, 0.78);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - 2, 64);
  ctx.quadraticCurveTo(cx - 4, 72, cx - 3, 75);
  ctx.stroke();
  ctx.fillStyle = shade(skin, 0.7);
  ctx.beginPath();
  ctx.ellipse(cx - 3, 76, 1.6, 1, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 3, 76, 1.6, 1, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  ctx.fillStyle = shade(skin, 0.68);
  ctx.beginPath();
  ctx.ellipse(cx, 84, 6.5, 1.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(150, 70, 60, 0.55)';
  ctx.beginPath();
  ctx.ellipse(cx, 85.5, 5, 1.6, 0, 0, Math.PI);
  ctx.fill();

  // Jaw / chin shadow
  ctx.fillStyle = 'rgba(0,0,0,0.07)';
  ctx.beginPath();
  ctx.ellipse(cx, 98, 20, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (beard) {
    ctx.fillStyle = hair;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(cx - 22, 74);
    ctx.quadraticCurveTo(cx - 20, 102, cx, 104);
    ctx.quadraticCurveTo(cx + 20, 102, cx + 22, 74);
    ctx.quadraticCurveTo(cx + 12, 90, cx, 90);
    ctx.quadraticCurveTo(cx - 12, 90, cx - 22, 74);
    ctx.fill();
    ctx.fillRect(cx - 7, 79, 14, 2.4);
    ctx.globalAlpha = 1;
  }

  // Hair: forehead hairline plus the whole back of the head down to the nape
  ctx.fillStyle = hair;
  ctx.fillRect(0, 0, W, 30);
  ctx.fillRect(0, 0, Math.max(0, cx - 44), 84);
  ctx.fillRect(cx + 44, 0, W - cx - 44, 84);
  ctx.beginPath();
  ctx.moveTo(cx - 34, 30);
  ctx.quadraticCurveTo(cx, 40, cx + 34, 30);
  ctx.fill();
  // Sideburns
  ctx.fillRect(cx - 40, 28, 6, 30);
  ctx.fillRect(cx + 34, 28, 6, 30);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  return tex;
}

function createPadTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f7f7f2';
  ctx.fillRect(0, 0, 128, 128);
  // vertical bolsters (u wraps around the capsule; front is u ~ 0.25)
  for (let i = 0; i < 16; i++) {
    const x = i * 8;
    const grd = ctx.createLinearGradient(x, 0, x + 8, 0);
    grd.addColorStop(0, 'rgba(0,0,0,0.12)');
    grd.addColorStop(0.5, 'rgba(255,255,255,0)');
    grd.addColorStop(1, 'rgba(0,0,0,0.12)');
    ctx.fillStyle = grd;
    ctx.fillRect(x, 0, 8, 128);
  }
  // straps
  ctx.fillStyle = 'rgba(40,40,40,0.25)';
  ctx.fillRect(0, 34, 128, 5);
  ctx.fillRect(0, 84, 128, 5);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class RigMaterialLibrary {
  readonly faces: THREE.MeshStandardMaterial[] = [];
  readonly skins: THREE.MeshStandardMaterial[] = [];
  readonly hairs: THREE.MeshStandardMaterial[] = [];
  readonly shoeWhite = new THREE.MeshStandardMaterial({ color: 0xf1f1ec, roughness: 0.6 });
  readonly shoeDark = new THREE.MeshStandardMaterial({ color: 0x24272c, roughness: 0.6 });
  readonly pad: THREE.MeshStandardMaterial;
  readonly gloveBat = new THREE.MeshStandardMaterial({ color: 0xf3f3ee, roughness: 0.75 });
  readonly gloveKeeper = new THREE.MeshStandardMaterial({ color: 0xe9e4d6, roughness: 0.8 });
  readonly grille = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.35, metalness: 0.8 });
  readonly batWood = new THREE.MeshStandardMaterial({ color: 0xe6cc98, roughness: 0.55 });
  readonly batGrip = new THREE.MeshStandardMaterial({ color: 0x1c2430, roughness: 0.9 });
  readonly eyes = new THREE.MeshStandardMaterial({ color: 0x241a14, roughness: 0.4 });
  readonly sole = new THREE.MeshStandardMaterial({ color: 0xc9ccd1, roughness: 0.8 });
  /** Used for model hair under helmets/caps so it can't poke through. */
  readonly hidden = new THREE.MeshBasicMaterial({ visible: false });
  readonly mouth = new THREE.MeshStandardMaterial({ color: 0x4a1e1a, roughness: 0.8 });

  constructor() {
    for (let i = 0; i < SKIN_TONES.length; i++) {
      const tone = SKIN_TONES[i];
      const hair = HAIR_COLORS[i % HAIR_COLORS.length];
      this.faces.push(
        new THREE.MeshStandardMaterial({
          map: createFaceTexture(tone, hair, i % 2 === 1),
          roughness: 0.62,
        })
      );
      this.skins.push(new THREE.MeshStandardMaterial({ color: tone, roughness: 0.62 }));
      this.hairs.push(new THREE.MeshStandardMaterial({ color: hair, roughness: 0.85 }));
    }
    this.pad = new THREE.MeshStandardMaterial({ map: createPadTexture(), roughness: 0.7 });
  }
}

export interface KitMaterials {
  shirt: THREE.MeshStandardMaterial;
  trousers: THREE.MeshStandardMaterial;
  trim: THREE.MeshStandardMaterial;
  helmet: THREE.MeshStandardMaterial;
  /** Leg pads (tinted toward the trousers in coloured kits) */
  pad: THREE.MeshStandardMaterial;
  /** Batting / keeping gloves */
  glove: THREE.MeshStandardMaterial;
}

let padTex: THREE.CanvasTexture | null = null;

export function createKit(shirt: number, trousers: number, trim: number, helmet: number): KitMaterials {
  if (!padTex) padTex = createPadTexture();
  return {
    shirt: new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.82 }),
    trousers: new THREE.MeshStandardMaterial({ color: trousers, roughness: 0.85 }),
    trim: new THREE.MeshStandardMaterial({ color: trim, roughness: 0.7 }),
    helmet: new THREE.MeshStandardMaterial({ color: helmet, roughness: 0.42, metalness: 0.08, side: THREE.DoubleSide }),
    pad: new THREE.MeshStandardMaterial({ map: padTex, color: 0xffffff, roughness: 0.7 }),
    glove: new THREE.MeshStandardMaterial({ color: 0xf3f3ee, roughness: 0.75 }),
  };
}

export interface RigOptions {
  detail?: 'high' | 'low';
  helmet?: boolean;
  cap?: boolean;
  pads?: boolean;
  gloves?: 'batting' | 'keeping' | null;
  bat?: 'grip' | 'handR' | null;
  shadows?: boolean;
  skinIndex?: number;
  darkShoes?: boolean;
  /** CC0 human body; when present the procedural body is replaced (gear stays). */
  model?: ModelTemplate | null;
}

/** Mouth disc on the CC0 model's face (driver head-joint frame). */
const MOUTH_POS = { y: 0.03, z: 0.109 };
const MOUTH_GEO = new THREE.SphereGeometry(0.022, 10, 6);
MOUTH_GEO.scale(1.2, 1, 0.35);

// ---------------------------------------------------------------------------
// Rig
// ---------------------------------------------------------------------------
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();

const _sW = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _n = new THREE.Vector3();
const _u = new THREE.Vector3();
const _fold = new THREE.Vector3();
const _xA = new THREE.Vector3();
const _yA = new THREE.Vector3();
const _zA = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _q1 = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _target = new THREE.Vector3();
const _pole = new THREE.Vector3();
const _yawQ = new THREE.Quaternion();
const _UP = new THREE.Vector3(0, 1, 0);

interface RigPart {
  proxy: THREE.Object3D;
  joint: number;
  geo: THREE.BufferGeometry;
  mat: THREE.Material;
  kind?: 'skin' | 'face' | 'hair';
  gear: boolean;
}

/** Gear built for the CC0 body (sized from its measured head / hands / feet). */
let modelGear: {
  helmet: ReturnType<typeof buildHelmet>;
  batGlove: ReturnType<typeof buildBattingGlove>;
  keepGlove: ReturnType<typeof buildKeepingGlove>;
  shoe: ReturnType<typeof buildShoe>;
} | null = null;
function getModelGear() {
  if (!modelGear) {
    modelGear = {
      helmet: buildHelmet(),
      batGlove: buildBattingGlove(BODY.forearm),
      keepGlove: buildKeepingGlove(BODY.forearm),
      shoe: buildShoe(),
    };
  }
  return modelGear;
}

/** Fitting of gear on the CC0 model's (larger) head and feet. */
const MODEL_FIT = { headScale: 1.16, headLift: -0.005, headFwd: 0.026 };

export class HumanRig {
  readonly root = new THREE.Group();
  readonly joints: THREE.Bone[] = [];
  readonly bat: THREE.Group | null = null;
  readonly batMode: 'grip' | 'handR' | null;
  mirrored = false;
  /** 'level': no head yaw/roll; or a fixed [neckYaw, neckRoll, headYaw, headRoll]. */
  headLock: 'level' | [number, number, number, number] = 'level';

  private readonly scratch = new Float32Array(POSE_SIZE);
  private readonly lib: RigMaterialLibrary;
  /** The whole body: ONE skinned mesh (one draw call per material). */
  readonly body: THREE.SkinnedMesh;
  private readonly bodyMaterials: THREE.Material[];
  private readonly skinSlots: number[] = [];
  private readonly faceSlots: number[] = [];
  private readonly hairSlots: number[] = [];
  /** Rigid extra meshes (bat). */
  readonly rigidMeshes: THREE.Mesh[] = [];
  /** Body parts in bind pose (used to bake static fielders). */
  readonly parts: RigPart[] = [];
  private hasLegIK = false;
  /** CC0 body (when loaded) driven by this rig. */
  readonly model: ModelBody | null = null;
  private readonly modelMaterials: THREE.Material[] | null = null;
  readonly mouth: THREE.Mesh | null = null;
  private opacity = 1;
  private shadowsOn = true;
  private handIsSkin = true;
  private readonly fadeClones = new Map<THREE.Material, THREE.Material>();

  constructor(lib: RigMaterialLibrary, kit: KitMaterials, opts: RigOptions = {}) {
    this.lib = lib;
    const detail = opts.detail ?? 'high';
    const g = geos(detail);
    const shadows = opts.shadows ?? true;
    this.shadowsOn = shadows;
    const skinIdx = opts.skinIndex ?? 1;
    const skinMat = lib.skins[skinIdx];
    const faceMat = lib.faces[skinIdx];
    const hairMat = lib.hairs[skinIdx];
    this.batMode = opts.bat ?? null;

    for (let i = 0; i < JOINT_COUNT; i++) this.joints.push(new THREE.Bone());
    const j = this.joints;
    const root = this.root;

    const useModel = !!opts.model;
    const add = (
      joint: number,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      kind?: 'skin' | 'face' | 'hair',
      gear = false
    ) => {
      const proxy = new THREE.Object3D();
      j[joint].add(proxy);
      if (!useModel || gear) this.parts.push({ proxy, joint, geo, mat, kind, gear });
      return proxy;
    };
    const fitHead = (p: THREE.Object3D, cap = false) => {
      if (useModel) {
        p.scale.setScalar(MODEL_FIT.headScale * (cap ? 1.08 : 1));
        p.position.set(0, MODEL_FIT.headLift + (cap ? -0.012 : 0), MODEL_FIT.headFwd + (cap ? -0.012 : 0));
      }
      return p;
    };

    // Hierarchy (rest pose)
    j[J.hips].position.set(0, 0.96, 0);
    j[J.hips].add(j[J.spine]);
    j[J.spine].position.set(0, 0.08, 0);
    j[J.spine].add(j[J.chest]);
    j[J.chest].position.set(0, 0.2, 0);
    j[J.chest].add(j[J.neck]);
    j[J.neck].position.set(0, 0.275, 0.005);
    j[J.neck].add(j[J.head]);
    j[J.head].position.set(0, 0.085, 0.01);

    j[J.chest].add(j[J.shoulderL]);
    j[J.shoulderL].position.set(BODY.shoulderX, BODY.shoulderY, -0.012);
    j[J.shoulderL].add(j[J.elbowL]);
    j[J.elbowL].position.set(0, -BODY.upperArm, 0);
    j[J.elbowL].add(j[J.wristL]);
    j[J.wristL].position.set(0, -BODY.forearm, 0);

    j[J.chest].add(j[J.shoulderR]);
    j[J.shoulderR].position.set(-BODY.shoulderX, BODY.shoulderY, -0.012);
    j[J.shoulderR].add(j[J.elbowR]);
    j[J.elbowR].position.set(0, -BODY.upperArm, 0);
    j[J.elbowR].add(j[J.wristR]);
    j[J.wristR].position.set(0, -BODY.forearm, 0);

    j[J.hips].add(j[J.hipL]);
    j[J.hipL].position.set(BODY.hipX, BODY.hipY, 0);
    j[J.hipL].add(j[J.kneeL]);
    j[J.kneeL].position.set(0, -BODY.thigh, 0);
    j[J.kneeL].add(j[J.ankleL]);
    j[J.ankleL].position.set(0, -BODY.shin, 0);

    j[J.hips].add(j[J.hipR]);
    j[J.hipR].position.set(-BODY.hipX, BODY.hipY, 0);
    j[J.hipR].add(j[J.kneeR]);
    j[J.kneeR].position.set(0, -BODY.thigh, 0);
    j[J.kneeR].add(j[J.ankleR]);
    j[J.ankleR].position.set(0, -BODY.shin, 0);

    // Body parts
    add(J.hips, g.pelvis, kit.trousers);
    add(J.spine, g.abdomen, kit.shirt);
    add(J.chest, g.chest, kit.shirt);
    add(J.chest, g.collar, kit.trim).position.set(0, 0.285, 0.004);
    add(J.neck, g.neck, skinMat, 'skin');
    add(J.head, g.skull, faceMat, 'face');
    add(J.head, g.nose, skinMat, 'skin');
    add(J.head, g.ear, skinMat, 'skin').position.set(0.089, 0.085, -0.004);
    add(J.head, g.ear, skinMat, 'skin').position.set(-0.089, 0.085, -0.004);

    const mg = useModel ? getModelGear() : null;
    if (opts.helmet && mg) {
      add(J.head, mg.helmet.shell, kit.helmet, undefined, true);
      add(J.head, mg.helmet.trim, lib.batGrip, undefined, true);
      add(J.head, mg.helmet.grille, lib.grille, undefined, true);
    } else if (opts.helmet) {
      fitHead(add(J.head, g.helmetShell, kit.helmet, undefined, true));
      fitHead(add(J.head, g.helmetPeak, kit.helmet, undefined, true));
      fitHead(add(J.head, g.grille, lib.grille, undefined, true));
    } else if (opts.cap) {
      fitHead(add(J.head, g.capCrown, kit.helmet, undefined, true), true);
      fitHead(add(J.head, g.capBrim, kit.helmet, undefined, true), true);
    } else {
      add(J.head, g.hair, hairMat, 'hair');
    }

    for (const side of ['L', 'R'] as const) {
      const L = side === 'L';
      add(L ? J.shoulderL : J.shoulderR, g.deltoid, kit.shirt);
      add(L ? J.shoulderL : J.shoulderR, g.upperArm, skinMat, 'skin');
      add(L ? J.shoulderL : J.shoulderR, g.sleeve, kit.shirt);
      add(L ? J.elbowL : J.elbowR, g.forearm, skinMat, 'skin');
      const wr = L ? J.wristL : J.wristR;
      const el = L ? J.elbowL : J.elbowR;
      if (mg && opts.gloves) {
        // the model's own hand is hidden: the glove *is* the hand
        const gl = opts.gloves === 'batting' ? mg.batGlove : mg.keepGlove;
        add(wr, gl.hand, kit.glove, undefined, true);
        add(el, gl.cuff, kit.glove, undefined, true);
        add(el, gl.band, kit.trim, undefined, true);
      } else if (opts.gloves === 'batting') {
        add(wr, g.batGlove, kit.glove, undefined, true).scale.setScalar(useModel ? 1.12 : 1);
      } else if (opts.gloves === 'keeping') {
        add(wr, g.keeperGlove, kit.glove, undefined, true).scale.setScalar(useModel ? 1.08 : 1);
      } else {
        add(wr, g.hand, skinMat, 'skin');
        add(wr, L ? g.thumb : g.thumbR, skinMat, 'skin');
      }
      add(L ? J.hipL : J.hipR, g.thigh, kit.trousers);
      add(L ? J.kneeL : J.kneeR, g.shin, kit.trousers);
      if (opts.pads) {
        add(L ? J.kneeL : J.kneeR, g.pad, kit.pad, undefined, true).scale.set(useModel ? 1.12 : 1, 1, useModel ? 1.12 : 1);
        add(L ? J.kneeL : J.kneeR, g.kneeRoll, kit.pad, undefined, true).scale.setScalar(useModel ? 1.1 : 1);
      }
      if (mg) {
        // proper cricket shoes replace the model's (bare) feet
        const an = L ? J.ankleL : J.ankleR;
        add(an, mg.shoe.upper, opts.darkShoes ? lib.shoeDark : lib.shoeWhite, undefined, true);
        add(an, mg.shoe.sole, lib.sole, undefined, true);
        add(an, mg.shoe.laces, lib.sole, undefined, true);
      } else add(L ? J.ankleL : J.ankleR, g.shoe, opts.darkShoes ? lib.shoeDark : lib.shoeWhite, undefined, true);
    }

    // ---- Build the skinned body in the bind (rest) pose ----
    root.updateMatrixWorld(true);
    j[J.hips].updateMatrixWorld(true);
    const buckets = new Map<THREE.Material, { geos: THREE.BufferGeometry[]; kind?: RigPart['kind'] }>();
    for (const part of this.parts) {
      const geo = part.geo.clone();
      geo.applyMatrix4(part.proxy.matrixWorld);
      const n = geo.attributes.position.count;
      const si = new Uint16Array(n * 4);
      const sw = new Float32Array(n * 4);
      for (let v = 0; v < n; v++) {
        si[v * 4] = part.joint;
        sw[v * 4] = 1;
      }
      geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
      geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
      let b = buckets.get(part.mat);
      if (!b) {
        b = { geos: [], kind: part.kind };
        buckets.set(part.mat, b);
      }
      b.geos.push(geo);
    }
    const perMat: THREE.BufferGeometry[] = [];
    this.bodyMaterials = [];
    for (const [mat, b] of buckets) {
      const merged = mergeGeometries(b.geos, false)!;
      b.geos.forEach((x) => x.dispose());
      const slot = perMat.length;
      perMat.push(merged);
      this.bodyMaterials.push(mat);
      if (b.kind === 'skin') this.skinSlots.push(slot);
      if (b.kind === 'face') this.faceSlots.push(slot);
      if (b.kind === 'hair') this.hairSlots.push(slot);
    }
    if (perMat.length === 0) {
      // nothing procedural to draw: keep an empty skinned mesh so the skeleton exists
      const g0 = new THREE.BufferGeometry();
      g0.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3));
      g0.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
      g0.setAttribute('skinIndex', new THREE.Uint16BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 4));
      g0.setAttribute('skinWeight', new THREE.Float32BufferAttribute([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], 4));
      g0.addGroup(0, 3, 0);
      perMat.push(g0);
      this.bodyMaterials.push(kit.shirt);
    }
    const bodyGeo = mergeGeometries(perMat, true)!;
    perMat.forEach((x) => x.dispose());
    const body = new THREE.SkinnedMesh(bodyGeo, this.bodyMaterials);
    body.castShadow = shadows;
    body.frustumCulled = false; // hips travel far from the root during run-ups
    body.add(j[J.hips]);
    root.add(body);
    root.updateMatrixWorld(true);
    body.bind(new THREE.Skeleton(j));
    this.body = body;

    if (opts.model) {
      const handMat = opts.gloves ? lib.hidden : skinMat;
      const mats: THREE.Material[] = [
        skinMat,
        lib.eyes,
        opts.helmet || opts.cap ? lib.hidden : hairMat,
        kit.shirt,
        kit.trousers,
        lib.hidden, // feet: replaced by the shoe gear
        lib.hidden,
        handMat,
      ];
      this.handIsSkin = !opts.gloves;
      (this as unknown as { modelMaterials: THREE.Material[] }).modelMaterials = mats;
      const mb = new ModelBody(opts.model, j, root, mats);
      mb.mesh.castShadow = shadows;
      (this as unknown as { model: ModelBody }).model = mb;
      // expressive mouth (opens on appeals)
      const mouth = new THREE.Mesh(MOUTH_GEO, lib.mouth);
      mouth.position.set(0, MOUTH_POS.y, MOUTH_POS.z);
      mouth.scale.set(1, 0.25, 1);
      j[J.head].add(mouth);
      (this as unknown as { mouth: THREE.Mesh }).mouth = mouth;
    }

    if (opts.bat) {
      const bat = new THREE.Group();
      for (const [geo, mat] of [
        [g.batBlade, lib.batWood],
        [g.batHandle, lib.batGrip],
      ] as const) {
        const m = new THREE.Mesh(geo, mat);
        m.castShadow = shadows;
        bat.add(m);
        this.rigidMeshes.push(m);
      }
      if (opts.bat === 'grip') {
        root.add(bat);
      } else {
        j[J.wristR].add(bat);
        bat.position.set(0, -0.06, 0.01);
        bat.rotation.set(0.15, 0, 0);
      }
      (this as unknown as { bat: THREE.Group | null }).bat = bat;
    }
  }

  setSkin(index: number): void {
    const i = ((index % SKIN_TONES.length) + SKIN_TONES.length) % SKIN_TONES.length;
    for (const s of this.skinSlots) this.bodyMaterials[s] = this.lib.skins[i];
    for (const s of this.faceSlots) this.bodyMaterials[s] = this.lib.faces[i];
    for (const s of this.hairSlots) this.bodyMaterials[s] = this.lib.hairs[i];
    if (this.modelMaterials) {
      this.modelMaterials[0] = this.lib.skins[i];
      if (this.modelMaterials[2] !== this.lib.hidden) this.modelMaterials[2] = this.lib.hairs[i];
      if (this.handIsSkin) this.modelMaterials[7] = this.lib.skins[i];
    }
    if (this.opacity < 1) this.setOpacity(this.opacity, true);
  }

  setShadows(on: boolean): void {
    this.shadowsOn = on;
    this.body.castShadow = on;
    if (this.model) this.model.mesh.castShadow = on;
    for (const m of this.rigidMeshes) m.castShadow = on;
  }

  /** Mouth opening 0..1 (appeal shouts). */
  setMouth(open: number): void {
    if (this.mouth) this.mouth.scale.set(1 + open * 0.15, 0.25 + open * 1.1, 1);
  }

  /** Fade the whole character (replay ghosting, umpire-view clearance). */
  setOpacity(a: number, force = false): void {
    const op = Math.max(0, Math.min(1, a));
    if (!force && Math.abs(op - this.opacity) < 0.005) return;
    this.opacity = op;
    const meshes: THREE.Mesh[] = [this.body, ...this.rigidMeshes];
    if (this.model) meshes.push(this.model.mesh);
    if (this.mouth) meshes.push(this.mouth);
    const opaqueOf = (m: THREE.Mesh, idx: number): THREE.Material => {
      if (m === this.body) return this.bodyMaterials[idx];
      if (this.model && m === this.model.mesh) return this.modelMaterials![idx];
      return (m.userData.opaque as THREE.Material[])[idx];
    };
    for (const m of meshes) {
      if (!m.userData.opaque) m.userData.opaque = ([] as THREE.Material[]).concat(m.material as THREE.Material);
      const n = Array.isArray(m.material) ? m.material.length : 1;
      const list: THREE.Material[] = [];
      for (let k = 0; k < n; k++) {
        const base = opaqueOf(m, k);
        if (op >= 0.999) {
          list.push(base);
          continue;
        }
        let c = this.fadeClones.get(base);
        if (!c) {
          c = base.clone();
          c.transparent = true;
          this.fadeClones.set(base, c);
        }
        const bc = base as THREE.MeshStandardMaterial;
        const cc = c as THREE.MeshStandardMaterial;
        if (bc.color && cc.color) cc.color.copy(bc.color);
        cc.map = bc.map ?? null;
        c.opacity = op;
        list.push(c);
      }
      if (m === this.body) {
        m.material = op >= 0.999 ? this.bodyMaterials : list;
      } else if (this.model && m === this.model.mesh) {
        m.material = op >= 0.999 ? this.modelMaterials! : list;
      } else {
        m.material = Array.isArray(m.material) ? list : list[0];
      }
      m.castShadow = op > 0.6 && this.shadowsOn && m !== this.mouth;
    }
  }

  /** Apply an authored (right-handed) pose. Mirrors internally for left-handers. */
  applyPose(pose: Pose): void {
    const s = this.mirrored ? mirrorPose(pose, this.scratch) : pose;
    const jn = this.joints;
    for (let i = 0; i < JOINT_COUNT; i++) {
      const o = i * 3;
      jn[i].rotation.set(s[o], s[o + 1], s[o + 2]);
    }
    // The head never turns or tilts sideways (it reads unnaturally on these faces):
    // it stays square to the shoulders, or at a fixed look (the batsman, toward the bowler).
    const hl = this.headLock;
    const sg = this.mirrored ? -1 : 1;
    jn[J.neck].rotation.y = hl === 'level' ? 0 : hl[0] * sg;
    jn[J.neck].rotation.z = hl === 'level' ? 0 : hl[1] * sg;
    jn[J.head].rotation.y = hl === 'level' ? 0 : hl[2] * sg;
    jn[J.head].rotation.z = hl === 'level' ? 0 : hl[3] * sg;
    jn[J.hips].position.set(s[C.hipsPos], s[C.hipsPos + 1], s[C.hipsPos + 2]);

    const useLegIK = s[C.legIK] > 0.5;
    const useArmIK = s[C.armIK] > 0.5 && this.batMode === 'grip' && this.bat;
    this.hasLegIK = useLegIK;

    if (this.batMode === 'grip' && this.bat) {
      const bat = this.bat;
      bat.position.set(s[C.batGrip], s[C.batGrip + 1], s[C.batGrip + 2]);
      _yA.set(-s[C.batTip], -s[C.batTip + 1], -s[C.batTip + 2]).normalize();
      _zA.set(s[C.batFace], s[C.batFace + 1], s[C.batFace + 2]);
      _zA.addScaledVector(_yA, -_zA.dot(_yA));
      if (_zA.lengthSq() < 1e-6) _zA.set(0, 0, 1);
      _zA.normalize();
      _xA.crossVectors(_yA, _zA);
      _m.makeBasis(_xA, _yA, _zA);
      bat.quaternion.setFromRotationMatrix(_m);
    }

    this.root.updateMatrixWorld(true);

    if (useLegIK) {
      this.solveLeg(true, s);
      this.solveLeg(false, s);
    }
    if (useArmIK) {
      this.solveArmsOnBat(s);
    }
    if (useLegIK || useArmIK) {
      this.root.updateMatrixWorld(true);
      if (useLegIK) {
        this.orientFoot(true, s[C.footL + 3]);
        this.orientFoot(false, s[C.footR + 3]);
      }
      if (useArmIK) {
        this.orientHandToBat(J.wristL, J.elbowL);
        this.orientHandToBat(J.wristR, J.elbowR);
      }
      this.root.updateMatrixWorld(true);
    }
    if (this.model) this.model.retarget(this.joints);
  }

  private solveLeg(left: boolean, s: Pose): void {
    const fo = left ? C.footL : C.footR;
    const hip = this.joints[left ? J.hipL : J.hipR];
    const knee = this.joints[left ? J.kneeL : J.kneeR];
    // ankle joint sits ~0.08 m above the ground contact point
    _target.set(s[fo], s[fo + 1] + BODY.ankleY, s[fo + 2]).applyMatrix4(this.root.matrixWorld);
    // knee points along the foot direction (plus a touch outward)
    const yaw = s[fo + 3];
    const out = left ? 0.25 : -0.25;
    _pole.set(Math.sin(yaw) + out, 0.1, Math.cos(yaw));
    _yawQ.setFromRotationMatrix(this.root.matrixWorld);
    _pole.applyQuaternion(_yawQ);
    solveTwoBone(hip, knee, BODY.thigh, BODY.shin, _target, _pole, -1);
  }

  private solveArmsOnBat(s: Pose): void {
    const bat = this.bat!;
    // world grip & bat axis (toward toe)
    _v1.set(0, 0, 0).applyMatrix4(bat.matrixWorld);
    _v2.set(0, -1, 0).transformDirection(bat.matrixWorld);
    const topLeft = !this.mirrored;
    const topSh = topLeft ? J.shoulderL : J.shoulderR;
    const topEl = topLeft ? J.elbowL : J.elbowR;
    const botSh = topLeft ? J.shoulderR : J.shoulderL;
    const botEl = topLeft ? J.elbowR : J.elbowL;
    _yawQ.setFromRotationMatrix(this.root.matrixWorld);

    // top hand
    _target.copy(_v1).addScaledVector(_v2, -0.03);
    const pTop = topLeft ? C.poleL : C.poleR;
    _pole.set(s[pTop], s[pTop + 1], s[pTop + 2]).applyQuaternion(_yawQ);
    solveTwoBone(this.joints[topSh], this.joints[topEl], BODY.upperArm, BODY.forearm, _target, _pole, 1);
    // bottom hand
    _target.copy(_v1).addScaledVector(_v2, 0.085);
    const pBot = topLeft ? C.poleR : C.poleL;
    _pole.set(s[pBot], s[pBot + 1], s[pBot + 2]).applyQuaternion(_yawQ);
    solveTwoBone(this.joints[botSh], this.joints[botEl], BODY.upperArm, BODY.forearm, _target, _pole, 1);
  }

  private orientFoot(left: boolean, yaw: number): void {
    const knee = this.joints[left ? J.kneeL : J.kneeR];
    const ankle = this.joints[left ? J.ankleL : J.ankleR];
    _q1.setFromRotationMatrix(this.root.matrixWorld);
    _yawQ.setFromAxisAngle(_UP, yaw);
    _q1.multiply(_yawQ);
    _q2.setFromRotationMatrix(knee.matrixWorld).invert();
    ankle.quaternion.copy(_q2.multiply(_q1));
  }

  private orientHandToBat(wristIdx: number, elbowIdx: number): void {
    const bat = this.bat!;
    _q1.setFromRotationMatrix(bat.matrixWorld);
    _q2.setFromRotationMatrix(this.joints[elbowIdx].matrixWorld).invert();
    this.joints[wristIdx].quaternion.copy(_q2.multiply(_q1));
  }

  /** World position of a point in a joint's local frame (valid after applyPose). */
  jointWorld(jointIdx: number, lx: number, ly: number, lz: number, out: THREE.Vector3): THREE.Vector3 {
    return out.set(lx, ly, lz).applyMatrix4(this.joints[jointIdx].matrixWorld);
  }

  /** Hand that holds the ball (bowlers): right unless mirrored. */
  bowlingWrist(): number {
    return this.mirrored ? J.wristL : J.wristR;
  }

  /** Front (bowler-side) leg for a batsman. */
  frontKnee(): number {
    return this.mirrored ? J.kneeR : J.kneeL;
  }
  frontAnkle(): number {
    return this.mirrored ? J.ankleR : J.ankleL;
  }

  get usesLegIK(): boolean {
    return this.hasLegIK;
  }
}

/**
 * Analytic two-bone IK in world space.
 * bendSign = +1 for arms (forearm folds toward local +Z), -1 for legs (shin folds toward -Z).
 */
export function solveTwoBone(
  upper: THREE.Object3D,
  lower: THREE.Object3D,
  L1: number,
  L2: number,
  target: THREE.Vector3,
  poleDir: THREE.Vector3,
  bendSign: 1 | -1
): void {
  const parent = upper.parent!;
  _sW.copy(upper.position).applyMatrix4(parent.matrixWorld);
  _dir.subVectors(target, _sW);
  let dist = _dir.length();
  if (dist < 1e-5) _dir.set(0, -1, 0);
  else _dir.multiplyScalar(1 / dist);
  dist = Math.min(Math.max(dist, 0.03), (L1 + L2) * 0.9995);

  const cosA = Math.min(1, Math.max(-1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
  const a = Math.acos(cosA);
  const cosE = Math.min(1, Math.max(-1, (L1 * L1 + L2 * L2 - dist * dist) / (2 * L1 * L2)));
  const bend = Math.PI - Math.acos(cosE);

  _n.copy(poleDir).addScaledVector(_dir, -poleDir.dot(_dir));
  if (_n.lengthSq() < 1e-8) {
    _n.set(0, 0, 1).addScaledVector(_dir, -_dir.z);
    if (_n.lengthSq() < 1e-8) _n.set(1, 0, 0);
  }
  _n.normalize();

  _u.copy(_dir).multiplyScalar(Math.cos(a)).addScaledVector(_n, Math.sin(a));
  _fold.copy(_dir).addScaledVector(_u, -_dir.dot(_u));
  if (_fold.lengthSq() < 1e-8) _fold.copy(_n).negate();
  _fold.normalize();

  _yA.copy(_u).negate();
  _zA.copy(_fold).multiplyScalar(bendSign);
  _xA.crossVectors(_yA, _zA);
  _m.makeBasis(_xA, _yA, _zA);
  _q1.setFromRotationMatrix(_m);
  _q2.setFromRotationMatrix(parent.matrixWorld).invert();
  upper.quaternion.copy(_q2.multiply(_q1));
  lower.rotation.set(-bendSign * bend, 0, 0);
  // refresh this chain's matrices so subsequent queries are valid
  upper.updateMatrixWorld(true);
}

// ---------------------------------------------------------------------------
// Static (merged) figure for far-away fielders: one mesh, ~5 draw calls.
// ---------------------------------------------------------------------------
export function bakeFigure(
  lib: RigMaterialLibrary,
  kit: KitMaterials,
  pose: Pose,
  opts: RigOptions
): { geometry: THREE.BufferGeometry; materials: THREE.Material[] } {
  const rig = new HumanRig(lib, kit, { ...opts, detail: 'low', shadows: false });
  rig.applyPose(pose);
  rig.root.updateMatrixWorld(true);
  const buckets = new Map<THREE.Material, THREE.BufferGeometry[]>();
  for (const part of rig.parts) {
    const g = part.geo.clone();
    g.applyMatrix4(part.proxy.matrixWorld);
    let list = buckets.get(part.mat);
    if (!list) {
      list = [];
      buckets.set(part.mat, list);
    }
    list.push(g);
  }
  if (rig.model) {
    const mesh = rig.model.mesh;
    mesh.updateMatrixWorld(true);
    const src = mesh.geometry;
    const v = new THREE.Vector3();
    const mats = mesh.material as THREE.Material[];
    for (const grp of src.groups) {
      const pos = new Float32Array(grp.count * 3);
      for (let i = 0; i < grp.count; i++) {
        mesh.getVertexPosition(grp.start + i, v);
        v.applyMatrix4(mesh.matrixWorld);
        pos[i * 3] = v.x;
        pos[i * 3 + 1] = v.y;
        pos[i * 3 + 2] = v.z;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      smoothNormals(g);
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(grp.count * 2), 2));
      const idx: number[] = [];
      for (let i = 0; i < grp.count; i++) idx.push(i);
      g.setIndex(idx);
      const mat = mats[grp.materialIndex ?? 0];
      if (mat === lib.hidden) continue;
      let list = buckets.get(mat);
      if (!list) {
        list = [];
        buckets.set(mat, list);
      }
      list.push(g);
    }
  }
  const perMat: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  for (const [mat, list] of buckets) {
    const merged = mergeGeometries(list, false);
    list.forEach((g) => g.dispose());
    if (merged) {
      perMat.push(merged);
      materials.push(mat);
    }
  }
  const geometry = mergeGeometries(perMat, true)!;
  perMat.forEach((g) => g.dispose());
  rig.body.geometry.dispose();
  rig.body.skeleton.dispose();
  return { geometry, materials };
}


