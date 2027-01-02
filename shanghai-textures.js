// Procedural architectural textures and heritage signage for Shanghai The Bund & Nanjing Road.
import * as THREE from './three.module.js';

// Single master switch for seasonal "Winter New Year & Luxury Holiday Lighting" decor (set false post-holidays to cleanly restore classic street!)
export const WINTER_HOLIDAY_DECOR = true;

const cache = new Map();

// One small shared, neutral curtain-wall tile. Tint stays in each existing
// facade material; world-sized UVs live in geometry, never texture.repeat.
export function getCurtainWallTexture(){
 return getCachedTexture('curtain-wall-finish', (ctx,w,h)=>{
  ctx.fillStyle='#e7eff1';ctx.fillRect(0,0,w,h);
  for(let row=0;row<2;row++)for(let col=0;col<4;col++){
   const x=col*w/4,y=row*h/2,bw=w/4,bh=h/2;
   ctx.fillStyle=(row+col)%3===0?'#ccdce1':(row+col)%3===1?'#e2eef1':'#dae6e9';ctx.fillRect(x+2,y+2,bw-3,bh-3);
   ctx.fillStyle='#ffffff24';ctx.fillRect(x+3,y+3,bw-7,Math.round(bh*.32));
   ctx.fillStyle='#536c7b66';ctx.fillRect(x,y,bw,1);ctx.fillRect(x,y,1,bh);
   ctx.fillStyle='#f8ffffb0';ctx.fillRect(x+1,y+1,1,bh-1);ctx.fillRect(x+1,y+1,bw-1,1);
   ctx.fillStyle='#8ca2ae65';ctx.fillRect(x+2,y+bh-9,bw-3,6);
   ctx.fillStyle='#ffffff44';ctx.fillRect(x+bw-5,y+5,2,bh-15);
  }
 },128,128);
}

// Helper to create and cache CanvasTextures
function getCachedTexture(key, drawFn, width = 256, height = 256) {
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  cache.set(key, texture);
  return texture;
}

// 1. Neoclassical Bund granite facade texture (512x512 carved Hong Kong/Suzhou ashlar stone courses & chiselled relief)
export function getBundGraniteTexture(tone = 'warm') {
  const baseColor = tone === 'warm' ? '#dad0b8' : '#c8c3b6';
  const tex = getCachedTexture(`bund-granite-hd-${tone}`, (ctx, w, h) => {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);

    // Subtle per-block limestone/granite tonal variation so masonry reads as real cut stone blocks
    let seed = 42;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const blockH = 32;
    for (let row = 0; row < h / blockH; row++) {
      const y = row * blockH;
      const offset = (row & 1) ? 32 : 0;
      for (let x = -32; x < w; x += 64) {
        const bx = x + offset;
        const v = (rand() - 0.5) * 16;
        const r = Math.max(0, Math.min(255, (tone === 'warm' ? 218 : 200) + v));
        const g = Math.max(0, Math.min(255, (tone === 'warm' ? 206 : 194) + v * 0.94));
        const b = Math.max(0, Math.min(255, (tone === 'warm' ? 180 : 178) + v * 0.85));
        ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
        ctx.fillRect(bx, y, 64, blockH);
        // Subtle top bevel catch-light & bottom bevel recess inside each stone block
        ctx.fillStyle = 'rgba(255, 250, 236, 0.28)';
        ctx.fillRect(bx + 2, y + 3, 60, 2);
        ctx.fillStyle = 'rgba(54, 44, 30, 0.16)';
        ctx.fillRect(bx + 2, y + blockH - 4, 60, 2);
      }
    }

    // Crisp micro-chiselled granite mineral grain
    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        const r = rand();
        if (r > 0.72) {
          ctx.fillStyle = `rgba(255, 252, 240, ${(r - 0.72) * 0.65})`;
          ctx.fillRect(x, y, 2, 2);
        } else if (r < 0.26) {
          ctx.fillStyle = `rgba(48, 39, 28, ${(0.26 - r) * 0.75})`;
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }

    // Deep recessed horizontal & staggered vertical ashlar mortar joints
    for (let y = 0; y < h; y += blockH) {
      ctx.fillStyle = 'rgba(38, 31, 22, 0.56)';
      ctx.fillRect(0, y, w, 2);
      ctx.fillStyle = 'rgba(255, 250, 238, 0.52)';
      ctx.fillRect(0, y + 2, w, 1.5);
      const offset = ((y / blockH) % 2 === 0) ? 0 : 32;
      for (let x = offset; x < w; x += 64) {
        ctx.fillStyle = 'rgba(38, 31, 22, 0.42)';
        ctx.fillRect(x, y, 2, blockH);
        ctx.fillStyle = 'rgba(255, 250, 238, 0.34)';
        ctx.fillRect(x + 2, y, 1, blockH);
      }
    }

    // Refined recessed classical pilaster border edge shading
    ctx.fillStyle = 'rgba(34, 27, 19, 0.24)';
    ctx.fillRect(0, 0, 4, h);
    ctx.fillRect(w - 4, 0, 4, h);
    ctx.fillStyle = 'rgba(255, 250, 236, 0.26)';
    ctx.fillRect(4, 0, 6, h);
    ctx.fillRect(w - 10, 0, 6, h);
  }, 512, 512);
  tex.anisotropy = 8;
  return tex;
}

// 2. Peace Hotel & Customs House iconic oxidized verdigris-copper roof texture (512x512 standing-seam ribs)
export function getPeaceCopperRoofTexture() {
  const tex = getCachedTexture('peace-copper-roof-hd-v2', (ctx, w, h) => {
    const grad = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (grad?.addColorStop) {
      grad.addColorStop(0.0, '#46a384');
      grad.addColorStop(0.35, '#328268');
      grad.addColorStop(0.75, '#256651');
      grad.addColorStop(1.0, '#1d5140');
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = '#2e7860';
    }
    ctx.fillRect(0, 0, w, h);

    // Subtle verdigris copper patina clouding
    let seed = 101;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 420; i++) {
      const rx = rand() * w, ry = rand() * h, rad = 5 + rand() * 14;
      ctx.fillStyle = rand() > 0.48 ? 'rgba(116, 224, 186, 0.16)' : 'rgba(16, 48, 36, 0.20)';
      if (ctx.beginPath && ctx.arc) {
        ctx.beginPath();
        ctx.arc(rx, ry, rad, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(rx - rad / 2, ry - rad / 2, rad, rad);
      }
    }

    // Crisp classical standing-seam copper ribs (catch light on left, shadow return on right)
    for (let x = 0; x < w; x += 16) {
      ctx.fillStyle = 'rgba(10, 32, 24, 0.72)';
      ctx.fillRect(x, 0, 2, h);
      ctx.fillStyle = 'rgba(155, 242, 208, 0.62)';
      ctx.fillRect(x + 2, 0, 2, h);
      ctx.fillStyle = 'rgba(255, 238, 178, 0.16)';
      ctx.fillRect(x + 4, 0, 1, h);
    }

    // Horizontal soldered copper sheet lock-seams & Art Deco ornamental lower trim band
    for (let y = 0; y < h; y += 44) {
      ctx.fillStyle = 'rgba(12, 34, 26, 0.45)';
      ctx.fillRect(0, y, w, 2);
      ctx.fillStyle = 'rgba(148, 236, 202, 0.36)';
      ctx.fillRect(0, y + 2, w, 1);
    }
    ctx.fillStyle = 'rgba(235, 198, 114, 0.34)';
    ctx.fillRect(0, h - 18, w, 6);
  }, 512, 512);
  tex.anisotropy = 8;
  return tex;
}

// 3. Classical historic window texture (arched stone mouldings & multi-pane glazing)
export function getHistoricWindowTexture(night = false) {
  return getCachedTexture(`historic-window-${night}`, (ctx, w, h) => {
    // Masonry surround (warm cream sandstone window casing matching reference)
    ctx.fillStyle = '#ddd3ba';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c5b99d';
    ctx.fillRect(0, 0, w, 8);
    ctx.fillRect(0, h - 14, w, 14);

    // Deep dark timber window recess
    ctx.fillStyle = '#241d17';
    ctx.fillRect(14, 14, w - 28, h - 28);

    // Glass panes (night: warm sunlit-amber room interior glow, day: deep cool slate glass)
    const glassGrad = ctx.createRadialGradient
      ? ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.5, w * 0.68)
      : (ctx.createLinearGradient ? ctx.createLinearGradient(0, 16, 0, h - 16) : null);
    if (glassGrad?.addColorStop) {
      if (night) {
        glassGrad.addColorStop(0, '#fffce3');
        glassGrad.addColorStop(0.45, '#ffe38e');
        glassGrad.addColorStop(0.84, '#e5a442');
        glassGrad.addColorStop(1, '#a96c24');
      } else {
        glassGrad.addColorStop(0, '#557485');
        glassGrad.addColorStop(0.5, '#37505e');
        glassGrad.addColorStop(1, '#1f303a');
      }
      ctx.fillStyle = glassGrad;
    } else {
      ctx.fillStyle = night ? '#ffe38e' : '#37505e';
    }
    ctx.fillRect(18, 18, w - 36, h - 36);

    // Subtle warm interior room depth curtains / top valence shadow
    if (night) {
      ctx.fillStyle = 'rgba(72, 42, 16, 0.20)';
      ctx.fillRect(18, 18, 14, h - 36);
      ctx.fillRect(w - 32, 18, 14, h - 36);
      ctx.fillRect(18, 18, w - 36, 12);
    }

    // Crisp dark-bronze rectangular French 6-pane mullions & transoms (2 cols x 3 rows, matching reference!)
    ctx.fillStyle = '#201710';
    ctx.fillRect(w / 2 - 4, 16, 8, h - 32);
    ctx.fillRect(16, Math.round(h * 0.35) - 4, w - 32, 8);
    ctx.fillRect(16, Math.round(h * 0.67) - 3, w - 32, 7);

    // Subtle glass reflection highlight
    if (!night && ctx.beginPath && ctx.moveTo && ctx.lineTo) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.beginPath();
      ctx.moveTo(26, 26);
      ctx.lineTo(w * 0.45, 26);
      ctx.lineTo(26, h * 0.65);
      ctx.closePath?.();
      ctx.fill();
    }
    // Recessed sash, sill and radiating fanlight, retained in the same 256px tile.
    ctx.fillStyle=night?'#593e1b55':'#142a3955';ctx.fillRect(23,24,8,h-49);ctx.fillRect(w-31,24,7,h-49);
    ctx.fillStyle='#f2e8cd';ctx.fillRect(10,h-14,w-20,3);ctx.fillStyle='#766d59';ctx.fillRect(10,h-11,w-20,3);
    ctx.fillStyle='#ded4bd';ctx.fillRect(w/2-10,3,20,12);ctx.fillStyle='#f8edcc';ctx.fillRect(w/2-8,4,16,2);
    if(ctx.beginPath&&ctx.moveTo&&ctx.lineTo&&ctx.stroke){ctx.strokeStyle=night?'#785428':'#253b47';ctx.lineWidth=2;for(let i=1;i<6;i++){const a=Math.PI+i*Math.PI/6;ctx.beginPath();ctx.moveTo(w/2,h*.38);ctx.lineTo(w/2+Math.cos(a)*w*.27,h*.38+Math.sin(a)*w*.27);ctx.stroke();}}
    ctx.fillStyle=night?'#fff4ca22':'#ffffff18';for(const x of [35,w/2+9])ctx.fillRect(x,h*.43,w*.14,2);
  });
}

// 4. European striped awning texture for Nanjing Road shops
export function getStripedAwningTexture(primary = '#a32b2b', secondary = '#f7f4ea') {
  return getCachedTexture(`awning-${primary}-${secondary}`, (ctx, w, h) => {
    ctx.fillStyle = secondary;
    ctx.fillRect(0, 0, w, h);
    const stripeW = 24;
    ctx.fillStyle = primary;
    for (let x = 0; x < w; x += stripeW * 2) {
      ctx.fillRect(x, 0, stripeW, h);
    }
    const shadow = ctx.createLinearGradient ? ctx.createLinearGradient(0, h - 16, 0, h) : null;
    if (shadow?.addColorStop) {
      shadow.addColorStop(0, 'rgba(0, 0, 0, 0)');
      shadow.addColorStop(1, 'rgba(0, 0, 0, 0.45)');
      ctx.fillStyle = shadow;
      ctx.fillRect(0, h - 16, w, 16);
    }
  });
}

// 5. Nanjing Road historic boutique showcase window (沈大成 / 老凤祥 / 永安百货等)
export function getShowcaseDisplayTexture(night = false) {
  return getCachedTexture(`showcase-display-${night}`, (ctx, w, h) => {
    ctx.fillStyle = '#1c1b18';
    ctx.fillRect(0, 0, w, h);

    // Polished brass outer frame
    ctx.fillStyle = '#bda056';
    ctx.fillRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#dfc37a';
    ctx.fillRect(12, 12, w - 24, h - 24);

    // Showcase interior display space
    const bgGrad = ctx.createRadialGradient ? ctx.createRadialGradient(w / 2, h * 0.6, 10, w / 2, h * 0.6, w * 0.6) : null;
    if (bgGrad?.addColorStop) {
      if (night) {
        bgGrad.addColorStop(0, '#fff4cb');
        bgGrad.addColorStop(0.6, '#ffd57d');
        bgGrad.addColorStop(1, '#8f6828');
      } else {
        bgGrad.addColorStop(0, '#ede5d0');
        bgGrad.addColorStop(0.7, '#baa98f');
        bgGrad.addColorStop(1, '#665742');
      }
      ctx.fillStyle = bgGrad;
    } else {
      ctx.fillStyle = night ? '#ffd57d' : '#baa98f';
    }
    ctx.fillRect(18, 18, w - 36, h - 36);

    // Velvet pedestal stand
    ctx.fillStyle = '#6b1923';
    ctx.fillRect(w * 0.22, h * 0.58, w * 0.56, h * 0.25);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(w * 0.22, h * 0.58, w * 0.56, 3);
  });
}

// 5b. Nanjing Road Luxury Storefront Entrance & Showroom (法式大橱窗与璀璨内景)
export function getLuxuryStorefrontTexture(brand = {}, night = false) {
  const brandName = brand.name || '老凤祥';
  const key = `luxury-storefront-${brandName}-${night}`;
  return getCachedTexture(key, (ctx, w, h) => {
    // 1. Base facade background: Classical sandstone / granite portal
    ctx.fillStyle = night ? '#28221c' : '#dfd7c5';
    ctx.fillRect(0, 0, w, h);

    // Subtle stone joint line
    ctx.fillStyle = night ? '#1a1612' : '#c9bfab';
    ctx.fillRect(0, h * 0.12, w, 2);

    // 2. Brass Lintel & Cornice
    ctx.fillStyle = night ? '#7d6129' : '#b8943f';
    ctx.fillRect(w * 0.04, h * 0.12, w * 0.92, 10);
    ctx.fillStyle = night ? '#9e7d38' : '#e0bd60';
    ctx.fillRect(w * 0.04, h * 0.12 + 2, w * 0.92, 4);

    // Flanking Pilasters (brass-trimmed columns)
    const colW = w * 0.07;
    for (const cx of [w * 0.04, w * 0.96 - colW]) {
      ctx.fillStyle = night ? '#30261e' : '#cec3ad';
      ctx.fillRect(cx, h * 0.12, colW, h * 0.88);
      ctx.fillStyle = night ? '#7d6129' : '#c5a34e';
      ctx.fillRect(cx, h * 0.12, colW, 8);
      ctx.fillRect(cx, h - 16, colW, 16);
      ctx.fillRect(cx + colW / 2 - 1, h * 0.14, 2, h * 0.84);
    }

    // 3. Central Grand Showroom (Illuminated Interior)
    const doorX = w * 0.32, doorW = w * 0.36, doorY = h * 0.16, doorH = h * 0.84;
    // Warm interior showroom depth gradient
    const showGrad = ctx.createRadialGradient ? ctx.createRadialGradient(doorX + doorW / 2, doorY + doorH * 0.4, 15, doorX + doorW / 2, doorY + doorH * 0.5, doorW * 0.85) : null;
    if (showGrad?.addColorStop) {
      if (night) {
        showGrad.addColorStop(0, '#fff4cb');
        showGrad.addColorStop(0.35, '#ffdd7b');
        showGrad.addColorStop(0.75, '#c99632');
        showGrad.addColorStop(1, '#5a3b12');
      } else {
        showGrad.addColorStop(0, '#fff8e3');
        showGrad.addColorStop(0.4, '#fae6b8');
        showGrad.addColorStop(0.8, '#d6b77c');
        showGrad.addColorStop(1, '#8f7042');
      }
      ctx.fillStyle = showGrad;
    } else {
      ctx.fillStyle = night ? '#ffdd7b' : '#fae6b8';
    }
    ctx.fillRect(doorX, doorY, doorW, doorH);

    // Ornate coffered ceiling & crystal chandelier glow
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    if (ctx.beginPath && ctx.arc && ctx.fill) {
      ctx.beginPath();
      ctx.arc(doorX + doorW / 2, doorY + 18, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    // Chandelier crystal droplets / tiers
    ctx.fillStyle = night ? '#fffcee' : '#ffffff';
    ctx.fillRect(doorX + doorW / 2 - 8, doorY + 30, 16, 4);
    ctx.fillRect(doorX + doorW / 2 - 5, doorY + 35, 10, 3);
    ctx.fillRect(doorX + doorW / 2 - 2, doorY + 39, 4, 3);

    // Luxury interior back wall: Walnut display cabinets & backlit tiers
    ctx.fillStyle = night ? '#4d3013' : '#694622';
    ctx.fillRect(doorX + 8, doorY + 48, doorW - 16, doorH * 0.45);
    // Backlit glass shelves with glowing gold / jade / porcelain items
    for (let sy = doorY + 68; sy < doorY + doorH * 0.42; sy += 26) {
      ctx.fillStyle = night ? '#ffe999' : '#fff3cf';
      ctx.fillRect(doorX + 12, sy, doorW - 24, 2);
      // Display items on shelf
      for (let ix = doorX + 22; ix < doorX + doorW - 24; ix += 22) {
        ctx.fillStyle = '#e5b839';
        ctx.fillRect(ix, sy - 10, 7, 10);
        ctx.fillStyle = '#4ae290';
        ctx.fillRect(ix + 11, sy - 8, 6, 8);
      }
    }

    // Italian Diamond Checkered Marble Floor (in perspective)
    const floorY = doorY + doorH * 0.62;
    ctx.fillStyle = night ? '#2d2218' : '#735b45';
    ctx.fillRect(doorX, floorY, doorW, doorH - (floorY - doorY));
    const stepH = (doorH - (floorY - doorY)) / 4;
    for (let row = 0; row < 4; row++) {
      const ry = floorY + row * stepH;
      const checker = row % 2 === 0;
      ctx.fillStyle = checker ? (night ? '#3b2f23' : '#b39b82') : (night ? '#1c150f' : '#574230');
      ctx.fillRect(doorX + 4, ry, (doorW - 8) / 2, stepH);
      ctx.fillStyle = !checker ? (night ? '#3b2f23' : '#b39b82') : (night ? '#1c150f' : '#574230');
      ctx.fillRect(doorX + 4 + (doorW - 8) / 2, ry, (doorW - 8) / 2, stepH);
    }

    // Polished Brass Door Frame & Transom Arch
    ctx.fillStyle = night ? '#997632' : '#cca94d';
    ctx.fillRect(doorX, doorY, 4, doorH);
    ctx.fillRect(doorX + doorW - 4, doorY, 4, doorH);
    ctx.fillRect(doorX, doorY, doorW, 5);
    ctx.fillRect(doorX, doorY + doorH * 0.28, doorW, 3);

    // Transom Fanlight Pattern
    if (ctx.beginPath && ctx.moveTo && ctx.lineTo && ctx.stroke) {
      ctx.strokeStyle = night ? '#997632' : '#cca94d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(doorX, doorY + doorH * 0.28);
      ctx.lineTo(doorX + doorW / 2, doorY + 6);
      ctx.lineTo(doorX + doorW, doorY + doorH * 0.28);
      ctx.stroke();
    }

    // Polished Brass Welcome Threshold Plate
    ctx.fillStyle = night ? '#c49a37' : '#dfbb58';
    ctx.fillRect(doorX - 2, h - 8, doorW + 4, 8);
    ctx.fillStyle = night ? '#ffe48a' : '#fff4b3';
    ctx.fillRect(doorX + 4, h - 6, doorW - 8, 2);

    // 4. Symmetrical French Showcase Windows
    const leftCaseX = w * 0.12, caseW = w * 0.18, caseY = h * 0.18, caseH = h * 0.72;
    const rightCaseX = w * 0.70;

    for (const cx of [leftCaseX, rightCaseX]) {
      ctx.fillStyle = night ? '#221c17' : '#2b231c';
      ctx.fillRect(cx - 3, caseY - 3, caseW + 6, caseH + 6);
      ctx.fillStyle = night ? '#997632' : '#cca94d';
      ctx.fillRect(cx - 2, caseY - 2, caseW + 4, caseH + 4);

      const isJewel = brandName.includes('凤') || brandName.includes('庙') || brandName.includes('祥');
      const velvetColor = isJewel ? '#521017' : '#142e23';
      const caseGrad = ctx.createRadialGradient ? ctx.createRadialGradient(cx + caseW / 2, caseY + caseH * 0.45, 10, cx + caseW / 2, caseY + caseH * 0.45, caseW * 0.7) : null;
      if (caseGrad?.addColorStop) {
        if (night) {
          caseGrad.addColorStop(0, '#fff2c2');
          caseGrad.addColorStop(0.35, isJewel ? '#8a1f2c' : '#265440');
          caseGrad.addColorStop(1, velvetColor);
        } else {
          caseGrad.addColorStop(0, '#ffe8bc');
          caseGrad.addColorStop(0.4, isJewel ? '#701923' : '#1f4434');
          caseGrad.addColorStop(1, velvetColor);
        }
        ctx.fillStyle = caseGrad;
      } else {
        ctx.fillStyle = velvetColor;
      }
      ctx.fillRect(cx + 2, caseY + 2, caseW - 4, caseH - 4);

      // Spotlight
      ctx.fillStyle = 'rgba(255, 255, 240, 0.75)';
      ctx.fillRect(cx + caseW / 2 - 8, caseY + 4, 16, 3);

      // Tiered Velvet Pedestals & Luxury Displays
      ctx.fillStyle = isJewel ? '#751722' : '#1b3d2e';
      ctx.fillRect(cx + 8, caseY + caseH * 0.52, caseW - 16, caseH * 0.44);
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(cx + 8, caseY + caseH * 0.52, caseW - 16, 2);

      ctx.fillStyle = isJewel ? '#911d2b' : '#25543f';
      ctx.fillRect(cx + caseW * 0.25, caseY + caseH * 0.38, caseW * 0.5, caseH * 0.16);
      ctx.fillStyle = '#f0ce6e';
      ctx.fillRect(cx + caseW * 0.25, caseY + caseH * 0.38, caseW * 0.5, 2);

      if (isJewel) {
        ctx.fillStyle = '#ffdf66';
        ctx.fillRect(cx + caseW / 2 - 8, caseY + caseH * 0.33, 16, 6);
        ctx.fillStyle = '#5effb3';
        ctx.fillRect(cx + caseW * 0.3, caseY + caseH * 0.47, 8, 8);
        ctx.fillStyle = '#ffcf33';
        ctx.fillRect(cx + caseW * 0.6, caseY + caseH * 0.47, 9, 7);
      } else {
        ctx.fillStyle = '#f7d070';
        ctx.fillRect(cx + caseW / 2 - 10, caseY + caseH * 0.31, 20, 10);
        ctx.fillStyle = '#ff4d4d';
        ctx.fillRect(cx + caseW / 2 - 2, caseY + caseH * 0.31, 4, 10);
        ctx.fillStyle = '#eed6a1';
        ctx.fillRect(cx + caseW * 0.26, caseY + caseH * 0.47, 10, 7);
        ctx.fillStyle = '#ddaa55';
        ctx.fillRect(cx + caseW * 0.58, caseY + caseH * 0.47, 10, 7);
      }

      if (!night && ctx.beginPath && ctx.moveTo && ctx.lineTo && ctx.fill) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.beginPath();
        ctx.moveTo(cx + 2, caseY + 2);
        ctx.lineTo(cx + caseW * 0.65, caseY + 2);
        ctx.lineTo(cx + 2, caseY + caseH * 0.7);
        ctx.closePath?.();
        ctx.fill();
      }
    }
  }, 512, 384);
}

// 5c. Metro Station Building Portal Texture (上海地铁车站综合出入口大门)
export function getMetroPortalTexture(exitNumber = 4, night = false) {
  const key = `metro-portal-${exitNumber}-${night}`;
  return getCachedTexture(key, (ctx, w, h) => {
    // 1. Dark granite & brushed stainless steel facade
    ctx.fillStyle = night ? '#1b2226' : '#303b40';
    ctx.fillRect(0, 0, w, h);

    // Granite block joints
    ctx.fillStyle = night ? '#12171a' : '#222b2f';
    ctx.fillRect(0, h * 0.15, w, 2);
    ctx.fillRect(0, h * 0.32, w, 2);

    // 2. Line 2 Official Green-Cyan Transit Header Band
    const bandY = h * 0.08, bandH = h * 0.22;
    ctx.fillStyle = night ? '#152b27' : '#203d37';
    ctx.fillRect(w * 0.05, bandY, w * 0.9, bandH);

    // Line 2 Color Accent Strip (#8bc9b9)
    ctx.fillStyle = night ? '#59d6ba' : '#8bc9b9';
    ctx.fillRect(w * 0.05, bandY + bandH - 6, w * 0.9, 6);

    // Metro Station Title & Signage
    ctx.fillStyle = night ? '#ffffff' : '#f5f7f6';
    ctx.font = 'bold 26px "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`🚇 上海地铁 2 号线 · 南京东路站`, w * 0.08, bandY + bandH * 0.38);

    ctx.font = '14px sans-serif';
    ctx.fillStyle = night ? '#9ae0d1' : '#b6ede1';
    ctx.fillText(`SHANGHAI METRO LINE 2 · EAST NANJING ROAD · EXIT ${exitNumber}`, w * 0.08, bandY + bandH * 0.72);

    // Exit Number Badge (Yellow Metro Module)
    const badgeW = 44, badgeH = 44, badgeX = w * 0.95 - badgeW - 14, badgeY = bandY + (bandH - badgeH) / 2;
    ctx.fillStyle = '#ffcf2a';
    ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
    ctx.fillStyle = '#171a1b';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(exitNumber), badgeX + badgeW / 2, badgeY + badgeH / 2);

    // 3. Central Grand Underground Concourse Portal
    const hallX = w * 0.14, hallW = w * 0.72, hallY = h * 0.34, hallH = h * 0.66;
    // Deep illuminated concourse gradient
    const hallGrad = ctx.createRadialGradient ? ctx.createRadialGradient(hallX + hallW / 2, hallY + hallH * 0.35, 10, hallX + hallW / 2, hallY + hallH * 0.5, hallW * 0.7) : null;
    if (hallGrad?.addColorStop) {
      if (night) {
        hallGrad.addColorStop(0, '#e8fbf6');
        hallGrad.addColorStop(0.35, '#8fe3d2');
        hallGrad.addColorStop(0.75, '#2c5e53');
        hallGrad.addColorStop(1, '#0e231e');
      } else {
        hallGrad.addColorStop(0, '#f2fcf9');
        hallGrad.addColorStop(0.4, '#a2e8da');
        hallGrad.addColorStop(0.8, '#3d7a6e');
        hallGrad.addColorStop(1, '#1b3d36');
      }
      ctx.fillStyle = hallGrad;
    } else {
      ctx.fillStyle = night ? '#2c5e53' : '#3d7a6e';
    }
    ctx.fillRect(hallX, hallY, hallW, hallH);

    // Concourse ceiling light strips
    ctx.fillStyle = '#ffffff';
    for (let lx = hallX + 24; lx < hallX + hallW - 24; lx += 48) {
      ctx.fillRect(lx, hallY + 8, 28, 4);
    }

    // Directional Signboards in distance
    ctx.fillStyle = '#192628';
    ctx.fillRect(hallX + hallW * 0.25, hallY + 36, hallW * 0.5, 20);
    ctx.fillStyle = '#8bc9b9';
    ctx.fillRect(hallX + hallW * 0.25, hallY + 54, hallW * 0.5, 2);
    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(`往 陆家嘴 / 浦东国际机场 ➔`, hallX + hallW / 2, hallY + 47);

    // Glass automatic sliding doors (partially open in perspective)
    ctx.fillStyle = night ? 'rgba(162, 222, 230, 0.35)' : 'rgba(185, 235, 240, 0.45)';
    ctx.fillRect(hallX, hallY + 28, hallW * 0.3, hallH - 28);
    ctx.fillRect(hallX + hallW * 0.7, hallY + 28, hallW * 0.3, hallH - 28);

    // Brushed steel door frames
    ctx.fillStyle = night ? '#596d75' : '#889ea8';
    ctx.fillRect(hallX, hallY, 6, hallH);
    ctx.fillRect(hallX + hallW - 6, hallY, 6, hallH);
    ctx.fillRect(hallX, hallY, hallW, 8);
    ctx.fillRect(hallX + hallW * 0.3 - 4, hallY + 28, 4, hallH - 28);
    ctx.fillRect(hallX + hallW * 0.7, hallY + 28, 4, hallH - 28);

    // Pavement threshold & yellow tactile paving at ground
    ctx.fillStyle = '#3a3e40';
    ctx.fillRect(hallX - 4, h - 10, hallW + 8, 10);
    ctx.fillStyle = '#ffd13b';
    ctx.fillRect(hallX, h - 8, hallW, 3);
  }, 512, 384);
}

// 6. Historic brand signboards (沈大成 / 老凤祥 / 永安百货 / 先施公司 / 泰康食品等)
export const HERITAGE_BRANDS = [
  { name: '永安百货', sub: 'SHANGHAI WING ON', color: '#ffd452', border: '#f0ce6e', bg: '#3f1512', seal: '安' },
  { name: '先施公司', sub: 'SINCERE & CO. 1917', color: '#38c8ff', border: '#ffd56b', bg: '#0c2033', seal: '先' },
  { name: '沈大成', sub: 'SHEN DA CHENG · 1875', color: '#ffc442', border: '#ffd76b', bg: '#5e1417', seal: '成' },
  { name: '老凤祥', sub: 'LAO FENG XIANG · 1848', color: '#ff4f4f', border: '#e6bd53', bg: '#451212', seal: '凤' },
  { name: '泰康食品', sub: 'TAI KANG FOODS · 1914', color: '#ff6d45', border: '#f7cb59', bg: '#481216', seal: '康' },
  { name: '亨达利钟表', sub: 'HENRY WATCH · 1864', color: '#ff52cc', border: '#f5c2e7', bg: '#2e1130', seal: '亨' },
  { name: '朵云轩', sub: 'DUO YUN XUAN · 1900', color: '#ffcc52', border: '#e2c478', bg: '#2c1913', seal: '朵' },
  { name: '和平饭店', sub: 'PEACE HOTEL · 1929', color: '#48e8a2', border: '#dbc06d', bg: '#122e22', seal: '和' },
  { name: '第一食品', sub: 'NO.1 FOOD MALL', color: '#3be8ff', border: '#b8f5ff', bg: '#0d2b36', seal: '食' },
  { name: '培丽丝绸', sub: 'PEI LI SILK & CO', color: '#da6bff', border: '#f0ce75', bg: '#2a1034', seal: '丽' },
  { name: '冠生园', sub: 'GUAN SHENG YUAN · 1915', color: '#4ef082', border: '#c4ffd6', bg: '#113320', seal: '冠' },
  { name: '邵万生', sub: 'SHAO WAN SHENG · 1852', color: '#e8a838', border: '#ffdc73', bg: '#301e14', seal: '邵' },
  { name: '王开照相', sub: 'WANG KAI PHOTO · 1923', color: '#38c2e8', border: '#e0c985', bg: '#14252e', seal: '开' },
  { name: '蔡同德堂', sub: 'CAI TONG DE · 1884', color: '#ffd447', border: '#e4be5e', bg: '#3a1012', seal: '蔡' },
  { name: '亨得利钟表', sub: 'HENDRY WATCH · 1915', color: '#5fe0b5', border: '#d5ba73', bg: '#152924', seal: '得' },
  { name: '茂昌眼镜', sub: 'MAO CHANG OPTICAL', color: '#ffbf42', border: '#f5d47a', bg: '#221d28', seal: '茂' }
];

// Draw ornate heritage horizontal, vertical blade, arched, or medallion sign
export function drawHeritageSign(canvas, text, brandIndex = 0, isVertical = false, isNight = false, customColor = null, signStyle = 'horizontal') {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const brand = HERITAGE_BRANDS[Math.abs(brandIndex) % HERITAGE_BRANDS.length];
  const neonColor = customColor || brand.color;
  const borderColor = brand.border;

  // Resolve style: either explicit style argument, or isVertical flag
  const effectiveStyle = signStyle !== 'horizontal' ? signStyle : (isVertical ? 'vertical-blade' : 'horizontal');

  // Font stacks: Authentic Chinese Calligraphy (楷体/宋体) for dignified historical presence
  const calliFont = '"KaiTi", "STKaiti", "KaiTi_GB2312", "Noto Serif SC", "Songti SC", "SimSun", serif';
  const latinFont = '"Times New Roman", "Baskerville", "Georgia", serif';

  // 1. Lacquer / Enamel Background
  if (isNight) {
    ctx.fillStyle = '#080a10';
    ctx.fillRect(0, 0, w, h);
    // Subtle ambient neon reflection wash on glossy black lacquer
    const rad = ctx.createRadialGradient ? ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.6) : null;
    if (rad?.addColorStop) {
      rad.addColorStop(0, neonColor + '22');
      rad.addColorStop(1, '#080a10');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, w, h);
    }
  } else {
    // Traditional Shanghai Chinese lacquer background (朱漆 / 墨漆 / 黛蓝 / 翡翠) with subtle luster
    const grad = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (grad?.addColorStop) {
      grad.addColorStop(0, brand.bg);
      grad.addColorStop(0.5, brand.bg);
      grad.addColorStop(1, '#0e0b09');
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = brand.bg;
    }
    ctx.fillRect(0, 0, w, h);
  }

  if (effectiveStyle === 'medallion') {
    // 1. Circular / Oval Medallion Sign (老字号金印徽章)
    const cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.44;
    if (ctx.beginPath && ctx.arc) {
      // Outer ring
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = isNight ? '#121622' : brand.bg;
      ctx.fill();
      ctx.lineWidth = Math.max(3, r * 0.08);
      ctx.strokeStyle = isNight ? neonColor : '#d4af37';
      ctx.stroke();

      // Inner beaded ring
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = isNight ? '#ffffff' : '#ffd97d';
      ctx.stroke();
    }
    const sealChar = brand.seal || [...text][0] || '老';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `bold ${Math.floor(r * 0.95)}px ${calliFont}`;
    if (isNight) {
      ctx.shadowColor = neonColor;
      ctx.shadowBlur = 12;
      ctx.strokeStyle = neonColor;
      ctx.lineWidth = Math.max(3, r * 0.08);
      ctx.strokeText(sealChar, cx, cy);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(sealChar, cx, cy);
    } else {
      ctx.shadowColor = 'rgba(0,0,0,0.7)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 1.5;
      ctx.shadowOffsetY = 1.5;
      ctx.fillStyle = '#fce492';
      ctx.fillText(sealChar, cx, cy);
    }
  } else if (effectiveStyle === 'vertical-blade') {
    // 2. Protruding Vertical Blade Sign (侧悬竖立牌 / 霓虹立体灯箱)
    // Rich dark backplate with subtle neon ambient bloom at night
    if (isNight) {
      ctx.fillStyle = '#090b12';
      ctx.fillRect(0, 0, w, h);
      const glowGrad = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
      if (glowGrad?.addColorStop) {
        glowGrad.addColorStop(0, neonColor + '33');
        glowGrad.addColorStop(0.5, neonColor + '1c');
        glowGrad.addColorStop(1, neonColor + '33');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(8, 8, w - 16, h - 16);
      }
      ctx.shadowColor = neonColor;
      ctx.shadowBlur = 12;
      ctx.strokeStyle = neonColor;
      ctx.lineWidth = Math.max(5, w * 0.048);
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fff9e6';
      ctx.lineWidth = 2;
      ctx.strokeRect(16, 16, w - 32, h - 32);
    } else {
      ctx.strokeStyle = '#cda649';
      ctx.lineWidth = Math.max(4, w * 0.042);
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.strokeStyle = '#f2dc94';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(15, 15, w - 30, h - 30);
    }

    // Art Deco stepped corner frets & top/bottom neon accent bars
    const cSize = Math.min(26, w * 0.16);
    ctx.fillStyle = isNight ? neonColor : '#dcb556';
    for (const [bx, by] of [[10, 10], [w - 10 - cSize, 10], [10, h - 10 - cSize], [w - 10 - cSize, h - 10 - cSize]]) {
      ctx.fillRect(bx, by, cSize, 4);
      ctx.fillRect(bx, by, 4, cSize);
    }
    ctx.fillStyle = isNight ? '#fff5cf' : '#f2dc94';
    ctx.fillRect(w * 0.24, 24, w * 0.52, 4);
    ctx.fillRect(w * 0.30, 32, w * 0.40, 2.5);
    ctx.fillRect(w * 0.30, h - 35, w * 0.40, 2.5);
    ctx.fillRect(w * 0.24, h - 28, w * 0.52, 4);

    // Center Characters: Crisp high-contrast vertical Chinese lettering
    const chars = [...text];
    const topMargin = 46;
    const bottomMargin = 46;
    const charSpacing = (h - topMargin - bottomMargin) / Math.max(1, chars.length);
    const fontSize = Math.floor(Math.min(w * 0.62, charSpacing * 0.84));
    ctx.font = `bold ${fontSize}px ${calliFont}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    chars.forEach((char, i) => {
      const cy = topMargin + charSpacing * (i + 0.5);
      if (isNight) {
        ctx.shadowColor = neonColor;
        ctx.shadowBlur = 16;
        ctx.strokeStyle = neonColor;
        ctx.lineWidth = Math.max(5, Math.floor(fontSize * 0.14));
        ctx.strokeText(char, w / 2, cy);
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(2, Math.floor(fontSize * 0.05));
        ctx.strokeText(char, w / 2, cy);
        ctx.fillStyle = '#fffdf5';
        ctx.fillText(char, w / 2, cy);
      } else {
        ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        ctx.strokeStyle = '#6f4b10';
        ctx.lineWidth = Math.max(2, Math.floor(fontSize * 0.06));
        ctx.strokeText(char, w / 2, cy);
        const goldGrad = ctx.createLinearGradient ? ctx.createLinearGradient(w / 2 - fontSize / 2, cy - fontSize / 2, w / 2 + fontSize / 2, cy + fontSize / 2) : null;
        if (goldGrad?.addColorStop) {
          goldGrad.addColorStop(0, '#fff6d6');
          goldGrad.addColorStop(0.5, '#f2d372');
          goldGrad.addColorStop(1, '#c4922e');
          ctx.fillStyle = goldGrad;
        } else {
          ctx.fillStyle = '#f5d36e';
        }
        ctx.fillText(char, w / 2, cy);
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      }
    });
  } else if (effectiveStyle === 'arch') {
    // 3. Arched Pediment Plaque (典雅鎏金门楣匾额，保持街区统一暖金格调)
    ctx.fillStyle = isNight ? '#1b1410' : brand.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = isNight ? '#d6ae55' : '#cba44c';
    ctx.lineWidth = Math.max(3.5, Math.min(w, h) * 0.035);
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.strokeStyle = isNight ? '#f5dca0' : '#fedb84';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    if (ctx.beginPath && ctx.arc) {
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.28, w * 0.38, Math.PI * 1.1, Math.PI * 1.9);
      ctx.strokeStyle = '#d6ae55';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = Math.floor(Math.min(h * 0.48, (w / Math.max(3, text.length)) * 0.96));
    ctx.font = `bold ${fontSize}px ${calliFont}`;
    const textY = brand.sub && h > 70 ? h * 0.44 : h * 0.52;

    if (isNight) {
      ctx.shadowColor = '#d49a35';
      ctx.shadowBlur = 7;
      ctx.fillStyle = '#ffefc2';
      ctx.fillText(text, w / 2, textY);
      ctx.shadowBlur = 0;
    } else {
      ctx.shadowColor = 'rgba(0,0,0,0.7)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 1.5;
      ctx.shadowOffsetY = 1.5;
      ctx.fillStyle = '#fedb84';
      ctx.fillText(text, w / 2, textY);
    }

    if (brand.sub && h > 60) {
      ctx.font = `bold ${Math.floor(fontSize * 0.26)}px ${latinFont}`;
      ctx.fillStyle = isNight ? '#fff9db' : '#dfba5c';
      ctx.shadowBlur = 0;
      ctx.fillText(brand.sub, w / 2, h * 0.82);
    }
  } else {
    // 4. Classic Horizontal Lintel Plaque / Subtle Antique Pier Badge (精致鎏金门楣匾额，不抢竖招与红砖立面焦点)
    const isSingleChar = [...text].length === 1;
    if (isSingleChar) {
      ctx.fillStyle = isNight ? '#211913' : '#33251b';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = isNight ? '#c9a352' : '#b89448';
      ctx.lineWidth = Math.max(3, w * 0.05);
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `bold ${Math.floor(Math.min(w, h) * 0.56)}px ${calliFont}`;
      ctx.fillStyle = isNight ? '#f0cf7d' : '#e3c06b';
      ctx.fillText(text, w / 2, h / 2);
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      return;
    }

    ctx.fillStyle = isNight ? '#1b1410' : brand.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = isNight ? '#d6ae55' : '#cda649';
    ctx.lineWidth = Math.max(3.5, Math.min(w, h) * 0.035);
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.strokeStyle = isNight ? '#f5dca0' : '#fedb84';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    // Corner decorative brackets (海派云纹包角)
    const bSize = Math.min(w, h) * 0.14;
    ctx.fillStyle = '#dcb556';
    for (const [cx, cy] of [[6, 6], [w - 6 - bSize, 6], [6, h - 6 - bSize], [w - 6 - bSize, h - 6 - bSize]]) {
      ctx.fillRect(cx, cy, bSize, 3);
      ctx.fillRect(cx, cy, 3, bSize);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = Math.floor(Math.min(h * 0.50, (w / Math.max(3, text.length)) * 0.96));
    ctx.font = `bold ${fontSize}px ${calliFont}`;

    const textY = brand.sub && h > 70 ? h * 0.44 : h / 2;
    if (isNight) {
      ctx.shadowColor = '#d49a35';
      ctx.shadowBlur = 7;
      ctx.fillStyle = '#ffefc2';
      ctx.fillText(text, w / 2, textY);
      ctx.shadowBlur = 0;
    } else {
      ctx.shadowColor = 'rgba(0,0,0,0.7)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 1.5;
      ctx.shadowOffsetY = 1.5;
      ctx.fillStyle = '#fedb84';
      ctx.fillText(text, w / 2, textY);
    }

    if (brand.sub && h > 70) {
      ctx.font = `bold ${Math.floor(fontSize * 0.25)}px ${latinFont}`;
      ctx.fillStyle = isNight ? '#e8cc84' : '#dfba5c';
      ctx.shadowBlur = 0;
      ctx.fillText(brand.sub, w / 2, h * 0.80);
    }
  }

  // Reset shadows
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}

// 7. Ground-floor rusticated granite stone texture (512x512 deep chamfered ashlar blocks & water-table molding)
export function getRusticatedGraniteTexture(tone = 'warm') {
  const baseColor = tone === 'warm' ? '#cfc4ab' : '#beb8ab';
  const tex = getCachedTexture(`rusticated-granite-hd-${tone}`, (ctx, w, h) => {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);

    let seed = 77;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const blockH = 48;
    for (let row = 0; row < h / blockH; row++) {
      const y = row * blockH;
      const offset = (row & 1) ? 48 : 0;
      for (let x = -48; x < w; x += 96) {
        const bx = x + offset;
        const v = (rand() - 0.5) * 18;
        const r = Math.max(0, Math.min(255, (tone === 'warm' ? 206 : 190) + v));
        const g = Math.max(0, Math.min(255, (tone === 'warm' ? 194 : 184) + v * 0.94));
        const b = Math.max(0, Math.min(255, (tone === 'warm' ? 168 : 170) + v * 0.86));
        ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
        ctx.fillRect(bx, y, 96, blockH);
        // Deep rusticated chamfered pillow edge
        ctx.fillStyle = 'rgba(255, 250, 236, 0.34)';
        ctx.fillRect(bx + 4, y + 4, 88, 3);
        ctx.fillStyle = 'rgba(34, 26, 18, 0.28)';
        ctx.fillRect(bx + 4, y + blockH - 6, 88, 3);
      }
    }

    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        const r = rand();
        if (r > 0.72) {
          ctx.fillStyle = `rgba(255, 252, 240, ${(r - 0.72) * 0.72})`;
          ctx.fillRect(x, y, 2, 2);
        } else if (r < 0.28) {
          ctx.fillStyle = `rgba(38, 30, 20, ${(0.28 - r) * 0.85})`;
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }

    for (let y = 0; y < h; y += blockH) {
      ctx.fillStyle = 'rgba(22, 17, 12, 0.68)';
      ctx.fillRect(0, y, w, 4);
      ctx.fillStyle = 'rgba(255, 250, 238, 0.60)';
      ctx.fillRect(0, y + 4, w, 2);
      const offset = ((y / blockH) % 2 === 0) ? 0 : 48;
      for (let x = offset; x < w; x += 96) {
        ctx.fillStyle = 'rgba(22, 17, 12, 0.56)';
        ctx.fillRect(x, y, 3, blockH);
        ctx.fillStyle = 'rgba(255, 250, 238, 0.42)';
        ctx.fillRect(x + 3, y, 1.5, blockH);
      }
    }

    // Heavy granite water-table base shadow & top entablature lip
    ctx.fillStyle = 'rgba(18, 13, 9, 0.52)';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = 'rgba(255, 250, 238, 0.48)';
    ctx.fillRect(0, 0, w, 6);
  }, 512, 512);
  tex.anisotropy = 8;
  return tex;
}

// 9. Nanjing Road Pedestrian Street Entrance Monument Stele Texture (南京路步行街入口维罗纳红石碑)
export function getNanjingSteleTexture(night = false) {
  const key = `nanjing-stele-front-${night}`;
  return getCachedTexture(key, (ctx, w, h) => {
    // 1. Polished Italian Verona Red Granite (意大利维罗纳红花岗岩)
    ctx.fillStyle = night ? '#54171a' : '#7b2226';
    ctx.fillRect(0, 0, w, h);

    // Granite metamorphic crystal specks & veining
    let seed = 1999;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let y = 0; y < h; y += 3) {
      for (let x = 0; x < w; x += 3) {
        const r = rand();
        if (r > 0.7) {
          ctx.fillStyle = night ? 'rgba(255, 220, 200, 0.12)' : 'rgba(255, 235, 220, 0.18)';
          ctx.fillRect(x, y, 3, 3);
        } else if (r < 0.28) {
          ctx.fillStyle = night ? 'rgba(30, 8, 10, 0.35)' : 'rgba(45, 12, 15, 0.4)';
          ctx.fillRect(x, y, 3, 3);
        }
      }
    }

    // Outer stone beveled edge & golden inset border line
    ctx.strokeStyle = night ? 'rgba(35, 8, 10, 0.7)' : 'rgba(55, 12, 16, 0.6)';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    // Decorative inner gilded stone border (双层阴刻金线)
    ctx.strokeStyle = night ? '#cf9f3e' : '#dfba60';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    ctx.strokeStyle = night ? 'rgba(207, 159, 62, 0.4)' : 'rgba(223, 186, 96, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(26, 26, w - 52, h - 52);

    // 2. Central Calligraphy Inscription: “南京路步行街”
    const textY = h * 0.48;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 3D Chisel shadow (阴刻立体凹凸阴影)
    ctx.font = 'bold 54px "Kaiti", "STKaiti", "KaiTi", "SimSun", "Microsoft YaHei", serif';
    ctx.fillStyle = night ? '#2a0a0d' : '#3f0e12';
    ctx.fillText('南京路步行街', w / 2 + 3, textY + 4);

    // Brilliant 24K Gold Leaf Calligraphy (镏金行楷大字)
    ctx.fillStyle = night ? '#ffe37d' : '#ffd452';
    ctx.fillText('南京路步行街', w / 2, textY);

    // Subtle highlight bevel (金箔高光)
    ctx.fillStyle = night ? '#fff6be' : '#fff9d6';
    ctx.fillText('南京路步行街', w / 2 - 1, textY - 1);

    // 3. English Subtitle: NANJING ROAD PEDESTRIAN STREET
    ctx.font = 'bold 15px "Times New Roman", Georgia, serif';
    ctx.fillStyle = night ? '#2a0a0d' : '#3f0e12';
    ctx.fillText('NANJING ROAD PEDESTRIAN STREET', w / 2 + 1, h * 0.76 + 1);

    ctx.fillStyle = night ? '#dfb350' : '#f0ca6e';
    ctx.fillText('NANJING ROAD PEDESTRIAN STREET', w / 2, h * 0.76);

    // 4. Red Carved Seal Stamp at bottom right (朱砂印鉴)
    const sealX = w - 62, sealY = h - 60, sealSize = 28;
    ctx.fillStyle = '#941e24';
    ctx.fillRect(sealX, sealY, sealSize, sealSize);
    ctx.strokeStyle = night ? '#dfb350' : '#f0ca6e';
    ctx.lineWidth = 2;
    ctx.strokeRect(sealX, sealY, sealSize, sealSize);
    ctx.fillStyle = night ? '#ffe37d' : '#ffd452';
    ctx.font = 'bold 10px serif';
    ctx.fillText('沪', sealX + sealSize / 2, sealY + sealSize / 2);
  }, 512, 320);
}

export function getNanjingSteleBackTexture(night = false) {
  const key = `nanjing-stele-back-${night}`;
  return getCachedTexture(key, (ctx, w, h) => {
    ctx.fillStyle = night ? '#54171a' : '#7b2226';
    ctx.fillRect(0, 0, w, h);

    // Inner gilded border
    ctx.strokeStyle = night ? '#cf9f3e' : '#dfba60';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Emblem & Title
    ctx.fillStyle = night ? '#ffe37d' : '#ffd452';
    ctx.font = 'bold 22px "Microsoft YaHei", sans-serif';
    ctx.fillText('南京路步行街建设志', w / 2, h * 0.28);

    // Inscription text
    ctx.font = '14px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = night ? '#eed082' : '#f5df9e';
    ctx.fillText('一九九九年九月二十日落成', w / 2, h * 0.48);
    ctx.fillText('百年老街 · 世纪华彩 · 中华第一商业街', w / 2, h * 0.62);

    ctx.font = '12px "Times New Roman", serif';
    ctx.fillStyle = night ? '#cf9f3e' : '#dfba60';
    ctx.fillText('ESTABLISHED SEPTEMBER 20, 1999 · SHANGHAI', w / 2, h * 0.78);
  }, 512, 320);
}

// 10. Nanjing Road Hero Vertical Neon Lightbox Atlas (Art Deco 异形霓虹竖招，严格校对汉字)
export const NANJING_HERO_SIGNS = [
  { text: '南京路步行街', bg: '#9e1b20', nightBg: '#7a1116', neon: '#ff4848', accent: '#ff9c78', border: '#ffe494', style: 'stepped-red' },
  { text: '永安百货', bg: '#3f2010', nightBg: '#2b1908', neon: '#ffd859', accent: '#ffae2b', border: '#fff2b8', style: 'deco-gold' },
  { text: '第一食品', bg: '#0c303e', nightBg: '#092430', neon: '#40eeff', accent: '#99f7ff', border: '#c4f8ff', style: 'deco-cyan' },
  { text: '老凤祥', bg: '#571519', nightBg: '#3d0c10', neon: '#ff5247', accent: '#ffd466', border: '#ffd670', style: 'deco-coral' },
  { text: '沈大成', bg: '#4a260e', nightBg: '#361a08', neon: '#ffc442', accent: '#ffe594', border: '#ffe599', style: 'deco-amber' },
  { text: '冠生园', bg: '#103b22', nightBg: '#0a2917', neon: '#4df27f', accent: '#ffdd66', border: '#c7ffd9', style: 'deco-green' },
  { text: '亨达利', bg: '#3d103c', nightBg: '#2e0b2e', neon: '#ff52cc', accent: '#4ce2ff', border: '#ffc4f0', style: 'deco-magenta' }
];

export function getNanjingHeroNeonAtlas(night = false) {
  const tex = getCachedTexture(`nanjing-hero-neon-atlas-v2-${night}`, (ctx, w, h) => {
    ctx.clearRect?.(0, 0, w, h);
    const slotW = 128, slotH = 512;
    const fontFamily = '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "KaiTi", sans-serif';
    const steppedRect = (x, y, rw, rh, cut) => {
      if (!ctx.beginPath || !ctx.moveTo || !ctx.lineTo || !ctx.closePath) {
        ctx.fillRect(x, y, rw, rh);
        return false;
      }
      ctx.beginPath();
      ctx.moveTo(x + cut, y);
      ctx.lineTo(x + rw - cut, y);
      ctx.lineTo(x + rw - cut, y + cut);
      ctx.lineTo(x + rw, y + cut);
      ctx.lineTo(x + rw, y + rh - cut);
      ctx.lineTo(x + rw - cut, y + rh - cut);
      ctx.lineTo(x + rw - cut, y + rh);
      ctx.lineTo(x + cut, y + rh);
      ctx.lineTo(x + cut, y + rh - cut);
      ctx.lineTo(x, y + rh - cut);
      ctx.lineTo(x, y + cut);
      ctx.lineTo(x + cut, y + cut);
      ctx.closePath();
      return true;
    };

    for (let idx = 0; idx < NANJING_HERO_SIGNS.length; idx++) {
      const s = NANJING_HERO_SIGNS[idx];
      const ox = idx * slotW;
      const cut = 14;
      // Stepped Art Deco notched signboard silhouette (transparent corners via alphaTest!)
      ctx.fillStyle = night ? s.nightBg : s.bg;
      if (steppedRect(ox + 6, 8, slotW - 12, slotH - 16, cut)) ctx.fill();

      if (night) {
        const g = ctx.createLinearGradient ? ctx.createLinearGradient(ox, 0, ox + slotW, 0) : null;
        if (g?.addColorStop) {
          g.addColorStop(0, s.neon + '55');
          g.addColorStop(0.5, s.nightBg + 'e6');
          g.addColorStop(1, s.neon + '55');
          ctx.fillStyle = g;
          if (steppedRect(ox + 10, 12, slotW - 20, slotH - 24, cut - 3)) ctx.fill();
        }
        // Vivid double glowing Art Deco neon tube border
        ctx.shadowColor = s.neon;
        ctx.shadowBlur = 16;
        ctx.strokeStyle = s.neon;
        ctx.lineWidth = 6;
        if (steppedRect(ox + 9, 11, slotW - 18, slotH - 22, cut - 1)) ctx.stroke();
        else ctx.strokeRect(ox + 9, 11, slotW - 18, slotH - 22);

        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fffcf0';
        ctx.lineWidth = 2.2;
        if (steppedRect(ox + 15, 17, slotW - 30, slotH - 34, cut - 4)) ctx.stroke();
        else ctx.strokeRect(ox + 15, 17, slotW - 30, slotH - 34);
      } else {
        ctx.strokeStyle = '#d4af4c';
        ctx.lineWidth = 4;
        if (steppedRect(ox + 9, 11, slotW - 18, slotH - 22, cut - 1)) ctx.stroke();
        else ctx.strokeRect(ox + 9, 11, slotW - 18, slotH - 22);
        ctx.strokeStyle = s.border;
        ctx.lineWidth = 1.6;
        if (steppedRect(ox + 15, 17, slotW - 30, slotH - 34, cut - 4)) ctx.stroke();
        else ctx.strokeRect(ox + 15, 17, slotW - 30, slotH - 34);
      }

      // Signature Art Deco geometric neon flourishes at crown & base (matching reference!)
      const ornCol = night ? s.accent : '#ebd07a';
      ctx.fillStyle = ornCol;
      ctx.fillRect(ox + 34, 24, slotW - 68, 4);
      ctx.fillRect(ox + 44, 32, slotW - 88, 3);
      ctx.fillRect(ox + 28, slotH - 42, slotW - 56, 3);
      ctx.fillRect(ox + 36, slotH - 34, slotW - 72, 4);
      ctx.fillRect(ox + 46, slotH - 26, slotW - 92, 3);
      // Special diamond/circle crest for 冠生园 & 亨达利
      if (s.style === 'deco-magenta' || s.style === 'deco-green') {
        ctx.strokeStyle = ornCol;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(ox + slotW / 2 - 11, 40, 22, 16);
        ctx.fillStyle = night ? '#fff8de' : '#f2d980';
        ctx.fillRect(ox + slotW / 2 - 4, 45, 8, 6);
      }

      const chars = [...s.text];
      const padTop = (s.style === 'deco-magenta' || s.style === 'deco-green') ? 66 : 48;
      const padBot = 52;
      const step = (slotH - padTop - padBot) / chars.length;
      const fSize = Math.floor(Math.min(slotW * 0.58, step * 0.84));
      ctx.font = `bold ${fSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let c = 0; c < chars.length; c++) {
        const cy = padTop + step * (c + 0.5);
        if (night) {
          ctx.shadowColor = s.neon;
          ctx.shadowBlur = 14;
          ctx.strokeStyle = s.neon;
          ctx.lineWidth = Math.max(4.5, Math.floor(fSize * 0.14));
          ctx.strokeText(chars[c], ox + slotW / 2, cy);
          ctx.shadowBlur = 0;
          ctx.fillStyle = '#fffef7';
          ctx.fillText(chars[c], ox + slotW / 2, cy);
        } else {
          ctx.shadowColor = 'rgba(0,0,0,0.65)';
          ctx.shadowBlur = 3;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
          ctx.fillStyle = '#fff5cf';
          ctx.fillText(chars[c], ox + slotW / 2, cy);
          ctx.shadowBlur = 0;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
        }
      }
    }
  }, 1024, 512);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 11. High-Detail 1024x1024 Ground-floor Warm Fake-Depth Storefront Showcase 2x2 Atlas (单图集合批，真实透视暖光内景)
export function getNanjingShowcaseAtlas(night = false) {
  const tex = getCachedTexture(`nanjing-showcase-atlas-1024-${night}`, (ctx, w, h) => {
    const hw = w / 2, hh = h / 2;
    const drawRoomPerspective = (ox, oy, ceilCol, wallLight, wallMid, sideShade, floorLight, floorDark) => {
      // Back warm illuminated interior wall
      const bg = ctx.createLinearGradient ? ctx.createLinearGradient(ox, oy, ox, oy + hh) : null;
      if (bg?.addColorStop) {
        bg.addColorStop(0, ceilCol);
        bg.addColorStop(0.24, wallLight);
        bg.addColorStop(0.74, wallMid);
        bg.addColorStop(1, floorDark);
        ctx.fillStyle = bg;
      } else {
        ctx.fillStyle = wallLight;
      }
      ctx.fillRect(ox, oy, hw, hh);

      // True 1-point perspective ceiling trapezoid & side walls
      if (ctx.beginPath && ctx.moveTo && ctx.lineTo && ctx.closePath) {
        // Warm recessed ceiling slab
        ctx.fillStyle = ceilCol;
        ctx.beginPath();
        ctx.moveTo(ox, oy); ctx.lineTo(ox + hw, oy);
        ctx.lineTo(ox + hw - 76, oy + 92); ctx.lineTo(ox + 76, oy + 92);
        ctx.closePath(); ctx.fill();
        // Left receding wall
        ctx.fillStyle = sideShade;
        ctx.beginPath();
        ctx.moveTo(ox, oy); ctx.lineTo(ox + 76, oy + 92);
        ctx.lineTo(ox + 76, oy + hh - 96); ctx.lineTo(ox, oy + hh);
        ctx.closePath(); ctx.fill();
        // Right receding wall
        ctx.beginPath();
        ctx.moveTo(ox + hw, oy); ctx.lineTo(ox + hw - 76, oy + 92);
        ctx.lineTo(ox + hw - 76, oy + hh - 96); ctx.lineTo(ox + hw, oy + hh);
        ctx.closePath(); ctx.fill();
        // Warm illuminated hardwood/tile showroom floor
        const flGrad = ctx.createLinearGradient ? ctx.createLinearGradient(ox, oy + hh - 96, ox, oy + hh) : null;
        if (flGrad?.addColorStop) {
          flGrad.addColorStop(0, floorLight);
          flGrad.addColorStop(1, floorDark);
          ctx.fillStyle = flGrad;
        } else ctx.fillStyle = floorLight;
        ctx.beginPath();
        ctx.moveTo(ox + 76, oy + hh - 96); ctx.lineTo(ox + hw - 76, oy + hh - 96);
        ctx.lineTo(ox + hw, oy + hh); ctx.lineTo(ox, oy + hh);
        ctx.closePath(); ctx.fill();
      }
      // Recessed warm ceiling downlights + soft spotlight bloom cones
      for (const lx of [ox + 128, ox + 256, ox + 384]) {
        ctx.fillStyle = night ? '#fffce0' : '#fff7db';
        ctx.fillRect(lx - 20, oy + 28, 40, 14);
        const cone = ctx.createRadialGradient ? ctx.createRadialGradient(lx, oy + 52, 10, lx, oy + 210, 160) : null;
        if (cone?.addColorStop) {
          cone.addColorStop(0, night ? 'rgba(255,244,195,0.62)' : 'rgba(255,248,218,0.34)');
          cone.addColorStop(0.55, night ? 'rgba(255,210,120,0.22)' : 'rgba(255,228,165,0.12)');
          cone.addColorStop(1, 'rgba(255,195,95,0)');
          ctx.fillStyle = cone;
          ctx.fillRect(lx - 150, oy + 32, 300, 320);
        }
      }
    };

    const drawSlimStorefrontMullions = (ox, oy) => {
      // Soft warm golden luminous vignette + subtle diagonal glass reflection
      if (night) {
        const glow = ctx.createRadialGradient ? ctx.createRadialGradient(ox + hw * 0.5, oy + hh * 0.46, 20, ox + hw * 0.5, oy + hh * 0.5, hw * 0.62) : null;
        if (glow?.addColorStop) {
          glow.addColorStop(0, 'rgba(255, 246, 204, 0.24)');
          glow.addColorStop(0.65, 'rgba(255, 208, 120, 0.10)');
          glow.addColorStop(1, 'rgba(255, 180, 75, 0)');
          ctx.fillStyle = glow;
          ctx.fillRect(ox, oy, hw, hh);
        }
      }
      ctx.fillStyle = night ? 'rgba(255,252,238,0.06)' : 'rgba(255,255,255,0.14)';
      for (let i = 0; i < 6; i++) ctx.fillRect(ox + 48 + i * 52, oy + 28 + i * 64, 34, 52);
      // Razor-slim dark bronze 3-pane storefront mullions (floor-to-ceiling luminous look, NO clunky black box!)
      ctx.strokeStyle = '#33281d';
      ctx.lineWidth = 6;
      ctx.strokeRect(ox + 3, oy + 3, hw - 6, hh - 6);
      ctx.fillStyle = '#362a1e';
      ctx.fillRect(ox + Math.round(hw * 0.33) - 3, oy + 6, 6, hh - 12);
      ctx.fillRect(ox + Math.round(hw * 0.67) - 3, oy + 6, 6, hh - 12);
      ctx.fillRect(ox + 6, oy + 76, hw - 12, 6);
      ctx.fillStyle = '#d4b263';
      ctx.fillRect(ox + 6, oy + hh - 10, hw - 12, 4);
    };

    // Tile (0,0): Warm Golden Bakery & Shanghai Pastry Display (烘焙/名点暖光内景)
    drawRoomPerspective(0, 0, night ? '#a66b2d' : '#9c7b52', night ? '#ffeaab' : '#f2dfba', night ? '#f2b75c' : '#d6b682', night ? '#7d4a22' : '#826142', night ? '#e6b872' : '#c9a675', night ? '#8c5628' : '#7a5938');
    // Back illuminated pastry cabinetry + wooden shelves
    ctx.fillStyle = '#5e371a';
    ctx.fillRect(86, 108, 340, 260);
    ctx.fillStyle = night ? '#fff0bd' : '#f7e7c4';
    ctx.fillRect(98, 120, 316, 236);
    for (const sy of [184, 250, 316]) {
      ctx.fillStyle = '#5c3518';
      ctx.fillRect(96, sy, 320, 10);
      for (let ix = 112; ix <= 382; ix += 46) {
        ctx.fillStyle = ((ix + sy) % 92 === 0) ? '#b82a2e' : '#e6a038';
        ctx.fillRect(ix, sy - 34, 32, 30);
        ctx.fillStyle = '#fff2c4';
        ctx.fillRect(ix + 5, sy - 26, 22, 7);
      }
    }
    // Foreground glass pastry display showcase table
    ctx.fillStyle = '#4f2e17';
    ctx.fillRect(66, 368, 380, 108);
    ctx.fillStyle = night ? '#fff4cc' : '#faecc8';
    ctx.fillRect(76, 332, 360, 48);
    for (let px = 94; px <= 394; px += 44) {
      ctx.fillStyle = '#d48224';
      ctx.fillRect(px, 354, 28, 18);
      ctx.fillStyle = '#ffe082';
      ctx.fillRect(px + 4, 344, 20, 12);
    }
    drawSlimStorefrontMullions(0, 0);

    // Tile (1,0): Warm Boutique Jewelry & Watch Salon (老凤祥/亨达利璀璨暖光内景)
    drawRoomPerspective(hw, 0, night ? '#824d20' : '#856542', night ? '#ffdf94' : '#ead4aa', night ? '#c77c32' : '#b88d58', night ? '#662b1c' : '#6e3b2c', night ? '#ba8545' : '#a88154', night ? '#59231a' : '#5e2c24');
    // Illuminated burgundy-gold velvet wall showcase arch
    ctx.fillStyle = '#5c1820';
    ctx.fillRect(hw + 88, 106, 336, 266);
    ctx.strokeStyle = '#ebd071';
    ctx.lineWidth = 6;
    ctx.strokeRect(hw + 100, 118, 312, 242);
    // Warm spotlight interior vitrines + gold/jade busts
    for (const [rx, ry, rw, rh, col] of [
      [hw + 114, 312, 78, 124, '#ffe169'],
      [hw + 216, 276, 80, 160, '#fff099'],
      [hw + 320, 308, 78, 128, '#66edb0']
    ]) {
      ctx.fillStyle = '#3d1016';
      ctx.fillRect(rx, ry, rw, rh);
      ctx.fillStyle = '#e0bc56';
      ctx.fillRect(rx, ry, rw, 7);
      ctx.fillStyle = col;
      ctx.fillRect(rx + 22, ry - 34, 34, 30);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(rx + 32, ry - 26, 12, 10);
    }
    drawSlimStorefrontMullions(hw, 0);

    // Tile (0,1): Grand Historic Department Store & Fashion Showroom (永安/先施暖光百货橱窗)
    drawRoomPerspective(0, hh, night ? '#b5843e' : '#a88a62', night ? '#fff3c4' : '#f7ead0', night ? '#ebb968' : '#d6bc90', night ? '#875f32' : '#8f724e', night ? '#f0ca84' : '#d6b888', night ? '#966b3a' : '#876944');
    // Warm cream classical arcade pillars & glowing chandelier
    ctx.fillStyle = night ? '#fff7d6' : '#faf0d6';
    ctx.fillRect(92, hh + 102, 328, 286);
    ctx.fillStyle = night ? '#d4a65a' : '#bfa57c';
    ctx.fillRect(92, hh + 102, 32, 286);
    ctx.fillRect(388, hh + 102, 32, 286);
    ctx.fillStyle = '#fffce3';
    ctx.fillRect(212, hh + 114, 88, 18);
    ctx.fillRect(228, hh + 132, 56, 14);
    // Stylish blocky department-store mannequins + boutique display tables
    for (const [mx, coat, bag] of [[156, '#a6262e', '#e8b954'], [256, '#274f6b', '#d95763'], [356, '#c78f32', '#3d8f7e']]) {
      ctx.fillStyle = '#dfc8a3';
      ctx.fillRect(mx - 12, hh + 206, 24, 28);
      ctx.fillStyle = coat;
      ctx.fillRect(mx - 26, hh + 236, 52, 114);
      ctx.fillStyle = '#473322';
      ctx.fillRect(mx - 8, hh + 350, 16, 46);
      ctx.fillStyle = bag;
      ctx.fillRect(mx + 22, hh + 372, 24, 28);
    }
    drawSlimStorefrontMullions(0, hh);

    // Tile (1,1): Heritage Bookshop, Art & Tea Gallery (朵云轩/书画文创暖光橱窗)
    drawRoomPerspective(hw, hh, night ? '#99642c' : '#96764f', night ? '#ffe8a8' : '#f0dcb6', night ? '#d99e4e' : '#c7a474', night ? '#6e4522' : '#785738', night ? '#deb26d' : '#c4a272', night ? '#734924' : '#705032');
    // Warm teak shelving + backlit hanging scrolls & porcelain gallery
    ctx.fillStyle = '#4f3018';
    ctx.fillRect(hw + 82, hh + 104, 348, 272);
    for (const sx of [hw + 104, hw + 214, hw + 324]) {
      ctx.fillStyle = night ? '#fff6d8' : '#f5ebd2';
      ctx.fillRect(sx, hh + 122, 84, 142);
      ctx.fillStyle = '#332d28';
      ctx.fillRect(sx + 18, hh + 148, 48, 9);
      ctx.fillRect(sx + 26, hh + 174, 32, 42);
      ctx.fillStyle = '#b5262b';
      ctx.fillRect(sx + 56, hh + 226, 16, 16);
    }
    ctx.fillStyle = '#3d2412';
    ctx.fillRect(hw + 72, hh + 362, 368, 96);
    ctx.fillStyle = '#5eb0a6';
    ctx.fillRect(hw + 124, hh + 308, 42, 54);
    ctx.fillStyle = '#e6c25a';
    ctx.fillRect(hw + 236, hh + 318, 48, 44);
    ctx.fillStyle = '#fff2aa';
    ctx.fillRect(hw + 344, hh + 312, 46, 30);
    drawSlimStorefrontMullions(hw, hh);
  }, 1024, 1024);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 12. Matte Dry Granite Square-Mosaic + Central "Golden Belt" + Embedded Tram Rails Texture (1024x1024)
export function getNanjingPavingTexture() {
  const tex = getCachedTexture('nanjing-golden-belt-paving-v3', (ctx, w, h) => {
    // V spans cross-street z=61.0..72.0 (11m); U repeats every 8m along X
    ctx.fillStyle = '#9a948a';
    ctx.fillRect(0, 0, w, h);

    let seed = 1337;
    const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };

    // Crisp ~0.65m square granite flagstones matching reference mosaic rhythm
    const rows = 18, cols = 12;
    const rw = w / cols, rh = h / rows;
    const yGoldenMin = Math.round(h * ((65.05 - 61.0) / 11.0));
    const yGoldenMax = Math.round(h * ((67.95 - 61.0) / 11.0));
    for (let r = 0; r < rows; r++) {
      const y = r * rh;
      const inGolden = (y + rh * 0.5) >= yGoldenMin && (y + rh * 0.5) <= yGoldenMax;
      const offset = inGolden ? 0 : (r % 2) * (rw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * rw + offset;
        const n = rand();
        if (inGolden) {
          ctx.fillStyle = n > 0.72 ? '#f3daa4' : n > 0.42 ? '#e6c98f' : n > 0.16 ? '#d9b97e' : '#ccab70';
        } else {
          ctx.fillStyle = n > 0.72 ? '#cec8bc' : n > 0.42 ? '#c2bcb0' : n > 0.16 ? '#b6b0a4' : '#aaa498';
        }
        ctx.fillRect(x + 2.5, y + 2.5, rw - 5, rh - 5);
        // Subtle matte stone top bevel & recessed bottom edge for razor-sharp voxel paving feel
        ctx.fillStyle = 'rgba(255,252,240,0.16)';
        ctx.fillRect(x + 2.5, y + 2.5, rw - 5, 2.5);
        ctx.fillStyle = 'rgba(54,48,40,0.12)';
        ctx.fillRect(x + 2.5, y + rh - 5, rw - 5, 2.5);
      }
      ctx.fillStyle = inGolden ? '#8c744c' : '#736d63';
      ctx.fillRect(0, y, w, 2.5);
    }

    // Subtle dry stone mineral grain (matte, zero wet sheen)
    for (let i = 0; i < 4200; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,250,238,0.07)' : 'rgba(48,44,38,0.08)';
      ctx.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 3, 3);
    }

    // Dark bronze-granite curb trim framing the Golden Belt
    ctx.fillStyle = '#5c574f';
    ctx.fillRect(0, yGoldenMin - 8, w, 9);
    ctx.fillRect(0, yGoldenMax - 1, w, 9);
    ctx.fillStyle = '#ebd194';
    ctx.fillRect(0, yGoldenMin + 3, w, 4);
    ctx.fillRect(0, yGoldenMax - 7, w, 4);

    // Embedded twin dark-steel tram track channels at z=66.05 and z=66.95
    for (const zTrack of [66.05, 66.95]) {
      const ty = Math.round(h * ((zTrack - 61.0) / 11.0));
      ctx.fillStyle = '#474540';
      ctx.fillRect(0, ty - 7, w, 14);
      ctx.fillStyle = '#222427';
      ctx.fillRect(0, ty - 4, w, 8);
      ctx.fillStyle = '#9ea2a8';
      ctx.fillRect(0, ty - 1, w, 3);
    }
  }, 1024, 1024);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 16;
  return tex;
}

// 13. Lightweight Additive Soft Warm Lamp Ground Pool & Lantern Halo Texture
export function getWarmLampPoolTexture() {
  const tex = getCachedTexture('nanjing-lamp-pool-glow', (ctx, w, h) => {
    ctx.clearRect?.(0, 0, w, h);
    const cx = w / 2, cy = h / 2, r = w * 0.48;
    const grad = ctx.createRadialGradient ? ctx.createRadialGradient(cx, cy, 2, cx, cy, r) : null;
    if (grad?.addColorStop) {
      grad.addColorStop(0, 'rgba(255, 228, 158, 0.96)');
      grad.addColorStop(0.32, 'rgba(255, 196, 108, 0.52)');
      grad.addColorStop(0.68, 'rgba(235, 152, 66, 0.18)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = 'rgba(255, 200, 110, 0.45)';
      ctx.fillRect(w * 0.2, h * 0.2, w * 0.6, h * 0.6);
    }
  }, 128, 128);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// 14. Historic Shanghai Red Brick Facade Texture (南京路红砖清水墙与砂浆勾缝)
export function getNanjingBrickTexture() {
  const tex = getCachedTexture('nanjing-historic-red-brick-v2', (ctx, w, h) => {
    ctx.fillStyle = '#cabba0';
    ctx.fillRect(0, 0, w, h);
    let seed = 9091;
    const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const rows = 16, cols = 8, bh = h / rows, bw = w / cols;
    const palette = ['#9e4431', '#ad4f3a', '#8c3a29', '#b55742', '#823426'];
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (bw * 0.5);
      for (let c = -1; c <= cols; c++) {
        ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
        ctx.fillRect(c * bw + off + 1.5, r * bh + 1.5, bw - 3, bh - 3);
        ctx.fillStyle = 'rgba(255,228,196,0.10)';
        ctx.fillRect(c * bw + off + 1.5, r * bh + 1.5, bw - 3, 2);
      }
    }
  }, 256, 256);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

// 15. Classic Round Illuminated Clock Tower Face Texture (先施风格圆形夜光大钟表盘)
export function getClassicClockFaceTexture(night = false) {
  const tex = getCachedTexture(`nanjing-classic-clock-face-${night}`, (ctx, w, h) => {
    ctx.fillStyle = '#332d25';
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, r = w * 0.44;
    if (ctx.beginPath && ctx.arc) {
      // Ornate bronze bezel ring
      ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
      ctx.fillStyle = '#5c4e38'; ctx.fill();
      // Cream illuminated dial
      const g = ctx.createRadialGradient ? ctx.createRadialGradient(cx, cy, 4, cx, cy, r) : null;
      if (g?.addColorStop) {
        g.addColorStop(0, night ? '#fffbe0' : '#f7f0da');
        g.addColorStop(0.75, night ? '#ffe79e' : '#e6dcc2');
        g.addColorStop(1, night ? '#d4b36a' : '#bfb49a');
        ctx.fillStyle = g;
      } else ctx.fillStyle = night ? '#fff2b8' : '#efe7cf';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      // Inner decorative ring
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
      ctx.strokeStyle = '#3d3326'; ctx.lineWidth = 3; ctx.stroke();
      // 12 hour markers
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        const inner = i % 3 === 0 ? r * 0.66 : r * 0.74;
        ctx.strokeStyle = '#221d17';
        ctx.lineWidth = i % 3 === 0 ? 7 : 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
        ctx.stroke();
      }
      // Classic 10:10 clock hands
      ctx.strokeStyle = '#1b1713'; ctx.lineCap = 'round';
      ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * 0.46, cy - r * 0.28); ctx.stroke();
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.60, cy - r * 0.34); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fillStyle = '#2b241c'; ctx.fill();
    }
  }, 256, 256);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// 16. Dingdang Sightseeing Tram Front/Rear Destination Brow Sign Texture (叮当观光车顶灯牌)
export function getTramBrowSignTexture(night = false) {
  const tex = getCachedTexture(`nanjing-tram-brow-sign-${night}`, (ctx, w, h) => {
    ctx.fillStyle = '#241e19';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = night ? '#fff3c4' : '#f2e8cc';
    ctx.fillRect(6, 6, w - 12, h - 12);
    ctx.strokeStyle = '#9c7838';
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#2c1812';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 28px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText('南京路观光车', w / 2, h / 2 + 1);
  }, 256, 64);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// 17. Pixelated Dappled Plane-Tree Voxel Leaf Texture (像素方块法国梧桐斑驳叶纹，单图集合批)
export function getNanjingLeafTexture() {
  const tex = getCachedTexture('nanjing-voxel-plane-leaf-v1', (ctx, w, h) => {
    const cell = 8, cols = w / cell, rows = h / cell;
    let seed = 48271;
    const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const greens = ['#375f21', '#457229', '#538432', '#62963b', '#75a846', '#89b854', '#2e521b', '#98c25e'];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const r = rand();
        let col = greens[Math.floor(r * 6)];
        if (r > 0.90) col = greens[7];
        else if (r < 0.12) col = greens[6];
        ctx.fillStyle = col;
        ctx.fillRect(x * cell, y * cell, cell, cell);
        // Subtle 2px pixel highlight/shadow micro-leaf cluster
        if (rand() > 0.62) {
          ctx.fillStyle = rand() > 0.45 ? 'rgba(220,242,140,0.22)' : 'rgba(20,42,12,0.24)';
          ctx.fillRect(x * cell + 2, y * cell + 2, cell - 4, cell - 4);
        }
      }
    }
  }, 128, 128);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

// 18. Dingdang Sightseeing Tram Warm Illuminated Interior Window Texture (叮当观光车暖光车厢透视玻璃)
export function getTramWindowTexture(night = false) {
  const tex = getCachedTexture(`nanjing-tram-window-${night}`, (ctx, w, h) => {
    const grad = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (grad?.addColorStop) {
      if (night) {
        grad.addColorStop(0, '#fff7d4');
        grad.addColorStop(0.45, '#ffdf88');
        grad.addColorStop(0.78, '#d49542');
        grad.addColorStop(1, '#6e3d19');
      } else {
        grad.addColorStop(0, '#8ca8b5');
        grad.addColorStop(0.55, '#627c8a');
        grad.addColorStop(1, '#3b4f59');
      }
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = night ? '#ffdf88' : '#627c8a';
    }
    ctx.fillRect(0, 0, w, h);
    // Warm ceiling dome lamp glows + brass grab loops
    for (const lx of [w * 0.25, w * 0.5, w * 0.75]) {
      ctx.fillStyle = night ? '#fffef0' : '#d6e4eb';
      ctx.fillRect(lx - 14, 6, 28, 10);
      ctx.fillStyle = night ? '#946224' : '#3d4c54';
      ctx.fillRect(lx - 2, 16, 4, 24);
    }
    // Interior wooden bench seat-back silhouettes along lower third
    ctx.fillStyle = night ? '#592e14' : '#2a353b';
    for (let sx = 12; sx < w - 16; sx += 44) {
      ctx.fillRect(sx, h * 0.64, 30, h * 0.36);
      ctx.fillStyle = night ? '#82461f' : '#3e4d56';
      ctx.fillRect(sx + 3, h * 0.66, 24, 6);
      ctx.fillStyle = night ? '#592e14' : '#2a353b';
    }
    // Subtle dark sash frame & glass sheen
    ctx.fillStyle = night ? 'rgba(255,252,235,0.14)' : 'rgba(255,255,255,0.22)';
    ctx.fillRect(18, 12, 16, h - 24);
    ctx.strokeStyle = '#3d2a1c';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  }, 256, 128);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// 19. Warm Champagne-Ivory Travertine Ashlar Stone Texture for Nanjing Road Ground-Floor Palaces
export function getNanjingTravertineTexture() {
  const tex = getCachedTexture('nanjing-travertine-ashlar-v1', (ctx, w, h) => {
    ctx.fillStyle = '#b5a486';
    ctx.fillRect(0, 0, w, h);
    let seed = 4049;
    const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const rows = 8, cols = 4, bh = h / rows, bw = w / cols;
    const tones = ['#efe4cb', '#e8d9bc', '#f4ead4', '#e2d2b2', '#ecdfc4'];
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (bw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * bw + off, y = r * bh;
        ctx.fillStyle = tones[Math.floor(rand() * tones.length)];
        ctx.fillRect(x + 2, y + 2, bw - 4, bh - 4);
        ctx.fillStyle = 'rgba(255,252,242,0.22)';
        ctx.fillRect(x + 2, y + 2, bw - 4, 3);
        ctx.fillStyle = 'rgba(110,92,64,0.14)';
        ctx.fillRect(x + 2, y + bh - 5, bw - 4, 3);
      }
    }
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,250,235,0.08)' : 'rgba(95,78,52,0.07)';
      ctx.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 2, 2);
    }
  }, 256, 256);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

// 20. Deep-Recessed Rectangular 6-Pane French Window Texture dedicated to Nanjing Road Palaces (zero beige edge halo!)
export function getNanjingWindowTexture(night = false) {
  return getCachedTexture(`nanjing-french-window-v1-${night}`, (ctx, w, h) => {
    // Slim recessed limestone shadow border + deep espresso timber window frame directly into red brick
    ctx.fillStyle = '#c9ba9a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1b130d';
    ctx.fillRect(5, 5, w - 10, h - 10);

    const glassGrad = ctx.createRadialGradient
      ? ctx.createRadialGradient(w * 0.5, h * 0.46, 6, w * 0.5, h * 0.5, w * 0.65)
      : (ctx.createLinearGradient ? ctx.createLinearGradient(0, 12, 0, h - 12) : null);
    if (glassGrad?.addColorStop) {
      if (night) {
        glassGrad.addColorStop(0, '#fffbe0');
        glassGrad.addColorStop(0.42, '#ffdc78');
        glassGrad.addColorStop(0.80, '#df9934');
        glassGrad.addColorStop(1, '#9c5c19');
      } else {
        glassGrad.addColorStop(0, '#4f6d7d');
        glassGrad.addColorStop(0.55, '#304754');
        glassGrad.addColorStop(1, '#1a2932');
      }
      ctx.fillStyle = glassGrad;
    } else {
      ctx.fillStyle = night ? '#ffdc78' : '#304754';
    }
    ctx.fillRect(14, 14, w - 28, h - 28);

    if (night) {
      // Subtle interior room ceiling & drape shadows
      ctx.fillStyle = 'rgba(64, 34, 12, 0.24)';
      ctx.fillRect(14, 14, w - 28, 12);
      ctx.fillRect(14, 14, 11, h - 28);
      ctx.fillRect(w - 25, 14, 11, h - 28);
    }

    // Crisp bold dark espresso 2x3 French mullions
    ctx.fillStyle = '#1c130d';
    ctx.fillRect(Math.round(w * 0.5) - 5, 12, 10, h - 24);
    ctx.fillRect(12, Math.round(h * 0.34) - 4, w - 24, 9);
    ctx.fillRect(12, Math.round(h * 0.67) - 4, w - 24, 8);

    if (!night) {
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(20, 20, 18, h - 40);
    }
  }, 128, 256);
}

function seededRand(seed) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

// 21. Ultra-High-Res 512x1024 Lujiazui Architectural Night Interior-Lit Glass Curtain-Wall Atlas ("高定写字楼暗玻内透")
// variant 0 = Warm Champagne-Gold Financial Tower, variant 1 = Cool Platinum & Warm-Amber Tower, variant 2 = Sleek Dark Executive Tower
export function getPudongInteriorTexture(variant = 0) {
  const tex = getCachedTexture(`pudong-interior-night-hd-v3-${variant}`, (ctx, w, h) => {
    const rand = seededRand(variant === 0 ? 7411 : variant === 1 ? 9823 : 5179);
    // Deep glossy midnight-obsidian architectural glass base (high contrast = real skyscraper luxury!)
    const bg = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (bg?.addColorStop) {
      bg.addColorStop(0.0, variant === 2 ? '#0e192a' : '#101d32');
      bg.addColorStop(0.45, '#070f1d');
      bg.addColorStop(1.0, '#040811');
      ctx.fillStyle = bg;
    } else {
      ctx.fillStyle = '#070f1d';
    }
    ctx.fillRect(0, 0, w, h);

    const floors = 42;
    const floorH = h / floors;
    const cols = 22;
    const colW = w / cols;

    for (let f = 0; f < floors; f++) {
      const y = Math.floor(f * floorH);
      const fh = Math.ceil(floorH);
      // Realistic architectural mechanical refuge floors & dark structural spandrel slabs
      const isMech = f === 13 || f === 27;
      const isCrownSuite = f < 3;
      const isLobby = f >= floors - 2;
      // Dark aluminum/granite floor slab spandrel (40% of story height = genuine skyscraper proportion!)
      ctx.fillStyle = '#050a14';
      ctx.fillRect(0, y, w, Math.max(5, Math.floor(fh * 0.40)));
      ctx.fillStyle = 'rgba(130,170,215,0.08)';
      ctx.fillRect(0, y + Math.max(4, Math.floor(fh * 0.36)), w, 1);

      if (isMech) {
        // Recessed mechanical ventilation louvers with subtle faint security light
        ctx.fillStyle = '#091322';
        ctx.fillRect(0, y + Math.floor(fh * 0.40), w, Math.floor(fh * 0.56));
        for (let lx = 0; lx < w; lx += 8) {
          ctx.fillStyle = '#040811';
          ctx.fillRect(lx, y + Math.floor(fh * 0.40), 3, Math.floor(fh * 0.56));
        }
        continue;
      }

      const wy = y + Math.floor(fh * 0.40);
      const wh = Math.max(6, Math.floor(fh * 0.58));

      // Clustered contiguous open-plan office occupancy (real Shanghai skyscrapers have lit office wings next to dark suites!)
      const floorActive = isCrownSuite ? 0.72 : isLobby ? 0.85 : (variant === 2 ? 0.30 : 0.44);
      const floorWarm = variant === 0 ? (rand() < 0.78) : variant === 1 ? (rand() < 0.42) : (rand() < 0.62);
      let suiteLit = rand() < floorActive;
      let suiteRun = 2 + Math.floor(rand() * 5);
      let suiteLevel = 0.45 + rand() * 0.55;

      for (let c = 0; c < cols; c++) {
        if (--suiteRun <= 0) {
          suiteLit = rand() < floorActive;
          suiteRun = 2 + Math.floor(rand() * 6);
          suiteLevel = 0.35 + rand() * 0.65;
        }
        const cx = Math.floor(c * colW);
        const cw = Math.ceil(colW);

        if (suiteLit && rand() < 0.92) {
          let topC, midC, botC;
          if (floorWarm) {
            if (suiteLevel > 0.72) {
              topC = '#fff9e6'; midC = '#f5d48a'; botC = '#8a5d26';
            } else if (suiteLevel > 0.45) {
              topC = '#ffebc0'; midC = '#c9994a'; botC = '#52381a';
            } else {
              topC = '#a6854d'; midC = '#5a4526'; botC = '#241c12';
            }
          } else {
            if (suiteLevel > 0.72) {
              topC = '#f2f9ff'; midC = '#b8defa'; botC = '#456b8e';
            } else if (suiteLevel > 0.45) {
              topC = '#d0e9fc'; midC = '#79aad0'; botC = '#2c4762';
            } else {
              topC = '#6b91b0'; midC = '#354f68'; botC = '#162332';
            }
          }
          // Authentic recessed office depth: bright LED ceiling trough, soft room fill, darker floor/furniture silhouettes
          const wg = ctx.createLinearGradient ? ctx.createLinearGradient(0, wy, 0, wy + wh) : null;
          if (wg?.addColorStop) {
            wg.addColorStop(0.0, topC);
            wg.addColorStop(0.24, midC);
            wg.addColorStop(0.76, botC);
            wg.addColorStop(1.0, '#141a24');
            ctx.fillStyle = wg;
          } else {
            ctx.fillStyle = midC;
          }
          ctx.fillRect(cx + 2, wy, cw - 3, wh);
          // Crisp bright fluorescent/LED recessed ceiling light bar
          ctx.fillStyle = 'rgba(255,255,255,0.68)';
          ctx.fillRect(cx + 4, wy + 1, Math.max(2, cw - 7), 2);
          // Occasional interior column / workstation silhouette & half-drawn blinds for genuine 3D room depth!
          if (rand() < 0.55) {
            ctx.fillStyle = 'rgba(8,14,24,0.48)';
            ctx.fillRect(cx + 2 + Math.floor(rand() * 4), wy + Math.floor(wh * 0.58), Math.max(3, Math.floor(cw * 0.45)), Math.ceil(wh * 0.42));
          }
          if (rand() < 0.22) {
            ctx.fillStyle = 'rgba(10,18,30,0.44)';
            ctx.fillRect(cx + 2, wy, cw - 3, Math.floor(wh * 0.35));
          }
        } else {
          // Dark reflective architectural glass pane with subtle night sky sheen
          ctx.fillStyle = rand() < 0.32 ? '#0e1b2f' : '#08111f';
          ctx.fillRect(cx + 2, wy, cw - 3, wh);
          if (rand() < 0.16) {
            ctx.fillStyle = 'rgba(150,195,245,0.08)';
            ctx.fillRect(cx + 3, wy + 1, Math.max(2, cw - 6), 2);
          }
        }
        // Razor-crisp dark architectural aluminum vertical mullion (heavier structural mega-column every 6 bays!)
        ctx.fillStyle = (c % 6 === 0) ? '#03070e' : '#060c17';
        ctx.fillRect(cx, y, (c % 6 === 0) ? 4 : 2, fh);
      }
    }
    // Subtle dark vertical corner-edge framing so adjacent facade sides read with crisp 3D architectural edges
    ctx.fillStyle = '#040812';
    ctx.fillRect(0, 0, 5, h);
    ctx.fillRect(w - 5, 0, 5, h);
  }, 512, 1024);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 22. Architectural LED Curtain-Wall Media & Grazing Uplight Texture (crisp horizontal louver grille, NEVER flat neon paint!)
// variant 0 = Subtle upper-crown & cornice grazing architectural uplight (for standard financial towers)
// variant 1 = Flagship Bund LED Media Facade with fine horizontal dark louver bars & sweeping light curtain!
export function getPudongLightWashTexture(variant = 0) {
  return getCachedTexture(`pudong-light-wash-hd-v3-${variant}`, (ctx, w, h) => {
    ctx.clearRect?.(0, 0, w, h);
    const g = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (g?.addColorStop) {
      if (variant === 0) {
        // Tasteful architectural crown & upper-tier floodlight grazing ONLY (keeps lower 75% office interiors crystal clear!)
        g.addColorStop(0.00, 'rgba(255,255,255,0.92)');
        g.addColorStop(0.06, 'rgba(255,255,255,0.52)');
        g.addColorStop(0.22, 'rgba(255,255,255,0.22)');
        g.addColorStop(0.55, 'rgba(255,255,255,0.07)');
        g.addColorStop(1.00, 'rgba(255,255,255,0.00)');
      } else {
        // Flagship Bund media-wall facade (Citigroup / Shangri-La / BOC style flowing vertical light veil!)
        g.addColorStop(0.00, 'rgba(255,255,255,0.95)');
        g.addColorStop(0.12, 'rgba(255,255,255,0.68)');
        g.addColorStop(0.52, 'rgba(255,255,255,0.48)');
        g.addColorStop(0.84, 'rgba(255,255,255,0.22)');
        g.addColorStop(1.00, 'rgba(255,255,255,0.02)');
      }
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
    }
    ctx.fillRect(0, 0, w, h);

    // Architectural vertical fin accents on edges (gives sleek 3D silhouette emphasis!)
    const leftEdge = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 20, 0) : null;
    if (leftEdge?.addColorStop) {
      leftEdge.addColorStop(0, 'rgba(255,255,255,0.52)');
      leftEdge.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = leftEdge;
      ctx.fillRect(0, 0, 20, h);
    }
    const rightEdge = ctx.createLinearGradient ? ctx.createLinearGradient(w - 20, 0, w, 0) : null;
    if (rightEdge?.addColorStop) {
      rightEdge.addColorStop(0, 'rgba(255,255,255,0)');
      rightEdge.addColorStop(1, 'rgba(255,255,255,0.52)');
      ctx.fillStyle = rightEdge;
      ctx.fillRect(w - 20, 0, 20, h);
    }

    if (variant === 1) {
      // Crisp horizontal LED media-curtain pixel louvers (authentic Shanghai Bund LED screen look, NEVER flat paint!)
      for (let y = 0; y < h; y += 6) {
        ctx.clearRect?.(0, y, w, 2);
      }
      // Subtle diagonal architectural light ribbon sweeping across the media wall
      for (let y = 0; y < h; y += 4) {
        const cx = ((y / h) * 0.7 + 0.15) * w;
        ctx.fillStyle = 'rgba(255,255,255,0.20)';
        ctx.fillRect(Math.floor(cx - 18), y, 36, 3);
      }
    }
  }, 256, 512);
}

// 23. Ultra-High-Res 512x1024 Jin Mao Tower Stepped Art-Deco Champagne-Gold Pagoda Facade Texture
export function getJinMaoNightTexture() {
  const tex = getCachedTexture('jinmao-pagoda-night-hd-v3', (ctx, w, h) => {
    const rand = seededRand(8801);
    // Deep metallic bronze-obsidian glass base so golden tiers & stainless ribs pop with true luxury contrast!
    const bg = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (bg?.addColorStop) {
      bg.addColorStop(0.0, '#423522');
      bg.addColorStop(0.25, '#261e13');
      bg.addColorStop(0.65, '#17120c');
      bg.addColorStop(1.0, '#0d0a07');
      ctx.fillStyle = bg;
    } else {
      ctx.fillStyle = '#1f180f';
    }
    ctx.fillRect(0, 0, w, h);

    const floors = 56;
    const fh = h / floors;
    const cols = 18;
    const cw = w / cols;

    for (let f = 0; f < floors; f++) {
      const y = Math.floor(f * fh);
      const isPagodaCornice = f % 7 === 0;
      // Dark architectural horizontal spandrel
      ctx.fillStyle = '#0b0806';
      ctx.fillRect(0, y, w, Math.max(4, Math.floor(fh * 0.36)));

      if (isPagodaCornice) {
        // Signature Jin Mao stepped cornice warm golden uplight wash!
        const tg = ctx.createLinearGradient ? ctx.createLinearGradient(0, y, 0, y + fh * 2.1) : null;
        if (tg?.addColorStop) {
          tg.addColorStop(0.0, 'rgba(255,252,238,0.98)');
          tg.addColorStop(0.24, 'rgba(255,238,192,0.82)');
          tg.addColorStop(0.60, 'rgba(255,220,152,0.34)');
          tg.addColorStop(1.0, 'rgba(255,205,120,0.00)');
          ctx.fillStyle = tg;
        } else {
          ctx.fillStyle = '#fff0c2';
        }
        ctx.fillRect(0, y, w, Math.ceil(fh * 2.1));
      }

      // Micro-crisp illuminated luxury hotel & office bays across the pagoda facade
      const wy = y + Math.floor(fh * 0.36);
      const wh = Math.max(5, Math.floor(fh * 0.56));
      for (let c = 0; c < cols; c++) {
        const cx = Math.floor(c * cw);
        const lit = rand() < (f < 14 ? 0.86 : 0.62);
        if (lit) {
          const bright = rand();
          ctx.fillStyle = bright > 0.55 ? 'rgba(255,250,232,0.92)' : bright > 0.22 ? 'rgba(255,232,175,0.74)' : 'rgba(185,152,98,0.52)';
          ctx.fillRect(cx + 2, wy, Math.ceil(cw) - 4, wh);
        }
        // Crisp dark vertical structural mullions
        ctx.fillStyle = '#090705';
        ctx.fillRect(cx, y, 2, Math.ceil(fh));
      }
    }
    // Iconic Jin Mao recessed vertical stainless-steel central rib & flanking Art-Deco vertical fins!
    for (const fx of [0.18, 0.47, 0.53, 0.82]) {
      ctx.fillStyle = 'rgba(255,248,225,0.34)';
      ctx.fillRect(Math.floor(w * fx) - 3, 0, 6, h);
    }
  }, 512, 1024);
  tex.anisotropy = 8;
  return tex;
}

// 24. Ultra-High-Res 512x1024 SWFC (Shanghai World Financial Center) Deep-Sapphire Architectural Curtain Wall Texture
export function getSwfcNightTexture() {
  const tex = getCachedTexture('swfc-facade-night-hd-v3', (ctx, w, h) => {
    const rand = seededRand(4920);
    // Deep reflective midnight-sapphire glass smoothly ascending into a crisp illuminated ice-blue louver chest
    const bg = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (bg?.addColorStop) {
      bg.addColorStop(0.00, '#96d8ff');
      bg.addColorStop(0.14, '#3a86cc');
      bg.addColorStop(0.32, '#14335c');
      bg.addColorStop(0.65, '#0a1930');
      bg.addColorStop(1.00, '#060e1d');
      ctx.fillStyle = bg;
    } else {
      ctx.fillStyle = '#0e2444';
    }
    ctx.fillRect(0, 0, w, h);

    const floors = 64;
    const fh = h / floors;
    const cols = 24;
    const cw = w / cols;
    for (let f = 0; f < floors; f++) {
      const y = Math.floor(f * fh);
      const upperChest = f < 16;
      ctx.fillStyle = upperChest ? 'rgba(215,246,255,0.26)' : 'rgba(6,13,26,0.72)';
      ctx.fillRect(0, y, w, Math.max(3, Math.floor(fh * 0.34)));
      const wy = y + Math.floor(fh * 0.34);
      const wh = Math.max(4, Math.floor(fh * 0.56));
      for (let c = 0; c < cols; c++) {
        const cx = Math.floor(c * cw);
        const lit = upperChest ? rand() < 0.72 : rand() < 0.42;
        if (lit) {
          ctx.fillStyle = upperChest
            ? 'rgba(225,248,255,0.52)'
            : (rand() < 0.50 ? 'rgba(255,244,218,0.78)' : 'rgba(175,226,255,0.72)');
          ctx.fillRect(cx + 2, wy, Math.ceil(cw) - 3, wh);
        }
        ctx.fillStyle = 'rgba(5,11,22,0.55)';
        ctx.fillRect(cx, y, 2, Math.ceil(fh));
      }
    }
    // Crisp luminous vertical chamfer edge highlights along SWFC's iconic knife-edge corners
    ctx.fillStyle = 'rgba(170,232,255,0.48)';
    ctx.fillRect(0, 0, 5, h);
    ctx.fillRect(w - 5, 0, 5, h);
  }, 512, 1024);
  tex.anisotropy = 8;
  return tex;
}

// 25. Ultra-High-Res 512x1024 Shanghai Tower 72-Story Twisted Double-Skin Curtain Wall Texture
export function getShanghaiTowerNightTexture() {
  const tex = getCachedTexture('shanghai-tower-night-hd-v3', (ctx, w, h) => {
    const rand = seededRand(6320);
    const bg = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (bg?.addColorStop) {
      bg.addColorStop(0.0, '#1f3a59');
      bg.addColorStop(0.3, '#0e1d32');
      bg.addColorStop(0.7, '#081221');
      bg.addColorStop(1.0, '#050b15');
      ctx.fillStyle = bg;
    } else {
      ctx.fillStyle = '#0b1728';
    }
    ctx.fillRect(0, 0, w, h);

    // 72 ultra-fine architectural floors across 9 double-skin sky-garden zones (zero coarse blurry dots!)
    const floors = 72;
    const fh = h / floors;
    const cols = 30;
    const cw = w / cols;
    for (let f = 0; f < floors; f++) {
      const y = Math.floor(f * fh);
      const isSkyZone = f % 8 === 0;
      ctx.fillStyle = '#050b15';
      ctx.fillRect(0, y, w, Math.max(3, Math.floor(fh * 0.36)));

      if (isSkyZone) {
        // Refined glowing double-height sky-garden atrium floor ring
        const sg = ctx.createLinearGradient ? ctx.createLinearGradient(0, y, 0, y + fh * 1.4) : null;
        if (sg?.addColorStop) {
          sg.addColorStop(0.0, 'rgba(255,248,224,0.82)');
          sg.addColorStop(0.45, 'rgba(255,235,188,0.44)');
          sg.addColorStop(1.0, 'rgba(255,220,150,0.00)');
          ctx.fillStyle = sg;
        } else {
          ctx.fillStyle = '#ffe9b4';
        }
        ctx.fillRect(0, y, w, Math.ceil(fh * 1.4));
        continue;
      }

      const wy = y + Math.floor(fh * 0.36);
      const wh = Math.max(3, Math.floor(fh * 0.54));
      for (let c = 0; c < cols; c++) {
        const cx = Math.floor(c * cw);
        if (rand() < 0.48) {
          ctx.fillStyle = rand() < 0.65 ? 'rgba(255,244,218,0.74)' : 'rgba(195,234,255,0.68)';
          ctx.fillRect(cx + 1, wy, Math.ceil(cw) - 3, wh);
        }
        ctx.fillStyle = 'rgba(4,9,18,0.65)';
        ctx.fillRect(cx, y, 2, Math.ceil(fh));
      }
    }
    // Sleek continuous vertical double-skin glass-fin mullions
    for (let x = 0; x < w; x += 24) {
      ctx.fillStyle = 'rgba(180,220,255,0.08)';
      ctx.fillRect(x, 0, 2, h);
    }
    // Iconic razor-clean glowing sweeping spiral atrium glass-seam!
    for (let y = 0; y < h; y += 2) {
      const u = ((y / h) * 0.45 + 0.18) % 1;
      const sx = Math.floor(u * w);
      const gr = ctx.createLinearGradient ? ctx.createLinearGradient(sx - 22, 0, sx + 22, 0) : null;
      if (gr?.addColorStop) {
        gr.addColorStop(0.00, 'rgba(255,255,255,0)');
        gr.addColorStop(0.32, 'rgba(255,255,255,0.34)');
        gr.addColorStop(0.50, 'rgba(255,255,255,0.98)');
        gr.addColorStop(0.68, 'rgba(255,255,255,0.34)');
        gr.addColorStop(1.00, 'rgba(255,255,255,0)');
        ctx.fillStyle = gr;
        ctx.fillRect(sx - 22, y, 44, 3);
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx - 5, y, 10, 3);
      }
    }
  }, 512, 1024);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 26. Ultra-High-Res 512x256 Oriental Pearl Glossy Dark-Glass Geodesic Sphere + Sparkling Jewel LED Nodes
export function getPearlSphereTexture() {
  const tex = getCachedTexture('oriental-pearl-sphere-hd-v3', (ctx, w, h) => {
    // Deep twilight plum-obsidian geodesic architectural glass dome with refined rim/pole uplighting
    const g = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (g?.addColorStop) {
      g.addColorStop(0.00, '#fff2fa');
      g.addColorStop(0.11, '#8c4472');
      g.addColorStop(0.28, '#261022');
      g.addColorStop(0.50, '#180b18');
      g.addColorStop(0.72, '#34152c');
      g.addColorStop(0.88, '#a65486');
      g.addColorStop(1.00, '#ffe2f2');
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = '#261022';
    }
    ctx.fillRect(0, 0, w, h);

    // Fine geodesic space-frame structural steel glass ribs
    ctx.fillStyle = 'rgba(255,215,240,0.14)';
    for (let x = 0; x < w; x += 16) ctx.fillRect(x, 0, 1, h);
    for (let y = 0; y < h; y += 16) ctx.fillRect(0, y, w, 1);

    // Equatorial panoramic glass observation deck with warm golden interior lights & crisp glowing trims
    ctx.fillStyle = 'rgba(255,245,255,0.92)';
    ctx.fillRect(0, Math.floor(h * 0.41), w, 3);
    ctx.fillRect(0, Math.floor(h * 0.58), w, 3);
    ctx.fillStyle = 'rgba(10,7,16,0.82)';
    ctx.fillRect(0, Math.floor(h * 0.43), w, Math.floor(h * 0.15));
    for (let x = 0; x < w; x += 10) {
      ctx.fillStyle = (x % 20 === 0) ? 'rgba(255,242,205,0.92)' : 'rgba(255,215,242,0.68)';
      ctx.fillRect(x + 2, Math.floor(h * 0.46), 5, Math.floor(h * 0.09));
    }

    // Precision micro-sparkling jewel LED pixel nodes across both geodesic hemispheres!
    for (let row = 0; row < 16; row++) {
      if (row >= 6 && row <= 9) continue;
      const y = Math.floor((row + 0.5) * (h / 16));
      const shift = (row & 1) * 8;
      for (let x = shift; x < w; x += 16) {
        ctx.fillStyle = 'rgba(255,220,245,0.36)';
        ctx.fillRect(x - 1, y - 1, 5, 5);
        ctx.fillStyle = 'rgba(255,255,255,0.98)';
        ctx.fillRect(x, y, 3, 3);
      }
    }
  }, 512, 256);
  tex.anisotropy = 8;
  return tex;
}

// 27. Deprecated fake water strip helper kept as clean no-op export for compatibility
export function getRiverReflectionTexture() {
  return getCachedTexture('huangpu-river-reflection-noop', (ctx, w, h) => {
    ctx.clearRect?.(0, 0, w, h);
  }, 8, 8);
}

// 28. Bund Heritage Directional Architectural Grazing Floodlight Map (256x512, additive — dramatic chiaroscuro, zero flat yellow wash!)
export function getBundNightFloodTexture() {
  const tex = getCachedTexture('bund-night-flood-grazing-v1', (ctx, w, h) => {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    // Subtle overall warm stone ambiance floor so facades never look black, while keeping deep shadow recesses
    const vGrad = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (vGrad?.addColorStop) {
      vGrad.addColorStop(0.00, 'rgba(255, 212, 128, 0.58)'); // Top cornice/parapet grazing halo
      vGrad.addColorStop(0.10, 'rgba(235, 178, 88, 0.24)');
      vGrad.addColorStop(0.32, 'rgba(218, 154, 68, 0.14)');
      vGrad.addColorStop(0.66, 'rgba(244, 186, 94, 0.34)'); // Main entablature uplight bounce
      vGrad.addColorStop(0.74, 'rgba(255, 208, 118, 0.50)');
      vGrad.addColorStop(0.84, 'rgba(212, 148, 66, 0.16)'); // Recessed rusticated shadow belt
      vGrad.addColorStop(1.00, 'rgba(255, 198, 102, 0.46)'); // Ground uplight grazing plinth
      ctx.fillStyle = vGrad;
      ctx.fillRect(0, 0, w, h);
    }

    // Rhythmic vertical column/pilaster uplight grazing cones (5 classical shafts with deep dark troughs between!)
    const shafts = [0.08, 0.29, 0.50, 0.71, 0.92];
    for (const sx of shafts) {
      const cx = sx * w;
      const g = ctx.createRadialGradient ? ctx.createRadialGradient(cx, h * 0.74, 4, cx, h * 0.45, w * 0.18) : null;
      if (g?.addColorStop) {
        g.addColorStop(0.0, 'rgba(255, 224, 144, 0.52)');
        g.addColorStop(0.45, 'rgba(242, 182, 86, 0.24)');
        g.addColorStop(1.0, 'rgba(210, 140, 50, 0.00)');
        ctx.fillStyle = g;
        ctx.fillRect(cx - w * 0.20, 0, w * 0.40, h);
      }
      // Upper capital spotlight flare near top of each pilaster
      const topG = ctx.createRadialGradient ? ctx.createRadialGradient(cx, h * 0.08, 2, cx, h * 0.12, w * 0.14) : null;
      if (topG?.addColorStop) {
        topG.addColorStop(0.0, 'rgba(255, 232, 162, 0.48)');
        topG.addColorStop(0.6, 'rgba(236, 178, 86, 0.16)');
        topG.addColorStop(1.0, 'rgba(200, 130, 45, 0.00)');
        ctx.fillStyle = topG;
        ctx.fillRect(cx - w * 0.16, 0, w * 0.32, h * 0.28);
      }
    }
  }, 256, 512);
  tex.anisotropy = 4;
  return tex;
}

// 29. Neoclassical Ribbed Granite & Oxidized Bronze-Stone Dome Texture (512x256, replaces flat yellow HSBC cheese-ball!)
export function getBundDomeTexture() {
  const tex = getCachedTexture('bund-neoclassical-dome-hd-v1', (ctx, w, h) => {
    const g = ctx.createLinearGradient ? ctx.createLinearGradient(0, 0, 0, h) : null;
    if (g?.addColorStop) {
      g.addColorStop(0.00, '#c8b892'); // Crown ring around cupola lantern
      g.addColorStop(0.18, '#9e9278');
      g.addColorStop(0.46, '#7d7768'); // Weathered bronze-granite dome belly
      g.addColorStop(0.76, '#b39f78'); // Warm floodlit lower dome drum curve
      g.addColorStop(1.00, '#dec99a'); // Illuminated cornice base ring
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = '#9e9278';
    }
    ctx.fillRect(0, 0, w, h);

    // 16 sculptural vertical classical stone dome ribs with deep side shadows & warm edge catch-lights
    const ribs = 16;
    const step = w / ribs;
    for (let i = 0; i < ribs; i++) {
      const rx = Math.round(i * step);
      ctx.fillStyle = 'rgba(28, 24, 18, 0.56)';
      ctx.fillRect(rx, 0, 4, h);
      ctx.fillStyle = 'rgba(246, 232, 194, 0.64)';
      ctx.fillRect(rx + 4, 0, 4, h);
      ctx.fillStyle = 'rgba(42, 34, 24, 0.32)';
      ctx.fillRect(rx + 8, 0, 3, h);
    }

    // Horizontal stone coffering tiers & classical ocular molding rings
    for (const ry of [0.16, 0.34, 0.54, 0.74, 0.90]) {
      const y = Math.round(ry * h);
      ctx.fillStyle = 'rgba(32, 26, 18, 0.48)';
      ctx.fillRect(0, y, w, 3);
      ctx.fillStyle = 'rgba(250, 236, 198, 0.44)';
      ctx.fillRect(0, y + 3, w, 2);
    }
  }, 512, 256);
  tex.anisotropy = 8;
  return tex;
}

// 30. Bund Heritage Arched European Classical Window (256x384: recessed stone arch, bronze fanlight mullions & warm chandelier glow)
export function getBundArchWindowTexture(night = false) {
  const tex = getCachedTexture(`bund-arch-window-hd-${night ? 'night' : 'day'}`, (ctx, w, h) => {
    // Carved warm sandstone exterior surround with deep recessed reveal shadow
    ctx.fillStyle = night ? '#826e4e' : '#cfc5ad';
    ctx.fillRect(0, 0, w, h);
    // Stone voussoir surround lines along top & sides
    ctx.fillStyle = night ? 'rgba(255, 224, 152, 0.28)' : 'rgba(255, 250, 236, 0.45)';
    ctx.fillRect(4, 4, w - 8, 5);
    ctx.fillRect(4, 4, 5, h - 8);
    ctx.fillStyle = 'rgba(24, 18, 12, 0.52)';
    ctx.fillRect(0, h - 10, w, 10);

    // Deep dark bronze arched window recess
    const padX = 20, padTop = 20, padBot = 24;
    const innerW = w - padX * 2, innerH = h - padTop - padBot;
    const archR = innerW / 2;
    const archCy = padTop + archR;

    const fillArchPath = (inset = 0) => {
      if (!ctx.beginPath || !ctx.arc) {
        ctx.fillRect(padX + inset, padTop + inset, innerW - inset * 2, innerH - inset * 2);
        return;
      }
      ctx.beginPath();
      ctx.arc(w / 2, archCy, Math.max(4, archR - inset), Math.PI, 0, false);
      ctx.lineTo(w - padX - inset, h - padBot - inset);
      ctx.lineTo(padX + inset, h - padBot - inset);
      ctx.closePath();
      ctx.fill();
    };

    // Dark recessed stone jamb shadow
    ctx.fillStyle = '#181411';
    fillArchPath(0);

    // Glazing interior (night: natural subdued warm interior amber — realistic hotel/bank lighting, not blinding neon orange!)
    const grad = ctx.createRadialGradient
      ? ctx.createRadialGradient(w * 0.5, h * 0.44, 10, w * 0.5, h * 0.52, w * 0.72)
      : (ctx.createLinearGradient ? ctx.createLinearGradient(0, padTop, 0, h - padBot) : null);
    if (grad?.addColorStop) {
      if (night) {
        grad.addColorStop(0.00, '#f7ecc4');
        grad.addColorStop(0.30, '#e3be74');
        grad.addColorStop(0.72, '#a97232');
        grad.addColorStop(1.00, '#4f2f12');
      } else {
        grad.addColorStop(0.00, '#5a788a');
        grad.addColorStop(0.45, '#334c5c');
        grad.addColorStop(1.00, '#182630');
      }
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = night ? '#d9b46c' : '#334c5c';
    }
    fillArchPath(8);

    // Subtle interior chandelier crown / classical velvet drapery depth at night
    if (night) {
      ctx.fillStyle = 'rgba(42, 22, 10, 0.34)';
      ctx.fillRect(padX + 8, archCy, 18, h - padBot - archCy - 6);
      ctx.fillRect(w - padX - 26, archCy, 18, h - padBot - archCy - 6);
      ctx.fillStyle = 'rgba(34, 18, 8, 0.28)';
      ctx.fillRect(padX + 8, padTop + 8, innerW - 16, archR * 0.45);
      ctx.fillStyle = 'rgba(255, 246, 214, 0.44)';
      ctx.fillRect(w / 2 - 18, archCy + 26, 36, 10);
    } else {
      // Subtle daytime sky-angle reflection streak across upper panes
      ctx.fillStyle = 'rgba(205, 232, 248, 0.20)';
      ctx.fillRect(padX + 16, archCy + 8, innerW * 0.42, 46);
    }

    // Crisp dark cast-iron / bronze transom bar, vertical mullions & fanlight spokes
    ctx.fillStyle = '#1e1915';
    ctx.fillRect(padX + 4, archCy - 4, innerW - 8, 9);
    ctx.fillRect(w / 2 - 4, archCy, 8, h - padBot - archCy);
    ctx.fillRect(padX + 4, archCy + Math.round((h - padBot - archCy) * 0.48), innerW - 8, 6);
    if (ctx.strokeStyle !== undefined && ctx.beginPath && ctx.moveTo && ctx.lineTo && ctx.stroke) {
      ctx.strokeStyle = '#1e1915';
      ctx.lineWidth = 5;
      for (const deg of [30, 60, 90, 120, 150]) {
        const rad = (deg * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(w / 2, archCy);
        ctx.lineTo(w / 2 + Math.cos(rad) * (archR - 4), archCy - Math.sin(rad) * (archR - 4));
        ctx.stroke();
      }
    }

    // Carved projecting bottom sill shadow
    ctx.fillStyle = night ? '#b59a68' : '#e4dcc7';
    ctx.fillRect(6, h - padBot, w - 12, 10);
  }, 256, 384);
  tex.anisotropy = 8;
  return tex;
}

// 31. Wukang Mansion 1924 Hudec French-Renaissance Mottled Red Brick (512x512)
export function getWukangBrickTexture() {
  const tex = getCachedTexture('wukang-hudec-brick-512', (ctx, w, h) => {
    // Warm aged lime-sand mortar bed
    ctx.fillStyle = '#a89f8f';
    ctx.fillRect(0, 0, w, h);
    const rows = 16, cols = 8;
    const rh = h / rows, cw = w / cols;
    const palette = ['#8f4230', '#9c4b37', '#7f3828', '#a8563f', '#873d2c', '#954634', '#753425'];
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const bx = c * cw + offset;
        const by = r * rh;
        const hash = Math.abs((r * 37 + c * 17) ^ (r * 13 - c * 29));
        ctx.fillStyle = palette[hash % palette.length];
        ctx.fillRect(bx + 2, by + 2, cw - 4, rh - 4);
        // Subtle sunlit top lip & dark kiln-fired bottom edge
        ctx.fillStyle = 'rgba(255, 228, 198, 0.13)';
        ctx.fillRect(bx + 2, by + 2, cw - 4, 3);
        ctx.fillStyle = 'rgba(28, 12, 8, 0.22)';
        ctx.fillRect(bx + 2, by + rh - 5, cw - 4, 3);
        // Natural mineral speckling / century patina
        if (hash % 3 === 0) {
          ctx.fillStyle = 'rgba(42, 22, 16, 0.16)';
          ctx.fillRect(bx + 6 + (hash % 18), by + 5 + (hash % 9), 10, 6);
        }
      }
    }
    // Subtle vertical rain-weathering glaze
    if (ctx.createLinearGradient) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(32, 18, 12, 0.10)');
      g.addColorStop(0.5, 'rgba(255, 240, 220, 0.02)');
      g.addColorStop(1, 'rgba(28, 14, 10, 0.14)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  }, 512, 512);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 32. Wukang Mansion French Concession Pebble-Dash Stone / Ashlar (水刷石, 512x512)
export function getWukangStuccoTexture() {
  const tex = getCachedTexture('wukang-shuishuashi-512', (ctx, w, h) => {
    ctx.fillStyle = '#cfc5b0';
    ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 4;
    const rh = h / rows, cw = w / cols;
    const tones = ['#d5cbb6', '#cbc1ac', '#d9d0bc', '#c4ba9f', '#d1c7b2'];
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const bx = c * cw + off, by = r * rh;
        const hsh = Math.abs(r * 23 + c * 41);
        ctx.fillStyle = tones[hsh % tones.length];
        ctx.fillRect(bx + 2, by + 2, cw - 4, rh - 4);
        // Rusticated chamfer bevel highlights & recessed joint shadow
        ctx.fillStyle = 'rgba(255, 252, 242, 0.36)';
        ctx.fillRect(bx + 2, by + 2, cw - 4, 3);
        ctx.fillRect(bx + 2, by + 2, 3, rh - 4);
        ctx.fillStyle = 'rgba(58, 50, 38, 0.36)';
        ctx.fillRect(bx, by + rh - 3, cw, 3);
        ctx.fillRect(bx + cw - 3, by, 3, rh);
      }
    }
    // Fine granite pebble-dash aggregate grain (水刷石质感)
    for (let i = 0; i < 1400; i++) {
      const gx = (i * 197 + 31) % w;
      const gy = (i * 313 + 73) % h;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,250,238,0.22)' : 'rgba(68,60,48,0.16)';
      ctx.fillRect(gx, gy, 2, 2);
    }
  }, 512, 512);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 33. Wukang Mansion French Casement Apartment Window (256x384, day & night variants)
export function getWukangWindowTexture(night = false, dim = false) {
  const key = `wukang-french-win-${night ? (dim ? 'night-dim' : 'night-lit') : 'day'}`;
  const tex = getCachedTexture(key, (ctx, w, h) => {
    // Stone window surround reveal
    ctx.fillStyle = night ? '#6f5f46' : '#d5ccb7';
    ctx.fillRect(0, 0, w, h);
    // Dark espresso French wooden outer casing
    const px = 16, pt = 16, pb = 22;
    ctx.fillStyle = '#261b14';
    ctx.fillRect(px, pt, w - px * 2, h - pt - pb);

    // Glazing interior
    const gx = px + 10, gy = pt + 10, gw = w - (px + 10) * 2, gh = h - pt - pb - 20;
    if (ctx.createLinearGradient) {
      const gr = ctx.createLinearGradient(0, gy, 0, gy + gh);
      if (night && !dim) {
        gr.addColorStop(0.0, '#fae9be');
        gr.addColorStop(0.45, '#e2b262');
        gr.addColorStop(0.82, '#ad6e2c');
        gr.addColorStop(1.0, '#5a3212');
      } else if (night && dim) {
        gr.addColorStop(0.0, '#2a3444');
        gr.addColorStop(0.55, '#1d2532');
        gr.addColorStop(1.0, '#121822');
      } else {
        gr.addColorStop(0.0, '#526f7f');
        gr.addColorStop(0.42, '#344c59');
        gr.addColorStop(0.85, '#1c2b35');
        gr.addColorStop(1.0, '#131d24');
      }
      ctx.fillStyle = gr;
    } else {
      ctx.fillStyle = night ? (dim ? '#1f2836' : '#dfa957') : '#344c59';
    }
    ctx.fillRect(gx, gy, gw, gh);

    // Subtle interior curtains / sunlit reflection
    if (night && !dim) {
      ctx.fillStyle = 'rgba(48, 24, 10, 0.30)';
      ctx.fillRect(gx, gy, 22, gh);
      ctx.fillRect(gx + gw - 22, gy, 22, gh);
      ctx.fillStyle = 'rgba(255, 248, 224, 0.45)';
      ctx.fillRect(gx + gw * 0.34, gy + gh * 0.22, gw * 0.32, 16);
    } else if (!night) {
      ctx.fillStyle = 'rgba(218, 238, 250, 0.20)';
      ctx.fillRect(gx + 10, gy + 12, gw * 0.44, gh * 0.26);
      // Hints of folded cream apartment curtains
      ctx.fillStyle = 'rgba(232, 224, 206, 0.14)';
      ctx.fillRect(gx, gy, 18, gh);
      ctx.fillRect(gx + gw - 18, gy, 18, gh);
    }

    // French double-casement muntins (classic cream-white inner grid + central stile)
    ctx.fillStyle = night && !dim ? '#3b2819' : '#dfd7c5';
    // Transom bar at 26% down
    const transomY = gy + Math.round(gh * 0.26);
    ctx.fillRect(gx, transomY, gw, 9);
    // Center meeting stile
    ctx.fillRect(gx + Math.round(gw * 0.5) - 5, gy, 10, gh);
    // Thin French horizontal glazing bars
    for (const frac of [0.51, 0.76]) {
      ctx.fillRect(gx, gy + Math.round(gh * frac), gw, 5);
    }
    // Outer frame inner highlight
    ctx.fillStyle = night ? '#9b8359' : '#e6dec9';
    ctx.fillRect(6, h - pb, w - 12, 12);
  }, 256, 384);
  tex.anisotropy = 8;
  return tex;
}

// 34. Jing'an Temple Imperial Burnished Copper & 24K Gold-Leaf Cylindrical Barrel Roof Tiles (鎏金铜瓦, 512x512)
export function getJinganGoldTileTexture(night = false) {
  const tex = getCachedTexture(`jingan-gold-tile-512-v2-${night ? 'night' : 'day'}`, (ctx, w, h) => {
    // Rich dark antique bronze-copper shadow trough between barrel ribs
    ctx.fillStyle = night ? '#6b3e09' : '#4a2c09';
    ctx.fillRect(0, 0, w, h);

    // 16 vertical cylindrical copper-gold barrel tile ribs with realistic metallic sheen
    const ribs = 16;
    const rw = w / ribs;
    for (let i = 0; i < ribs; i++) {
      const rx = i * rw;
      if (ctx.createLinearGradient) {
        const g = ctx.createLinearGradient(rx, 0, rx + rw, 0);
        if (night) {
          g.addColorStop(0.00, '#5a3206');
          g.addColorStop(0.24, '#d99824');
          g.addColorStop(0.46, '#ffea94');
          g.addColorStop(0.72, '#bd7b16');
          g.addColorStop(1.00, '#442304');
        } else {
          g.addColorStop(0.00, '#3e2306');
          g.addColorStop(0.22, '#a8721b');
          g.addColorStop(0.44, '#e8bc54');
          g.addColorStop(0.54, '#f8dc84');
          g.addColorStop(0.76, '#966214');
          g.addColorStop(1.00, '#331c04');
        }
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = '#c89228';
      }
      ctx.fillRect(rx + 2, 0, rw - 4, h);
    }

    // Crisp horizontal overlapping tile-course shadow grooves every 44px
    for (let y = 40; y < h - 42; y += 44) {
      ctx.fillStyle = 'rgba(30, 14, 2, 0.52)';
      ctx.fillRect(0, y, w, 4);
      ctx.fillStyle = 'rgba(255, 240, 176, 0.28)';
      ctx.fillRect(0, y + 4, w, 2);
    }

    // Refined dark-bronze eave band with carved golden lotus medallions (瓦当 & 滴水)
    const bandY = h - 40;
    ctx.fillStyle = night ? '#73450b' : '#4a2b08';
    ctx.fillRect(0, bandY, w, 40);
    ctx.fillStyle = night ? '#f7cf64' : '#d6a136';
    ctx.fillRect(0, bandY, w, 3);
    for (let i = 0; i < ribs; i++) {
      const cx = i * rw + rw * 0.5;
      if (ctx.beginPath && ctx.arc) {
        ctx.fillStyle = night ? '#ffe482' : '#e6b84c';
        ctx.beginPath();
        ctx.arc(cx, bandY + 20, rw * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5e360a';
        ctx.beginPath();
        ctx.arc(cx, bandY + 20, rw * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff2b0';
        ctx.beginPath();
        ctx.arc(cx, bandY + 20, rw * 0.09, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#e6b84c';
        ctx.fillRect(cx - 7, bandY + 8, 14, 22);
      }
    }
  }, 512, 512);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 35. Jing'an Temple Burmese Teak Timber, Imperial Ochre Wall & Vermilion Carved Lattice (512x512)
export function getJinganWallTexture(variant = 'teak') {
  const tex = getCachedTexture(`jingan-wall-${variant}-512`, (ctx, w, h) => {
    if (variant === 'ochre') {
      // Imperial temple golden-ochre plaster wall (静安寺皇家明黄围墙)
      ctx.fillStyle = '#cf9734';
      ctx.fillRect(0, 0, w, h);
      if (ctx.createLinearGradient) {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.00, '#c28826');
        g.addColorStop(0.18, '#dda63f');
        g.addColorStop(0.80, '#cb9230');
        g.addColorStop(1.00, '#8f6420');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      // Subtle plaster grain & decorative top gilded frieze band
      for (let i = 0; i < 900; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,235,170,0.12)' : 'rgba(92,58,12,0.12)';
        ctx.fillRect((i * 173) % w, (i * 271) % h, 3, 2);
      }
      ctx.fillStyle = '#6c4214';
      ctx.fillRect(0, 0, w, 24);
      ctx.fillStyle = '#f0c457';
      ctx.fillRect(0, 24, w, 10);
      // Granite plinth dado at bottom
      ctx.fillStyle = '#c8c0ad';
      ctx.fillRect(0, h - 64, w, 64);
      ctx.fillStyle = '#928876';
      ctx.fillRect(0, h - 68, w, 6);
    } else if (variant === 'vermilion') {
      // Song-dynasty carved vermilion temple doors & golden geometric lattice (朱红隔扇门窗)
      ctx.fillStyle = '#7e1f18';
      ctx.fillRect(0, 0, w, h);
      // Outer teak & gold trim frame
      ctx.fillStyle = '#4e2712';
      ctx.fillRect(0, 0, w, 26);
      ctx.fillRect(0, h - 26, w, 26);
      ctx.fillRect(0, 0, 22, h);
      ctx.fillRect(w - 22, 0, 22, h);
      // Upper carved latticework panels (top 58%)
      const splitY = Math.round(h * 0.58);
      ctx.fillStyle = '#40140e';
      ctx.fillRect(34, 38, w - 68, splitY - 52);
      ctx.fillStyle = '#d9a444';
      for (let gx = 34; gx <= w - 34; gx += 44) ctx.fillRect(gx - 3, 38, 6, splitY - 52);
      for (let gy = 38; gy <= splitY - 14; gy += 44) ctx.fillRect(34, gy - 3, w - 68, 6);
      // Central waist panel with gold rosette
      ctx.fillStyle = '#5c1812';
      ctx.fillRect(28, splitY, w - 56, 46);
      ctx.fillStyle = '#eac05c';
      ctx.fillRect(28, splitY, w - 56, 5);
      ctx.fillRect(28, splitY + 41, w - 56, 5);
      // Lower lacquered wooden panels with golden door-stud rows
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 6; c++) {
          ctx.fillStyle = '#f2ca62';
          ctx.fillRect(58 + c * 74, splitY + 68 + r * 42, 16, 16);
        }
      }
    } else {
      // Rich Burmese Teak vertical plank paneling (缅甸柚木)
      ctx.fillStyle = '#56311a';
      ctx.fillRect(0, 0, w, h);
      const planks = 12;
      const pw = w / planks;
      const shades = ['#5a341c', '#4f2c17', '#633a20', '#543019', '#4a2915'];
      for (let i = 0; i < planks; i++) {
        ctx.fillStyle = shades[(i * 7 + 3) % shades.length];
        ctx.fillRect(i * pw + 2, 0, pw - 4, h);
        // Fine vertical wood grain streaks
        ctx.fillStyle = 'rgba(28, 12, 4, 0.25)';
        ctx.fillRect(i * pw, 0, 2, h);
        ctx.fillStyle = 'rgba(180, 122, 64, 0.14)';
        ctx.fillRect(i * pw + 5, 0, 3, h);
      }
      // Horizontal carved teak rail beams + brass bosses
      for (const ry of [24, Math.round(h * 0.52), h - 32]) {
        ctx.fillStyle = '#3b1e0d';
        ctx.fillRect(0, ry, w, 18);
        ctx.fillStyle = '#d49f41';
        ctx.fillRect(0, ry + 18, w, 4);
      }
    }
  }, 512, 512);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 36. Jing'an Temple High-Res Carved Gold-Leaf Calligraphy Plaques (静安古寺 / 大雄宝殿 / 正法久住)
export function getJinganPlaqueTexture(text, vertical = false, night = false) {
  const key = `jingan-plaque-${text}-${vertical ? 'v' : 'h'}-${night ? 'n' : 'd'}`;
  const tw = vertical ? 192 : 512;
  const th = vertical ? 640 : 208;
  const tex = getCachedTexture(key, (ctx, w, h) => {
    if (vertical) {
      // Carved granite Ashoka Pillar inscription panel (正法久住)
      ctx.fillStyle = night ? '#8f8368' : '#c7c0ae';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = night ? '#ffd973' : '#b88628';
      ctx.lineWidth = 8;
      if (ctx.strokeRect) ctx.strokeRect(12, 12, w - 24, h - 24);
      ctx.fillStyle = '#2d1c08';
      ctx.font = '700 94px "STKaiti","KaiTi","SimSun","Microsoft YaHei",serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const chars = Array.from(text);
      const step = (h - 90) / chars.length;
      chars.forEach((ch, idx) => {
        const cy = 48 + step * (idx + 0.5);
        ctx.fillStyle = 'rgba(38, 22, 4, 0.72)';
        ctx.fillText(ch, w * 0.5 + 3, cy + 4);
        ctx.fillStyle = night ? '#ffe680' : '#d89b26';
        ctx.fillText(ch, w * 0.5, cy);
      });
    } else {
      // Grand Burmese teak lacquer & gold-leaf horizontal temple plaque (静安古寺 / 大雄宝殿)
      if (ctx.createLinearGradient) {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#3a1d0d');
        g.addColorStop(0.5, '#2a1308');
        g.addColorStop(1, '#1d0c04');
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = '#2a1308';
      }
      ctx.fillRect(0, 0, w, h);
      // Ornate double carved gold-leaf frame
      ctx.strokeStyle = night ? '#ffe484' : '#e0ab3c';
      ctx.lineWidth = 10;
      if (ctx.strokeRect) ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.strokeStyle = night ? '#ffd052' : '#b88220';
      ctx.lineWidth = 4;
      if (ctx.strokeRect) ctx.strokeRect(24, 24, w - 48, h - 48);
      // Corner lotus studs
      ctx.fillStyle = night ? '#fff0a8' : '#f2c85b';
      for (const [cx, cy] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
        ctx.fillRect(cx - 7, cy - 7, 14, 14);
      }
      // Radiant metallic gold calligraphy
      ctx.font = '700 92px "STKaiti","KaiTi","SimSun","Microsoft YaHei",serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const chars = Array.from(text);
      const spacing = (w - 110) / Math.max(1, chars.length);
      chars.forEach((ch, idx) => {
        const cx = 55 + spacing * (idx + 0.5);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.fillText(ch, cx + 3, h * 0.52 + 4);
        ctx.fillStyle = night ? '#ffea8c' : '#f4c54c';
        ctx.fillText(ch, cx, h * 0.52);
      });
    }
  }, tw, th);
  tex.anisotropy = 8;
  return tex;
}

// 37. Yuyuan Glossy Ink-Black Jiangnan Clay Barrel Roof Tiles (油润墨黑黛瓦, 512x512 — crisp dark slate day & night!)
export function getYuyuanSlateTileTexture(night = false) {
  const tex = getCachedTexture(`yuyuan-slate-tile-v2-${night ? 'night' : 'day'}`, (ctx, w, h) => {
    // Deep ink-charcoal slate base (stays rich dark glossy slate at night, never muddy brown!)
    ctx.fillStyle = night ? '#0e1316' : '#161e22';
    ctx.fillRect(0, 0, w, h);

    // 18 crisp glossy cylindrical small clay barrel tiles (小青瓦)
    const ribs = 18;
    const rw = w / ribs;
    for (let i = 0; i < ribs; i++) {
      const rx = i * rw;
      const g = ctx.createLinearGradient?.(rx, 0, rx + rw, 0);
      if (g?.addColorStop) {
        if (night) {
          g.addColorStop(0.00, '#0c1013');
          g.addColorStop(0.28, '#1e272c');
          g.addColorStop(0.48, '#38464e');
          g.addColorStop(0.56, '#4d5c64');
          g.addColorStop(0.78, '#182024');
          g.addColorStop(1.00, '#0a0d10');
        } else {
          g.addColorStop(0.00, '#141c20');
          g.addColorStop(0.25, '#2e3c42');
          g.addColorStop(0.48, '#4c5e66');
          g.addColorStop(0.76, '#263338');
          g.addColorStop(1.00, '#11181b');
        }
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = night ? '#232e34' : '#35444a';
      }
      ctx.fillRect(rx + 1.5, 0, rw - 3, h);
    }

    // Horizontal overlapping small clay tile courses every 34px
    for (let y = 30; y < h - 36; y += 34) {
      ctx.fillStyle = 'rgba(6, 8, 10, 0.56)';
      ctx.fillRect(0, y, w, 3);
      ctx.fillStyle = night ? 'rgba(220, 210, 190, 0.14)' : 'rgba(155, 178, 186, 0.16)';
      ctx.fillRect(0, y + 3, w, 2);
    }

    // Subtle warm champagne glint ONLY along the very bottom eave drip-tiles at night
    const ng = night ? ctx.createLinearGradient?.(0, h, 0, h - 96) : null;
    if (ng?.addColorStop) {
      ng.addColorStop(0.00, 'rgba(255, 222, 158, 0.34)');
      ng.addColorStop(0.45, 'rgba(210, 148, 72, 0.12)');
      ng.addColorStop(1.00, 'rgba(14, 18, 22, 0.00)');
      ctx.fillStyle = ng;
      ctx.fillRect(0, h - 96, w, 96);
    }

    // Bottom carved Jiangnan eave drip tiles (花边瓦当 & 滴水)
    const bandY = h - 34;
    ctx.fillStyle = night ? '#1b2024' : '#202b2f';
    ctx.fillRect(0, bandY, w, 34);
    ctx.fillStyle = night ? '#d9be88' : '#5f7278';
    ctx.fillRect(0, bandY, w, 3);
    for (let i = 0; i < ribs; i++) {
      const cx = i * rw + rw * 0.5;
      if (ctx.beginPath && ctx.arc) {
        ctx.fillStyle = night ? '#ffe4ad' : '#6f8288';
        ctx.beginPath();
        ctx.arc(cx, bandY + 17, rw * 0.33, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181e22';
        ctx.beginPath();
        ctx.arc(cx, bandY + 17, rw * 0.16, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = night ? '#ffe4ad' : '#6f8288';
        ctx.fillRect(cx - 5, bandY + 7, 10, 18);
      }
    }
  }, 512, 512);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 38. Yuyuan Ming-Qing Carved Rosewood Casement Window (day / night-dark reflective / night-warm subdued accent!)
export function getYuyuanLatticeWindowTexture(mode = 'day') {
  const m = mode === true ? 'night-warm' : (mode === false ? 'day' : mode);
  const tex = getCachedTexture(`yuyuan-lattice-win-v2-${m}`, (ctx, w, h) => {
    // Deep carved mahogany/rosewood outer frame
    ctx.fillStyle = m === 'night-dark' ? '#3d1f11' : '#321a0e';
    ctx.fillRect(0, 0, w, h);
    const pad = 16;
    const iw = w - pad * 2, ih = h - pad * 2;

    const gr = ctx.createRadialGradient?.(w * 0.5, h * 0.45, 12, w * 0.5, h * 0.5, w * 0.65);
    if (gr?.addColorStop) {
      if (m === 'night-warm') {
        // Subdued, upscale warm gallery amber (used sparingly on ~22% accent bays & 1F luxury shops!)
        gr.addColorStop(0.00, '#fbe6b2');
        gr.addColorStop(0.38, '#d99a44');
        gr.addColorStop(0.76, '#874518');
        gr.addColorStop(1.00, '#361608');
      } else if (m === 'night-dark') {
        // Authentic Photo-1 dark reflective carved wooden casement glass (NOT loud yellow!)
        gr.addColorStop(0.00, '#332924');
        gr.addColorStop(0.45, '#201a17');
        gr.addColorStop(0.85, '#141110');
        gr.addColorStop(1.00, '#0d0b0a');
      } else {
        // Daytime dark-reflective classical wooden casement panes
        gr.addColorStop(0.00, '#495a61');
        gr.addColorStop(0.48, '#2d393f');
        gr.addColorStop(1.00, '#182024');
      }
      ctx.fillStyle = gr;
    } else {
      ctx.fillStyle = m === 'night-warm' ? '#c88b3a' : (m === 'night-dark' ? '#1e1815' : '#2d393f');
    }
    ctx.fillRect(pad, pad, iw, ih);

    // Subtle glass reflection glint on dark panes (gives realistic glossy depth like Photo 1!)
    if (m === 'night-dark') {
      ctx.fillStyle = 'rgba(255, 206, 134, 0.11)';
      ctx.fillRect(pad + 10, pad + 10, iw * 0.36, ih * 0.42);
      ctx.fillStyle = 'rgba(180, 198, 214, 0.08)';
      ctx.fillRect(pad + iw * 0.54, pad + ih * 0.12, iw * 0.32, ih * 0.36);
    } else if (m === 'day') {
      ctx.fillStyle = 'rgba(205, 226, 236, 0.16)';
      ctx.fillRect(pad + 12, pad + 12, iw * 0.42, ih * 0.32);
    }

    // Intricate carved dark rosewood Ming-Qing lattice mullions (catching warm amber edge rim at night!)
    const woodMain = m === 'night-dark' ? '#5c311b' : '#351b0e';
    const woodRim = m === 'night-dark' ? '#a66232' : (m === 'night-warm' ? '#633418' : '#5e3c24');
    ctx.fillStyle = woodMain;
    ctx.fillRect(w * 0.5 - 5, pad, 10, ih);
    ctx.fillRect(pad, h * 0.5 - 5, iw, 10);
    for (const f of [0.25, 0.75]) {
      ctx.fillRect(pad + iw * f - 3, pad, 6, ih);
      ctx.fillRect(pad, pad + ih * f - 3, iw, 6);
    }
    // Delicate warm light catching the bottom/side edges of carved woodwork
    ctx.fillStyle = woodRim;
    ctx.fillRect(pad, h * 0.5 + 3, iw, 2);
    ctx.fillRect(pad, pad + ih * 0.75 + 2, iw, 2);
    ctx.fillRect(pad, pad + ih - 5, iw, 4);

    ctx.strokeStyle = woodMain;
    ctx.lineWidth = 4;
    if (ctx.strokeRect) {
      ctx.strokeRect(pad + 18, pad + 18, iw - 36, ih - 36);
      ctx.strokeRect(w * 0.5 - 30, h * 0.5 - 30, 60, 60);
    }
    ctx.strokeStyle = m === 'night-dark' ? '#c88844' : '#8f6930';
    ctx.lineWidth = 3;
    if (ctx.strokeRect) ctx.strokeRect(7, 7, w - 14, h - 14);
  }, 256, 256);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 39. Yuyuan Jiangnan Mottled Whitewashed Garden Plaster (粉墙 + 水磨青砖勒脚, 512x512)
export function getYuyuanWhitewashTexture() {
  const tex = getCachedTexture('yuyuan-whitewash-512', (ctx, w, h) => {
    ctx.fillStyle = '#ece7d8';
    ctx.fillRect(0, 0, w, h);
    const g = ctx.createLinearGradient?.(0, 0, 0, h);
    if (g?.addColorStop) {
      g.addColorStop(0.00, '#dcd5c3');
      g.addColorStop(0.14, '#f0ece0');
      g.addColorStop(0.76, '#e6e0d0');
      g.addColorStop(0.84, '#cfc9b8');
      g.addColorStop(1.00, '#c6c0b0');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    for (let i = 0; i < 850; i++) {
      const gx = (i * 193 + 17) % w;
      const gy = (i * 277 + 43) % (h - 86);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,253,246,0.28)' : 'rgba(118,112,96,0.09)';
      ctx.fillRect(gx, gy, 3 + (i % 5), 2 + (i % 4));
    }
    const dadoY = h - 78;
    ctx.fillStyle = '#5c6361';
    ctx.fillRect(0, dadoY, w, 78);
    ctx.fillStyle = '#3d4442';
    ctx.fillRect(0, dadoY - 4, w, 5);
    const bh = 19.5, bw = 64;
    for (let r = 0; r < 4; r++) {
      const off = (r % 2) * (bw * 0.5);
      for (let c = -1; c <= 8; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#68706e' : '#5f6765';
        ctx.fillRect(c * bw + off + 1.5, dadoY + r * bh + 1.5, bw - 3, bh - 3);
      }
    }
  }, 512, 512);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 40. Yuyuan Ming-Qing Commercial Timber & Carved Vermilion Facade (雕梁画栋老字号壁板, 512x512)
export function getYuyuanTimberWallTexture(tone = 'crimson') {
  const tex = getCachedTexture(`yuyuan-timber-${tone}-512`, (ctx, w, h) => {
    const base = tone === 'crimson' ? '#6c241d' : (tone === 'ochre' ? '#7a4a2a' : '#4a3122');
    const dark = tone === 'crimson' ? '#491510' : (tone === 'ochre' ? '#523019' : '#311e14');
    const lite = tone === 'crimson' ? '#853228' : (tone === 'ochre' ? '#925b36' : '#60422f');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    const planks = 12, pw = w / planks;
    for (let i = 0; i < planks; i++) {
      ctx.fillStyle = i % 3 === 0 ? lite : (i % 3 === 1 ? base : dark);
      ctx.fillRect(i * pw + 2, 0, pw - 4, h);
      ctx.fillStyle = 'rgba(18, 8, 4, 0.28)';
      ctx.fillRect(i * pw, 0, 2, h);
    }
    for (const ry of [14, Math.round(h * 0.48), h - 42]) {
      ctx.fillStyle = '#331a0d';
      ctx.fillRect(0, ry, w, 24);
      ctx.fillStyle = '#d4a348';
      ctx.fillRect(0, ry + 4, w, 3);
      ctx.fillRect(0, ry + 18, w, 3);
    }
    ctx.fillStyle = '#676b68';
    ctx.fillRect(0, h - 22, w, 22);
  }, 512, 512);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 41. Yuyuan Dense Carved Mahogany Under-Eave Rafters (密排红木飞椽檐底 — Photo 2 signature fiery redwood uplight!)
export function getYuyuanRafterSoffitTexture(night = false) {
  const tex = getCachedTexture(`yuyuan-rafter-soffit-512-${night ? 'night' : 'day'}`, (ctx, w, h) => {
    // Deep recessed eaves shadow between rafters
    ctx.fillStyle = night ? '#260b04' : '#1f0e08';
    ctx.fillRect(0, 0, w, h);

    // 20 dense carved redwood/mahogany rafter beams (密排飞椽) running perpendicular to wall
    const count = 20;
    const rw = w / count;
    for (let i = 0; i < count; i++) {
      const rx = i * rw;
      const g = ctx.createLinearGradient?.(rx, 0, rx + rw, 0);
      if (g?.addColorStop) {
        if (night) {
          g.addColorStop(0.00, '#290903');
          g.addColorStop(0.24, '#8c280c');
          g.addColorStop(0.50, '#d96924');
          g.addColorStop(0.76, '#751f0a');
          g.addColorStop(1.00, '#1f0702');
        } else {
          g.addColorStop(0.00, '#2b130a');
          g.addColorStop(0.26, '#6e2a17');
          g.addColorStop(0.50, '#8d3b22');
          g.addColorStop(0.76, '#5c2112');
          g.addColorStop(1.00, '#220e07');
        }
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = night ? '#c45b1e' : '#732e1a';
      }
      ctx.fillRect(rx + 2, 0, rw - 4, h);
    }

    // Horizontal gilded purlin tie-beams & carved bracket cross-strips
    for (const by of [28, Math.round(h * 0.56), h - 30]) {
      ctx.fillStyle = night ? '#5e1e0c' : '#3a170c';
      ctx.fillRect(0, by, w, 16);
      ctx.fillStyle = night ? '#ffd068' : '#b88636';
      ctx.fillRect(0, by + 3, w, 3);
    }

    // Warm architectural cove uplight wash concentrated near the wall side (top of texture) at night!
    const ug = night ? ctx.createLinearGradient?.(0, 0, 0, h) : null;
    if (ug?.addColorStop) {
      ug.addColorStop(0.00, 'rgba(255, 198, 102, 0.42)');
      ug.addColorStop(0.45, 'rgba(195, 76, 18, 0.22)');
      ug.addColorStop(1.00, 'rgba(28, 7, 2, 0.14)');
      ctx.fillStyle = ug;
      ctx.fillRect(0, 0, w, h);
    }
  }, 512, 256);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 42. Yuyuan 3D Pierced Carved Rosewood Balcony Fretwork (真镂空万字纹雕花木栏杆, alphaTest cutout!)
export function getYuyuanBalconyFretTexture(night = false) {
  const tex = getCachedTexture(`yuyuan-balcony-fret-512-${night ? 'night' : 'day'}`, (ctx, w, h) => {
    // Fully transparent background so carved fretwork holes reveal real 3D wall & columns behind!
    ctx.clearRect?.(0, 0, w, h);

    const wood = night ? '#7a3516' : '#532515';
    const hi = night ? '#eb9b46' : '#854528';
    const dark = night ? '#361306' : '#2d1209';

    // Top carved handrail + bottom plinth bar
    ctx.fillStyle = wood;
    ctx.fillRect(0, 0, w, 28);
    ctx.fillRect(0, h - 34, w, 34);
    ctx.fillStyle = hi;
    ctx.fillRect(0, 0, w, 6);
    ctx.fillRect(0, h - 34, w, 7);
    ctx.fillStyle = dark;
    ctx.fillRect(0, 24, w, 5);

    // 4 ornate Ming-Qing carved Wanzi (万字纹 / 步步锦) fretwork bays with genuine pierced cutouts!
    const bays = 4, bw = w / bays;
    for (let b = 0; b < bays; b++) {
      const bx = b * bw;
      // Vertical framing stiles
      ctx.fillStyle = wood;
      ctx.fillRect(bx, 24, 14, h - 54);
      ctx.fillRect(bx + bw - 14, 24, 14, h - 54);
      ctx.fillStyle = hi;
      ctx.fillRect(bx + 2, 26, 3, h - 58);

      const ix = bx + 14, iy = 28, iw = bw - 28, ih = h - 62;
      const bar = 10;
      // Outer inner-ring frame
      ctx.fillStyle = wood;
      ctx.fillRect(ix, iy + ih * 0.5 - bar * 0.5, iw, bar);
      ctx.fillRect(ix + iw * 0.5 - bar * 0.5, iy, bar, ih);
      // Intricate Wanzi interlocking inner step bars (leaving rich see-through cutouts!)
      ctx.fillRect(ix + iw * 0.22, iy + 14, bar, ih - 28);
      ctx.fillRect(ix + iw * 0.78 - bar, iy + 14, bar, ih - 28);
      ctx.fillRect(ix + 14, iy + ih * 0.24, iw - 28, bar);
      ctx.fillRect(ix + 14, iy + ih * 0.76 - bar, iw - 28, bar);
      // Warm amber uplight glint catching underside of carved mahogany fretwork
      ctx.fillStyle = hi;
      ctx.fillRect(ix, iy + ih * 0.5 + bar * 0.3, iw, 3);
      ctx.fillRect(ix + 14, iy + ih * 0.76, iw - 28, 3);
      // Central carved golden lotus rosette medallion
      ctx.fillStyle = night ? '#ffd46e' : '#c49642';
      ctx.fillRect(ix + iw * 0.5 - 9, iy + ih * 0.5 - 9, 18, 18);
    }
  }, 512, 256);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 43. Yuyuan Whitewashed Plaster + Vertical Carved Golden Wood Relief Panel (白粉墙嵌描金浮雕板 + 夜间暖金洗墙 — Photo 1!)
export function getYuyuanPlasterReliefTexture(night = false) {
  const tex = getCachedTexture(`yuyuan-plaster-relief-512-${night ? 'night' : 'day'}`, (ctx, w, h) => {
    // Creamy white Jiangnan plaster washed from below with warm golden architectural cornice uplight at night!
    const g = ctx.createLinearGradient?.(0, h, 0, 0);
    if (g?.addColorStop) {
      if (night) {
        g.addColorStop(0.00, '#fff4cf');
        g.addColorStop(0.28, '#f5d692');
        g.addColorStop(0.66, '#d4aa6c');
        g.addColorStop(1.00, '#967248');
      } else {
        g.addColorStop(0.00, '#ddd6c5');
        g.addColorStop(0.20, '#f2ede0');
        g.addColorStop(0.85, '#eae4d6');
        g.addColorStop(1.00, '#d5cebc');
      }
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = night ? '#e5be75' : '#eee9dc';
    }
    ctx.fillRect(0, 0, w, h);

    // Deep mahogany framing pilasters left & right + top cornice beam
    ctx.fillStyle = night ? '#4a1e0e' : '#4a2515';
    ctx.fillRect(0, 0, 34, h);
    ctx.fillRect(w - 34, 0, 34, h);
    ctx.fillRect(0, 0, w, 28);
    ctx.fillRect(0, h - 22, w, 22);

    // Ornate Vertical Carved Golden Ming-Qing Relief Plaque inlaid in the white plaster (Photo 1 center-left!)
    const px = 86, py = 58, pw = w - 172, ph = h - 116;
    ctx.fillStyle = night ? '#5e2b0a' : '#583214';
    ctx.fillRect(px - 12, py - 12, pw + 24, ph + 24);
    ctx.strokeStyle = night ? '#ffd878' : '#cfa042';
    ctx.lineWidth = 4;
    if (ctx.strokeRect) ctx.strokeRect(px - 8, py - 8, pw + 16, ph + 16);

    const rg = ctx.createLinearGradient?.(px, py + ph, px, py);
    if (rg?.addColorStop) {
      rg.addColorStop(0.00, night ? '#ffea9e' : '#deb052');
      rg.addColorStop(0.45, night ? '#e6a83a' : '#c28e30');
      rg.addColorStop(1.00, night ? '#965c16' : '#8c601c');
      ctx.fillStyle = rg;
    } else {
      ctx.fillStyle = '#d4a13c';
    }
    ctx.fillRect(px, py, pw, ph);

    // Recessed carved lacquer relief background + intricate gilded cloud-scroll & double-lotus latticework
    const ix = px + 18, iy = py + 18, iw = pw - 36, ih = ph - 36;
    ctx.fillStyle = night ? '#73380d' : '#633816';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = night ? '#fff2b8' : '#f0ca6c';
    ctx.lineWidth = 5;
    if (ctx.strokeRect) {
      ctx.strokeRect(ix, iy, iw, ih);
      ctx.strokeRect(ix + 12, iy + 12, iw - 24, ih - 24);
    }
    // Corner Ru-yi gilded filigree L-brackets
    ctx.fillStyle = night ? '#ffea98' : '#e8bd5a';
    for (const cx of [ix + 14, ix + iw - 38]) {
      for (const cy of [iy + 14, iy + ih - 38]) {
        ctx.fillRect(cx, cy, 24, 6);
        ctx.fillRect(cx, cy, 6, 24);
        ctx.fillRect(cx + 10, cy + 10, 12, 12);
      }
    }
    // 3 carved circular/octagonal gilded floral medallions with interlaced fretwork bars
    const medCount = 3;
    const medStep = (ih - 64) / medCount;
    for (let m = 0; m < medCount; m++) {
      const my = iy + 32 + (m + 0.5) * medStep;
      const mx = w * 0.5;
      ctx.strokeStyle = night ? '#ffea94' : '#e4b854';
      ctx.lineWidth = 4;
      if (ctx.beginPath && ctx.arc) {
        ctx.beginPath(); ctx.arc(mx, my, 42, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(mx, my, 24, 0, Math.PI * 2); ctx.stroke();
      } else if (ctx.strokeRect) {
        ctx.strokeRect(mx - 38, my - 38, 76, 76);
      }
      ctx.fillStyle = night ? '#ffd86e' : '#d6a442';
      ctx.fillRect(mx - 44, my - 3, 88, 6);
      ctx.fillRect(mx - 3, my - 44, 6, 88);
      ctx.fillStyle = night ? '#fff6c8' : '#f0ca6c';
      ctx.fillRect(mx - 10, my - 10, 20, 20);
    }
  }, 512, 512);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 44. Yuyuan High-End Silk & Carved Rosewood Palace Lantern Texture (非遗丝绸雕花宫灯 — crimson / amber / jade / lotus!)
export function getYuyuanSilkLanternTexture(variant = 'crimson', night = false) {
  const tex = getCachedTexture(`yuyuan-silk-lantern-v3-${variant}-${night ? 'n' : 'd'}`, (ctx, w, h) => {
    const palettes = {
      crimson: { n: ['#fff4bf', '#ffb248', '#c72614', '#590a06'], d: ['#cf3e2a', '#961c14', '#4f0c08'], fb: '#b8241a' },
      amber:   { n: ['#fffce0', '#ffdf78', '#de821c', '#6e2806'], d: ['#f0cc74', '#c89238', '#784c14'], fb: '#dfa038' },
      lotus:   { n: ['#fff0f8', '#ff94c8', '#d42672', '#5c0a32'], d: ['#d95994', '#a32860', '#541030'], fb: '#cf3878' },
      jade:    { n: ['#f0fff8', '#8cf0d4', '#1c9e84', '#083b36'], d: ['#52b8a4', '#2c8272', '#124038'], fb: '#2ca08c' }
    };
    const pal = palettes[variant] || palettes.crimson;
    // Deep carved mahogany base
    ctx.fillStyle = '#240c06';
    ctx.fillRect(0, 0, w, h);

    // 6 sculpted hexagonal silk window panes with authentic internal radial candlelight glow!
    const panels = 6, pw = w / panels;
    for (let i = 0; i < panels; i++) {
      const px = i * pw;
      const gx = px + 9, gy = 26, gw = pw - 18, gh = h - 52;
      const cx = gx + gw * 0.5, cy = gy + gh * 0.52;

      const rg = ctx.createRadialGradient?.(cx, cy, 4, cx, cy, Math.max(gw, gh) * 0.64);
      if (rg?.addColorStop) {
        if (night) {
          rg.addColorStop(0.00, pal.n[0]);
          rg.addColorStop(0.28, pal.n[1]);
          rg.addColorStop(0.64, pal.n[2]);
          rg.addColorStop(1.00, pal.n[3]);
        } else {
          rg.addColorStop(0.00, pal.d[0]);
          rg.addColorStop(0.58, pal.d[1]);
          rg.addColorStop(1.00, pal.d[2]);
        }
        ctx.fillStyle = rg;
      } else {
        ctx.fillStyle = pal.fb;
      }
      ctx.fillRect(gx, gy, gw, gh);

      // Subtle vertical woven silk grain ribs inside each translucent panel
      for (let sx = gx + 6; sx < gx + gw - 4; sx += 8) {
        ctx.fillStyle = night ? 'rgba(255, 242, 205, 0.12)' : 'rgba(255, 232, 185, 0.08)';
        ctx.fillRect(sx, gy, 2, gh);
      }

      // Delicate inner gilded frame on the silk pane
      ctx.strokeStyle = night ? 'rgba(255, 226, 138, 0.88)' : 'rgba(212, 162, 68, 0.80)';
      ctx.lineWidth = 2;
      if (ctx.strokeRect) ctx.strokeRect(gx + 5, gy + 6, gw - 10, gh - 12);

      // Ornate carved wooden corner brackets (宫灯雕花角牙)
      ctx.fillStyle = '#381308';
      ctx.fillRect(gx, gy, 10, 14); ctx.fillRect(gx + gw - 10, gy, 10, 14);
      ctx.fillRect(gx, gy + gh - 14, 10, 14); ctx.fillRect(gx + gw - 10, gy + gh - 14, 10, 14);

      // Central delicate auspicious golden diamond-cloud crest
      ctx.strokeStyle = night ? '#fff3bd' : '#d8a646';
      ctx.lineWidth = 2;
      if (ctx.beginPath && ctx.moveTo) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 20); ctx.lineTo(cx + 15, cy);
        ctx.lineTo(cx, cy + 20); ctx.lineTo(cx - 15, cy); ctx.closePath();
        ctx.stroke();
      }
      ctx.fillStyle = night ? '#fff8d4' : '#e0b452';
      ctx.fillRect(cx - 3, cy - 3, 6, 6);

      // Carved rosewood vertical stile + fine gold bead trim
      ctx.fillStyle = '#2d1007';
      ctx.fillRect(px, 0, 9, h);
      ctx.fillStyle = night ? '#ffd872' : '#c9973b';
      ctx.fillRect(px + 3, 24, 2, h - 48);
    }

    // Top & bottom carved dark-rosewood & gilded lotus-petal collars
    ctx.fillStyle = '#240d06';
    ctx.fillRect(0, 0, w, 26);
    ctx.fillRect(0, h - 26, w, 26);
    ctx.fillStyle = night ? '#ffe082' : '#d4a244';
    ctx.fillRect(0, 21, w, 5);
    ctx.fillRect(0, h - 26, w, 5);
    for (let x = 8; x < w; x += 24) {
      ctx.fillStyle = night ? '#ffd264' : '#b88630';
      ctx.fillRect(x, 8, 10, 8);
      ctx.fillRect(x, h - 16, 10, 8);
    }
  }, 512, 256);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

// Helper: configure crisp voxel-pixel NearestFilter (ZERO linear blur, uniform pixel density!)
function makePixelNearest(tex) {
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Deterministic pixel PRNG for procedural curtain-wall window cells
function pixelRand(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}

// 45. Shanghai Tower Daytime & Dusk Reflective Steel-Blue Curtain Wall (通透深钢蓝玻璃幕墙 + 细腻水平楼层线条)
export function getShanghaiTowerDayTexture() {
  const tex = getCachedTexture('lujiazui-shanghai-dusk-r2-128', (ctx, w, h) => {
    const rnd = pixelRand(101);
    ctx.fillStyle = '#53728f';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) {
      const isMech = (y % 32) === 0;
      const isSub = (y % 16) === 0;
      for (let x = 0; x < w; x += 4) {
        if (isMech) {
          ctx.fillStyle = '#8aa4bc';
          ctx.fillRect(x, y, 4, 2);
          ctx.fillStyle = '#334a62';
          ctx.fillRect(x, y + 2, 4, 2);
        } else {
          const r = rnd();
          ctx.fillStyle = r < 0.28 ? '#466480' : r < 0.74 ? '#557593' : '#6788a6';
          ctx.fillRect(x, y, 3, 3);
          ctx.fillStyle = '#3c5670';
          ctx.fillRect(x + 3, y, 1, 3);
          ctx.fillStyle = isSub ? '#7a96b0' : '#405b75';
          ctx.fillRect(x, y + 3, 4, 1);
        }
      }
    }
  }, 128, 128);
  makePixelNearest(tex);
  tex.repeat.set(3, 6);
  return tex;
}

// 46. Jin Mao Tower Daytime & Dusk Silver-Champagne Fluted Metallic Pagoda (clean mipmapped vertical ribs, zero moire!)
export function getJinMaoDayTexture() {
  const tex = getCachedTexture('lujiazui-jinmao-dusk-r3-128', (ctx, w, h) => {
    const rnd = pixelRand(202);
    ctx.fillStyle = '#bcc2c8';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) {
      const isBand = (y % 24) === 0;
      for (let x = 0; x < w; x += 8) {
        if (isBand) {
          ctx.fillStyle = '#dadde0';
          ctx.fillRect(x, y, 8, 2);
          ctx.fillStyle = '#687480';
          ctx.fillRect(x, y + 2, 8, 2);
        } else {
          const r = rnd();
          ctx.fillStyle = '#d4d7dc';
          ctx.fillRect(x, y, 3, 4);
          ctx.fillStyle = '#a8b0b8';
          ctx.fillRect(x + 3, y, 1, 4);
          ctx.fillStyle = r < 0.45 ? '#4e5e6f' : '#5e7083';
          ctx.fillRect(x + 4, y, 3, 3);
          ctx.fillStyle = '#8b949e';
          ctx.fillRect(x + 4, y + 3, 4, 1);
          ctx.fillStyle = '#c4c9cf';
          ctx.fillRect(x + 7, y, 1, 4);
        }
      }
    }
  }, 128, 128);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  return tex;
}

// 47. SWFC Daytime & Dusk Cool Steel-Blue Curtain Wall
export function getSwfcDayTexture() {
  const tex = getCachedTexture('lujiazui-swfc-dusk-128', (ctx, w, h) => {
    const rnd = pixelRand(303);
    ctx.fillStyle = '#324c66';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) {
      const isBelt = (y % 32) === 0;
      for (let x = 0; x < w; x += 4) {
        if (isBelt) {
          ctx.fillStyle = '#5d7a96';
          ctx.fillRect(x, y, 4, 2);
          ctx.fillStyle = '#203347';
          ctx.fillRect(x, y + 2, 4, 2);
        } else {
          const r = rnd();
          ctx.fillStyle = r < 0.35 ? '#283f57' : r < 0.78 ? '#35506c' : '#446382';
          ctx.fillRect(x, y, 3, 3);
          ctx.fillStyle = '#25394f';
          ctx.fillRect(x + 3, y, 1, 3);
          ctx.fillStyle = '#23364a';
          ctx.fillRect(x, y + 3, 4, 1);
        }
      }
    }
  }, 128, 128);
  return makePixelNearest(tex);
}

// 48. Oriental Pearl Tower Daytime Spheres — arccos-calibrated to real photo (沉稳深酒红 + 下球上下大面积银白灰 + 极细暗窗线)
export function getPearlSphereDayTexture(variant = 'upper') {
  const key = `lujiazui-pearl-v2-real-${variant}-256`;
  const tex = getCachedTexture(key, (ctx, w, h) => {
    const isLower = variant === 'lower';
    const rnd = pixelRand(isLower ? 404 : 409);

    // Base silver-grey metallic shell (BIG majority on lower sphere!)
    ctx.fillStyle = isLower ? '#cdd4dc' : '#b8c0c8';
    ctx.fillRect(0, 0, w, h);
    // Subtle fine silver metallic panel seams
    ctx.fillStyle = '#a4aeb8';
    for (let y = 0; y < h; y += 8) ctx.fillRect(0, y, w, 1);
    for (let x = 0; x < w; x += 12) ctx.fillRect(x, 0, 1, h);

    if (isLower) {
      // Lower sphere (arccos-calibrated):
      // 0..40%: BIG bright silver-white upper dome
      // 40..49%: deep crimson-burgundy band (upper half)
      // 49..52%: razor-thin dark panoramic window line
      // 52..58%: deep crimson-burgundy band (lower half)
      // 58..100%: BIG clean silver-grey metallic lower bowl
      const rTop = Math.round(h * 0.40), rBot = Math.round(h * 0.58);
      const wTop = Math.round(h * 0.49), wBot = Math.round(h * 0.52);
      for (let y = rTop; y < rBot; y += 6) {
        for (let x = 0; x < w; x += 6) {
          const r = rnd();
          ctx.fillStyle = r < 0.35 ? '#6d1e38' : r < 0.78 ? '#842846' : '#963454';
          ctx.fillRect(x, y, 5, 5);
          ctx.fillStyle = '#9aa2ac';
          ctx.fillRect(x + 5, y, 1, 6);
          ctx.fillRect(x, y + 5, 6, 1);
        }
      }
      // Subtle thin metallic rims + razor-thin dark window line
      ctx.fillStyle = '#b6bec8';
      ctx.fillRect(0, rTop - 2, w, 2);
      ctx.fillRect(0, rBot, w, 2);
      ctx.fillStyle = '#1f2933';
      ctx.fillRect(0, wTop, w, wBot - wTop);
      ctx.fillStyle = '#8b95a0';
      for (let x = 0; x < w; x += 10) ctx.fillRect(x, wTop, 1, wBot - wTop);
      // Clean silver-grey lower metallic bowl (slightly shaded below equator)
      ctx.fillStyle = '#b4bdc7';
      ctx.fillRect(0, rBot + 2, w, h - rBot - 2);
      ctx.fillStyle = '#98a2ae';
      for (let y = rBot + 2; y < h; y += 10) ctx.fillRect(0, y, w, 1);
      for (let x = 0; x < w; x += 12) ctx.fillRect(x, rBot + 2, 1, h - rBot - 2);
    } else {
      // Upper sphere (arccos-calibrated):
      // 0..24%: light silver-grey top cap
      // 24..55%: deep crimson-burgundy geodesic dome (dominant wine-red, NOT bright pink!)
      // 55..62%: slim dark-slate panoramic window ring
      // 62..65%: thin wine-red accent rim
      // 65..100%: cool metallic steel-grey lower bowl
      const rTop = Math.round(h * 0.24), rBot = Math.round(h * 0.55);
      const wTop = rBot, wBot = Math.round(h * 0.62);
      for (let y = rTop; y < rBot; y += 6) {
        for (let x = 0; x < w; x += 6) {
          const r = rnd();
          ctx.fillStyle = r < 0.35 ? '#6d1e38' : r < 0.78 ? '#862a48' : '#9a3656';
          ctx.fillRect(x, y, 5, 5);
          ctx.fillStyle = '#9ea6b0';
          ctx.fillRect(x + 5, y, 1, 6);
          ctx.fillRect(x, y + 5, 6, 1);
        }
      }
      ctx.fillStyle = '#c4cbd4';
      ctx.fillRect(0, rTop - 2, w, 2);
      ctx.fillStyle = '#1f2a36';
      ctx.fillRect(0, wTop, w, wBot - wTop);
      ctx.fillStyle = '#8b96a2';
      for (let x = 0; x < w; x += 8) ctx.fillRect(x, wTop, 1, wBot - wTop);
      ctx.fillStyle = '#7e2440';
      ctx.fillRect(0, wBot, w, 5);
      ctx.fillStyle = '#b4bcc6';
      ctx.fillRect(0, wBot + 5, w, 2);
      ctx.fillStyle = '#6c7682';
      ctx.fillRect(0, wBot + 7, w, h - wBot - 7);
      ctx.fillStyle = '#56606c';
      for (let y = wBot + 7; y < h; y += 10) ctx.fillRect(0, y, w, 1);
    }
  }, 256, 256);
  return makePixelNearest(tex);
}

// 48b. Oriental Pearl Tower Daytime 3-Column 120-Degree Concrete Shaft (外滩正视角仅见正中1道竖槽+5层红白横梁，两侧为完整浅灰双柱!)
export function getPearlShaftDayTexture() {
  const tex = getCachedTexture('lujiazui-pearl-shaft-3col-192', (ctx, w, h) => {
    // Warm light-grey concrete pillar base across entire cylinder
    ctx.fillStyle = '#cfc9c0';
    ctx.fillRect(0, 0, w, h);
    // Subtle cylindrical vertical shading on the 3 concrete pillars (centered at x = 48, 112, 176)
    for (const px of [48, 112, 176]) {
      ctx.fillStyle = '#dcd6ce';
      ctx.fillRect(px - 10, 0, 20, h);
      ctx.fillStyle = '#e4dfd7';
      ctx.fillRect(px - 4, 0, 8, h);
    }
    // 3 recessed vertical slots spaced exactly 120° apart: x = 16, 80, 144 (x=144 -> u=0.75 facing -X Bund!)
    // From Bund viewpoint only the central slot (x=144) faces camera; the other two sit ±120° behind the silhouette!
    for (const cx of [16, 80, 144]) {
      const sx = cx - 8, sw = 16;
      // Soft dark concrete chamfer edges bordering the recessed slot
      ctx.fillStyle = '#a8a29a';
      ctx.fillRect(sx - 3, 0, 3, h);
      ctx.fillRect(sx + sw, 0, 3, h);
      // Recessed deep shadow core
      ctx.fillStyle = '#1e2630';
      ctx.fillRect(sx, 0, sw, h);
      ctx.fillStyle = '#2d3744';
      ctx.fillRect(sx + 3, 0, sw - 6, h);
      // 5 horizontal white-red-white structural link bridges matching real photo
      for (let i = 0; i < 5; i++) {
        const by = 10 + i * 22;
        ctx.fillStyle = '#141a22';
        ctx.fillRect(sx, by - 2, sw, 2);
        ctx.fillStyle = '#e6e2dc';
        ctx.fillRect(sx - 1, by, sw + 2, 3);
        ctx.fillStyle = '#8c2240';
        ctx.fillRect(sx - 1, by + 3, sw + 2, 3);
        ctx.fillStyle = '#e2ddd6';
        ctx.fillRect(sx - 1, by + 6, sw + 2, 2);
        ctx.fillStyle = '#131920';
        ctx.fillRect(sx, by + 8, sw, 2);
      }
    }
  }, 192, 128);
  makePixelNearest(tex);
  tex.repeat.set(1, 1);
  return tex;
}

// 49. Pudong Supporting Towers — B+12% Clear Grounded Steel-Slate Palette (晴朗通透+稳重深钢对比!)
export function getPudongDayGlassTexture(tone = 'steel-slate') {
  const tex = getCachedTexture(`lujiazui-pudong-r5-64-${tone}`, (ctx, w, h) => {
    const seedMap = { 'glass-sky': 600, 'steel-teal': 601, 'steel-slate': 602, 'steel-dark': 603, 'stone-white': 604, 'stone-cream': 605, 'warm-gold': 606, 'warm-bronze': 607 };
    const rnd = pixelRand(seedMap[tone] || 609);

    if (tone === 'stone-white') {
      // Soft muted pewter-grey stone with gentle low-contrast slate windows (eliminates harsh black-and-white checkerboard!)
      ctx.fillStyle = '#9aa0a8';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        ctx.fillStyle = '#a5abb2';
        ctx.fillRect(0, y, w, 3);
        for (let x = 0; x < w; x += 8) {
          ctx.fillStyle = rnd() < 0.5 ? '#586472' : '#647180';
          ctx.fillRect(x + 1, y + 3, 5, 4);
          ctx.fillStyle = '#9aa0a8';
          ctx.fillRect(x + 6, y + 3, 2, 5);
          ctx.fillStyle = '#8b9199';
          ctx.fillRect(x + 1, y + 7, 5, 1);
        }
      }
    } else if (tone === 'stone-cream') {
      ctx.fillStyle = '#b4aea4';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        ctx.fillStyle = (y % 24 === 0) ? '#c2bcb2' : '#b4aea4';
        ctx.fillRect(0, y, w, 4);
        for (let x = 0; x < w; x += 8) {
          ctx.fillStyle = rnd() < 0.55 ? '#525d68' : '#606c78';
          ctx.fillRect(x, y + 4, 7, 3);
          ctx.fillStyle = '#b4aea4';
          ctx.fillRect(x + 7, y + 4, 1, 4);
        }
      }
    } else if (tone === 'warm-gold') {
      // Architectural smoky champagne-bronze curtain glass with crisp dark-bronze mullions & spandrels
      // (strong pane-vs-mullion contrast keeps every horizontal floor slab & mullion razor-sharp inside the sunset glare!)
      ctx.fillStyle = '#8b7355';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        const isBelt = (y % 20) === 0;
        if (isBelt) {
          ctx.fillStyle = '#b49870';
          ctx.fillRect(0, y, w, 1);
          ctx.fillStyle = '#3a3026';
          ctx.fillRect(0, y + 1, w, 3);
        } else {
          for (let x = 0; x < w; x += 4) {
            const isMullion = (x % 16) === 0;
            const r = rnd();
            if (isMullion) {
              ctx.fillStyle = '#3c3228';
              ctx.fillRect(x, y, 2, 4);
              ctx.fillStyle = '#8d7557';
              ctx.fillRect(x + 2, y, 2, 3);
            } else {
              ctx.fillStyle = r < 0.28 ? '#7b654a' : r < 0.72 ? '#917859' : '#a88c67';
              ctx.fillRect(x, y, 3, 3);
              ctx.fillStyle = '#473b2f';
              ctx.fillRect(x + 3, y, 1, 3);
            }
            ctx.fillStyle = '#41362b';
            ctx.fillRect(x, y + 3, 4, 1);
          }
        }
      }
    } else if (tone === 'warm-bronze') {
      ctx.fillStyle = '#847870';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        const isBelt = (y % 24) === 0;
        if (isBelt) {
          ctx.fillStyle = '#9e9288';
          ctx.fillRect(0, y, w, 2);
          ctx.fillStyle = '#5e544e';
          ctx.fillRect(0, y + 2, w, 2);
        } else {
          for (let x = 0; x < w; x += 4) {
            const r = rnd();
            ctx.fillStyle = r < 0.35 ? '#726760' : r < 0.78 ? '#847870' : '#94887f';
            ctx.fillRect(x, y, 3, 3);
            ctx.fillStyle = '#544b45';
            ctx.fillRect(x + 3, y, 1, 3);
            ctx.fillStyle = '#625852';
            ctx.fillRect(x, y + 3, 4, 1);
          }
        }
      }
    } else {
      const palMap = {
        'glass-sky':   { a: '#5c7892', b: '#6986a0', c: '#7896b0', sp: '#4e6880', belt: '#8eaac4' },
        'steel-teal':  { a: '#2e5968', b: '#37697a', c: '#447a8c', sp: '#254a57', belt: '#588c9e' },
        'steel-slate': { a: '#384f66', b: '#435c75', c: '#506b86', sp: '#2e4256', belt: '#66819c' },
        'steel-dark':  { a: '#283c50', b: '#31475e', c: '#3c5670', sp: '#203142', belt: '#506982' }
      };
      const pal = palMap[tone] || palMap['steel-slate'];
      ctx.fillStyle = pal.b;
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        const isBelt = (y % 28) === 0;
        if (isBelt) {
          ctx.fillStyle = pal.belt;
          ctx.fillRect(0, y, w, 2);
          ctx.fillStyle = pal.a;
          ctx.fillRect(0, y + 2, w, 2);
        } else {
          for (let x = 0; x < w; x += 4) {
            const r = rnd();
            ctx.fillStyle = r < 0.35 ? pal.a : r < 0.78 ? pal.b : pal.c;
            ctx.fillRect(x, y, 4, 3);
            ctx.fillStyle = pal.sp;
            ctx.fillRect(x, y + 3, 4, 1);
          }
        }
      }
    }
  }, 64, 64);
  return makePixelNearest(tex);
}

// 50. China Art Museum ("中华艺术宫 · 东方之冠") Architectural China-Red Ribbed Aluminum Louvers Texture
export function getChinaRedLouversTexture(night = false) {
  const tex = getCachedTexture(`expo-china-red-louvers-256-${night ? 'n' : 'd'}`, (ctx, w, h) => {
    const g = ctx.createLinearGradient?.(0, h, 0, 0);
    if (g?.addColorStop) {
      if (night) {
        g.addColorStop(0.00, '#ff6848');
        g.addColorStop(0.35, '#d9281e');
        g.addColorStop(0.75, '#9e1512');
        g.addColorStop(1.00, '#6e0c0a');
      } else {
        g.addColorStop(0.00, '#8f1614');
        g.addColorStop(0.30, '#bd221c');
        g.addColorStop(0.75, '#cf2a22');
        g.addColorStop(1.00, '#a61c18');
      }
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = night ? '#d4261c' : '#b8201a';
    }
    ctx.fillRect(0, 0, w, h);

    // Crisp fine horizontal slatted architectural aluminum louver ribs (中国红金属百叶肌理)
    for (let y = 0; y < h; y += 8) {
      ctx.fillStyle = 'rgba(42, 4, 4, 0.36)';
      ctx.fillRect(0, y, w, 2);
      ctx.fillStyle = night ? 'rgba(255, 178, 128, 0.26)' : 'rgba(255, 140, 120, 0.20)';
      ctx.fillRect(0, y + 2, w, 2);
    }
    // Vertical modular architectural panel seams
    for (let x = 0; x < w; x += 64) {
      ctx.fillStyle = 'rgba(48, 6, 6, 0.42)';
      ctx.fillRect(x, 0, 2, h);
    }
  }, 256, 256);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 51. Lujiazui Dusk Restrained Warm Office Window Emissive Maps (黄昏克制暖白/微琥珀成组办公灯带，白天 emissiveIntensity=0!)
export function getLujiazuiDuskWindowMap(variant = 'steel-slate') {
  const tex = getCachedTexture(`lujiazui-dusk-emissive-r2-128-${variant}`, (ctx, w, h) => {
    const seedMap = {
      'shanghai': 701, 'jinmao': 702, 'swfc': 703,
      'glass-sky': 710, 'steel-teal': 711, 'steel-slate': 712, 'steel-dark': 713,
      'stone-white': 714, 'stone-cream': 715, 'warm-gold': 716, 'warm-bronze': 717
    };
    const rnd = pixelRand(seedMap[variant] || 720);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    if (variant === 'shanghai') {
      // Clean horizontal warm-white sky-lobby ribbons + calm office clusters (zero noisy speckles!)
      for (let y = 0; y < h; y += 4) {
        const isLobby = (y % 32) === 0;
        if (isLobby) {
          ctx.fillStyle = '#ffe9be';
          ctx.fillRect(0, y + 1, w, 2);
          ctx.fillStyle = '#000000';
          for (let x = 0; x < w; x += 12) ctx.fillRect(x, y + 1, 2, 2);
        } else if (rnd() < 0.24) {
          for (let x = 0; x < w; x += 16) {
            if (rnd() < 0.42) {
              ctx.fillStyle = rnd() < 0.45 ? '#fff3d6' : '#e6c48a';
              ctx.fillRect(x, y + 1, 10, 2);
            }
          }
        }
      }
    } else if (variant === 'jinmao') {
      for (let y = 0; y < h; y += 4) {
        if ((y % 24) === 0) continue;
        const rowChance = rnd() < 0.22 ? 0.26 : 0.06;
        for (let x = 0; x < w; x += 4) {
          const r = rnd();
          if (r < rowChance) {
            ctx.fillStyle = r < 0.07 ? '#fff3d0' : '#deb87c';
            ctx.fillRect(x + 2, y + 1, 2, 2);
          }
        }
      }
    } else if (variant === 'stone-white' || variant === 'stone-cream') {
      for (let y = 0; y < h; y += 8) {
        for (let x = 0; x < w; x += 8) {
          const r = rnd();
          if (r < 0.14) {
            ctx.fillStyle = r < 0.05 ? '#ffe6b0' : '#c9985a';
            ctx.fillRect(x + 1, y + 4, 5, 3);
          }
        }
      }
    } else {
      // Restrained architectural office clusters (coherent horizontal bays instead of TV static!)
      const rowProb = variant === 'warm-gold' ? 0.28 : variant === 'swfc' ? 0.18 : 0.30;
      for (let y = 0; y < h; y += 4) {
        if ((y % 28) === 0 || rnd() > rowProb) continue;
        for (let x = 0; x < w; x += 12) {
          if (rnd() < 0.38) {
            const r = rnd();
            ctx.fillStyle = r < 0.35 ? '#fff3d4' : r < 0.72 ? '#f0c888' : '#c89b60';
            ctx.fillRect(x, y + 1, 7, 2);
          }
        }
      }
    }
  }, 128, 128);
  makePixelNearest(tex);
  if (variant === 'shanghai') tex.repeat.set(3, 6);
  return tex;
}

// 52. Silky Low-Frequency Swell Normal Map for Huangpu River (柔和平滑微浪，彻底消除高频浅蓝噪点塑料感!)
export function getRiverWaterNormalMap() {
  const tex = getCachedTexture('huangpu-water-normal-r5-256', (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const TWO_PI = Math.PI * 2;
    for (let y = 0; y < h; y++) {
      const v = (y / h) * TWO_PI;
      for (let x = 0; x < w; x++) {
        const u = (x / w) * TWO_PI;
        // Gentle long-wavelength horizontal river swells (zero high-frequency plastic chop!)
        const dhdu =
          Math.cos(u * 1 + v * 1) * 0.34 +
          Math.cos(u * 3 - v * 2) * 0.22 +
          Math.cos(u * 6 + v * 4) * 0.10;
        const dhdv =
          Math.cos(v * 3 + u * 1) * 0.54 +
          Math.cos(v * 6 - u * 2) * 0.32 +
          Math.cos(v * 11 + u * 3) * 0.14;
        const nx = -dhdu * 0.30;
        const ny = -dhdv * 0.52;
        const nz = 1.0;
        const inv = 1 / Math.hypot(nx, ny, nz);
        const idx = (y * w + x) * 4;
        d[idx]     = Math.round((nx * inv * 0.5 + 0.5) * 255);
        d[idx + 1] = Math.round((ny * inv * 0.5 + 0.5) * 255);
        d[idx + 2] = Math.round((nz * inv * 0.5 + 0.5) * 255);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, 256, 256);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  // Broad horizontal river swells (~44m x 20m tile) -> calm, silky, photorealistic dusk reflections!
  tex.repeat.set(0.022, 0.048);
  tex.anisotropy = 8;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  return tex;
}

// 53. Shanghai International Convention Center Warm Sandstone Facade Texture (沉稳暖米石材 + 暗青蓝格窗与微暖室光)
export function getConventionStoneTexture() {
  const tex = getCachedTexture('lujiazui-convention-stone-r2-128', (ctx, w, h) => {
    const rnd = pixelRand(808);
    ctx.fillStyle = '#c5b49b';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      for (let x = 0; x < w; x += 16) {
        const ox = ((y / 8) % 2) * 8;
        const r = rnd();
        ctx.fillStyle = r < 0.35 ? '#baa88e' : r < 0.72 ? '#c6b59c' : '#d0c0a8';
        ctx.fillRect((x + ox) % w, y, 15, 7);
      }
      ctx.fillStyle = '#9e8e76';
      ctx.fillRect(0, y + 7, w, 1);
    }
    ctx.fillStyle = '#d8cab4';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillStyle = '#8b7b66';
    ctx.fillRect(0, 10, w, 3);
    let winIdx = 0;
    for (const wy of [26, 74]) {
      for (let wx = 12; wx < w; wx += 32) {
        winIdx++;
        ctx.fillStyle = '#7c6e5b';
        ctx.fillRect(wx - 2, wy - 2, 20, 32);
        ctx.fillStyle = '#274658';
        ctx.fillRect(wx, wy, 16, 28);
        const lit = winIdx === 2 || winIdx === 5 || winIdx === 7;
        ctx.fillStyle = lit ? '#8e7c5a' : '#3a6074';
        ctx.fillRect(wx + 2, wy + 2, 5, 11);
        ctx.fillRect(wx + 9, wy + 2, 5, 11);
        ctx.fillStyle = lit ? '#a89066' : '#325468';
        ctx.fillRect(wx + 2, wy + 16, 5, 10);
        ctx.fillRect(wx + 9, wy + 16, 5, 10);
        ctx.fillStyle = '#6c7c86';
        ctx.fillRect(wx + 7, wy, 2, 28);
        ctx.fillRect(wx, wy + 14, 16, 2);
      }
    }
  }, 128, 128);
  return makePixelNearest(tex);
}







