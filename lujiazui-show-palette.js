import * as THREE from './three.module.js';
import {showCue} from './show-cues.js';

// Refined, Photographic Shanghai Lujiazui Night Light-Show Palette Controller
// Cycles smoothly every 18s (14s hold + 4s silky crossfade) across 4 curated luxury Bund skyline moods.
// Key art-direction rule: NEVER wash out glass skyscrapers into radioactive solid neon blocks!
//   - 85% of Lujiazui towers showcase razor-crisp dark-glass architectural interior lighting + synced 3D crowns.
//   - Flagship riverfront LED media facades + 3D rooftop crowns + landmark accents shift gracefully in unison.
export const LUJIAZUI_PHASES = [
  {
    name: '鎏金魔都',
    // Flagship media walls & subtle crown/upper-cornice architectural light-show accents
    washA: new THREE.Color('#2668d8'),
    washB: new THREE.Color('#e8a444'),
    crownA: new THREE.Color('#6cb8ff'),
    crownB: new THREE.Color('#ffda82'),
    washOpacity: 0.34,
    mediaOpacity: 0.56,
    interiorTint0: new THREE.Color('#fff9ee'),
    interiorTint1: new THREE.Color('#f4f9ff'),
    pearl: new THREE.Color('#ff489e'),
    pearlSpire: new THREE.Color('#a6ecff'),
    jinmao: new THREE.Color('#ffcf6a'),
    swfc: new THREE.Color('#4aa8ff'),
    swfcRim: new THREE.Color('#7cd6ff'),
    shanghai: new THREE.Color('#eef6ff'),
    aurora: new THREE.Color('#dcefff')
  },
  {
    name: '赛博幻彩',
    // Tasteful Shanghai Bund deep sapphire-cobalt & royal-amethyst architectural light show (zero cartoon purple!)
    washA: new THREE.Color('#5a38e8'),
    washB: new THREE.Color('#18b8f0'),
    crownA: new THREE.Color('#9c78ff'),
    crownB: new THREE.Color('#4ce6ff'),
    washOpacity: 0.42,
    mediaOpacity: 0.68,
    interiorTint0: new THREE.Color('#ebefff'),
    interiorTint1: new THREE.Color('#dff5ff'),
    pearl: new THREE.Color('#c852ff'),
    pearlSpire: new THREE.Color('#66f2ff'),
    // Jin Mao ALWAYS retains refined champagne-platinum luxury (never chalky grey!)
    jinmao: new THREE.Color('#f0dca8'),
    swfc: new THREE.Color('#2cd4ff'),
    swfcRim: new THREE.Color('#84f2ff'),
    shanghai: new THREE.Color('#b8e6ff'),
    aurora: new THREE.Color('#9ec8ff')
  },
  {
    name: '跨年盛典',
    // Refined Shanghai New Year's Eve Ruby-Crimson & Imperial Champagne-Gold gala
    washA: new THREE.Color('#d82848'),
    washB: new THREE.Color('#f0ac38'),
    crownA: new THREE.Color('#ff546e'),
    crownB: new THREE.Color('#ffd86e'),
    washOpacity: 0.40,
    mediaOpacity: 0.66,
    interiorTint0: new THREE.Color('#ffecd0'),
    interiorTint1: new THREE.Color('#ffe4da'),
    pearl: new THREE.Color('#ff3464'),
    pearlSpire: new THREE.Color('#ffe89c'),
    jinmao: new THREE.Color('#ffd258'),
    swfc: new THREE.Color('#e69a52'),
    swfcRim: new THREE.Color('#ffd688'),
    shanghai: new THREE.Color('#ffebb4'),
    aurora: new THREE.Color('#ffaa8e')
  },
  {
    name: '高定内透',
    // Ultra-refined architectural photography mode (Reference Image 2: pure interior-lit dark glass skyline!)
    washA: new THREE.Color('#2c5a9e'),
    washB: new THREE.Color('#d4b274'),
    crownA: new THREE.Color('#8ac0f4'),
    crownB: new THREE.Color('#f2d698'),
    washOpacity: 0.08,
    mediaOpacity: 0.24,
    interiorTint0: new THREE.Color('#ffffff'),
    interiorTint1: new THREE.Color('#f6faff'),
    pearl: new THREE.Color('#e6589c'),
    pearlSpire: new THREE.Color('#bfeaff'),
    jinmao: new THREE.Color('#f5d58c'),
    swfc: new THREE.Color('#5a98d8'),
    swfcRim: new THREE.Color('#90c8f6'),
    shanghai: new THREE.Color('#f2f7fc'),
    aurora: new THREE.Color('#e2f0ff')
  }
];

const HOLD_SEC = 14;
const FADE_SEC = 4;
const PHASE_SEC = HOLD_SEC + FADE_SEC;
let forcedPhase = null;

export function setLujiazuiPhase(index) {
  forcedPhase = (index === null || index === undefined) ? null : ((Math.floor(index) % LUJIAZUI_PHASES.length) + LUJIAZUI_PHASES.length) % LUJIAZUI_PHASES.length;
  return forcedPhase;
}

export function getLujiazuiPhase() {
  return forcedPhase;
}

const out = {
  phaseIndex: 0,
  name: LUJIAZUI_PHASES[0].name,
  washA: new THREE.Color(),
  washB: new THREE.Color(),
  crownA: new THREE.Color(),
  crownB: new THREE.Color(),
  washOpacity: 0.34,
  mediaOpacity: 0.56,
  interiorTint0: new THREE.Color('#ffffff'),
  interiorTint1: new THREE.Color('#ffffff'),
  pearl: new THREE.Color(),
  pearlSpire: new THREE.Color(),
  jinmao: new THREE.Color(),
  swfc: new THREE.Color(),
  swfcRim: new THREE.Color(),
  shanghai: new THREE.Color(),
  aurora: new THREE.Color()
};

export function sampleLujiazuiPalette(elapsed = 0, { festival = false, showTime = 0 } = {}) {
  if (festival) {
    const cue = showCue(showTime);
    const l = 0.60 * cue.brightness;
    out.phaseIndex = -1;
    out.name = '跨年灯光秀';
    out.washA.setHSL(cue.hue, 0.80, l);
    out.washB.setHSL(cue.hue, 0.80, l);
    out.crownA.setHSL(cue.hue, 0.85, Math.min(0.84, l + 0.16));
    out.crownB.setHSL(cue.hue, 0.85, Math.min(0.84, l + 0.16));
    out.washOpacity = 0.50;
    out.mediaOpacity = 0.74;
    out.interiorTint0.setHSL(cue.hue, 0.28, 0.92);
    out.interiorTint1.setHSL(cue.hue, 0.28, 0.92);
    out.pearl.setHSL(cue.hue, 0.88, 0.62 * cue.brightness);
    out.pearlSpire.set('#ffffff');
    out.jinmao.setHSL((cue.hue + 0.08) % 1, 0.72, Math.min(0.76, l + 0.12));
    out.swfc.setHSL(cue.hue, 0.80, l);
    out.swfcRim.setHSL(cue.hue, 0.90, Math.min(0.85, l + 0.16));
    out.shanghai.setHSL(cue.hue, 0.68, Math.min(0.86, l + 0.18));
    out.aurora.setHSL(cue.hue, 0.60, Math.min(0.88, l + 0.20));
    return out;
  }
  const n = LUJIAZUI_PHASES.length;
  let i0, i1, blend;
  if (forcedPhase !== null) {
    i0 = i1 = forcedPhase;
    blend = 0;
  } else {
    const cycle = ((elapsed || 0) % (n * PHASE_SEC) + n * PHASE_SEC) % (n * PHASE_SEC);
    i0 = Math.floor(cycle / PHASE_SEC) % n;
    i1 = (i0 + 1) % n;
    const local = cycle - i0 * PHASE_SEC;
    const raw = local > HOLD_SEC ? (local - HOLD_SEC) / FADE_SEC : 0;
    blend = raw * raw * (3 - 2 * raw);
  }
  const a = LUJIAZUI_PHASES[i0], b = LUJIAZUI_PHASES[i1];
  out.phaseIndex = i0;
  out.name = a.name;
  out.washA.copy(a.washA).lerp(b.washA, blend);
  out.washB.copy(a.washB).lerp(b.washB, blend);
  out.crownA.copy(a.crownA).lerp(b.crownA, blend);
  out.crownB.copy(a.crownB).lerp(b.crownB, blend);
  out.washOpacity = a.washOpacity + (b.washOpacity - a.washOpacity) * blend;
  out.mediaOpacity = a.mediaOpacity + (b.mediaOpacity - a.mediaOpacity) * blend;
  out.interiorTint0.copy(a.interiorTint0).lerp(b.interiorTint0, blend);
  out.interiorTint1.copy(a.interiorTint1).lerp(b.interiorTint1, blend);
  out.pearl.copy(a.pearl).lerp(b.pearl, blend);
  out.pearlSpire.copy(a.pearlSpire).lerp(b.pearlSpire, blend);
  out.jinmao.copy(a.jinmao).lerp(b.jinmao, blend);
  out.swfc.copy(a.swfc).lerp(b.swfc, blend);
  out.swfcRim.copy(a.swfcRim).lerp(b.swfcRim, blend);
  out.shanghai.copy(a.shanghai).lerp(b.shanghai, blend);
  out.aurora.copy(a.aurora).lerp(b.aurora, blend);
  return out;
}
