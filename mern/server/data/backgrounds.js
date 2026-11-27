
// Solid-colour sets: 18 landscape ("USP Logo") + 18 portrait ("Vertical"); 01-09 green (primary), 10-18 red (secondary).
// Stripes sets: landscape (8000 x 4500) + portrait (2480 x 3508); 01-14 green (primary), 15+ red (secondary).
// `codes` lists the image numbers when they are not simply 1..count; `split` is the last primary number.
const SETS = {
  landscape: { label: 'USP Logo', prefix: 'usp-landscape', width: 8000, height: 4500, codes: range(18), split: 9 },
  portrait: { label: 'Vertical', prefix: 'vertical-portrait', width: 2480, height: 3508, codes: range(18), split: 9 },
  'stripes-landscape': {
    label: 'Stripes · Landscape', prefix: 'stripes-landscape', width: 8000, height: 4500,
    codes: [...range(28), 33], split: 14,
  },
  'stripes-portrait': {
    label: 'Stripes · Vertical', prefix: 'stripes-portrait', width: 2480, height: 3508,
    codes: range(28), split: 14,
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
      name: `${cfg.label} · ${primary ? 'Green' : 'Red'} ${code}`,
      previewFile: `${set}-${code}.jpg`,
      originalFile: `${cfg.prefix}-${code}.jpg`,
      width: cfg.width,
      height: cfg.height,
      order: n,
    });
  }
}

module.exports = backgrounds;
