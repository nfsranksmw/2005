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

console.log('--- RUNNING TORNEO SUBPAGE TOOLBAR REMOVAL VERIFICATION ---\n');

const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');

// 1. Verify view-blog section exists
assert(indexHtml.includes('id="view-blog"'), 'view-blog section exists');

// 2. Verify banner exists in view-blog
assert(
  indexHtml.includes('class="section-video-banner torneo-video-banner"'),
  'Banner Challenger y Torneos exists'
);

// 3. Verify catalog-toolbar is removed from view-blog
const blogSection = indexHtml.substring(
  indexHtml.indexOf('id="view-blog"'),
  indexHtml.indexOf('</section>', indexHtml.indexOf('id="view-blog"'))
);

assert(
  !blogSection.includes('id="torneo-quick-subpage-switcher"'),
  'Quick subpage switcher is removed from view-blog'
);

assert(
  !blogSection.includes('id="torneo-active-subpage-title"'),
  'Torneo active subpage title is removed from view-blog'
);

assert(
  !blogSection.includes('class="catalog-toolbar"'),
  'catalog-toolbar is completely removed from view-blog under the banner'
);

// 4. Verify all 8 panels are intact
const panels = [
  'torneo-panel-standings',
  'torneo-panel-seasons',
  'torneo-panel-groups',
  'torneo-panel-dossiers',
  'torneo-panel-register',
  'torneo-panel-rules',
  'torneo-panel-tutorial',
  'torneo-panel-past-tournaments'
];

panels.forEach(p => {
  assert(blogSection.includes(`id="${p}"`), `Panel ${p} is intact in view-blog`);
});

// 5. Verify catalog-sidebar in view-blog is intact
assert(
  blogSection.includes('class="catalog-sidebar"'),
  'Catalog sidebar is intact in view-blog'
);

console.log(`\nVerification Summary: ${passed} Passed, ${failed} Failed`);
if (failed > 0) process.exit(1);
