// Generates PWA icon PNGs from scratch (no external image deps available).
// Draws a simple "2x2 card grid" mark on a gradient background, per-pixel.
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mix(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

// rounded rect signed-distance-ish containment test
function inRoundedRect(px, py, rx, ry, rw, rh, radius) {
  const cx = Math.min(Math.max(px, rx + radius), rx + rw - radius);
  const cy = Math.min(Math.max(py, ry + radius), ry + rh - radius);
  const dx = px - cx;
  const dy = py - cy;
  if (px >= rx + radius && px <= rx + rw - radius) {
    return py >= ry && py <= ry + rh;
  }
  if (py >= ry + radius && py <= ry + rh - radius) {
    return px >= rx && px <= rx + rw;
  }
  return dx * dx + dy * dy <= radius * radius;
}

function renderIcon(size, { padded = false } = {}) {
  const data = Buffer.alloc(size * size * 4);

  const bgTop = [99, 102, 241]; // indigo-500
  const bgBottom = [79, 70, 229]; // indigo-600

  const margin = padded ? size * 0.2 : size * 0.12;
  const gap = size * 0.06;
  const gridSize = size - margin * 2;
  const cardSize = (gridSize - gap) / 2;
  const radius = cardSize * 0.28;

  const cardColors = [
    [253, 224, 71], // amber-300
    [110, 231, 183], // emerald-300
    [125, 211, 252], // sky-300
    [249, 168, 212], // pink-300
  ];

  const positions = [
    [margin, margin],
    [margin + cardSize + gap, margin],
    [margin, margin + cardSize + gap],
    [margin + cardSize + gap, margin + cardSize + gap],
  ];

  for (let y = 0; y < size; y++) {
    const t = y / size;
    const rowBg = mix(bgTop, bgBottom, t);
    for (let x = 0; x < size; x++) {
      let color = rowBg;

      for (let i = 0; i < positions.length; i++) {
        const [rx, ry] = positions[i];
        if (inRoundedRect(x, y, rx, ry, cardSize, cardSize, radius)) {
          color = cardColors[i];
          break;
        }
      }

      const idx = (y * size + x) * 4;
      data[idx] = color[0];
      data[idx + 1] = color[1];
      data[idx + 2] = color[2];
      data[idx + 3] = 255;
    }
  }

  return data;
}

function encodePNG(size, pixels) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter type: none
    pixels.copy(raw, rowStart + 1, y * size * 4, (y + 1) * size * 4);
  }

  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = deflateSync(raw, { level: 9 });

  return Buffer.concat([
    sig,
    chunk("IHDR", ihdr),
    chunk("IDAT", idat),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const targets = [
  { file: "public/pwa-192.png", size: 192, padded: false },
  { file: "public/pwa-512.png", size: 512, padded: false },
  { file: "public/pwa-maskable-512.png", size: 512, padded: true },
  { file: "public/apple-touch-icon.png", size: 180, padded: true },
  { file: "public/favicon-32.png", size: 32, padded: false },
];

for (const { file, size, padded } of targets) {
  const pixels = renderIcon(size, { padded });
  const png = encodePNG(size, pixels);
  writeFileSync(file, png);
  console.log(`wrote ${file} (${png.length} bytes)`);
}
