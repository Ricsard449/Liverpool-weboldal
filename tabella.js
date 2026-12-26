const STANDINGS = [
    { pos: 1,  team: "Arsenal",          m: 16, w: 11, d: 4, l: 1,  gd: "+14", pts: 37 },
    { pos: 2,  team: "Man City",         m: 16, w: 9,  d: 4, l: 3,  gd: "+11", pts: 31 },
    { pos: 3,  team: "Brighton",         m: 16, w: 9,  d: 3, l: 4,  gd: "+21", pts: 30 },
    { pos: 4,  team: "Liverpool",        m: 16, w: 8,  d: 5, l: 3,  gd: "+7",  pts: 29 },
    { pos: 5,  team: "Leeds",            m: 16, w: 7,  d: 6, l: 3,  gd: "+10", pts: 27 },
    { pos: 6,  team: "Brentford",        m: 16, w: 6,  d: 7, l: 3,  gd: "+12", pts: 25 },
    { pos: 7,  team: "Aston Villa",      m: 16, w: 6,  d: 7, l: 3,  gd: "+6",  pts: 25 },
    { pos: 8,  team: "Newcastle",        m: 16, w: 7,  d: 4, l: 5,  gd: "+4",  pts: 25 },
    { pos: 9,  team: "Hull",             m: 16, w: 6,  d: 6, l: 4,  gd: "+6",  pts: 24 },
    { pos: 10, team: "Chelsea",          m: 16, w: 7,  d: 2, l: 7,  gd: "+1",  pts: 23 },
    { pos: 11, team: "Bournemouth",      m: 16, w: 6,  d: 5, l: 5,  gd: "0",   pts: 23 },
    { pos: 12, team: "Tottenham",        m: 16, w: 5,  d: 5, l: 6,  gd: "0",   pts: 20 },
    { pos: 13, team: "Forest",           m: 16, w: 4,  d: 6, l: 6,  gd: "-4",  pts: 18 },
    { pos: 14, team: "Everton",          m: 16, w: 4,  d: 6, l: 6,  gd: "-5",  pts: 18 },
    { pos: 15, team: "Coventry",         m: 16, w: 5,  d: 1, l: 10, gd: "-17", pts: 16 },
    { pos: 16, team: "Sunderland",       m: 16, w: 3,  d: 5, l: 8,  gd: "-11", pts: 14 },
    { pos: 17, team: "Fulham",           m: 16, w: 2,  d: 7, l: 7,  gd: "-8",  pts: 13 },
    { pos: 18, team: "Crystal Palace",   m: 16, w: 3,  d: 3, l: 10, gd: "-16", pts: 12 },
    { pos: 19, team: "Ipswich",          m: 16, w: 3,  d: 3, l: 10, gd: "-17", pts: 12 },
    { pos: 20, team: "Man Utd",          m: 16, w: 2,  d: 5, l: 9,  gd: "-14", pts: 11 }
];

const tbodyEl = document.getElementById("standingsBody");

function getRowClass(teamObj) {
    const classes = [];
    if (teamObj.pos <= 4) classes.push("zone-ucl");
    else if (teamObj.pos === 5) classes.push("zone-uel");
    else if (teamObj.pos >= 18) classes.push("zone-rel");

    if (teamObj.team.toLowerCase().includes("liverpool")) {
        classes.push("lfc-row");
    }
    return classes.join(" ");
}

function renderStandings() {
    tbodyEl.innerHTML = STANDINGS.map(t => `
        <tr class="${getRowClass(t)}">
            <td class="pos-badge">${t.pos}</td>
            <td>${t.team}</td>
            <td>${t.m}</td>
            <td>${t.w}</td>
            <td>${t.d}</td>
            <td>${t.l}</td>
            <td>${t.gd}</td>
            <td class="pts-cell">${t.pts}</td>
        </tr>
    `).join("");
}

renderStandings();