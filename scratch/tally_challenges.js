const b = require('../assets/js/blacklist-data.js');

const weeks = b.CHAMPIONSHIP_WEEKS_DATA;
const pilotsInChallenges = new Set();
const statsPerPilot = {};

for (const wNum of [1, 2, 3, 4]) {
  const w = weeks[wNum];
  if (!w || !w.challenges) continue;
  console.log(`\n--- WEEK ${wNum} ---`);
  w.challenges.forEach((ch, chIdx) => {
    console.log(`Challenge ${chIdx + 1}: ${ch.title || ch.track}`);
    const groupsWinners = ch.groupsWinners || ch.groupsResults;
    if (groupsWinners) {
      Object.keys(groupsWinners).forEach(grpKey => {
        const top = groupsWinners[grpKey];
        if (Array.isArray(top)) {
          top.forEach((entry, pos) => {
            if (entry && entry.pilot && entry.pilot !== 'Por disputar' && entry.pilot !== 'En espera' && !entry.pilot.toLowerCase().startsWith('plaza disponible')) {
              pilotsInChallenges.add(entry.pilot);
              if (!statsPerPilot[entry.pilot]) {
                statsPerPilot[entry.pilot] = { p1: 0, p2: 0, p3: 0, p4: 0, pts: 0, rep: 0, entries: [] };
              }
              const pts = parseInt(entry.bonus, 10) || 0;
              const rep = parseInt(entry.repMoney || entry.rep, 10) || 0;
              if (pos === 0) statsPerPilot[entry.pilot].p1++;
              else if (pos === 1) statsPerPilot[entry.pilot].p2++;
              else if (pos === 2) statsPerPilot[entry.pilot].p3++;
              else if (pos === 3) statsPerPilot[entry.pilot].p4++;
              statsPerPilot[entry.pilot].pts += pts;
              statsPerPilot[entry.pilot].rep += rep;
              statsPerPilot[entry.pilot].entries.push({ week: wNum, ch: chIdx + 1, pos: pos + 1, time: entry.time, pts, rep });
            }
          });
        }
      });
    }
  });
}

console.log('\n=== TALLY ACROSS WEEKS 1, 2, 3, 4 ===');
console.log(JSON.stringify(statsPerPilot, null, 2));
