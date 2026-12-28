const STANDINGS = [
    { pos: 1,  team: "Arsenal",          m: 17, w: 11, d: 5, l: 1,  gd: "+14", pts: 38 },
    { pos: 2,  team: "Man City",         m: 17, w: 10, d: 4, l: 3,  gd: "+12", pts: 34 },
    { pos: 3,  team: "Brighton",         m: 17, w: 10, d: 3, l: 4,  gd: "+25", pts: 33 },
    { pos: 4,  team: "Liverpool",        m: 17, w: 8,  d: 6, l: 3,  gd: "+7",  pts: 30 },
    { pos: 5,  team: "Aston Villa",      m: 17, w: 7,  d: 7, l: 3,  gd: "+8",  pts: 28 },
    { pos: 6,  team: "Leeds",            m: 17, w: 7,  d: 6, l: 4,  gd: "+8", pts: 27 },
    { pos: 7,  team: "Brentford",        m: 17, w: 6,  d: 8, l: 3,  gd: "+12", pts: 26 },
    { pos: 8, team: "Chelsea",          m: 17, w: 8,  d: 2, l: 7,  gd: "+3",  pts: 26 },
    { pos: 9,  team: "Hull",             m: 17, w: 6,  d: 7, l: 4,  gd: "+6",  pts: 25 },
    { pos: 10,  team: "Newcastle",        m: 17, w: 7,  d: 4, l: 6,  gd: "+3",  pts: 25 },
    { pos: 11, team: "Tottenham",        m: 17, w: 6,  d: 5, l: 6,  gd: "+1",   pts: 23 },
    { pos: 12, team: "Bournemouth",      m: 17, w: 6,  d: 5, l: 6,  gd: "-1",   pts: 23 },
    { pos: 13, team: "Forest",           m: 17, w: 4,  d: 6, l: 7,  gd: "-6",  pts: 18 },
    { pos: 14, team: "Everton",          m: 17, w: 4,  d: 6, l: 7,  gd: "-7",  pts: 18 },
    { pos: 15, team: "Sunderland",       m: 17, w: 4,  d: 5, l: 8,  gd: "-9", pts: 17 },
    { pos: 16, team: "Coventry",         m: 17, w: 5,  d: 1, l: 11, gd: "-19", pts: 16 },
    { pos: 17, team: "Man Utd",          m: 17, w: 3,  d: 5, l: 9,  gd: "-12", pts: 14 },
    { pos: 18, team: "Fulham",           m: 17, w: 2,  d: 7, l: 8,  gd: "-12",  pts: 13 },
    { pos: 19, team: "Crystal Palace",   m: 17, w: 3,  d: 4, l: 10, gd: "-16", pts: 13 },
    { pos: 20, team: "Ipswich",          m: 17, w: 3,  d: 4, l: 10, gd: "-17", pts: 13 },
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
