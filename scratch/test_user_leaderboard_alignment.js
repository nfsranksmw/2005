const fs = require('fs');
const path = require('path');

const projectRoot = 'e:/Juegos Pc Herramientas/Github Page/WEB Nfs Ranks V7.1';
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

console.log('--- RUNNING USER LEADERBOARD ALIGNMENT & TITLE DIRECTIVE VERIFICATION ---\n');

const componentsCss = fs.readFileSync(path.join(projectRoot, 'assets/css/components.css'), 'utf8');
const sidebarCss = fs.readFileSync(path.join(projectRoot, 'assets/css/sidebar-and-grid.css'), 'utf8');
const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');

// 1. Back button position and styling
assert(
  componentsCss.includes('.btn-back-to-tracks:not(#_)') &&
  componentsCss.includes('position: absolute !important;') &&
  componentsCss.includes('top: clamp(16px, 2.4vw, 24px) !important;') &&
  componentsCss.includes('right: clamp(16px, 2.4vw, 28px) !important;'),
  '.btn-back-to-tracks has absolute positioning at the top-right corner with clamp'
);

// 2. Back button removed from relative override list
const overrideComment = 'OVERRIDE FINAL: GLITCH NARANJA + PÚRPURA';
const idxStart = componentsCss.indexOf(overrideComment);
const idxRel = componentsCss.indexOf('position: relative !important;', idxStart);
const relativeBlock = componentsCss.substring(idxStart, idxRel);
assert(
  !relativeBlock.includes('.btn-back-to-tracks'),
  '.btn-back-to-tracks is NOT forced into position: relative'
);

// 3. Back button has cyber glitch orange + purple on hover
assert(
  componentsCss.includes('.btn-back-to-tracks:not(#_):hover') &&
  componentsCss.includes('animation: glitch-orange-purple') &&
  componentsCss.includes('#ff7b00') &&
  componentsCss.includes('#7c3aed'),
  '.btn-back-to-tracks preserves cyber glitch orange + purple hover effect'
);

// 4. Section banner content left-aligned and clamped to prevent WR card collision
assert(
  componentsCss.includes('.section-banner-content') &&
  componentsCss.includes('text-align: left !important;') &&
  componentsCss.includes('align-items: flex-start !important;') &&
  componentsCss.includes('max-width: min(850px, calc(100% - 340px)) !important;'),
  '.section-banner-content is left-aligned and restricted in width to avoid WR card collision'
);

// 5. Leaderboard title high-contrast white
assert(
  sidebarCss.includes('#lb-hero-route-title') &&
  sidebarCss.includes('-webkit-text-fill-color: #ffffff !important;') &&
  sidebarCss.includes('color: #ffffff !important;') &&
  sidebarCss.includes('text-align: left !important;'),
  'sidebar-and-grid.css sets #lb-hero-route-title to pure high-contrast white #ffffff and left-aligned'
);

assert(
  sidebarCss.includes('.lb-title-route-name') &&
  sidebarCss.includes('0 0 30px rgba(255, 255, 255, 0.75) !important;'),
  'sidebar-and-grid.css sets luminous white glow for route name'
);

assert(
  componentsCss.includes('#lb-hero-route-title') &&
  componentsCss.includes('text-align: left !important;') &&
  componentsCss.includes('-webkit-text-fill-color: #ffffff !important;'),
  'components.css reinforces left alignment and pure white text for leaderboard title'
);

// 6. Neon divider left-aligned
assert(
  componentsCss.includes('.uiverse-blog-neon-divider') &&
  componentsCss.includes('left: 0 !important;') &&
  componentsCss.includes('margin: 10px 0 0 0 !important;'),
  'neon divider is left-aligned below the route title'
);

// 7. Responsive handling
assert(
  componentsCss.includes('@media (max-width: 860px)') &&
  componentsCss.includes('max-width: 100% !important;'),
  'responsive layout handles stacked view on mobile'
);

console.log(`\nVerification Summary: ${passed} Passed, ${failed} Failed`);
if (failed > 0) process.exit(1);
