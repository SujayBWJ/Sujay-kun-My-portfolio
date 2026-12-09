import * as THREE from 'three';
import { WANO_MAP_BOUNDS } from '../../data/regions';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Exact shared coastline radius function used by BOTH the 2D illustrated map
 * and the 3D morphing terrain mesh so shorelines match pixel-for-pixel.
 */
export function getWanoCoastRadius(angle: number): number {
  return (
    35.2 +
    Math.sin(angle * 3.0 + 0.4) * 2.3 +
    Math.cos(angle * 5.0 - 0.8) * 1.45
  );
}

export function isInsideWanoMainland(x: number, z: number): boolean {
  const shiftedZ = z + 3;
  const dist = Math.hypot(x, shiftedZ);
  const angle = Math.atan2(shiftedZ, x);
  return dist <= getWanoCoastRadius(angle);
}

export function worldToMapPixel(
  x: number,
  z: number,
  mapWidth: number,
  mapHeight: number
): [number, number] {
  const u = (x - WANO_MAP_BOUNDS.minX) / WANO_MAP_BOUNDS.width;
  const v = (z - WANO_MAP_BOUNDS.minZ) / WANO_MAP_BOUNDS.height;
  return [u * mapWidth, v * mapHeight];
}

let cachedMapTexture: THREE.CanvasTexture | null = null;

/**
 * Procedurally paints a high-resolution (2048x2048) Japanese ink & parchment
 * cartographic map of Wano Country aligned with the shared 3D coordinate system.
 */
export function getWano2DMapTexture(): THREE.CanvasTexture {
  if (cachedMapTexture) return cachedMapTexture;

  const W = 2048;
  const H = 2048;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // 1. Warm Aged Parchment Sea Base + Subtle Cartographic Grid
  ctx.fillStyle = '#E8DFCF';
  ctx.fillRect(0, 0, W, H);

  // Subtle paper grain
  for (let i = 0; i < 2400; i++) {
    const gx = (i * 197) % W;
    const gy = (i * 313) % H;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,240,0.28)' : 'rgba(130,115,96,0.08)';
    ctx.fillRect(gx, gy, 18 + (i % 26), 2 + (i % 4));
  }

  // Fine ink rhumb / cartographic grid lines
  ctx.strokeStyle = 'rgba(36, 30, 27, 0.08)';
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 8; i++) {
    const gx = (W / 8) * i;
    const gy = (H / 8) * i;
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  // Ukiyo-e ocean ripple arcs outside coastline
  ctx.strokeStyle = 'rgba(72, 102, 118, 0.24)';
  ctx.lineWidth = 2;
  for (let py = 60; py < H; py += 76) {
    for (let px = 60; px < W; px += 128) {
      const wx = WANO_MAP_BOUNDS.minX + (px / W) * WANO_MAP_BOUNDS.width;
      const wz = WANO_MAP_BOUNDS.minZ + (py / H) * WANO_MAP_BOUNDS.height;
      if (!isInsideWanoMainland(wx, wz) && Math.hypot(wx - 2, wz - 44) > 13) {
        ctx.beginPath();
        ctx.arc(px + (py % 152 === 60 ? 24 : 0), py, 26, Math.PI * 0.15, Math.PI * 0.85);
        ctx.stroke();
      }
    }
  }

  // 2. Mainland Wano Shoreline Path (drawn from shared radius function)
  const buildCoastPath = (inset = 0) => {
    ctx.beginPath();
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const r = getWanoCoastRadius(a) - inset;
      const wx = Math.cos(a) * r;
      const wz = Math.sin(a) * r - 3;
      const [px, py] = worldToMapPixel(wx, wz, W, H);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  // Outer coastal water-wash halo
  ctx.save();
  buildCoastPath(-2.2);
  ctx.fillStyle = 'rgba(138, 174, 190, 0.26)';
  ctx.fill();
  ctx.restore();

  // Mainland base parchment-earth wash
  ctx.save();
  buildCoastPath(0);
  ctx.fillStyle = '#EAE0CE';
  ctx.fill();
  ctx.clip();

  // 3. Regional Watercolor Washes inside Mainland
  const paintWash = (wx: number, wz: number, radiusWorld: number, color: string) => {
    const [cx, cy] = worldToMapPixel(wx, wz, W, H);
    const rx = (radiusWorld / WANO_MAP_BOUNDS.width) * W;
    const grad = ctx.createRadialGradient(cx, cy, rx * 0.12, cx, cy, rx);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'rgba(234, 224, 206, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, rx, 0, Math.PI * 2);
    ctx.fill();
  };

  paintWash(-22, 10, 22, 'rgba(92, 128, 86, 0.34)'); // Kuri lush green
  paintWash(-24, -16, 18, 'rgba(132, 104, 82, 0.34)'); // Kibi brown ridges
  paintWash(0, -18, 17, 'rgba(222, 158, 174, 0.36)'); // Flower Capital sakura blush
  paintWash(2, -6, 11, 'rgba(188, 168, 140, 0.28)'); // Ebisu warm earth
  paintWash(-7, 8, 13, 'rgba(176, 92, 64, 0.38)'); // Udon terracotta
  paintWash(24, -18, 18, 'rgba(182, 208, 222, 0.45)'); // Ringo winter frost
  paintWash(20, 10, 18, 'rgba(110, 148, 96, 0.36)'); // Hakumai rice paddies

  // 4. Inked Regional Borders (Subtle dashed cartographic lines)
  ctx.strokeStyle = 'rgba(20, 17, 16, 0.32)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 10]);
  const borderLines: Array<Array<[number, number]>> = [
    [[-34, -4], [-13, -5], [-10, -32]], // Kibi / Kuri / Flower Capital
    [[11, -32], [11, -4], [34, -3]], // Flower Capital / Ringo / Hakumai
    [[-13, -5], [-1, 18], [-15, 29]], // Kuri / Udon
    [[-1, 18], [9, 4], [11, -4]], // Udon / Ebisu / Hakumai
  ];
  borderLines.forEach((poly) => {
    ctx.beginPath();
    poly.forEach(([x, z], idx) => {
      const [px, py] = worldToMapPixel(x, z, W, H);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // 5. Winding Rivers & Kuri Trail in Japanese Ink
  const drawInkRiver = (pts: Array<[number, number]>, color: string, width: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([x, z], i) => {
      const [px, py] = worldToMapPixel(x, z, W, H);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  };

  // Main Wano river flowing south from Sacred Mountain past Flower Capital & Ebisu
  drawInkRiver([[4, -27], [7, -14], [9, -3], [11, 14], [14, 28]], 'rgba(90, 138, 160, 0.65)', 10);
  // Kuri winding trail
  drawInkRiver([[-26, 18], [-23.5, 13.5], [-21, 10], [-22.5, 6.2], [-19.5, 3.2]], 'rgba(216, 35, 42, 0.72)', 6);

  // 6. Topographic Mountain Peaks & Architectural Ink Glyphs on the 2D Map
  const drawMountainGlyph = (wx: number, wz: number, size: number, snowy = false) => {
    const [cx, cy] = worldToMapPixel(wx, wz, W, H);
    ctx.fillStyle = snowy ? '#F4F7FA' : '#CFC3B2';
    ctx.strokeStyle = '#141110';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx - size, cy + size * 0.6);
    ctx.quadraticCurveTo(cx - size * 0.25, cy + size * 0.1, cx, cy - size * 0.75);
    ctx.quadraticCurveTo(cx + size * 0.25, cy + size * 0.1, cx + size, cy + size * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ink shading hatch on right flank
    ctx.strokeStyle = 'rgba(20, 17, 16, 0.45)';
    ctx.lineWidth = 2;
    for (let h = 1; h <= 4; h++) {
      ctx.beginPath();
      ctx.moveTo(cx + h * (size * 0.12), cy - size * 0.2 + h * 8);
      ctx.lineTo(cx + h * (size * 0.18), cy + size * 0.45);
      ctx.stroke();
    }
  };

  // Sacred Mountain (Mt. Fuji of Wano), Mt. Atamayama, Kibi Crags
  drawMountainGlyph(0, -34, 115, true);
  drawMountainGlyph(-29, 4, 62, false);
  drawMountainGlyph(-27, -18, 68, false);
  drawMountainGlyph(-21, -17, 50, false);

  // Flower Capital concentric terrace rings & vermilion pagoda plan glyph
  {
    const [fx, fy] = worldToMapPixel(0, -18, W, H);
    ctx.strokeStyle = '#141110';
    ctx.lineWidth = 3;
    [135, 95, 58].forEach((r) => {
      ctx.beginPath();
      ctx.arc(fx, fy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    // Vermilion castle square mark
    ctx.fillStyle = '#D8232A';
    ctx.fillRect(fx - 26, fy - 26, 52, 52);
    ctx.strokeRect(fx - 26, fy - 26, 52, 52);
    // Tiny sakura ink dots around Flower Capital
    ctx.fillStyle = '#E08FA4';
    [
      [-70, -40], [75, -35], [-85, 35], [82, 42], [-30, 82], [44, 78],
    ].forEach(([ox, oy]) => {
      ctx.beginPath();
      ctx.arc(fx + ox, fy + oy, 14, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Hakumai rice terrace curved ink lines
  {
    const [hx, hy] = worldToMapPixel(20, 10, W, H);
    ctx.strokeStyle = 'rgba(53, 88, 67, 0.55)';
    ctx.lineWidth = 2.5;
    [55, 85, 115, 145].forEach((r) => {
      ctx.beginPath();
      ctx.arc(hx, hy, r, -0.3, Math.PI * 0.9);
      ctx.stroke();
    });
  }

  // Udon spiral quarry ink glyph
  {
    const [ux, uy] = worldToMapPixel(-7, 8, W, H);
    ctx.strokeStyle = '#8F3E28';
    ctx.lineWidth = 3;
    [35, 62, 88].forEach((r) => {
      ctx.beginPath();
      ctx.arc(ux, uy, r, 0, Math.PI * 1.7);
      ctx.stroke();
    });
  }

  ctx.restore();

  // 7. Crisp Japanese Woodblock Double-Stroke Coastline Outline
  buildCoastPath(0);
  ctx.strokeStyle = '#141110';
  ctx.lineWidth = 6;
  ctx.stroke();

  buildCoastPath(-0.7);
  ctx.strokeStyle = 'rgba(20, 17, 16, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // 8. Onigashima Skull Island Drawn in Ink off Southern Coast
  {
    const [ox, oy] = worldToMapPixel(2, 44, W, H);
    ctx.save();
    ctx.fillStyle = '#332A29';
    ctx.strokeStyle = '#141110';
    ctx.lineWidth = 5;
    // Island silhouette + horns
    ctx.beginPath();
    ctx.arc(ox, oy, 125, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Left & right horn outlines
    ctx.fillStyle = '#DDD3C5';
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      ctx.moveTo(ox + side * 68, oy - 25);
      ctx.quadraticCurveTo(ox + side * 145, oy - 65, ox + side * 130, oy - 145);
      ctx.quadraticCurveTo(ox + side * 105, oy - 80, ox + side * 52, oy - 58);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // Vermilion crater center
    ctx.fillStyle = '#D8232A';
    ctx.beginPath();
    ctx.arc(ox, oy + 8, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 9. Cartographic Compass Rose in Southwest Sea
  {
    const [rx, ry] = worldToMapPixel(-34, 42, W, H);
    ctx.strokeStyle = 'rgba(20, 17, 16, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(rx, ry, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rx, ry - 68);
    ctx.lineTo(rx, ry + 68);
    ctx.moveTo(rx - 68, ry);
    ctx.lineTo(rx + 68, ry);
    ctx.stroke();
    ctx.fillStyle = '#D8232A';
    ctx.beginPath();
    ctx.moveTo(rx, ry - 68);
    ctx.lineTo(rx + 12, ry - 12);
    ctx.lineTo(rx - 12, ry - 12);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  cachedMapTexture = tex;
  return tex;
}

export function getMapCoastFactor(x: number, z: number): number {
  const shiftedZ = z + 3;
  const angle = Math.atan2(shiftedZ, x);
  const coastR = getWanoCoastRadius(angle);
  const dist = Math.hypot(x, shiftedZ);
  return 1 - smoothstep(coastR - 3.6, coastR + 1.4, dist);
}
