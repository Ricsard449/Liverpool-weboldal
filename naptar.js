const IMAGE_EXT = "png"; // Ha a képeid .jpg vagy .webp végűek, csak itt írd át!

const MONTHS = [
    { file: 1,  year: 2026, name: "Augusztus" },
    { file: 2,  year: 2026, name: "Szeptember" },
    { file: 3,  year: 2026, name: "Október" },
    { file: 4,  year: 2026, name: "November" },
    { file: 5,  year: 2026, name: "December" },
    { file: 6,  year: 2027, name: "Január" },
    { file: 7,  year: 2027, name: "Február" },
    { file: 8,  year: 2027, name: "Március" },
    { file: 9,  year: 2027, name: "Április" },
    { file: 10, year: 2027, name: "Május" }
];

let currentIndex = 0;

const imgEl = document.getElementById("calendarImage");
const errorEl = document.getElementById("imageError");
const missingPathEl = document.getElementById("missingPath");
const titleEl = document.getElementById("monthTitle");
const counterEl = document.getElementById("monthCounter");
const pillsEl = document.getElementById("monthPills");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function renderPills() {
    pillsEl.innerHTML = "";
    MONTHS.forEach((m, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `month-pill ${idx === currentIndex ? "active" : ""}`;
        btn.textContent = `${m.file}. ${m.name.slice(0, 3)}`;
        btn.onclick = () => {
            currentIndex = idx;
            updateCalendar();
        };
        pillsEl.appendChild(btn);
    });
}

function updateCalendar() {
    const m = MONTHS[currentIndex];
    const src = `kepek/${m.file}.${IMAGE_EXT}`;

    titleEl.textContent = `${m.year}. ${m.name}`;
    counterEl.textContent = `${currentIndex + 1} / ${MONTHS.length}`;

    errorEl.hidden = true;
    imgEl.style.display = "block";
    imgEl.src = src;
    imgEl.alt = `${m.year}. ${m.name} naptár`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === MONTHS.length - 1;

    renderPills();
}

imgEl.onerror = () => {
    imgEl.style.display = "none";
    missingPathEl.textContent = imgEl.getAttribute("src");
    errorEl.hidden = false;
};

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCalendar();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentIndex < MONTHS.length - 1) {
        currentIndex++;
        updateCalendar();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && currentIndex > 0) {
        currentIndex--;
        updateCalendar();
    } else if (e.key === "ArrowRight" && currentIndex < MONTHS.length - 1) {
        currentIndex++;
        updateCalendar();
    }
});

updateCalendar();