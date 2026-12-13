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

console.log('--- RUNNING UIVERSE COSMIC GLASS TRACK CARDS VERIFICATION ---\n');

// 1. Verify index.html head assets
const indexPath = path.join(__dirname, '..', 'index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');

assert(indexHtml.includes('family=Chakra+Petch'), 'index.html includes Chakra Petch font');
assert(indexHtml.includes('font-awesome/6.4.0/css/all.min.css'), 'index.html includes FontAwesome 6.4.0 CDN');
assert(indexHtml.includes('class="catalog-sidebar"') || indexHtml.includes('catalog-sidebar'), 'index.html preserves catalog-sidebar intact');

// 2. Verify app-cloner.js createRouteCardHTML
const clonerPath = path.join(__dirname, '..', 'assets', 'js', 'app-cloner.js');
const clonerJs = fs.readFileSync(clonerPath, 'utf8');

// Test the card generator function using simulated environment
const sandbox = {
  window: {},
  document: {
    addEventListener: () => {},
    querySelectorAll: () => [],
    getElementById: () => null
  },
  escapeHtml: (str) => String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'),
  sanitizeFirebaseKey: (str) => String(str).replace(/[.$#\[\]\/]/g, '_'),
  getStitchRouteMetadata: (route) => ({
    district: route.type === 'Circuito' ? 'Downtown Rockport' : route.type === 'Sprint' ? 'Rosewood' : 'Camden Beach',
    laps: route.type === 'Circuito' ? '3 Vueltas (7.8 km)' : route.type === 'Sprint' ? '1 Tramo (6.1 km)' : '400 Metros (Drag)'
  }),
  getRouteWRData: (route) => ({
    time: '01:20.750',
    driver: 'Lea4Speed0',
    car: 'Porsche Carrera GT'
  }),
  getCarImageForName: () => 'assets/img/carrera_gt.png'
};

// Extract createRouteCardHTML function body from app-cloner.js
const fnMatch = clonerJs.match(/function\s+createRouteCardHTML\s*\([\s\S]*?\n\s{2}\}/);
assert(Boolean(fnMatch), 'app-cloner.js contains createRouteCardHTML function definition');

if (fnMatch) {
  vm.createContext(sandbox);
  vm.runInContext(fnMatch[0], sandbox);

  // Test Circuito Route Card
  const circuitoRoute = { name: 'City Perimeter', type: 'Circuito', distance: '7.8 km' };
  const circuitoHtml = sandbox.createRouteCardHTML(circuitoRoute, 0);

  assert(circuitoHtml.includes('uiverse-cosmic-card'), 'Card has uiverse-cosmic-card class');
  assert(circuitoHtml.includes('glow-border-top'), 'Card includes glow-border-top element');
  assert(circuitoHtml.includes('NFSRANKS.ONLINE'), 'Card header contains NFSRANKS.ONLINE text');
  assert(circuitoHtml.includes('bg-cosmic-emerald animate-pulse'), 'Card header has pulsing green dot');
  assert(circuitoHtml.includes('stitch-badge-circuito'), 'Circuito card has stitch-badge-circuito');
  assert(circuitoHtml.includes('CIRCUITO'), 'Circuito card displays CIRCUITO badge text');
  assert(circuitoHtml.includes('City Perimeter'), 'Card includes track title City Perimeter');
  assert(circuitoHtml.includes('Downtown Rockport') && circuitoHtml.includes('3 Vueltas (7.8 km)'), 'Card includes district and laps subtitle');
  assert(circuitoHtml.includes('fa-location-dot') && circuitoHtml.includes('text-cosmic-cyan'), 'Card location icon is cyan location-dot');
  assert(circuitoHtml.includes('fa-crown') && circuitoHtml.includes('Lea4Speed0'), 'Stats matrix includes PILOTO WR with crown icon');
  assert(circuitoHtml.includes('01:20.750'), 'Stats matrix includes RÉCORD WR time');
  assert(circuitoHtml.includes('border-orange-500'), 'Time badge has neon orange border');
  assert(circuitoHtml.includes('Porsche Carrera GT'), 'Stats matrix includes VEHÍCULO with car name');
  assert(circuitoHtml.includes('RANK') && circuitoHtml.includes('#1 WR') && circuitoHtml.includes('fa-trophy'), 'Card footer contains RANK #1 WR with trophy icon');
  assert(circuitoHtml.includes('fa-chart-line'), 'Card footer includes telemetry chart button');
  assert(circuitoHtml.includes('stitch-leaderboard-btn') && circuitoHtml.includes('glitch-nfs-btn'), 'Card action button has stitch-leaderboard-btn and glitch-nfs-btn');
  assert(circuitoHtml.includes("abrirLeaderboard('City Perimeter')"), 'Card button triggers abrirLeaderboard');

  // Verify Realtime Firebase attributes
  const rKey = sandbox.sanitizeFirebaseKey(circuitoRoute.name);
  assert(circuitoHtml.includes(`data-wr-driver="${rKey}"`), 'Card contains data-wr-driver binding attribute');
  assert(circuitoHtml.includes(`data-wr-time="${rKey}"`), 'Card contains data-wr-time binding attribute');
  assert(circuitoHtml.includes(`data-wr-car="${rKey}"`), 'Card contains data-wr-car binding attribute');
  assert(circuitoHtml.includes(`data-wr-car-backdrop="${rKey}"`), 'Card contains data-wr-car-backdrop binding attribute');
  assert(circuitoHtml.includes(`data-open-route-lb="${circuitoRoute.name}"`), 'Card contains data-open-route-lb trigger attribute');

  // Test Sprint Route Card
  const sprintRoute = { name: 'Rosewood & Heritage', type: 'Sprint', distance: '5.2 km' };
  const sprintHtml = sandbox.createRouteCardHTML(sprintRoute, 1);
  assert(sprintHtml.includes('stitch-badge-sprint'), 'Sprint card has stitch-badge-sprint');
  assert(sprintHtml.includes('SPRINT'), 'Sprint card displays SPRINT badge text');

  // Test Drag Route Card
  const dragRoute = { name: 'Main Street Drag', type: 'Drag', distance: '0.4 km' };
  const dragHtml = sandbox.createRouteCardHTML(dragRoute, 2);
  assert(dragHtml.includes('stitch-badge-drag'), 'Drag card has stitch-badge-drag');
  assert(dragHtml.includes('DRAG'), 'Drag card displays DRAG badge text');
}

// 3. Verify components.css styling rules
const compPath = path.join(__dirname, '..', 'assets', 'css', 'components.css');
const compCss = fs.readFileSync(compPath, 'utf8');

assert(compCss.includes('.uiverse-cosmic-card'), 'components.css defines .uiverse-cosmic-card');
assert(compCss.includes('.glow-border-top'), 'components.css defines .glow-border-top');
assert(compCss.includes('.stitch-badge-circuito'), 'components.css defines .stitch-badge-circuito');
assert(compCss.includes('.stitch-badge-sprint'), 'components.css defines .stitch-badge-sprint');
assert(compCss.includes('.stitch-badge-drag'), 'components.css defines .stitch-badge-drag');
assert(compCss.includes('.stitch-leaderboard-btn'), 'components.css defines .stitch-leaderboard-btn');
assert(compCss.includes('#06b6d4'), 'components.css uses neon cyan #06b6d4');
assert(compCss.includes('#8b5cf6'), 'components.css uses brand violet #8b5cf6');
assert(compCss.includes('#f59e0b'), 'components.css uses brand amber #f59e0b');

// 4. Verify ticket-theme.css background transparency
const ticketPath = path.join(__dirname, '..', 'assets', 'css', 'ticket-theme.css');
const ticketCss = fs.readFileSync(ticketPath, 'utf8');

assert(!ticketCss.includes('#routes-catalog-grid,\n.elements-grid#routes-catalog-grid,\n.catalog-content-main {\n  background-color: var(--t-canvas-bg, #212121) !important;'), 'ticket-theme.css removed solid #212121 from #routes-catalog-grid');
assert(ticketCss.includes('#routes-catalog-grid') && ticketCss.includes('transparent !important'), 'ticket-theme.css sets transparent background for #routes-catalog-grid');

console.log(`\nVerification Summary: ${passed} Passed, ${failed} Failed`);

if (failed > 0) {
  process.exit(1);
} else {
  console.log('ALL UIVERSE COSMIC GLASS TRACK CARD CHECKS PASSED SUCCESSFULLY!');
}
