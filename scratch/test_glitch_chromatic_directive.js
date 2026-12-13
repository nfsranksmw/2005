const fs = require('fs');
const child_process = require('child_process');

function test() {
  console.log('=== Testing Glitch Button Chromatic Refactoring ===\n');
  let errors = 0;

  // 1. Check components.css
  const comp = fs.readFileSync('assets/css/components.css', 'utf8');
  if (comp.includes('#E94BE8') || comp.includes('#1df2f0') || comp.includes('#a855f7')) {
    console.error('FAIL: components.css contains prohibited purple/cyan colors');
    errors++;
  } else {
    console.log('PASS: components.css free of prohibited purple/cyan colors');
  }

  if (!comp.includes('@keyframes glitch-lightning')) {
    console.error('FAIL: components.css missing @keyframes glitch-lightning');
    errors++;
  } else {
    console.log('PASS: components.css has @keyframes glitch-lightning');
  }

  if (!comp.includes('@keyframes glitch_4011')) {
    console.error('FAIL: components.css missing @keyframes glitch_4011');
    errors++;
  } else {
    console.log('PASS: components.css has @keyframes glitch_4011');
  }

  if (!comp.includes('.filter-pill-btn.glitch-nfs-btn.is-active') || !comp.includes('box-shadow: 0 0 14px rgba(255, 255, 255, 0.3) !important;')) {
    console.error('FAIL: components.css filter pill active state not matched');
    errors++;
  } else {
    console.log('PASS: components.css filter pill active state verified');
  }

  if (!comp.includes('.filter-pill-btn.glitch-nfs-btn.is-active::after') || !comp.includes('display: none !important;')) {
    console.error('FAIL: components.css active pill ::after suppression missing');
    errors++;
  } else {
    console.log('PASS: components.css active pill ::after suppression verified');
  }

  // 2. Check sidebar-and-grid.css
  const side = fs.readFileSync('assets/css/sidebar-and-grid.css', 'utf8');
  if (!side.includes('.filter-pill-btn::before {\n  display: none !important;\n}')) {
    console.error('FAIL: sidebar-and-grid.css filter-pill-btn::before not set to display: none !important');
    errors++;
  } else {
    console.log('PASS: sidebar-and-grid.css filter-pill-btn::before is display: none !important');
  }

  if (!side.includes('.filter-pill-btn.is-active,') || !side.includes('border: 1px solid #ffffff !important;')) {
    console.error('FAIL: sidebar-and-grid.css filter-pill-btn.is-active border not #ffffff');
    errors++;
  } else {
    console.log('PASS: sidebar-and-grid.css filter-pill-btn.is-active border is #ffffff');
  }

  if (side.includes('#221f2d !important')) {
    console.error('FAIL: sidebar-and-grid.css still has purple active background #221f2d');
    errors++;
  } else {
    console.log('PASS: sidebar-and-grid.css free of #221f2d');
  }

  // 3. Check navbar-dropdowns.css
  const nav = fs.readFileSync('assets/css/navbar-dropdowns.css', 'utf8');
  if (nav.includes('text-shadow: -2px -2px 0px #ff7b00, 2px 2px 0px #a855f7;')) {
    console.error('FAIL: navbar-dropdowns.css still contains purple text shadow in hover');
    errors++;
  } else {
    console.log('PASS: navbar-dropdowns.css hover text-shadow free of purple');
  }

  if (!nav.includes('@keyframes glitch-lightning')) {
    console.error('FAIL: navbar-dropdowns.css missing @keyframes glitch-lightning');
    errors++;
  } else {
    console.log('PASS: navbar-dropdowns.css has @keyframes glitch-lightning');
  }

  // 4. Check JS syntax
  const jsFiles = [
    'assets/js/ui-interactions.js',
    'assets/js/app-cloner.js',
    'assets/js/community-controller.js',
    'assets/js/admin.js'
  ];
  for (const f of jsFiles) {
    try {
      child_process.execSync(`node -c "${f}"`);
      console.log(`PASS: ${f} syntax is valid`);
    } catch (e) {
      console.error(`FAIL: ${f} syntax error`);
      errors++;
    }
  }

  console.log(`\n=== Result: ${errors === 0 ? 'ALL CHECKS PASSED SUCCESSFULLY!' : errors + ' errors detected'} ===`);
  process.exit(errors === 0 ? 0 : 1);
}

test();
