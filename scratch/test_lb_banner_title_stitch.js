const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
  }
}

console.log('--- RUNNING LEADERBOARD BANNER TITLE STITCH STYLE VERIFICATION ---\n');

// 1. Verify index.html leaderboard banner
const indexPath = path.join(__dirname, '..', 'index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');

assert(indexHtml.includes('id="lb-hero-route-title"'), 'index.html contains #lb-hero-route-title');
assert(indexHtml.includes('lb-title-line-white') && indexHtml.includes('LEADERBOARD'), 'Banner title contains LEADERBOARD in white element');
assert(indexHtml.includes('lb-title-modality') && indexHtml.includes('CIRCUITO'), 'Banner title contains CIRCUITO modality badge element');
assert(indexHtml.includes('lb-title-route-name') && indexHtml.includes('CITY PERIMETER'), 'Banner title contains CITY PERIMETER route name');
assert(indexHtml.includes('btn-back-to-tracks'), 'Preserves .btn-back-to-tracks button');
assert(indexHtml.includes('id="lb-hero-wr-card"'), 'Preserves #lb-hero-wr-card bottom-right WR card');

// 2. Verify app-cloner.js dynamic leaderboard title generation
const clonerPath = path.join(__dirname, '..', 'assets', 'js', 'app-cloner.js');
const clonerJs = fs.readFileSync(clonerPath, 'utf8');

assert(clonerJs.includes('lb-title-line-white') && clonerJs.includes('LEADERBOARD'), 'app-cloner.js outputs LEADERBOARD in white');
assert(clonerJs.includes('lb-title-modality'), 'app-cloner.js outputs .lb-title-modality element');
assert(clonerJs.includes('modalityWord = "CIRCUITO"') && clonerJs.includes('modalityWord = "SPRINT"') && clonerJs.includes('modalityWord = "DRAG"'), 'app-cloner.js maps modalities to CIRCUITO, SPRINT, DRAG');

// 3. Verify components.css styling rules
const compPath = path.join(__dirname, '..', 'assets', 'css', 'components.css');
const compCss = fs.readFileSync(compPath, 'utf8');

assert(compCss.includes('#lb-hero-route-title .lb-title-line-white') || compCss.includes('#lb-hero-route-title .lb-title-prefix'), 'components.css defines pure white for LEADERBOARD');
assert(compCss.includes('#lb-hero-route-title .lb-title-modality'), 'components.css defines #lb-hero-route-title .lb-title-modality');
assert(compCss.includes('linear-gradient(90deg, #ff7b00') && compCss.includes('#a855f7') && compCss.includes('#c084fc'), 'components.css sets orange to purple gradient for modality');
assert(compCss.includes('#lb-hero-route-title .lb-title-modality::after'), 'components.css includes atmospheric aura for modality');
assert(compCss.includes('#lb-hero-route-title .lb-title-route-name'), 'components.css defines high-contrast text for route name');

console.log(`\nVerification Summary: ${passed} Passed, ${failed} Failed`);

if (failed > 0) {
  process.exit(1);
} else {
  console.log('ALL LEADERBOARD BANNER TITLE CHECKS PASSED SUCCESSFULLY!');
}
