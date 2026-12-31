// ==========================================
// 1. PREMIER LEAGUE TABELLA (2026/27)
// ==========================================
const PL_STANDINGS = [
    { pos: 1,  team: "Arsenal",        m: 18, w: 12, d: 5, l: 1,  gd: "+15", pts: 41 },
    { pos: 2,  team: "Man City",       m: 18, w: 10, d: 5, l: 3,  gd: "+12", pts: 35 },
    { pos: 3,  team: "Brighton",       m: 18, w: 10, d: 4, l: 4,  gd: "+25", pts: 34 },
    { pos: 4,  team: "Liverpool",      m: 18, w: 9,  d: 6, l: 3,  gd: "+10",  pts: 33 },
    { pos: 5,  team: "Leeds",          m: 18, w: 8,  d: 6, l: 4,  gd: "+13",  pts: 30 },
    { pos: 6,  team: "Brentford",      m: 18, w: 7,  d: 8, l: 3,  gd: "+14", pts: 29 },
    { pos: 7,  team: "Chelsea",        m: 18, w: 9,  d: 2, l: 7,  gd: "+7",  pts: 29 },
    { pos: 8,  team: "Aston Villa",    m: 18, w: 7,  d: 7, l: 4,  gd: "+5",  pts: 28 },
    { pos: 9, team: "Newcastle",       m: 18, w: 7,  d: 5, l: 6,  gd: "+3",  pts: 26 },
    { pos: 10, team: "Bournemouth",    m: 18, w: 7,  d: 5, l: 6,  gd: "+1",  pts: 26 },
    { pos: 11,  team: "Hull",          m: 18, w: 6,  d: 7, l: 5,  gd: "+1",  pts: 25 },
    { pos: 12, team: "Tottenham",      m: 18, w: 6,  d: 6, l: 6,  gd: "+1",  pts: 24 },
    { pos: 13, team: "Forest",         m: 18, w: 4,  d: 7, l: 7,  gd: "-6",  pts: 19 },
    { pos: 14, team: "Everton",        m: 18, w: 4,  d: 7, l: 7,  gd: "-7",  pts: 19 },
    { pos: 15, team: "Man Utd",        m: 18, w: 4,  d: 5, l: 9,  gd: "-10", pts: 17 },
    { pos: 16, team: "Sunderland",     m: 18, w: 4,  d: 5, l: 9,  gd: "-11",  pts: 17 },
    { pos: 17, team: "Coventry",       m: 18, w: 5,  d: 1, l: 12, gd: "-21", pts: 16 },
    { pos: 18, team: "Fulham",         m: 18, w: 2,  d: 7, l: 9,  gd: "-13", pts: 13 },
    { pos: 19, team: "Crystal Palace", m: 18, w: 3,  d: 4, l: 11, gd: "-18", pts: 13 },
    { pos: 20, team: "Ipswich",        m: 18, w: 3,  d: 4, l: 11, gd: "-21", pts: 13 },
];

// ==========================================
// 2. BAJNOKOK LIGÁJA TABELLA (2026/27)
// ==========================================
const UCL_STANDINGS = [
    // Nyolcaddöntő / Rájátszás (1–8.)
    { pos: 1,  team: "Real Madrid",         m: 6, w: 6, d: 0, l: 0, gd: "+12", pts: 18 },
    { pos: 2,  team: "Barcelona",           m: 6, w: 5, d: 0, l: 1, gd: "+12", pts: 15 },
    { pos: 3,  team: "PSG",                 m: 6, w: 4, d: 2, l: 0, gd: "+15", pts: 14 },
    { pos: 4,  team: "Como",                m: 6, w: 4, d: 1, l: 1, gd: "+14", pts: 13 },
    { pos: 5,  team: "Real Betis",          m: 6, w: 4, d: 1, l: 1, gd: "+4",  pts: 13 },
    { pos: 6,  team: "Dortmund",            m: 6, w: 4, d: 1, l: 1, gd: "+3",  pts: 13 },
    { pos: 7,  team: "Liverpool",           m: 6, w: 4, d: 0, l: 2, gd: "+6",  pts: 12 },
    { pos: 8,  team: "Sporting",            m: 6, w: 3, d: 2, l: 1, gd: "+4",  pts: 11 },

    // Selejtező / Rájátszás (9–24.)
    { pos: 9,  team: "Arsenal",             m: 6, w: 3, d: 2, l: 1, gd: "+3",  pts: 11 },
    { pos: 10, team: "Aston Villa",         m: 6, w: 3, d: 1, l: 2, gd: "+5",  pts: 10 },
    { pos: 11, team: "Manchester City",     m: 6, w: 3, d: 1, l: 2, gd: "+4",  pts: 10 },
    { pos: 12, team: "Galatasaray",         m: 6, w: 3, d: 1, l: 2, gd: "0",   pts: 10 },
    { pos: 13, team: "Inter",               m: 6, w: 3, d: 0, l: 3, gd: "+3",  pts: 9 },
    { pos: 14, team: "Porto",               m: 6, w: 3, d: 0, l: 3, gd: "+1",  pts: 9 },
    { pos: 15, team: "Club Brugge",         m: 6, w: 3, d: 0, l: 3, gd: "0",   pts: 9 },
    { pos: 16, team: "Villarreal",          m: 6, w: 3, d: 0, l: 3, gd: "-3",  pts: 9 },
    { pos: 17, team: "Fenerbahce",          m: 6, w: 2, d: 3, l: 1, gd: "-4",  pts: 9 },
    { pos: 18, team: "Bayern München",      m: 6, w: 2, d: 2, l: 2, gd: "+4",  pts: 8 },
    { pos: 19, team: "Atlético Madrid",     m: 6, w: 2, d: 2, l: 2, gd: "+1",  pts: 8 },
    { pos: 20, team: "Manchester United",   m: 6, w: 2, d: 2, l: 2, gd: "0",   pts: 8 },
    { pos: 21, team: "Shaktar Donetsk",     m: 6, w: 2, d: 1, l: 3, gd: "+2",  pts: 7 },
    { pos: 22, team: "LASK",                m: 6, w: 2, d: 1, l: 3, gd: "0",   pts: 7 },
    { pos: 23, team: "Stuttgart",           m: 6, w: 2, d: 1, l: 3, gd: "0",   pts: 7 },
    { pos: 24, team: "Viking",              m: 6, w: 2, d: 1, l: 3, gd: "-1",  pts: 7 },

    // Kiesők (25–36.)
    { pos: 25, team: "Napoli",              m: 6, w: 2, d: 1, l: 3, gd: "-4",  pts: 7 },
    { pos: 26, team: "RB Leipzig",          m: 6, w: 2, d: 1, l: 3, gd: "-4",  pts: 7 },
    { pos: 27, team: "LOSC Lille",          m: 6, w: 2, d: 1, l: 3, gd: "-4",  pts: 7 },
    { pos: 28, team: "Bodo/Glimt",          m: 6, w: 2, d: 1, l: 3, gd: "-8",  pts: 7 },
    { pos: 29, team: "AS Roma",             m: 6, w: 1, d: 3, l: 2, gd: "+2",  pts: 6 },
    { pos: 30, team: "RC Lens",             m: 6, w: 2, d: 0, l: 4, gd: "-10", pts: 6 },
    { pos: 31, team: "PSV",                 m: 6, w: 1, d: 2, l: 3, gd: "-5",  pts: 5 },
    { pos: 32, team: "Slavia Praha",        m: 6, w: 1, d: 1, l: 4, gd: "-3",  pts: 4 },
    { pos: 33, team: "AEK Athens",          m: 6, w: 1, d: 1, l: 4, gd: "-7",  pts: 4 },
    { pos: 34, team: "Feyenoord",           m: 6, w: 1, d: 0, l: 5, gd: "-9",  pts: 3 },
    { pos: 35, team: "Sabah",               m: 6, w: 1, d: 0, l: 5, gd: "-11", pts: 3 },
    { pos: 36, team: "SK Slovan Bratislava",m: 6, w: 0, d: 0, l: 6, gd: "-21", pts: 0 },
];

// ==========================================
// 3. BEÁLLÍTÁSOK ÉS MEGJELENÍTÉS
// ==========================================
const LEAGUES = {
    pl: {
        title: "Premier League Tabella (2026/27)",
        legend: `
            <span class="legend-item ucl">Bajnokok Ligája (1–4.)</span>
            <span class="legend-item uel">Európa-liga (5.)</span>
            <span class="legend-item rel">Kiesés (18–20.)</span>
            <span class="legend-item lfc">Liverpool FC</span>
        `,
        data: PL_STANDINGS
    },
    ucl: {
        title: "Bajnokok Ligája Tabella (2026/27)",
        legend: `
            <span class="legend-item ucl">Nyolcaddöntő / Rájátszás (1–8.)</span>
            <span class="legend-item uel">Selejtező / Rájátszás (9–24.)</span>
            <span class="legend-item rel">Kiesés (25–36.)</span>
            <span class="legend-item lfc">Liverpool FC</span>
        `,
        data: UCL_STANDINGS
    }
};

const tbodyEl = document.getElementById("standingsBody");
const titleEl = document.getElementById("tableTitle");
const legendEl = document.getElementById("tableLegend");
const switchButtons = document.querySelectorAll(".league-btn");

function getRowClass(teamObj, leagueKey) {
    const classes = [];

    if (leagueKey === "pl") {
        // Premier League zónák
        if (teamObj.pos <= 4) classes.push("zone-ucl");
        else if (teamObj.pos === 5) classes.push("zone-uel");
        else if (teamObj.pos >= 18) classes.push("zone-rel");
    } else if (leagueKey === "ucl") {
        // Bajnokok Ligája zónák (36 csapatos alapszakasz)
        if (teamObj.pos <= 8) classes.push("zone-ucl");
        else if (teamObj.pos <= 24) classes.push("zone-uel");
        else classes.push("zone-rel");
    }

    if (teamObj.team.toLowerCase().includes("liverpool")) {
        classes.push("lfc-row");
    }

    return classes.join(" ");
}

function renderStandings(leagueKey) {
    const current = LEAGUES[leagueKey];
    if (!current) return;

    titleEl.textContent = current.title;
    legendEl.innerHTML = current.legend;

    tbodyEl.innerHTML = current.data.map(t => `
        <tr class="${getRowClass(t, leagueKey)}">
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

switchButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        switchButtons.forEach(b => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
        });

        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        renderStandings(btn.dataset.league);
    });
});

// Alapértelmezett indítás: Premier League
renderStandings("pl");
