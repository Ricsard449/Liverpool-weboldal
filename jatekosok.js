const IMAGE_FOLDER = "jatekosok/";
const IMAGE_EXT = ".webp"; // Ha PNG-t használsz, írd át ".png"-re

const MANAGER = {
    name: "Andoni Iraola",
    role: "manager/vezető edző",
    img: "Andoni Iraola"
};

const GOALKEEPERS = [
    { name: "Alisson Becker", number: 1, pos: "Kapus" },
    { name: "Giorgi Mamardashvili", number: 25, pos: "Kapus" },
    { name: "Freddie Woodman", number: 28, pos: "Kapus" },
    { name: "Vitezslav Jaros", number: 56, pos: "Kapus" },
    { name: "Harvey Davies", number: 95, pos: "Kapus" }
];

const DEFENDERS = {
    "JOBB OLDALI": [
        { name: "Conor Bradley", number: 12, pos: "Jobb oldali védő" },
        { name: "Jeremie Frimpong", number: 30, pos: "Jobb oldali védő" }
    ],
    "KÖZÉPSŐ": [
        { name: "Virgil van Dijk", number: 4, pos: "Középső védő" },
        { name: "Jérémy Jacquet", number: 5, pos: "Középső védő" },
        { name: "Ronald Araujó", number: 33, pos: "Középső védő" },
        { name: "Joe Gomez", number: 2, pos: "Középső védő" },
        { name: "Giovanni Leoni", number: 15, pos: "Középső védő" }
    ],
    "BAL": [
        { name: "Kerkez Milos", number: 6, pos: "Bal oldali védő" },
        { name: "Kostas Tsimikas", number: 21, pos: "Bal oldali védő" },
        { name: "Luke Chambers", number: 44, pos: "Bal oldali védő" }
    ]
};

const MIDFIELDERS = [
    { name: "Szoboszlai Dominik", number: 8, pos: "Középpályás" },
    { name: "Florian Wirtz", number: 7, pos: "Középpályás" },
    { name: "Alexis Mac Allister", number: 10, pos: "Középpályás" },
    { name: "Ryan Gravenberch", number: 38, pos: "Középpályás" },
    { name: "Trey Nyoni", number: 42, pos: "Középpályás" },
    { name: "James McConnell", number: 53, pos: "Középpályás" },
    { name: "Wataru Endo", number: 3, pos: "Középpályás" }
];

const FORWARDS = [
    { name: "Hugo Ekitiké", number: 22, pos: "Támadó" },
    { name: "Alexander Isak", number: 9, pos: "Támadó" },
    { name: "Cody Gakpo", number: 18, pos: "Támadó" },
    { name: "Federico Chiesa", number: 14, pos: "Támadó" },
    { name: "Victor Munoz", number: 23, pos: "Támadó" },
    { name: "Bradley Barcola", number: 29, pos: "Támadó" },
    { name: "Rio Ngumoha", number: 73, pos: "Támadó" },
    { name: "Lewis Koumas", number: 67, pos: "Támadó" },
    { name: "Jayden Danns", number: 76, pos: "Támadó" }
];

const LOAN_PLAYERS = [
    { name: "Harvey Elliott", number: 19, pos: "Kölcsönben" },
    { name: "Armin Pecsi", number: 41, pos: "Kölcsönben" },
    { name: "Calvin Ramsay", number: 47, pos: "Kölcsönben" },
    { name: "Ifeanyi Ndukwe", number: 83, pos: "Kölcsönben" }
];

const FOREVER_PLAYERS = [
    { name: "Diogo Jota", number: 20, pos: "FOREVER" }
];

const contentEl = document.getElementById("squadContent");
const tabBtns = document.querySelectorAll(".squad-tab");

function getImageSrc(name) {
    return `${IMAGE_FOLDER}${encodeURIComponent(name)}${IMAGE_EXT}`;
}

function handleImgError(imgEl, name) {
    imgEl.onerror = null;
    const initials = name
        .split(" ")
        .map(part => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="430">
        <rect width="100%" height="100%" fill="#1f2937"/>
        <circle cx="200" cy="175" r="72" fill="#C8102E"/>
        <text x="50%" y="192" dominant-baseline="middle" text-anchor="middle" fill="#F6EB61" font-family="Segoe UI, sans-serif" font-size="54" font-weight="bold">${initials}</text>
        <text x="50%" y="315" dominant-baseline="middle" text-anchor="middle" fill="#e2e8f0" font-family="Segoe UI, sans-serif" font-size="22">${name}</text>
    </svg>`;
    imgEl.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function playerCardHTML(player, extraClass = "") {
    const numBadge = player.number !== undefined ? `<span class="player-number">#${player.number}</span>` : "";
    return `
        <article class="player-card ${extraClass}">
            <div class="player-photo-wrap">
                <img
                    class="player-photo"
                    src="${getImageSrc(player.img || player.name)}"
                    alt="${player.name}"
                    onerror="handleImgError(this, '${player.name.replace(/'/g, "\\'")}')"
                >
            </div>
            <div class="player-info">
                <div class="player-name">${player.name}</div>
                <div class="player-meta">
                    <span class="player-pos">${player.pos}</span>
                    ${numBadge}
                </div>
            </div>
        </article>
    `;
}

function renderSquad() {
    const defendersHTML = Object.entries(DEFENDERS)
        .map(([subTitle, list]) => `
            <h3 class="subsection-title">${subTitle}</h3>
            <div class="players-grid">
                ${list.map(p => playerCardHTML(p)).join("")}
            </div>
        `)
        .join("");

    contentEl.innerHTML = `
        <section class="manager-section">
            <article class="manager-card">
                <div class="manager-role">${MANAGER.role}</div>
                <div class="player-photo-wrap">
                    <img
                        class="player-photo"
                        src="${getImageSrc(MANAGER.img)}"
                        alt="${MANAGER.name}"
                        onerror="handleImgError(this, '${MANAGER.name.replace(/'/g, "\\'")}')"
                    >
                </div>
                <div class="player-info">
                    <div class="player-name">${MANAGER.name}</div>
                </div>
            </article>
        </section>

        <section class="position-section">
            <h2 class="section-title">KAPUSOK</h2>
            <div class="players-grid">
                ${GOALKEEPERS.map(p => playerCardHTML(p)).join("")}
            </div>
        </section>

        <section class="position-section">
            <h2 class="section-title">VÉDŐK</h2>
            ${defendersHTML}
        </section>

        <section class="position-section">
            <h2 class="section-title">KÖZÉPPÁLYÁSOK</h2>
            <div class="players-grid">
                ${MIDFIELDERS.map(p => playerCardHTML(p)).join("")}
            </div>
        </section>

        <section class="position-section">
            <h2 class="section-title">TÁMADÓK</h2>
            <div class="players-grid">
                ${FORWARDS.map(p => playerCardHTML(p)).join("")}
            </div>
        </section>
    `;
}

function renderLoan() {
    contentEl.innerHTML = `
        <section class="position-section">
            <h2 class="section-title">LOAN – Kölcsönben lévő játékosok</h2>
            <div class="players-grid">
                ${LOAN_PLAYERS.map(p => playerCardHTML(p)).join("")}
            </div>
        </section>
    `;
}

function renderForever() {
    contentEl.innerHTML = `
        <section class="position-section">
            <h2 class="section-title">FOREVER</h2>
            <div class="players-grid">
                ${FOREVER_PLAYERS.map(p => `
                    <div class="forever-wrap">
                        <div class="forever-tag">FOREVER #${p.number}</div>
                        ${playerCardHTML(p, "forever-card")}
                    </div>
                `).join("")}
            </div>
        </section>
    `;
}

function renderTab(tab) {
    if (tab === "loan") renderLoan();
    else if (tab === "forever") renderForever();
    else renderSquad();
}

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderTab(btn.dataset.tab);
    });
});

renderTab("keret");