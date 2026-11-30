
// Solid-colour sets: 18 landscape + 18 portrait; 01-09 green (primary), 10-18 red (secondary).
// Stripes sets: landscape (8000 x 4500) + portrait (2480 x 3508); 01-14 green (primary), 15+ red (secondary).
// `codes` lists the image numbers when they are not simply 1..count; `split` is the last primary number.
const SETS = {
  landscape: { label: 'Solid · Landscape', prefix: 'usp-landscape', width: 8000, height: 4500, codes: range(18), split: 9 },
  portrait: { label: 'Solid · Portrait', prefix: 'vertical-portrait', width: 2480, height: 3508, codes: range(18), split: 9 },
  'stripes-landscape': {
    label: 'Stripes · Landscape', prefix: 'stripes-landscape', width: 8000, height: 4500,
    codes: [...range(28), 33], split: 14,
  },
  'stripes-portrait': {
    label: 'Stripes · Portrait', prefix: 'stripes-portrait', width: 2480, height: 3508,
    codes: range(28), split: 14,
  },
  // Stripes on top, solid block with the embossed monogram below. 4500 x 5625 (4:5).
  // 01-07 green, 08-14 black (primary); 15-21 red, 22-28 brown (secondary).
  'embossed-portrait': {
    label: 'Embossed · Portrait', prefix: 'embossed-portrait', width: 4500, height: 5625,
    codes: range(28), split: 14,
    tone: (n) => (n <= 7 ? 'Green' : n <= 14 ? 'Black' : n <= 21 ? 'Red' : 'Brown'),
  },
};

function range(n) {
  return Array.from({ length: n }, (_, i) => i + 1);
}

const backgrounds = [];
for (const [set, cfg] of Object.entries(SETS)) {
  for (const n of cfg.codes) {
    const code = String(n).padStart(2, '0');
    const primary = n <= cfg.split;
    backgrounds.push({
      code,
      set,
      group: primary ? 'primary' : 'secondary',
      name: `${cfg.label} · ${cfg.tone ? cfg.tone(n) : primary ? 'Green' : 'Red'} ${code}`,
      previewFile: `${set}-${code}.jpg`,
      originalFile: `${cfg.prefix}-${code}.jpg`,
      width: cfg.width,
      height: cfg.height,
      order: n,
    });
  }
}

module.exports = backgrounds;
