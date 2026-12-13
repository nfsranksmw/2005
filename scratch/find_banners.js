const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const terms = [
  'semana de desafíos',
  'desafíos',
  'champ standings',
  'standings',
  'torneo',
  'pasados torneos',
  'blast lig',
  'blacklist',
  'grupos y rivales',
  'rivales',
  'driver dossier',
  'dossier',
  'tutorial torneo',
  'tutorial',
  'official rules',
  'rules'
];

// Let's search for banners across the entire file
const bannerRegex = /class="[^"]*(?:banner|hero)[^"]*"/gi;
let match;
const matches = [];
while ((match = bannerRegex.exec(html)) !== null) {
  const line = html.substring(0, match.index).split('\n').length;
  matches.push({ line, match: match[0], snippet: html.substring(match.index, match.index + 200) });
}

console.log('Total banner/hero matches:', matches.length);
matches.forEach(m => {
  console.log(`L${m.line}: ${m.snippet.replace(/\n/g, ' ')}\n`);
});
