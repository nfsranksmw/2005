const fs = require('fs');
const path = require('path');
const b = require('../assets/js/blacklist-data.js');

const drivers = b.DEFAULT_BLACKLIST_DRIVERS;
const champWeeks = b.CHAMPIONSHIP_WEEKS_DATA;

function makeWinnerEntry(pilotRank, pos, customTime) {
  const d = drivers.find(x => x.rank === pilotRank);
  const bonus = pos === 1 ? 100 : pos === 2 ? 50 : 20;
  const rep = pos === 1 ? 400000 : pos === 2 ? 250000 : 120000;
  const badge = pos === 1 ? '🥇 +100 PTS' : pos === 2 ? '🥈 +50 PTS' : '🥉 +20 PTS';
  return {
    rank: pilotRank,
    pilot: d ? d.name : ('Piloto #' + pilotRank),
    car: d ? d.ride : 'Vehículo Oficial',
    time: customTime || '--:--.---',
    bonus: bonus,
    badge: badge,
    repMoney: rep,
    repBadge: '💰 $' + rep.toLocaleString('es-ES') + ' REP'
  };
}

// WEEK 1: 4 Groups covering all 15 drivers
champWeeks['1'].groups = [
  { name: 'Grupo Alfa (Líderes)', pilots: [1, 10, 3, 2], tag: '🔥 TIER SUPREME' },
  { name: 'Grupo Beta (Aspirantes)', pilots: [4, 5, 6, 11], tag: '⚡ TIER HIGH' },
  { name: 'Grupo Gama (Fuerza & Potencia)', pilots: [7, 8, 9, 12], tag: '⚔️ TIER MID-HIGH' },
  { name: 'Grupo Delta (Duelo Callejero)', pilots: [13, 14, 15], tag: '🎯 TIER STREET' }
];

const deltaW1Winners = [
  makeWinnerEntry(13, 1),
  makeWinnerEntry(14, 2),
  makeWinnerEntry(15, 3)
];

champWeeks['1'].challenges.forEach((ch) => {
  if (!ch.groupsWinners) ch.groupsWinners = {};
  ch.groupsWinners['3'] = JSON.parse(JSON.stringify(deltaW1Winners));
  ch.groupsWinners['Grupo Delta (Duelo Callejero)'] = JSON.parse(JSON.stringify(deltaW1Winners));
  if (Array.isArray(ch.groupsResults)) {
    ch.groupsResults[3] = JSON.parse(JSON.stringify(deltaW1Winners));
  } else if (typeof ch.groupsResults === 'object' && ch.groupsResults !== null) {
    ch.groupsResults['3'] = JSON.parse(JSON.stringify(deltaW1Winners));
    ch.groupsResults['Grupo Delta (Duelo Callejero)'] = JSON.parse(JSON.stringify(deltaW1Winners));
  }
});

// WEEK 2: 4 Groups covering all 15 drivers
champWeeks['2'].groups = [
  { name: 'Grupo Alfa (Velocidad Pura)', pilots: [1, 5, 8, 14], tag: '🔥 TIER SUPREME' },
  { name: 'Grupo Beta (Duelo Callejero)', pilots: [10, 6, 9, 13], tag: '⚡ TIER HIGH' },
  { name: 'Grupo Gama (Fuerza & Asfalto)', pilots: [3, 4, 7, 12], tag: '⚔️ TIER MID-HIGH' },
  { name: 'Grupo Delta (Competición & Desafío)', pilots: [2, 11, 15], tag: '🎯 TIER STREET' }
];

// WEEK 3: 4 Groups covering all 15 drivers
champWeeks['3'].groups = [
  { name: 'Grupo Alfa (Cruce de Titanes)', pilots: [3, 6, 8, 5], tag: '🔥 TIER SUPREME' },
  { name: 'Grupo Beta (Duelo de Élite)', pilots: [1, 4, 14, 11], tag: '⚡ TIER HIGH' },
  { name: 'Grupo Gama (Guerra de Caballos)', pilots: [10, 7, 15, 12], tag: '⚔️ TIER MID-HIGH' },
  { name: 'Grupo Delta (Furia de Asfalto)', pilots: [2, 9, 13], tag: '🎯 TIER STREET' }
];

const deltaW3Winners = [
  makeWinnerEntry(2, 1),
  makeWinnerEntry(9, 2),
  makeWinnerEntry(13, 3)
];

champWeeks['3'].challenges.forEach((ch) => {
  if (!ch.groupsWinners) ch.groupsWinners = {};
  ch.groupsWinners['3'] = JSON.parse(JSON.stringify(deltaW3Winners));
  ch.groupsWinners['Grupo Delta (Furia de Asfalto)'] = JSON.parse(JSON.stringify(deltaW3Winners));
  if (!ch.groupsResults) ch.groupsResults = {};
  ch.groupsResults['3'] = JSON.parse(JSON.stringify(deltaW3Winners));
  ch.groupsResults['Grupo Delta (Furia de Asfalto)'] = JSON.parse(JSON.stringify(deltaW3Winners));
});

// WEEK 4: 4 Groups covering all 15 drivers
champWeeks['4'].groups = [
  { name: 'Grupo Alfa (Gran Final • Corona)', pilots: [1, 3, 4, 5], tag: '👑 CHAMPIONSHIP' },
  { name: 'Grupo Beta (Duelo por el Podio)', pilots: [6, 7, 8, 10], tag: '🥈 PODIUM RACE' },
  { name: 'Grupo Gama (Batalla de Honor)', pilots: [2, 9, 11, 12], tag: '⚔️ TOP HONORS' },
  { name: 'Grupo Delta (Consolación & Respeto)', pilots: [13, 14, 15], tag: '🎯 CONSOLACIÓN' }
];

const deltaW4Winners = [
  makeWinnerEntry(13, 1),
  makeWinnerEntry(14, 2),
  makeWinnerEntry(15, 3)
];

champWeeks['4'].challenges.forEach((ch) => {
  if (!ch.groupsWinners) ch.groupsWinners = {};
  ch.groupsWinners['3'] = JSON.parse(JSON.stringify(deltaW4Winners));
  ch.groupsWinners['Grupo Delta (Consolación & Respeto)'] = JSON.parse(JSON.stringify(deltaW4Winners));
  if (!ch.groupsResults) ch.groupsResults = {};
  ch.groupsResults['3'] = JSON.parse(JSON.stringify(deltaW4Winners));
  ch.groupsResults['Grupo Delta (Consolación & Respeto)'] = JSON.parse(JSON.stringify(deltaW4Winners));
});

// WEEK 5 & CHAMPIONSHIP: 4 Groups
['5', 'championship'].forEach(wKey => {
  if (!champWeeks[wKey]) return;
  champWeeks[wKey].groups = [
    { name: 'Grupo Alfa (Gran Final • Corona Blacklist #1)', pilots: [1, 5, 3, 4], tag: '👑 GRAN FINAL #1' },
    { name: 'Grupo Beta (Duelo de Honor • Podio Mundial)', pilots: [6, 7, 8, 10], tag: '🥈 DUELO PODIO' },
    { name: 'Grupo Gama (Copa Desafío • Maestros de Rockport)', pilots: [2, 9, 11, 12], tag: '⚔️ COPA DESAFÍO' },
    { name: 'Grupo Delta (Duelo Leyendas • Asfalto Clandestino)', pilots: [13, 14, 15], tag: '🎯 LEYENDAS' }
  ];
  if (Array.isArray(champWeeks[wKey].challenges)) {
    champWeeks[wKey].challenges.forEach(ch => {
      if (!ch.groupsWinners) ch.groupsWinners = {};
      ch.groupsWinners['3'] = JSON.parse(JSON.stringify(deltaW4Winners));
      ch.groupsWinners['Grupo Delta (Duelo Leyendas • Asfalto Clandestino)'] = JSON.parse(JSON.stringify(deltaW4Winners));
      if (!ch.groupsResults) ch.groupsResults = {};
      ch.groupsResults['3'] = JSON.parse(JSON.stringify(deltaW4Winners));
      ch.groupsResults['Grupo Delta (Duelo Leyendas • Asfalto Clandestino)'] = JSON.parse(JSON.stringify(deltaW4Winners));
    });
  }
});

const headerComment = `/**
 * NFS: Most Wanted (2005) - World Records (NFSRANKSMW)
 * Base de Datos Oficial: Campeonato Blacklist 2026
 * 4 Semanas de Competición + Championship Week • 8 Desafíos por Semana • Grupos Alfa, Beta, Gama y Delta
 * Calendario Oficial: 03 de Octubre al 07 de Noviembre de 2026
 * 
 * Sistema de Puntuación:
 * - 1er Mejor Tiempo: +100 PTS adicionales
 * - 2do Mejor Tiempo: +50 PTS adicionales
 * - 3er Mejor Tiempo: +20 PTS adicionales
 * - Podios: P1 = 25 PTS, P2 = 18 PTS, P3 = 15 PTS, P4 = 12 PTS
 * - Reputación ($ REP): Bonificaciones en efectivo por victoria y récord
 */\n\n`;

const targetFile = path.resolve(__dirname, '../assets/js/blacklist-data.js');

const newContent = headerComment +
  'const DEFAULT_BLACKLIST_DRIVERS = ' + JSON.stringify(drivers, null, 4) + ';\n\n' +
  'const CHAMPIONSHIP_WEEKS_DATA = ' + JSON.stringify(champWeeks, null, 4) + ';\n\n' +
  'if (typeof window !== "undefined") {\n' +
  '    window.DEFAULT_BLACKLIST_DRIVERS = DEFAULT_BLACKLIST_DRIVERS;\n' +
  '    window.CHAMPIONSHIP_WEEKS_DATA = CHAMPIONSHIP_WEEKS_DATA;\n' +
  '}\n\n' +
  'if (typeof module !== "undefined" && module.exports) {\n' +
  '    module.exports = { DEFAULT_BLACKLIST_DRIVERS, CHAMPIONSHIP_WEEKS_DATA };\n' +
  '}\n';

fs.writeFileSync(targetFile, newContent, 'utf8');
console.log('Successfully written updated blacklist-data.js with 4 groups (Alfa, Beta, Gama, Delta) across weeks 1, 2, 3, 4 and 5!');
