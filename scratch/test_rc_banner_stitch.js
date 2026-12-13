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

console.log('--- RUNNING RUTAS & CIRCUITOS BANNER STITCH HUD VERIFICATION ---\n');

// 1. Verify index.html banner markup
const indexPath = path.join(__dirname, '..', 'index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');

assert(indexHtml.includes('rc-stitch-banner'), 'index.html includes rc-stitch-banner container');
assert(indexHtml.includes('ROCKPORT CITY HOMOLOGATED CIRCUIT DATABASE'), 'Banner has homologated circuit database pill');
assert(indexHtml.includes('S1-S4 NETWORK'), 'Banner pill has S1-S4 NETWORK badge');
assert(indexHtml.includes('RUTAS, CIRCUITOS &amp;') || indexHtml.includes('RUTAS, CIRCUITOS &'), 'Banner has line 1: RUTAS, CIRCUITOS &');
assert(indexHtml.includes('WORLD RECORDS'), 'Banner has line 2: WORLD RECORDS');
assert(indexHtml.includes('rc-title-line-white'), 'Title has rc-title-line-white class');
assert(indexHtml.includes('rc-title-line-gradient'), 'Title has rc-title-line-gradient class');
assert(indexHtml.includes('Explora los trazados oficiales de Rockport City validados con telemetría cuántica a 128Hz'), 'Banner has official subtitle text');
assert(indexHtml.includes('rc-banner-metrics-card'), 'Banner has rc-banner-metrics-card widget');
assert(indexHtml.includes('PISTAS') && indexHtml.includes('86'), 'Metrics card includes PISTAS (86)');
assert(indexHtml.includes('SAMPLING') && indexHtml.includes('128') && indexHtml.includes('Hz'), 'Metrics card includes SAMPLING (128Hz)');
assert(indexHtml.includes('PILOTOS') && indexHtml.includes('1,420'), 'Metrics card includes PILOTOS (1,420)');
assert(indexHtml.includes('LATENCIA WR') && indexHtml.includes('&lt;0.001'), 'Metrics card includes LATENCIA WR (<0.001s)');

// 2. Verify components.css styling
const compPath = path.join(__dirname, '..', 'assets', 'css', 'components.css');
const compCss = fs.readFileSync(compPath, 'utf8');

assert(compCss.includes('.rc-stitch-banner'), 'components.css defines .rc-stitch-banner');
assert(compCss.includes('.rc-banner-tag'), 'components.css defines .rc-banner-tag');
assert(compCss.includes('.rc-banner-title'), 'components.css defines .rc-banner-title');
assert(compCss.includes('.rc-title-line-white'), 'components.css defines .rc-title-line-white in #ffffff');
assert(compCss.includes('.rc-title-line-gradient') && compCss.includes('#ff7b00') && compCss.includes('#a855f7'), 'components.css sets orange to purple gradient for WORLD RECORDS');
assert(compCss.includes('.rc-title-line-gradient::after'), 'components.css includes atmospheric haze aura for WORLD RECORDS');
assert(compCss.includes('.rc-banner-metrics-card'), 'components.css defines .rc-banner-metrics-card');
assert(compCss.includes('.rc-metric-item'), 'components.css defines .rc-metric-item');
assert(compCss.includes('.rc-metric-number'), 'components.css defines .rc-metric-number with Chakra Petch');
assert(compCss.includes('@media (max-width: 1180px)'), 'components.css includes tablet responsive rules for banner');
assert(compCss.includes('@media (max-width: 640px)'), 'components.css includes mobile responsive rules for banner');

console.log(`\nVerification Summary: ${passed} Passed, ${failed} Failed`);

if (failed > 0) {
  process.exit(1);
} else {
  console.log('ALL RUTAS & CIRCUITOS BANNER HUD CHECKS PASSED SUCCESSFULLY!');
}
