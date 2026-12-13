const b = require('../assets/js/blacklist-data.js');

console.log('=== DRIVERS IN DEFAULT_BLACKLIST_DRIVERS ===');
b.DEFAULT_BLACKLIST_DRIVERS.forEach(d => {
  console.log(`Rank ${d.rank}: name="${d.name}" alias="${d.alias}" rep=${d.rep} P1=${d.victories.p1} P2=${d.victories.p2} P3=${d.victories.p3} P4=${d.victories.p4} pts=${d.points}`);
});

console.log('\n=== WEEKS IN CHAMPIONSHIP_WEEKS_DATA ===');
const weeks = b.CHAMPIONSHIP_WEEKS_DATA;
for (const wNum of [1, 2, 3, 4, 5]) {
  const w = weeks[wNum];
  if (!w) {
    console.log(`Week ${wNum}: undefined`);
    continue;
  }
  console.log(`Week ${wNum}: groups count = ${w.groups ? w.groups.length : 0}, challenges count = ${w.challenges ? w.challenges.length : 0}`);
  if (w.groups) {
    w.groups.forEach((g, idx) => {
      console.log(`  Group ${idx} (${g.name}): pilots = ${JSON.stringify(g.pilots)}`);
    });
  }
}
