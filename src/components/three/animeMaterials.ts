import * as THREE from 'three';

function createToonGradientTexture(): THREE.DataTexture {
  // 4-step anime cel-shading ramp: shadow, cool midtone, lit base, warm highlight
  const colors = new Uint8Array([
    120, 114, 126, 255,
    176, 170, 174, 255,
    228, 224, 220, 255,
    255, 252, 246, 255,
  ]);
  const tex = new THREE.DataTexture(colors, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function createTerrainBrushTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256);
  ctx.fillStyle = '#EFECE6';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle hand-painted gouache brush strokes
  for (let i = 0; i < 420; i++) {
    const x = ((i * 73) % 256);
    const y = ((i * 137) % 256);
    const w = 12 + (i % 24);
    const h = 3 + (i % 5);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(195,188,176,0.16)';
    ctx.fillRect(x, y, w, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createKawaraRoofTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256);
  ctx.fillStyle = '#2B282C';
  ctx.fillRect(0, 0, 256, 256);

  // Horizontal & vertical traditional Japanese roof tile ribs
  for (let y = 0; y < 256; y += 24) {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, y, 256, 3);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(0, y + 19, 256, 4);
  }
  for (let x = 0; x < 256; x += 20) {
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fillRect(x, 0, 3, 256);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(x + 14, 0, 3, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShikkuiWallTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256);
  ctx.fillStyle = '#F5EFE4';
  ctx.fillRect(0, 0, 256, 256);

  // Timber beams & plaster grain
  ctx.fillStyle = '#382B24';
  ctx.fillRect(0, 0, 256, 16);
  ctx.fillRect(0, 120, 256, 12);
  ctx.fillRect(0, 240, 256, 16);
  ctx.fillRect(0, 0, 14, 256);
  ctx.fillRect(122, 0, 12, 256);
  ctx.fillRect(242, 0, 14, 256);

  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = 'rgba(180, 165, 145, 0.14)';
    ctx.fillRect((i * 59) % 256, (i * 97) % 256, 8, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRockStrataTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256);
  ctx.fillStyle = '#B8AEA4';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 140; i++) {
    const y = (i * 19) % 256;
    const x = (i * 41) % 256;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(40,34,30,0.2)' : 'rgba(255,248,238,0.16)';
    ctx.fillRect(x, y, 36 + (i % 40), 3 + (i % 4));
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWaterRippleTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256);
  ctx.fillStyle = '#84ABC0';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(244, 248, 250, 0.28)';
  ctx.lineWidth = 2.5;
  for (let row = 16; row < 256; row += 32) {
    for (let col = 0; col < 256; col += 64) {
      ctx.beginPath();
      ctx.arc(col + (row % 64 === 16 ? 16 : 48), row, 18, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSakuraCanopyTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256);
  ctx.fillStyle = '#F2CAD4';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 320; i++) {
    const x = (i * 67) % 256;
    const y = (i * 113) % 256;
    const r = 6 + (i % 10);
    ctx.fillStyle =
      i % 3 === 0
        ? 'rgba(255, 242, 246, 0.36)'
        : i % 3 === 1
        ? 'rgba(214, 138, 158, 0.34)'
        : 'rgba(236, 174, 190, 0.32)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStrawWeaveTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128);
  ctx.fillStyle = '#E5BE6D';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(175, 130, 45, 0.25)' : 'rgba(255, 240, 195, 0.25)';
    ctx.fillRect(0, y, 128, 3);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface AnimeTexturePack {
  toonGradient: THREE.DataTexture;
  terrainBrush: THREE.CanvasTexture;
  kawaraRoof: THREE.CanvasTexture;
  shikkuiWall: THREE.CanvasTexture;
  rockStrata: THREE.CanvasTexture;
  waterRipple: THREE.CanvasTexture;
  sakuraCanopy: THREE.CanvasTexture;
  strawWeave: THREE.CanvasTexture;
}

let cachedPack: AnimeTexturePack | null = null;

export function getAnimeTextures(): AnimeTexturePack {
  if (cachedPack) return cachedPack;
  cachedPack = {
    toonGradient: createToonGradientTexture(),
    terrainBrush: createTerrainBrushTexture(),
    kawaraRoof: createKawaraRoofTexture(),
    shikkuiWall: createShikkuiWallTexture(),
    rockStrata: createRockStrataTexture(),
    waterRipple: createWaterRippleTexture(),
    sakuraCanopy: createSakuraCanopyTexture(),
    strawWeave: createStrawWeaveTexture(),
  };
  return cachedPack;
}
