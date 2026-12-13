const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('--- RUNNING BLACKLIST & COMISARÍA SYNC VERIFICATION ---');

// 1. Verify admin.html
const adminHtmlPath = path.resolve('admin.html');
assert(fs.existsSync(adminHtmlPath), 'admin.html must exist');
const adminStats = fs.statSync(adminHtmlPath);
assert(adminStats.size > 50000, 'admin.html size must be valid');
console.log('✓ 1. admin.html verified (size: ' + adminStats.size + ' bytes)');

// 2. Load blacklist-data.js
const b = require('../assets/js/blacklist-data.js');
assert(Array.isArray(b.DEFAULT_BLACKLIST_DRIVERS), 'DEFAULT_BLACKLIST_DRIVERS must be an array');
assert.strictEqual(b.DEFAULT_BLACKLIST_DRIVERS.length, 15, 'Must have 15 official drivers');
console.log('✓ 2. DEFAULT_BLACKLIST_DRIVERS verified (15 drivers)');

// 3. Check each week 1 to 4 has exactly 4 groups (Alfa, Beta, Gama, Delta)
const weeksToCheck = ['1', '2', '3', '4', '5', 'championship'];
weeksToCheck.forEach(wKey => {
  const wd = b.CHAMPIONSHIP_WEEKS_DATA[wKey];
  assert(wd, `Week ${wKey} must exist`);
  assert(Array.isArray(wd.groups), `Week ${wKey} groups must be an array`);
  assert.strictEqual(wd.groups.length, 4, `Week ${wKey} must have exactly 4 groups`);
  
  const groupNames = wd.groups.map(g => g.name);
  assert(groupNames[0].toLowerCase().includes('alfa'), `Group 0 in week ${wKey} must be Alfa`);
  assert(groupNames[1].toLowerCase().includes('beta'), `Group 1 in week ${wKey} must be Beta`);
  assert(groupNames[2].toLowerCase().includes('gama'), `Group 2 in week ${wKey} must be Gama`);
  assert(groupNames[3].toLowerCase().includes('delta'), `Group 3 in week ${wKey} must be Delta`);

  // In weeks 1 to 4, check all 15 drivers are assigned without duplicates
  if (parseInt(wKey, 10) <= 4) {
    const allPilots = [];
    wd.groups.forEach(g => {
      assert(Array.isArray(g.pilots), `Group ${g.name} pilots must be an array`);
      assert(g.pilots.length >= 3, `Group ${g.name} must have at least 3 pilots`);
      allPilots.push(...g.pilots);
    });
    assert.strictEqual(allPilots.length, 15, `Week ${wKey} total pilots across 4 groups must be 15`);
    const sorted = [...allPilots].sort((a,b) => a - b);
    for (let i = 1; i <= 15; i++) {
      assert.strictEqual(sorted[i - 1], i, `Week ${wKey} must contain driver rank ${i}`);
    }
  }

  // Check 8 challenges per week and Delta winners
  if (Array.isArray(wd.challenges)) {
    assert.strictEqual(wd.challenges.length, 8, `Week ${wKey} must have 8 challenges`);
    wd.challenges.forEach((ch, chIdx) => {
      assert(ch.groupsWinners, `Week ${wKey} ch ${chIdx+1} must have groupsWinners`);
      assert(ch.groupsWinners['3'], `Week ${wKey} ch ${chIdx+1} must have groupsWinners['3'] (Delta)`);
      assert(Array.isArray(ch.groupsWinners['3']), `Delta winners must be array`);
      assert(ch.groupsWinners['3'].length >= 2, `Delta winners must have at least 2 entries`);
    });
  }
  console.log(`✓ Week ${wKey} verified with 4 groups (Alfa, Beta, Gama, Delta) and all challenges!`);
});

// 4. Verify admin.js getDefaultChampionshipGroups
const adminJs = fs.readFileSync('assets/js/admin.js', 'utf8');
assert(adminJs.includes('Grupo Delta (Duelo Callejero)'), 'admin.js must include Grupo Delta in defaultRotations');
assert(adminJs.includes('Grupo Delta (Competición & Desafío)'), 'admin.js must include Grupo Delta Week 2');
assert(adminJs.includes('Grupo Delta (Furia de Asfalto)'), 'admin.js must include Grupo Delta Week 3');
assert(adminJs.includes('Grupo Delta (Consolación & Respeto)'), 'admin.js must include Grupo Delta Week 4');
assert(adminJs.includes('numGroups === 4'), 'admin.js must handle numGroups === 4 in generateChampionshipRotations');
console.log('✓ 4. admin.js verified with 4 groups rotation and normalization logic!');

// 5. Verify app-cloner.js
const appClonerJs = fs.readFileSync('assets/js/app-cloner.js', 'utf8');
assert(appClonerJs.includes('weekData.groups.length < 4'), 'app-cloner.js must preserve 4 groups on remote normalize');
console.log('✓ 5. app-cloner.js verified with 4-group protection!');

console.log('====================================================');
console.log('ALL TESTS PASSED! DATA AND COMISARÍA FULLY SYNCHRONIZED!');
console.log('====================================================');
