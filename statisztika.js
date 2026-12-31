const BASE_PLAYERS = [
    "Alisson Becker", "Giorgi Mamardashvili", "Jérémy Jacquet", "Kerkez Milos",
    "Florian Wirtz", "Alexander Isak", "Virgil van Dijk", "Alexis Mac Allister",
    "Szoboszlai Dominik", "Ronald Araujo", "Bradley Barcola", "Victor Munoz",
    "Cody Gakpo", "Trey Nyoni", "Rio Ngumoha", "Jeremie Frimpong",
    "Ryan Gravenberch", "Joe Gomez", "Lewis Koumas", "Kostas Tsimikas",
    "Federico Chiesa", "James McConnell", "Luke Chambers"
];

function makeZeroStats() {
    return BASE_PLAYERS.map(name => ({
        name,
        goals: 0,
        assists: 0,
        minutes: 0,
        distance: 0,
        sprints: 0,
        topSpeed: 0,
        yellow: 0,
        red: 0
    }));
}

// ==========================================
// 1. PREMIER LEAGUE (2026/27)
// ==========================================
const PL_STATS = [
    { name: "Alisson Becker",      goals: 0, assists: 0, minutes: 1620, distance: 100.0,   sprints: 2,   topSpeed: 27.8, yellow: 2, red: 0 },
    { name: "Jérémy Jacquet",      goals: 0, assists: 0, minutes: 1585, distance: 169.8,  sprints: 158, topSpeed: 34.6, yellow: 3, red: 0 },
    { name: "Kerkez Milos",        goals: 0, assists: 0, minutes: 1385, distance: 161.4,  sprints: 320, topSpeed: 33.7, yellow: 5, red: 0 },
    { name: "Florian Wirtz",       goals: 4, assists: 8, minutes: 1435, distance: 196.8,  sprints: 237, topSpeed: 33.3, yellow: 1, red: 0 },
    { name: "Alexander Isak",      goals: 7, assists: 0, minutes: 1411, distance: 152.0,  sprints: 199, topSpeed: 34.8, yellow: 1, red: 0 },
    { name: "Virgil van Dijk",     goals: 0, assists: 0, minutes: 1260, distance: 126.7,  sprints: 88,  topSpeed: 34.9, yellow: 3, red: 0 },
    { name: "Alexis Mac Allister", goals: 3, assists: 0, minutes: 1281, distance: 165.2,  sprints: 95,  topSpeed: 31.3, yellow: 6, red: 0 },
    { name: "Szoboszlai Dominik",  goals: 3, assists: 4, minutes: 1281, distance: 156.2,  sprints: 219, topSpeed: 34.1, yellow: 1, red: 0 },
    { name: "Ronald Araujo",       goals: 0, assists: 0, minutes: 1203, distance: 131.9,  sprints: 130, topSpeed: 33.3, yellow: 6, red: 0 },
    { name: "Bradley Barcola",     goals: 1, assists: 5, minutes: 974,  distance: 109.3,  sprints: 183, topSpeed: 35.9, yellow: 4, red: 1 },
    { name: "Victor Munoz",        goals: 3, assists: 1, minutes: 824,  distance: 98.7,   sprints: 218, topSpeed: 36.1, yellow: 3, red: 0 },
    { name: "Cody Gakpo",          goals: 3, assists: 3, minutes: 782,  distance: 86.0,   sprints: 101, topSpeed: 33.4, yellow: 1, red: 0 },
    { name: "Trey Nyoni",          goals: 1, assists: 0, minutes: 722,  distance: 98.4,   sprints: 72,  topSpeed: 32.6, yellow: 2, red: 0 },
    { name: "Rio Ngumoha",         goals: 1, assists: 1, minutes: 566,  distance: 62.7,   sprints: 72,  topSpeed: 34.3, yellow: 0, red: 0 },
    { name: "Jeremie Frimpong",    goals: 0, assists: 0, minutes: 430,  distance: 50.3,   sprints: 113,  topSpeed: 35.4, yellow: 2, red: 0 },
    { name: "Ryan Gravenberch",    goals: 0, assists: 1, minutes: 344,  distance: 42.7,   sprints: 29,  topSpeed: 33.4, yellow: 0, red: 1 },
    { name: "Joe Gomez",           goals: 0, assists: 0, minutes: 219,  distance: 28.0,   sprints: 13,  topSpeed: 32.0, yellow: 1, red: 0 },
    { name: "Lewis Koumas",        goals: 1, assists: 0, minutes: 192,  distance: 33.8,   sprints: 57,  topSpeed: 34.4, yellow: 0, red: 0 },
    { name: "Kostas Tsimikas",     goals: 0, assists: 0, minutes: 214,  distance: 28.8,   sprints: 32,  topSpeed: 33.5, yellow: 0, red: 0 },
    { name: "Federico Chiesa",     goals: 1, assists: 0, minutes: 31,   distance: 5.3,    sprints: 12,   topSpeed: 31.0, yellow: 0, red: 0 },
    { name: "James McConnell",     goals: 0, assists: 0, minutes: 2,    distance: 0.776,  sprints: 3,   topSpeed: 28.6, yellow: 0, red: 0 },
    { name: "Giovanni Leoni",      goals: 0, assists: 0, minutes: 1,    distance: 0.713,  sprints: 0,   topSpeed: 22.0, yellow: 0, red: 0 },
];

// ==========================================
// 2. BAJNOKOK LIGÁJA (2026/27)
// ==========================================
const UCL_STATS = [
    { name: "Alisson Becker",      goals: 0, assists: 1, minutes: 540, distance: 31.7, sprints: 1,  topSpeed: 26.5, yellow: 1, red: 0 },
    { name: "Jérémy Jacquet",      goals: 0, assists: 0, minutes: 496, distance: 54.1, sprints: 63, topSpeed: 33.5, yellow: 1, red: 0 },
    { name: "Florian Wirtz",       goals: 3, assists: 1, minutes: 429, distance: 59.1, sprints: 74, topSpeed: 32.4, yellow: 0, red: 0 },
    { name: "Trey Nyoni",          goals: 1, assists: 0, minutes: 414, distance: 52.0, sprints: 51, topSpeed: 31.5, yellow: 0, red: 0 },
    { name: "Bradley Barcola",     goals: 3, assists: 1, minutes: 398, distance: 46.2, sprints: 80, topSpeed: 34.6, yellow: 0, red: 0 },
    { name: "Rio Ngumoha",         goals: 0, assists: 3, minutes: 398, distance: 43.8, sprints: 57, topSpeed: 33.1, yellow: 1, red: 0 },
    { name: "Ronald Araujo",       goals: 2, assists: 1, minutes: 377, distance: 43.8, sprints: 54, topSpeed: 32.4, yellow: 0, red: 0 },
    { name: "Alexis Mac Allister", goals: 3, assists: 0, minutes: 355, distance: 46.0, sprints: 40, topSpeed: 30.6, yellow: 2, red: 0 },
    { name: "Kostas Tsimikas",     goals: 0, assists: 3, minutes: 343, distance: 40.0, sprints: 70, topSpeed: 32.8, yellow: 0, red: 0 },
    { name: "Virgil van Dijk",     goals: 0, assists: 0, minutes: 315, distance: 33.3, sprints: 24, topSpeed: 32.3, yellow: 0, red: 0 },
    { name: "Szoboszlai Dominik",  goals: 1, assists: 1, minutes: 276, distance: 35.6, sprints: 45, topSpeed: 32.9, yellow: 0, red: 0 },
    { name: "Alexander Isak",      goals: 3, assists: 1, minutes: 247, distance: 28.5, sprints: 56, topSpeed: 33.4, yellow: 0, red: 0 },
    { name: "Lewis Koumas",        goals: 1, assists: 1, minutes: 232, distance: 29.5, sprints: 59, topSpeed: 33.6, yellow: 0, red: 0 },
    { name: "Ryan Gravenberch",    goals: 0, assists: 0, minutes: 201, distance: 25.6, sprints: 29, topSpeed: 31.9, yellow: 0, red: 0 },
    { name: "Joe Gomez",           goals: 0, assists: 0, minutes: 200, distance: 23.6, sprints: 25, topSpeed: 32.4, yellow: 0, red: 0 },
    { name: "Kerkez Milos",        goals: 0, assists: 0, minutes: 197, distance: 23.6, sprints: 36, topSpeed: 33.3, yellow: 0, red: 0 },
    { name: "Jeremie Frimpong",    goals: 1, assists: 2, minutes: 193, distance: 22.5, sprints: 45, topSpeed: 34.5, yellow: 0, red: 0 },
    { name: "Victor Munoz",        goals: 0, assists: 0, minutes: 180, distance: 22.2, sprints: 43, topSpeed: 33.3, yellow: 0, red: 0 },
    { name: "Cody Gakpo",          goals: 0, assists: 2, minutes: 131, distance: 15.4, sprints: 21, topSpeed: 32.2, yellow: 0, red: 0 },
    { name: "Luke Chambers",       goals: 0, assists: 0, minutes: 9,   distance: 2.0,  sprints: 4,  topSpeed: 30.9, yellow: 0, red: 0 },
    { name: "James McConnell",     goals: 0, assists: 0, minutes: 9,   distance: 1.9,  sprints: 1,  topSpeed: 27.2, yellow: 0, red: 0 },
];

// ==========================================
// 3. FA CUP (2026/27) – Nincs még stat, minden 0
// ==========================================
const FA_STATS = makeZeroStats();

// ==========================================
// 4. EFL CUP (2026/27)
// ==========================================
const EFL_STATS = [
    { name: "Giorgi Mamardashvili", goals: 0, assists: 0, minutes: 270, distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Ronald Araujo",        goals: 0, assists: 0, minutes: 270, distance: null, sprints: null, topSpeed: null, yellow: 2, red: 0 },
    { name: "Rio Ngumoha",          goals: 0, assists: 0, minutes: 230, distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Joe Gomez",            goals: 0, assists: 0, minutes: 225, distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Trey Nyoni",           goals: 1, assists: 0, minutes: 209, distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "James McConnell",      goals: 1, assists: 1, minutes: 197, distance: null, sprints: null, topSpeed: null, yellow: 2, red: 0 },
    { name: "Cody Gakpo",           goals: 2, assists: 1, minutes: 194, distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Alexis Mac Allister",  goals: 1, assists: 2, minutes: 189, distance: null, sprints: null, topSpeed: null, yellow: 1, red: 0 },
    { name: "Jeremie Frimpong",     goals: 0, assists: 0, minutes: 180, distance: null, sprints: null, topSpeed: null, yellow: 1, red: 0 },
    { name: "Kostas Tsimikas",      goals: 0, assists: 0, minutes: 180, distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Lewis Koumas",         goals: 0, assists: 0, minutes: 169, distance: null, sprints: null, topSpeed: null, yellow: 1, red: 0 },
    { name: "Ryan Gravenberch",     goals: 0, assists: 0, minutes: 118, distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Bradley Barcola",      goals: 0, assists: 0, minutes: 115, distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Kerkez Milos",         goals: 0, assists: 0, minutes: 90,  distance: null, sprints: null, topSpeed: null, yellow: 1, red: 0 },
    { name: "Victor Munoz",         goals: 2, assists: 1, minutes: 89,  distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Virgil van Dijk",      goals: 0, assists: 0, minutes: 72,  distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Jérémy Jacquet",       goals: 0, assists: 0, minutes: 63,  distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Szoboszlai Dominik",   goals: 1, assists: 0, minutes: 52,  distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Florian Wirtz",        goals: 0, assists: 0, minutes: 45,  distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Alexander Isak",       goals: 0, assists: 0, minutes: 12,  distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Luke Chambers",        goals: 0, assists: 0, minutes: 1,   distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Alisson Becker",       goals: 0, assists: 0, minutes: 0,   distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
    { name: "Federico Chiesa",      goals: 0, assists: 0, minutes: 0,   distance: null, sprints: null, topSpeed: null, yellow: 0, red: 0 },
];

// ==========================================
// 5. BEÁLLÍTÁSOK ÉS MEGJELENÍTÉS
// ==========================================
const COMPETITIONS = {
    pl:  { label: "PL",  subtitle: "Premier League (2026/27) – összesített mutatók, top játékosok és keretbontás.", data: PL_STATS,  showZeroTracking: false },
    ucl: { label: "BL",  subtitle: "Bajnokok Ligája (2026/27) – összesített mutatók, top játékosok és keretbontás.", data: UCL_STATS, showZeroTracking: false },
    fa:  { label: "FA",  subtitle: "FA Cup (2026/27) – még nincsenek statisztikák (0).",                               data: FA_STATS,  showZeroTracking: true },
    efl: { label: "EFL", subtitle: "EFL Cup (2026/27) – összesített mutatók, top játékosok és keretbontás.", data: EFL_STATS, showZeroTracking: false },
};

let currentComp = "pl";

const kpiGrid = document.getElementById("kpiGrid");
const statsBody = document.getElementById("statsBody");
const searchInput = document.getElementById("playerSearch");
const sortSelect = document.getElementById("sortSelect");
const subtitleEl = document.querySelector(".subtitle");
const compButtons = document.querySelectorAll(".comp-btn");

function getCurrentComp() {
    return COMPETITIONS[currentComp] || COMPETITIONS.pl;
}

function getTopPlayer(data, key) {
    const valid = data.filter(p => typeof p[key] === "number" && p[key] > 0);
    if (!valid.length) return null;
    return valid.sort((a, b) => b[key] - a[key])[0];
}

function getPlayersWithRedCards(data) {
    return data.filter(p => p.red > 0);
}

function sumField(data, key) {
    return data.reduce((acc, p) => acc + (Number(p[key]) || 0), 0);
}

function formatDistance(km, showZeroTracking = false) {
    if (km === null || km === undefined) return "–";
    if (km === 0) return showZeroTracking ? "0 km" : "0.0 km";
    if (km > 0 && km < 1) return `${Math.round(km * 1000)} m`;
    return `${km.toFixed(1)} km`;
}

function renderKPIs() {
    const comp = getCurrentComp();
    const data = comp.data;
    const tag = comp.label;
    const isZero = comp.showZeroTracking;

    const topScorer    = getTopPlayer(data, "goals");
    const topAssister  = getTopPlayer(data, "assists");
    const mostMinutes  = getTopPlayer(data, "minutes");
    const mostDistance = getTopPlayer(data, "distance");
    const mostSprints  = getTopPlayer(data, "sprints");
    const fastest      = getTopPlayer(data, "topSpeed");
    const mostYellow   = getTopPlayer(data, "yellow");
    const redPlayers   = getPlayersWithRedCards(data);

    const totalYellow = sumField(data, "yellow");
    const totalRed    = sumField(data, "red");

    const cards = [
        { label: `Gólkirály (${tag})`,       value: topScorer    ? `${topScorer.goals} gól`               : (isZero ? "0" : "–"),    sub: topScorer    ? topScorer.name    : (isZero ? "0" : "Nincs adat") },
        { label: `Gólpassz király (${tag})`, value: topAssister  ? `${topAssister.assists} GP`            : (isZero ? "0" : "–"),    sub: topAssister  ? topAssister.name  : (isZero ? "0" : "Nincs adat") },
        { label: `Legtöbb perc (${tag})`,    value: mostMinutes  ? `${mostMinutes.minutes}′`              : (isZero ? "0" : "–"),    sub: mostMinutes  ? mostMinutes.name  : (isZero ? "0" : "Nincs adat") },
        { label: `Legnagyobb táv (${tag})`,  value: mostDistance ? formatDistance(mostDistance.distance) : (isZero ? "0" : "–"),    sub: mostDistance ? mostDistance.name : (isZero ? "0" : "Nincs adat") },
        { label: `Legtöbb sprint (${tag})`,  value: mostSprints  ? mostSprints.sprints.toLocaleString("hu-HU") : (isZero ? "0" : "–"), sub: mostSprints ? mostSprints.name : (isZero ? "0" : "Nincs adat") },
        { label: `Csúcssebesség (${tag})`,   value: fastest      ? `${fastest.topSpeed.toFixed(1)} km/h`  : (isZero ? "0" : "–"),    sub: fastest      ? fastest.name      : (isZero ? "0" : "Nincs adat") },
        { label: `Sárga lapok (${tag})`,     value: `${totalYellow} összesen`,                             sub: mostYellow   ? `Legtöbb: ${mostYellow.name} (${mostYellow.yellow})` : (isZero ? "0" : "Nincs sárga lap") },
        { label: `Piros lapok (${tag})`,     value: `${totalRed} összesen`,                                sub: redPlayers.length ? redPlayers.map(p => p.name).join(", ") : (isZero ? "0" : "Nincs") },
    ];

    kpiGrid.innerHTML = cards.map(c => `
        <article class="kpi-card">
            <div class="kpi-label">${c.label}</div>
            <div class="kpi-value">${c.value}</div>
            <div class="kpi-sub">${c.sub}</div>
        </article>
    `).join("");
}

function renderTable() {
    const comp = getCurrentComp();
    const data = comp.data;
    const isZero = comp.showZeroTracking;
    const query = searchInput.value.trim().toLowerCase();
    const sortKey = sortSelect.value;

    const filtered = data
        .filter(p => p.name.toLowerCase().includes(query))
        .sort((a, b) => (b[sortKey] ?? -1) - (a[sortKey] ?? -1));

    statsBody.innerHTML = filtered.map((p, idx) => `
        <tr>
            <td>${idx + 1}</td>
            <td>${p.name}</td>
            <td>${p.goals}</td>
            <td>${p.assists}</td>
            <td>${p.minutes}′</td>
            <td>${p.distance === null ? "–" : (isZero ? "0" : formatDistance(p.distance))}</td>
            <td>${p.sprints === null ? "–" : (isZero ? "0" : p.sprints)}</td>
            <td>${p.topSpeed === null ? "–" : (isZero ? "0" : p.topSpeed.toFixed(1))}</td>
            <td>${p.yellow}</td>
            <td>${p.red}</td>
        </tr>
    `).join("");
}

function setCompetition(compKey) {
    if (!COMPETITIONS[compKey]) return;
    currentComp = compKey;

    compButtons.forEach(btn => {
        const active = btn.dataset.comp === compKey;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
    });

    if (subtitleEl) {
        subtitleEl.textContent = COMPETITIONS[compKey].subtitle;
    }

    renderKPIs();
    renderTable();
}

compButtons.forEach(btn => {
    btn.addEventListener("click", () => setCompetition(btn.dataset.comp));
});

searchInput.addEventListener("input", renderTable);
sortSelect.addEventListener("change", renderTable);

setCompetition("pl");
