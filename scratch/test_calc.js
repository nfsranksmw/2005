const b = require('../assets/js/blacklist-data.js');

function isZeroOrNullTime(str) {
    if (!str) return true;
    const clean = String(str).trim();
    if (clean === '' || clean === '--:--.---' || clean === '00:00.000' || clean === '0' || clean.toLowerCase() === 'dnf') {
        return true;
    }
    const digitsOnly = clean.replace(/[^0-9]/g, '');
    if (digitsOnly.length > 0 && digitsOnly.split('').every(ch => ch === '0')) {
        return true;
    }
    return false;
}

let drivers = JSON.parse(JSON.stringify(b.DEFAULT_BLACKLIST_DRIVERS));

// Reinicializar contadores
drivers.forEach(d => {
    d.victories = { p1: 0, p2: 0, p3: 0, p4: 0 };
    d.bestTimes = { first: 0, second: 0, third: 0 };
    d.totalPoints = 0;
    d.rep = 0;
});

const matchDriver = (pilotStr) => {
    if (!pilotStr || pilotStr === 'Por disputar' || pilotStr === 'En espera') return null;
    const clean = String(pilotStr).trim().toLowerCase();
    const num = parseInt(clean, 10);
    if (!isNaN(num) && String(num) === clean) {
        return drivers.find(d => d.rank === num);
    }
    let found = drivers.find(d => 
        (d.alias && d.alias.trim().toLowerCase() === clean) ||
        (d.name && d.name.trim().toLowerCase() === clean)
    );
    if (found) return found;

    found = drivers.find(d => {
        const dAlias = (d.alias || '').trim().toLowerCase();
        const dName = (d.name || '').trim().toLowerCase();
        if (dAlias && (clean.includes(dAlias) || dAlias.includes(clean))) return true;
        if (dName && (clean.includes(dName) || dName.includes(clean))) return true;
        return false;
    });
    return found || null;
};

const weeksSource = b.CHAMPIONSHIP_WEEKS_DATA;
const allowedWeeks = [1, 2, 3, 4];

allowedWeeks.forEach(wNum => {
    const wData = weeksSource[wNum] || weeksSource[String(wNum)];
    if (!wData || !Array.isArray(wData.challenges)) return;

    wData.challenges.forEach((ch, chIdx) => {
        let groupsToProcess = [];
        if (Array.isArray(wData.groups) && wData.groups.length > 0) {
            for (let grpIdx = 0; grpIdx < wData.groups.length; grpIdx++) {
                const grp = wData.groups[grpIdx];
                const grpName = grp.name || `Grupo #${grpIdx + 1}`;
                let grpTop3 = null;
                if (ch.groupsWinners) {
                    grpTop3 = ch.groupsWinners[grpIdx] || ch.groupsWinners[grpName] || ch.groupsWinners[String(grpIdx)];
                }
                if (!grpTop3 && ch.groupsResults) {
                    grpTop3 = ch.groupsResults[grpName] || ch.groupsResults[grpIdx] || ch.groupsResults[String(grpIdx)];
                }
                if (!grpTop3 && grpIdx === 0 && Array.isArray(ch.top3)) {
                    grpTop3 = ch.top3;
                }
                if (Array.isArray(grpTop3) && grpTop3.length > 0) {
                    groupsToProcess.push({ grpName, top3List: grpTop3 });
                }
            }
        }

        if (groupsToProcess.length === 0) {
            const sourceMap = ch.groupsWinners || ch.groupsResults;
            if (sourceMap && typeof sourceMap === 'object') {
                const numKeys = Object.keys(sourceMap).filter(k => !isNaN(parseInt(k, 10)));
                const targetKeys = numKeys.length > 0 ? numKeys : Object.keys(sourceMap);
                targetKeys.forEach(k => {
                    if (Array.isArray(sourceMap[k]) && sourceMap[k].length > 0) {
                        groupsToProcess.push({ grpName: k, top3List: sourceMap[k] });
                    }
                });
            } else if (Array.isArray(ch.top3)) {
                groupsToProcess.push({ grpName: 'top3', top3List: ch.top3 });
            }
        }

        groupsToProcess.forEach(({ grpName, top3List }) => {
            if (!Array.isArray(top3List)) return;

            top3List.forEach((entry, posIdx) => {
                if (!entry || !entry.pilot || entry.pilot === 'Por disputar' || entry.pilot === 'En espera' || entry.pilot.toLowerCase().startsWith('plaza disponible')) return;
                const d = matchDriver(entry.pilot);
                if (!d) return;

                const time = (entry.time || '').trim();
                const isNullTime = isZeroOrNullTime(time);

                let ptsEarned = 0;
                if (entry.bonus !== undefined && entry.bonus !== null && entry.bonus !== '') {
                    const parsedB = parseInt(entry.bonus, 10);
                    ptsEarned = (!isNaN(parsedB) && parsedB >= 0) ? parsedB : 0;
                } else if (!isNullTime) {
                    ptsEarned = posIdx === 0 ? 25 : posIdx === 1 ? 18 : posIdx === 2 ? 15 : 12;
                }

                let repEarned = 0;
                if (entry.repMoney !== undefined && entry.repMoney !== null && entry.repMoney !== '') {
                    const parsedR = parseInt(entry.repMoney, 10);
                    repEarned = (!isNaN(parsedR) && parsedR >= 0) ? parsedR : 0;
                } else if (entry.rep !== undefined && entry.rep !== null && entry.rep !== '') {
                    const parsedR = parseInt(entry.rep, 10);
                    repEarned = (!isNaN(parsedR) && parsedR >= 0) ? parsedR : 0;
                } else if (!isNullTime) {
                    repEarned = posIdx === 0 ? 400000 : posIdx === 1 ? 250000 : posIdx === 2 ? 120000 : 80000;
                }

                const hasValidResult = (!isNullTime) || (repEarned > 0) || (ptsEarned > 0);
                if (!hasValidResult) return;

                d.totalPoints = (d.totalPoints || 0) + ptsEarned;
                d.rep = (d.rep || 0) + repEarned;

                if (posIdx === 0 && (ptsEarned > 0 || !isNullTime)) {
                    d.victories.p1 = (d.victories.p1 || 0) + 1;
                } else if (posIdx === 1 && (ptsEarned > 0 || !isNullTime)) {
                    d.victories.p2 = (d.victories.p2 || 0) + 1;
                } else if (posIdx === 2 && (ptsEarned > 0 || !isNullTime)) {
                    d.victories.p3 = (d.victories.p3 || 0) + 1;
                } else if (posIdx === 3 && (ptsEarned > 0 || !isNullTime)) {
                    d.victories.p4 = (d.victories.p4 || 0) + 1;
                }
            });
        });
    });
});

drivers.forEach(d => {
    d.points = typeof d.totalPoints === 'number' ? d.totalPoints : 0;
    const pointsCashBonus = Math.floor(d.points / 1000) * 500000;
    d.pointsBonusCash = pointsCashBonus;
    d.baseRep = d.rep;
    d.totalRep = d.baseRep + pointsCashBonus;
    d._numericRep = d.totalRep;
});

drivers.sort((a, b) => b._numericRep - a._numericRep);

console.log('=== CALCULATION RESULT ===');
drivers.forEach((d, idx) => {
    console.log(`${idx + 1}. [Rank ${d.rank}] ${d.name} (${d.alias}): P1=${d.victories.p1}, P2=${d.victories.p2}, P3=${d.victories.p3}, P4=${d.victories.p4} | PTS=${d.points} | BaseRep=$${d.baseRep.toLocaleString()} + Bonus=$${d.pointsBonusCash.toLocaleString()} = TotalRep=$${d.totalRep.toLocaleString()}`);
});
