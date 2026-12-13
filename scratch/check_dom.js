const { spawnSync } = require('child_process');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function checkUrl(url, tbodyId) {
  console.log(`\n=== Checking ${url} (tbody: ${tbodyId}) ===`);
  const res = spawnSync(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--virtual-time-budget=2500',
    '--dump-dom',
    url
  ], { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

  const html = res.stdout;
  const regex = new RegExp(`<tbody id="${tbodyId}">([\\s\\S]*?)<\\/tbody>`);
  const match = html.match(regex);
  if (!match) {
    console.log('Tbody not found!');
    return;
  }
  const rows = match[1].split('</tr>').filter(r => r.includes('<tr'));
  console.log(`Total rows rendered: ${rows.length}`);
  rows.forEach((r, idx) => {
    // Extract text contents
    const textOnly = r.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    console.log(` Row ${idx + 1}: ${textOnly}`);
  });
}

checkUrl('file:///e:/Juegos Pc Herramientas/Github Page/WEB Nfs Ranks V7.1/scratch/preview_web_standings.html', 'torneo-standings-tbody');
checkUrl('file:///e:/Juegos Pc Herramientas/Github Page/WEB Nfs Ranks V7.1/scratch/preview_admin_standings.html', 'tbody-championship-standings-admin');
checkUrl('file:///e:/Juegos Pc Herramientas/Github Page/WEB Nfs Ranks V7.1/scratch/preview_hof.html', 'hof-main-tbody');
