const { spawnSync } = require('child_process');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const brainDir = 'C:\\Users\\willi\\.gemini\\antigravity\\brain\\03736a13-f8dc-43c7-a9d1-a42a139fc7b1';
const cwd = 'e:\\Juegos Pc Herramientas\\Github Page\\WEB Nfs Ranks V7.1';

const tasks = [
  {
    html: path.join(cwd, 'scratch', 'preview_admin_standings.html'),
    out: path.join(brainDir, 'preview_admin_championship_standings.png'),
    size: '1400,1100'
  },
  {
    html: path.join(cwd, 'scratch', 'preview_web_standings.html'),
    out: path.join(brainDir, 'preview_web_championship_standings.png'),
    size: '1400,1200'
  },
  {
    html: path.join(cwd, 'scratch', 'preview_hof.html'),
    out: path.join(brainDir, 'preview_hof_p1_p2_p3.png'),
    size: '1400,1100'
  }
];

tasks.forEach(t => {
  const fileUrl = 'file:///' + t.html.replace(/\\/g, '/');
  console.log(`Capturing: ${fileUrl} -> ${t.out}`);
  const res = spawnSync(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--virtual-time-budget=2000',
    `--screenshot=${t.out}`,
    `--window-size=${t.size}`,
    fileUrl
  ], { stdio: 'inherit' });
  console.log('Result status:', res.status);
});
