const MATCHES = [
    { home: "Newcastle", away: "Liverpool", score: "2 - 2", comp: "Premier League", date: "", result: "draw" },
    { home: "Liverpool", away: "Nottingham Forest", score: "2 - 2", comp: "Premier League", date: "", result: "draw" },
    { home: "Ipswich Town", away: "Liverpool", score: "0 - 2", comp: "Premier League", date: "", result: "win" },
    { home: "Liverpool", away: "Atlético Madrid", score: "2 - 1", comp: "Bajnokok Ligája", date: "", result: "win" },
    { home: "Liverpool", away: "Fulham", score: "0 - 0", comp: "Premier League", date: "", result: "draw" },
    { home: "Liverpool", away: "Tottenham Hotspurs", score: "3 - 1", comp: "EFL Cup", date: "", result: "win" },
    { home: "Bournemouth", away: "Liverpool", score: "0 - 1", comp: "Premier League", date: "", result: "win" },
    { home: "Liverpool", away: "Manchester City", score: "0 - 3", comp: "Premier League", date: "", result: "loss" },
    { home: "LASK", away: "Liverpool", score: "3 - 6", comp: "Bajnokok Ligája", date: "", result: "win" },
    { home: "Brentford", away: "Liverpool", score: "1 - 2", comp: "Premier League", date: "", result: "win" },
    { home: "Liverpool", away: "Villarreal", score: "4 - 3", comp: "Bajnokok Ligája", date: "", result: "win" },
    { home: "Liverpool", away: "Brighton", score: "2 - 0", comp: "Premier League", date: "", result: "win" },
    { home: "Liverpool", away: "Chelsea", score: "1 - 1 (6-5)", comp: "EFL Cup", date: "", result: "win" },
    { home: "Liverpool", away: "Arsenal", score: "0 - 1", comp: "Premier League", date: "", result: "loss" },
    { home: "Fenerbahce", away: "Liverpool", score: "3 - 2", comp: "Bajnokok Ligája", date: "", result: "loss" },
    { home: "Crystal Palace", away: "Liverpool", score: "1 - 3", comp: "Premier League", date: "", result: "win" },
    { home: "Liverpool", away: "Manchester United", score: "4 - 0", comp: "Premier League", date: "", result: "win" },
    { home: "Club Brugge", away: "Liverpool", score: "0 - 3", comp: "Bajnokok Ligája", date: "", result: "win" },
    { home: "Everton", away: "Liverpool", score: "1 - 1", comp: "Premier League", date: "", result: "draw" },
    { home: "Liverpool", away: "Sunderland", score: "2 - 1", comp: "Premier League", date: "", result: "win" },
    { home: "Chelsea", away: "Liverpool", score: "3 - 0", comp: "Premier League", date: "", result: "loss" },
    { home: "Liverpool", away: "FC Porto", score: "1 - 2", comp: "Bajnokok Ligája", date: "", result: "loss" },
    { home: "Liverpool", away: "Leeds United", score: "1 - 1", comp: "Premier League", date: "", result: "draw" },
    { home: "Liverpool", away: "Bournemouth", score: "4 - 2", comp: "EFL Cup", date: "", result: "win" },
    { home: "Liverpool", away: "Tottenham Hotspurs", score: "2 - 1", comp: "Premier League", date: "", result: "win" },

    { home: "Hull City", away: "Liverpool", score: "1 : 1", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Aston Villa", away: "Liverpool", score: "2 : 5", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Coventry City", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Sunderland", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Nottingham Forest", away: "Liverpool", score: "- : -", comp: "FA Cup", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Crystal Palace", score: "- : -", comp: "EFL Cup", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Crystal Palace", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Inter", away: "Liverpool", score: "- : -", comp: "Bajnokok Ligája", date: "", result: "upcoming" },
    { home: "Manchester United", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "RC Lens", score: "- : -", comp: "Bajnokok Ligája", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Everton", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Crystal Palace", away: "Liverpool", score: "- : -", comp: "EFL Cup", date: "", result: "upcoming" },
    { home: "Arsenal", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Coventry City", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Hull City", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Tottenham Hotspurs", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Aston Villa", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Ipswich Town", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Fulham", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Newcastle", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Nottingham Forest", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Leeds United", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Chelsea", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Manchester City", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Brentford", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Brighton", away: "Liverpool", score: "- : -", comp: "Premier League", date: "", result: "upcoming" },
    { home: "Liverpool", away: "Bournemouth", score: "- : -", comp: "Premier League", date: "", result: "upcoming" }
];

const gridEl = document.getElementById("matchesGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderMatches(filter = "all") {
    const filtered = filter === "all"
        ? MATCHES
        : MATCHES.filter(m => m.comp === filter);

    gridEl.innerHTML = filtered.map(m => {
        const metaRight = m.date ? m.date : (m.result === "upcoming" ? "Következő meccs" : "Lejátszva");
        return `
            <article class="match-card">
                <div class="match-meta">
                    <span class="competition-badge">${m.comp}</span>
                    <span>${metaRight}</span>
                </div>
                <div class="match-row">
                    <span class="team home">${m.home}</span>
                    <span class="score-box ${m.result}">${m.score}</span>
                    <span class="team away">${m.away}</span>
                </div>
            </article>
        `;
    }).join("");
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderMatches(btn.dataset.filter);
    });
});

renderMatches();
