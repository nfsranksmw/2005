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

console.log('--- RUNNING LEADERBOARD BANNER DIRECTIVE VERIFICATION ---\n');

// 1. Verify index.html
const indexHtmlPath = path.join(projectRoot, 'index.html');
const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

assert(
  indexHtml.includes('leaderboard-banner-wrapper'),
  'index.html contains .leaderboard-banner-wrapper class on banner'
);

assert(
  indexHtml.includes('btn-back-to-tracks glitch-nfs-btn') &&
  indexHtml.includes('data-text="‹ Volver a Rutas y Circuitos"'),
  'index.html has .btn-back-to-tracks with .glitch-nfs-btn and exact data-text inside banner'
);

// Check that the old empty bar above banner is gone
assert(
  !indexHtml.includes('<div class="route-leaderboard-top-nav">') &&
  !indexHtml.includes('<div class="secondary-nav-bar">'),
  'index.html does not have orphan top navigation bar above banner'
);

// Check lb-quick-route-switcher is preserved in setup-filters-row
assert(
  indexHtml.includes('id="lb-quick-route-switcher"'),
  'index.html preserves #lb-quick-route-switcher in controls'
);

// Check banner elements order: video, vignette, back button, title content, WR card
const bannerSnippet = indexHtml.substring(indexHtml.indexOf('leaderboard-banner-wrapper'), indexHtml.indexOf('routes-active-leaderboard-panel'));
assert(
  bannerSnippet.includes('banner-video-bg') &&
  bannerSnippet.includes('banner-vignette-overlay') &&
  bannerSnippet.includes('btn-back-to-tracks') &&
  bannerSnippet.includes('lb-hero-wr-card'),
  'Banner contains video, vignette, back button, and WR card within same container'
);

// 2. Verify app-cloner.js
const appClonerPath = path.join(projectRoot, 'assets/js/app-cloner.js');
const appClonerJs = fs.readFileSync(appClonerPath, 'utf8');

assert(
  appClonerJs.includes('filter-pill-btn glitch-nfs-btn glitch-pill-btn') &&
  appClonerJs.includes('data-text="${escapeHtml(t.label)}"'),
  'app-cloner.js injects glitch-nfs-btn and data-text for modality tabs'
);

assert(
  appClonerJs.includes('stock_series') &&
  appClonerJs.includes('Stock / De Serie'),
  'app-cloner.js includes Stock / De Serie category'
);

// 3. Verify components.css
const componentsCssPath = path.join(projectRoot, 'assets/css/components.css');
const componentsCss = fs.readFileSync(componentsCssPath, 'utf8');

assert(
  componentsCss.includes('.leaderboard-banner-wrapper') &&
  componentsCss.includes('.leaderboard-banner-wrapper .btn-back-to-tracks'),
  'components.css defines rules for .leaderboard-banner-wrapper and .btn-back-to-tracks'
);

assert(
  componentsCss.includes('filter: contrast(1.18) brightness(1.08) saturate(1.12)') &&
  componentsCss.includes('opacity: 0.85'),
  'components.css sets video clarity filters and opacity'
);

assert(
  componentsCss.includes('.lb-video-banner .section-banner-content') &&
  componentsCss.includes('background: transparent'),
  'components.css removes duplicate dark background from section-banner-content'
);

assert(
  componentsCss.includes('#view-leaderboard .secondary-view-wrap') &&
  componentsCss.includes('padding-top: calc(var(--navbar-height, 60px) + 16px)'),
  'components.css raises leaderboard view by reducing top whitespace'
);

assert(
  componentsCss.includes('.setup-filters-row .filter-pill-btn.glitch-nfs-btn.is-active') &&
  componentsCss.includes('background: #ff7b00'),
  'components.css highlights active tab in orange #ff7b00 without glitch overlay distortion'
);

console.log(`\nVerification Summary: ${passed} Passed, ${failed} Failed`);
if (failed > 0) process.exit(1);
