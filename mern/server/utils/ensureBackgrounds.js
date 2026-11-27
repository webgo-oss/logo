const Background = require('../models/Background');
const backgrounds = require('../data/backgrounds');

// On startup: adds any missing background images to the database and refreshes the display
// name of existing ones (e.g. "Solid · Landscape · Green 01"). Download counters are left alone.
module.exports = async function ensureBackgrounds() {
  const existing = await Background.find({}, 'set code name').lean();
  const have = new Map(existing.map((b) => [`${b.set}:${b.code}`, b]));

  const missing = backgrounds.filter((b) => !have.has(`${b.set}:${b.code}`));
  if (missing.length) {
    await Background.insertMany(missing.map((b) => ({ ...b, downloads: 0 })));
    console.log(`[backgrounds] Added ${missing.length} background(s) to the database`);
  }

  const renamed = backgrounds.filter((b) => {
    const row = have.get(`${b.set}:${b.code}`);
    return row && row.name !== b.name;
  });
  if (renamed.length) {
    await Background.bulkWrite(
      renamed.map((b) => ({ updateOne: { filter: { set: b.set, code: b.code }, update: { $set: { name: b.name } } } }))
    );
    console.log(`[backgrounds] Updated the name of ${renamed.length} background(s)`);
  }
};
