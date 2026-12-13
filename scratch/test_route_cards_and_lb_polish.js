const fs = require('fs');
const path = require('path');
const vm = require('vm');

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

console.log('=== TEST SUITE: ROUTE CARDS ALIGNMENT & LEADERBOARD POLISH ===\n');

// 1. Verify index.html Table Header
const indexPath = path.join(__dirname, '..', 'index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');

assert(!indexHtml.includes('Points / Tiempo'), 'index.html no longer contains "Points / Tiempo"');
assert(indexHtml.includes('<th style="text-align: right;">Tiempo</th>'), 'index.html table header now says "Tiempo"');

// 2. Verify assets/js/app-cloner.js Card Subtitle and Elements
const clonerPath = path.join(__dirname, '..', 'assets', 'js', 'app-cloner.js');
const clonerJs = fs.readFileSync(clonerPath, 'utf8');

assert(clonerJs.includes('justify-between'), 'createRouteCardHTML subtitle includes justify-between');
assert(clonerJs.includes('meta.district') && clonerJs.includes('distanciaPista'), 'createRouteCardHTML subtitle separates district and distance');
assert(clonerJs.includes('RANK') && clonerJs.includes('#1 WR'), 'createRouteCardHTML has RANK #1 WR badge');

// 3. Verify Leaderboard Row Rendering (No Points, No Subtitle, Enlarged Pilot & Time)
assert(!clonerJs.includes('stitch-pts-pill'), 'app-cloner.js completely removes stitch-pts-pill from leaderboard table');
assert(!clonerJs.includes('class="lb-user-sub"'), 'app-cloner.js completely removes lb-user-sub from leaderboard table');

// 4. Verify CSS Rules in components.css
const compPath = path.join(__dirname, '..', 'assets', 'css', 'components.css');
const compCss = fs.readFileSync(compPath, 'utf8');

assert(compCss.includes('grid-template-columns: repeat(4, minmax(0, 1fr)) !important;'), 'components.css sets 4-column layout for #routes-catalog-grid on desktop');
assert(compCss.includes('.lb-clean-table .lb-user-name'), 'components.css defines .lb-clean-table .lb-user-name');
assert(compCss.includes('font-size: 16px !important;'), 'components.css enlarges lb-user-name to 16px font-size');
assert(compCss.includes('font-size: 16.5px !important;'), 'components.css enlarges lb-time-val to 16.5px font-size');

// 5. Test Card HTML Generation via Mock VM
const mockRoute = {
  name: 'City Perimeter',
  type: 'Circuito',
  laps: 3,
  length: '7.8 km',
  district: 'Downtown'
};

const mockRoutesData = [mockRoute];

// Extract createRouteCardHTML function from app-cloner.js
const sandbox = {
  escapeHtml: (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'),
  getStitchRouteMetadata: () => ({ district: 'Downtown Rockport', laps: '3 Vueltas (7.8 km)', trackDistance: '7.8 km', isReversed: false }),
  getRouteWRData: () => ({ driver: 'Lea4Speed0', time: '01:20.750', car: 'Porsche Carrera GT' }),
  allCars: [{ name: 'Porsche Carrera GT', image: 'assets/images/cars/carrera_gt.png' }],
  window: {},
  document: { getElementById: () => null }
};

const fnMatch = clonerJs.match(/function createRouteCardHTML\(route,\s*(?:idx|index)\) \{[\s\S]*?\n  \}/);
assert(fnMatch !== null, 'createRouteCardHTML function found in app-cloner.js');

if (fnMatch) {
  sandbox.sanitizeFirebaseKey = (k) => String(k || '').replace(/[\.\#\$\/\[\]]/g, '_');
  sandbox.getCarImageForName = () => 'assets/images/cars/carrera_gt.png';
  vm.createContext(sandbox);
  vm.runInContext(fnMatch[0], sandbox);
  const cardHtml = sandbox.createRouteCardHTML(mockRoute, 0);

  assert(cardHtml.includes('justify-between'), 'Generated card HTML contains justify-between for subtitle');
  assert(cardHtml.includes('Downtown Rockport'), 'Generated card HTML contains district on left');
  assert(cardHtml.includes('3 Vueltas (7.8 km)'), 'Generated card HTML contains laps & distance on right');
  assert(cardHtml.includes('RANK') && cardHtml.includes('#1 WR'), 'Generated card HTML contains RANK #1 WR');
  assert(cardHtml.includes('Lea4Speed0'), 'Generated card HTML contains driver name');
  assert(cardHtml.includes('01:20.750'), 'Generated card HTML contains record time');
}

console.log(`\n==================================================`);
console.log(`Summary: ${passed} Passed, ${failed} Failed`);
console.log(`==================================================`);

if (failed > 0) {
  process.exit(1);
} else {
  console.log('ALL VERIFICATIONS PASSED SUCCESSFULLY!');
}
