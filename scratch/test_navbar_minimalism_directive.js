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

console.log('--- RUNNING NAVBAR SUBMENU MINIMALISM VERIFICATION ---\n');

const indexHtmlPath = path.join(projectRoot, 'index.html');
const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// 1. Check all 4 dropdowns in index.html
const navSection = indexHtml.substring(indexHtml.indexOf('<nav class="navbar-nav"'), indexHtml.indexOf('</nav>'));

// Check for absence of counters and badges inside nav dropdowns
const forbiddenTokens = [
  'mega-item-count',
  'mega-menu-footer',
  'Sector 1',
  'Sector 2',
  'Sector 3',
  'Sector 4',
  'Connected to <code>Firebase Realtime Database</code>',
  'Ver las 86 Pistas',
  'Ver Tabla General',
  'Ver Salón de la Fama',
  'Unirse al Servidor Discord'
];

forbiddenTokens.forEach((token) => {
  assert(
    !navSection.includes(token),
    `Nav dropdowns do NOT contain pruned text/element: "${token}"`
  );
});

// Check for presence of clean submenu items and labels
assert(
  navSection.includes('submenu-item') &&
  navSection.includes('submenu-icon') &&
  navSection.includes('submenu-label'),
  'Nav dropdowns use clean .submenu-item, .submenu-icon, and .submenu-label structure'
);

// Check that each of the 4 dropdown menus has .nav-dropdown-menu and .submenu-grid
const elementsCount = (navSection.match(/nav-dropdown-menu/g) || []).length;
assert(elementsCount >= 4, `All 4 main dropdowns have .nav-dropdown-menu class (found ${elementsCount})`);

// Check that options exist with proper data attributes
assert(
  navSection.includes('data-routes-cat="all"') &&
  navSection.includes('data-routes-cat="Circuito"') &&
  navSection.includes('data-routes-cat="Sprint"') &&
  navSection.includes('data-routes-cat="Drag"'),
  'Routes & Circuits preserves data-routes-cat filters'
);

assert(
  navSection.includes('data-routes-district="Downtown Rockport"') &&
  navSection.includes('data-routes-district="Camden Beach"') &&
  navSection.includes('data-routes-district="Rosewood"') &&
  navSection.includes('data-routes-district="Rockport Turnpike"'),
  'Routes & Circuits preserves data-routes-district filters'
);

assert(
  navSection.includes('data-torneo-nav="seasons"') &&
  navSection.includes('data-torneo-nav="groups"') &&
  navSection.includes('data-torneo-nav="standings"') &&
  navSection.includes('data-torneo-nav="dossiers"') &&
  navSection.includes('data-torneo-nav="register"') &&
  navSection.includes('data-torneo-nav="tutorial"') &&
  navSection.includes('data-torneo-nav="past-tournaments"') &&
  navSection.includes('data-torneo-nav="rules"'),
  'Challenges & Tournament preserves data-torneo-nav handlers'
);

// 2. Check navbar-dropdowns.css
const navCssPath = path.join(projectRoot, 'assets/css/navbar-dropdowns.css');
const navCss = fs.readFileSync(navCssPath, 'utf8');

assert(
  navCss.includes('background-color: #0a0a0c !important') &&
  navCss.includes('border: 1px solid rgba(255, 123, 0, 0.18) !important'),
  'navbar-dropdowns.css sets matte black #0a0a0c and subtle 0.18 border'
);

assert(
  navCss.includes('max-width: 390px') &&
  !navCss.includes('width: 550px;'),
  'navbar-dropdowns.css sets compact max-width: 390px and pruned 550px'
);

assert(
  navCss.includes('.submenu-item:hover') &&
  navCss.includes('border-color: rgba(255, 123, 0, 0.55) !important') &&
  navCss.includes('box-shadow: 0 0 10px rgba(255, 123, 0, 0.2) !important'),
  'navbar-dropdowns.css applies subtle orange border (0.55) and soft glow (0.2) on hover/active'
);

// 3. Check community.css
const commCssPath = path.join(projectRoot, 'assets/css/community.css');
const commCss = fs.readFileSync(commCssPath, 'utf8');

assert(
  !commCss.includes('min-width: 540px;') &&
  commCss.includes('max-width: 390px;'),
  'community.css sets compact max-width: 390px and removes 540px width'
);

// 4. Check components.css
const compCssPath = path.join(projectRoot, 'assets/css/components.css');
const compCss = fs.readFileSync(compCssPath, 'utf8');

assert(
  compCss.includes('.nav-dropdown-menu') &&
  compCss.includes('background-color: #0a0a0c !important') &&
  compCss.includes('border-color: rgba(255, 123, 0, 0.55) !important'),
  'components.css harmonizes .nav-dropdown-menu with matte black and subtle hover'
);

console.log(`\nVerification Summary: ${passed} Passed, ${failed} Failed`);
if (failed > 0) process.exit(1);
