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

console.log('--- RUNNING CHALLENGER Y TORNEOS BANNER STITCH HUD VERIFICATION ---\n');

// 1. Verify index.html markup
const indexPath = path.join(__dirname, '..', 'index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');

assert(indexHtml.includes('torneo-stitch-banner'), 'index.html includes torneo-stitch-banner class');
assert(indexHtml.includes('ROCKPORT CITY OFFICIAL TOURNAMENT &amp; CHALLENGES'), 'Banner has official championship pill text');
assert(indexHtml.includes('id="torneo-banner-subtag"'), 'Banner has dynamic subtag element #torneo-banner-subtag');
assert(indexHtml.includes('CHALLENGER &amp;') || indexHtml.includes('CHALLENGER &'), 'Banner title line 1 has CHALLENGER &');
assert(indexHtml.includes('TORNEO'), 'Banner title line 2 has TORNEO');
assert(indexHtml.includes('id="torneo-banner-desc"'), 'Banner has dynamic description element #torneo-banner-desc');
assert(indexHtml.includes('id="torneo-banner-metric-rep"'), 'Metrics card has REP pot metric element');
assert(indexHtml.includes('id="torneo-banner-metric-season"'), 'Metrics card has season metric element');
assert(indexHtml.includes('id="torneo-banner-metric-pilots"'), 'Metrics card has pilots count element');
assert(indexHtml.includes('128') && indexHtml.includes('Avidemux 60FPS'), 'Metrics card has 128Hz audit metric');

// 2. Verify app-cloner.js dynamic context engine
const appClonerPath = path.join(__dirname, '..', 'assets', 'js', 'app-cloner.js');
const appClonerJs = fs.readFileSync(appClonerPath, 'utf8');

assert(appClonerJs.includes('TORNEO_SUBPAGE_METADATA'), 'app-cloner.js defines TORNEO_SUBPAGE_METADATA');
assert(appClonerJs.includes('CHAMPION STANDINGS // BLACKLIST'), 'Metadata covers standings (Champion Standing)');
assert(appClonerJs.includes('SEMANA CHALLENGER // 4 TIERS'), 'Metadata covers seasons (Semana Challenger)');
assert(appClonerJs.includes('BLACKLIST RACING GROUPS // 4 GRUPOS'), 'Metadata covers groups (Blacklist Grupo y Rivales)');
assert(appClonerJs.includes('DRIVER DOSSIERS // WORKSTATION'), 'Metadata covers dossiers (Driver Dossier)');
assert(appClonerJs.includes('REGISTRO OFICIAL // 15 PLAZAS'), 'Metadata covers register (Torneo)');
assert(appClonerJs.includes('SPORTING CODE // REGLAMENTO OFICIAL'), 'Metadata covers rules (Torneo Rally Oficial Rules)');
assert(appClonerJs.includes('VIDEO GUÍA // HOMOLOGACIÓN'), 'Metadata covers tutorial (Tournament Tutorial)');
assert(appClonerJs.includes('CHALLONGE HISTORICAL ARCHIVE'), 'Metadata covers past-tournaments (Torneos Pasados)');
assert(appClonerJs.includes('bannerSubtagEl.textContent = bannerMeta.subtag'), 'switchTorneoTab updates subtag in real time');
assert(appClonerJs.includes('bannerDescEl.textContent = bannerMeta.desc'), 'switchTorneoTab updates description in real time');

// 3. Verify components.css styling
const compPath = path.join(__dirname, '..', 'assets', 'css', 'components.css');
const compCss = fs.readFileSync(compPath, 'utf8');

assert(compCss.includes('.section-video-banner.torneo-stitch-banner'), 'components.css styles .section-video-banner.torneo-stitch-banner');
assert(compCss.includes('rgba(168, 85, 247, 0.18)') && compCss.includes('rgba(255, 123, 0, 0.18)'), 'Banner has purple and orange cyber ambient shadows');
assert(compCss.includes('.torneo-stitch-banner .rc-banner-tag'), 'Tag pill has dedicated orange cyber border');
assert(compCss.includes('.torneo-stitch-banner .rc-banner-metrics-card'), 'Metrics card has dual glow shadow styling');

console.log(`\nVerification Summary: ${passed} Passed, ${failed} Failed`);

if (failed > 0) {
  process.exit(1);
} else {
  console.log('ALL CHALLENGER Y TORNEOS BANNER STITCH HUD CHECKS PASSED SUCCESSFULLY!');
}
