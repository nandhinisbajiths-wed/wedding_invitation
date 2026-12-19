import * as THREE from 'three';

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function configureRepeat(tex: THREE.CanvasTexture, rx: number, ry: number, isColor = true) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 8;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export interface TextureSet {
  graniteMap: THREE.CanvasTexture;
  graniteBump: THREE.CanvasTexture;
  courtyardMap: THREE.CanvasTexture;
  courtyardBump: THREE.CanvasTexture;
  doorMap: THREE.CanvasTexture;
  doorBump: THREE.CanvasTexture;
  kolamMap: THREE.CanvasTexture;
  silkRunnerMap: THREE.CanvasTexture;
  silkBackdropMap: THREE.CanvasTexture;
  aubergineFabricMap: THREE.CanvasTexture;
  marigoldFabricMap: THREE.CanvasTexture;
  pillarCarvingBump: THREE.CanvasTexture;
  glowSpriteMap: THREE.CanvasTexture;
  gopuramBandMap: THREE.CanvasTexture;
  dispose: () => void;
}

function makeGraniteTextures(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 512;
  const cMap = document.createElement('canvas');
  cMap.width = cMap.height = size;
  const ctx = cMap.getContext('2d')!;

  const cBump = document.createElement('canvas');
  cBump.width = cBump.height = size;
  const bCtx = cBump.getContext('2d')!;

  const rand = createSeededRandom(101);

  // Warm temple granite base tinted subtly toward aubergine/silver stone
  ctx.fillStyle = '#6B5D64';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#909090';
  bCtx.fillRect(0, 0, size, size);

  // Ashlar stone blocks
  const rows = 4;
  const rowH = size / rows;
  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : 128;
    const cols = 2;
    const colW = size / cols;
    for (let c = -1; c <= cols; c++) {
      const x = c * colW + offset;
      const y = r * rowH;
      const tone = 92 + Math.floor(rand() * 34);
      const warm = Math.floor(rand() * 14);
      ctx.fillStyle = `rgb(${tone + warm}, ${tone - 2}, ${tone + 4})`;
      ctx.fillRect(x + 3, y + 3, colW - 6, rowH - 6);

      // Subtle bevel highlight
      ctx.strokeStyle = 'rgba(221, 227, 232, 0.14)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 5, y + 5, colW - 10, rowH - 10);

      // Mortar groove on bump
      bCtx.fillStyle = `rgb(${135 + Math.floor(rand() * 25)}, ${135 + Math.floor(rand() * 25)}, ${135 + Math.floor(rand() * 25)})`;
      bCtx.fillRect(x + 4, y + 4, colW - 8, rowH - 8);
      bCtx.strokeStyle = '#252525';
      bCtx.lineWidth = 6;
      bCtx.strokeRect(x, y, colW, rowH);

      // Subtle decorative incised horizontal temple band
      if (r % 2 === 1) {
        ctx.fillStyle = 'rgba(58, 15, 52, 0.14)';
        ctx.fillRect(x + 4, y + rowH * 0.45, colW - 8, 6);
        bCtx.fillStyle = '#505050';
        bCtx.fillRect(x + 4, y + rowH * 0.45, colW - 8, 6);
      }
    }
  }

  // Fine mineral grain
  for (let i = 0; i < 6500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = rand() > 0.5 ? 235 : 32;
    const a = 0.04 + rand() * 0.09;
    ctx.fillStyle = `rgba(${v},${v - 4},${v},${a})`;
    ctx.fillRect(x, y, 2, 2);

    bCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
    bCtx.fillRect(x, y, 2, 2);
  }

  return {
    map: configureRepeat(new THREE.CanvasTexture(cMap), 2, 2, true),
    bump: configureRepeat(new THREE.CanvasTexture(cBump), 2, 2, false),
  };
}

function makeCourtyardFloor(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 512;
  const cMap = document.createElement('canvas');
  cMap.width = cMap.height = size;
  const ctx = cMap.getContext('2d')!;

  const cBump = document.createElement('canvas');
  cBump.width = cBump.height = size;
  const bCtx = cBump.getContext('2d')!;

  const rand = createSeededRandom(202);

  // Polished Ice Silver tinted heritage stone slabs
  ctx.fillStyle = '#C9CFD6';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#B8B8B8';
  bCtx.fillRect(0, 0, size, size);

  const n = 4;
  const step = size / n;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const shade = 178 + Math.floor(rand() * 28);
      const slightViolet = (r + c) % 2 === 0 ? 5 : -4;
      ctx.fillStyle = `rgb(${shade}, ${shade + slightViolet * 0.3}, ${shade + 8})`;
      ctx.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);

      // Subtle diamond corner inlay
      ctx.fillStyle = 'rgba(58, 15, 52, 0.14)';
      ctx.beginPath();
      ctx.moveTo(c * step, r * step - 7);
      ctx.lineTo(c * step + 7, r * step);
      ctx.lineTo(c * step, r * step + 7);
      ctx.lineTo(c * step - 7, r * step);
      ctx.closePath();
      ctx.fill();

      // Grout
      ctx.strokeStyle = 'rgba(58, 42, 54, 0.34)';
      ctx.lineWidth = 3;
      ctx.strokeRect(c * step + 1, r * step + 1, step - 2, step - 2);

      bCtx.strokeStyle = '#383838';
      bCtx.lineWidth = 4;
      bCtx.strokeRect(c * step + 1, r * step + 1, step - 2, step - 2);
    }
  }

  // Soft marble veins
  for (let i = 0; i < 42; i++) {
    ctx.beginPath();
    let x = rand() * size;
    let y = rand() * size;
    ctx.moveTo(x, y);
    for (let k = 0; k < 6; k++) {
      x += (rand() - 0.5) * 90;
      y += (rand() - 0.5) * 90;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(92, 76, 94, ${0.06 + rand() * 0.08})`;
    ctx.lineWidth = 1 + rand() * 2;
    ctx.stroke();
  }

  return {
    map: configureRepeat(new THREE.CanvasTexture(cMap), 10, 20, true),
    bump: configureRepeat(new THREE.CanvasTexture(cBump), 10, 20, false),
  };
}

function drawLotus(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, petals: number, color: string, strokeColor: string) {
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(radius * 0.36, -radius * 0.55, 0, -radius);
    ctx.quadraticCurveTo(-radius * 0.36, -radius * 0.55, 0, 0);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = strokeColor;
  ctx.fill();
  ctx.restore();
}

function makeCarvedDoorTextures(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 512;
  const h = 1024;
  const cMap = document.createElement('canvas');
  cMap.width = w;
  cMap.height = h;
  const ctx = cMap.getContext('2d')!;

  const cBump = document.createElement('canvas');
  cBump.width = w;
  cBump.height = h;
  const bCtx = cBump.getContext('2d')!;

  const rand = createSeededRandom(303);

  // Rich antique Burmese teakwood
  const woodGrad = ctx.createLinearGradient(0, 0, w, 0);
  woodGrad.addColorStop(0, '#2F180D');
  woodGrad.addColorStop(0.5, '#5B311B');
  woodGrad.addColorStop(1, '#2D160B');
  ctx.fillStyle = woodGrad;
  ctx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#707070';
  bCtx.fillRect(0, 0, w, h);

  // Wood grain streaks
  for (let i = 0; i < 480; i++) {
    const x = rand() * w;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(20, 8, 2, 0.2)' : 'rgba(130, 74, 38, 0.14)';
    ctx.fillRect(x, 0, 1 + rand() * 3, h);
    bCtx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
    bCtx.fillRect(x, 0, 1 + rand() * 2, h);
  }

  // Heavy outer temple border frame
  ctx.strokeStyle = '#1E0E07';
  ctx.lineWidth = 24;
  ctx.strokeRect(12, 12, w - 24, h - 24);
  ctx.strokeStyle = '#C9982E';
  ctx.lineWidth = 5;
  ctx.strokeRect(32, 32, w - 64, h - 64);

  bCtx.strokeStyle = '#E0E0E0';
  bCtx.lineWidth = 24;
  bCtx.strokeRect(20, 20, w - 40, h - 40);

  // 4 stacked carved coffered panels with golden lotus medallions
  const panelCount = 4;
  const padX = 56;
  const topStart = 58;
  const panelGap = 24;
  const panelH = (h - topStart * 2 - panelGap * (panelCount - 1)) / panelCount;
  const panelW = w - padX * 2;

  for (let p = 0; p < panelCount; p++) {
    const py = topStart + p * (panelH + panelGap);

    // Recessed panel background
    ctx.fillStyle = '#33190D';
    ctx.fillRect(padX, py, panelW, panelH);
    ctx.strokeStyle = '#9D6E23';
    ctx.lineWidth = 6;
    ctx.strokeRect(padX, py, panelW, panelH);
    ctx.strokeStyle = '#1F0E06';
    ctx.lineWidth = 4;
    ctx.strokeRect(padX + 12, py + 12, panelW - 24, panelH - 24);

    bCtx.fillStyle = '#3A3A3A';
    bCtx.fillRect(padX + 6, py + 6, panelW - 12, panelH - 12);
    bCtx.strokeStyle = '#F0F0F0';
    bCtx.lineWidth = 10;
    bCtx.strokeRect(padX, py, panelW, panelH);

    // Arch relief inside panel
    const cx = w / 2;
    const cy = py + panelH / 2;
    drawLotus(ctx, cx, cy, Math.min(panelW, panelH) * 0.34, 12, '#6E3C1D', '#EAAA00');
    drawLotus(ctx, cx, cy, Math.min(panelW, panelH) * 0.18, 8, '#3B1E0D', '#F5C440');

    drawLotus(bCtx, cx, cy, Math.min(panelW, panelH) * 0.34, 12, '#D8D8D8', '#FFFFFF');
    drawLotus(bCtx, cx, cy, Math.min(panelW, panelH) * 0.18, 8, '#A0A0A0', '#FFFFFF');

    // Brass corner studs drawn subtly in texture too
    const corners = [
      [padX + 22, py + 22],
      [padX + panelW - 22, py + 22],
      [padX + 22, py + panelH - 22],
      [padX + panelW - 22, py + panelH - 22],
    ];
    for (const [sx, sy] of corners) {
      const sg = ctx.createRadialGradient(sx - 2, sy - 2, 1, sx, sy, 9);
      sg.addColorStop(0, '#FFE48B');
      sg.addColorStop(0.55, '#C9982E');
      sg.addColorStop(1, '#5F3C0A');
      ctx.beginPath();
      ctx.arc(sx, sy, 9, 0, Math.PI * 2);
      ctx.fillStyle = sg;
      ctx.fill();

      bCtx.beginPath();
      bCtx.arc(sx, sy, 9, 0, Math.PI * 2);
      bCtx.fillStyle = '#FFFFFF';
      bCtx.fill();
    }
  }

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bump = new THREE.CanvasTexture(cBump);
  bump.anisotropy = 8;

  return { map, bump };
}

function makeKolamTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;

  // Soft outer marigold petal border
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 24; i++) {
    ctx.save();
    ctx.rotate((i / 24) * Math.PI * 2);
    ctx.beginPath();
    ctx.arc(0, -214, 18, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(234, 170, 0, 0.85)' : 'rgba(221, 227, 232, 0.92)';
    ctx.fill();
    ctx.restore();
  }

  // Deep Aubergine decorative inner ring
  ctx.beginPath();
  ctx.arc(0, 0, 194, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(58, 15, 52, 0.85)';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Concentric delicate white rice-flour loops
  ctx.strokeStyle = 'rgba(244, 246, 248, 0.95)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 178, 0, Math.PI * 2);
  ctx.stroke();

  for (let layer = 0; layer < 2; layer++) {
    const r = layer === 0 ? 152 : 98;
    const petals = layer === 0 ? 16 : 12;
    ctx.strokeStyle = layer === 0 ? 'rgba(244, 246, 248, 0.94)' : 'rgba(234, 170, 0, 0.92)';
    ctx.lineWidth = 4.5;
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((i / petals) * Math.PI * 2);
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.45);
      ctx.bezierCurveTo(r * 0.28, -r * 0.72, r * 0.28, -r, 0, -r);
      ctx.bezierCurveTo(-r * 0.28, -r, -r * 0.28, -r * 0.72, 0, -r * 0.45);
      ctx.stroke();

      // Rice flour dots
      ctx.beginPath();
      ctx.arc(0, -r * 0.8, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = layer === 0 ? '#EAAA00' : '#DDE3E8';
      ctx.fill();
      ctx.restore();
    }
  }

  // Central sacred lotus
  drawLotus(ctx, 0, 0, 56, 8, '#3A0F34', '#DDE3E8');
  drawLotus(ctx, 0, 0, 32, 8, '#EAAA00', '#FFFFFF');
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeSilkRunnerTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Deep Aubergine Kanjeevaram silk base
  ctx.fillStyle = '#3A0F34';
  ctx.fillRect(0, 0, w, h);

  // Subtle woven silk shimmer
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(0, y, w, 1);
  }

  // Marigold gold zari temple borders
  ctx.fillStyle = '#EAAA00';
  ctx.fillRect(0, 0, 44, h);
  ctx.fillRect(w - 44, 0, 44, h);
  ctx.fillStyle = '#6A235F';
  ctx.fillRect(10, 0, 8, h);
  ctx.fillRect(w - 18, 0, 8, h);
  ctx.fillStyle = '#DDE3E8';
  ctx.fillRect(48, 0, 4, h);
  ctx.fillRect(w - 52, 0, 4, h);

  // Temple triangle (gopuram) border motif repeating vertically
  ctx.fillStyle = '#EAAA00';
  for (let y = 0; y < h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(52, y);
    ctx.lineTo(78, y + 16);
    ctx.lineTo(52, y + 32);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w - 52, y);
    ctx.lineTo(w - 78, y + 16);
    ctx.lineTo(w - 52, y + 32);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle golden lotus buttas across center
  for (let y = 64; y < h; y += 128) {
    for (const x of [160, 256, 352]) {
      drawLotus(ctx, x, y, 22, 8, 'rgba(234, 170, 0, 0.25)', 'rgba(234, 170, 0, 0.52)');
    }
  }

  return configureRepeat(new THREE.CanvasTexture(canvas), 1, 9, true);
}

function makeFabricTexture(base: string, stripe: string, accent: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < size; i += 4) {
    ctx.fillStyle = i % 8 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(0, i, size, 1);
    ctx.fillRect(i, 0, 1, size);
  }

  ctx.strokeStyle = stripe;
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 16, size, size - 32);

  for (let y = 48; y < size; y += 64) {
    for (let x = 48; x < size; x += 64) {
      drawLotus(ctx, x, y, 16, 8, accent, stripe);
    }
  }

  return configureRepeat(new THREE.CanvasTexture(canvas), 2, 2, true);
}

function makePillarBump(): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, w, h);

  // Vertical temple flutes
  for (let x = 0; x < w; x += 32) {
    const g = ctx.createLinearGradient(x, 0, x + 32, 0);
    g.addColorStop(0, '#383838');
    g.addColorStop(0.5, '#D8D8D8');
    g.addColorStop(1, '#383838');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 32, h);
  }

  // Carved horizontal lotus bands
  for (const y of [80, 220, 360, 440]) {
    ctx.fillStyle = '#EAEAEA';
    ctx.fillRect(0, y, w, 18);
    ctx.fillStyle = '#2B2B2B';
    ctx.fillRect(0, y + 18, w, 8);
    for (let x = 16; x < w; x += 32) {
      ctx.beginPath();
      ctx.arc(x, y + 9, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    }
  }

  return configureRepeat(new THREE.CanvasTexture(canvas), 1, 1, false);
}

function makeGopuramBandTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#4B1F43';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#EAAA00';
  ctx.fillRect(0, 0, w, 14);
  ctx.fillRect(0, h - 14, w, 14);

  ctx.fillStyle = '#DDE3E8';
  ctx.fillRect(0, 18, w, 6);
  ctx.fillRect(0, h - 24, w, 6);

  // Repeating stylized kudu arches
  for (let x = 32; x < w; x += 64) {
    ctx.fillStyle = '#733267';
    ctx.beginPath();
    ctx.arc(x, h - 30, 22, Math.PI, 0);
    ctx.lineTo(x + 22, h - 24);
    ctx.lineTo(x - 22, h - 24);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#EAAA00';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#DDE3E8';
    ctx.beginPath();
    ctx.arc(x, h - 54, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureRepeat(new THREE.CanvasTexture(canvas), 2, 1, true);
}

function makeGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 245, 200, 1)');
  grad.addColorStop(0.28, 'rgba(255, 198, 65, 0.72)');
  grad.addColorStop(0.62, 'rgba(234, 140, 0, 0.22)');
  grad.addColorStop(1, 'rgba(234, 120, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWeddingTextures(): TextureSet {
  const granite = makeGraniteTextures();
  const courtyard = makeCourtyardFloor();
  const door = makeCarvedDoorTextures();
  const kolamMap = makeKolamTexture();
  const silkRunnerMap = makeSilkRunnerTexture();
  const silkBackdropMap = makeFabricTexture('#3A0F34', 'rgba(234,170,0,0.65)', 'rgba(234,170,0,0.18)');
  const aubergineFabricMap = makeFabricTexture('#46133E', 'rgba(221,227,232,0.3)', 'rgba(234,170,0,0.22)');
  const marigoldFabricMap = makeFabricTexture('#E2A200', 'rgba(255,244,204,0.45)', 'rgba(58,15,52,0.12)');
  const pillarCarvingBump = makePillarBump();
  const gopuramBandMap = makeGopuramBandTexture();
  const glowSpriteMap = makeGlowSpriteTexture();

  const all: THREE.CanvasTexture[] = [
    granite.map,
    granite.bump,
    courtyard.map,
    courtyard.bump,
    door.map,
    door.bump,
    kolamMap,
    silkRunnerMap,
    silkBackdropMap,
    aubergineFabricMap,
    marigoldFabricMap,
    pillarCarvingBump,
    gopuramBandMap,
    glowSpriteMap,
  ];

  return {
    graniteMap: granite.map,
    graniteBump: granite.bump,
    courtyardMap: courtyard.map,
    courtyardBump: courtyard.bump,
    doorMap: door.map,
    doorBump: door.bump,
    kolamMap,
    silkRunnerMap,
    silkBackdropMap,
    aubergineFabricMap,
    marigoldFabricMap,
    pillarCarvingBump,
    gopuramBandMap,
    glowSpriteMap,
    dispose: () => {
      all.forEach((t) => t.dispose());
    },
  };
}
