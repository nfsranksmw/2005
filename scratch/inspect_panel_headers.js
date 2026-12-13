const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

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

panels.forEach(id => {
  const start = html.indexOf(`id="${id}"`);
  if (start !== -1) {
    console.log(`\n=================== PANEL: ${id} ===================`);
    const snippet = html.substring(start, start + 600);
    console.log(snippet);
  }
});
