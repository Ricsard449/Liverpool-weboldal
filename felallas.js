const COMPETITION_LABELS = {
    pl:  "Premier League",
    ucl: "Bajnokok Ligája",
    fa:  "FA Cup",
    efl: "EFL Cup",
};

const TOTW_COMPETITIONS = [
    { key: "pl",  label: "Premier League" },
    { key: "ucl", label: "Bajnokok Ligája" },
    { key: "fa",  label: "FA Cup" },
    { key: "efl", label: "EFL Cup" },
];

const MATCH_LINEUPS = {
    // Tartalék (fallback) értékek, ha valamelyik fülben üresen hagyod
    competition: "pl", // "pl" | "ucl" | "fa" | "efl"
    matchFixture: "Liverpool – Coventry City", // Párosítás
    matchSeason: "2026/27 • Meccsnapi kezdőcsapat",
    source: "Sofascore",
    manager: "Andoni Iraola",
    referee: "",

    // Tartalék sérültlista (ha a predicted/official alatt nincs saját)
    injured: [
        { num: 29, name: "Bradley Barcola", pos: "LW",  injury: "Láb (2027 január)" },
        { num: 22, name: "Hugo Ekitike",    pos: "ST",  injury: "Achilles-ín (2027 február)" },
        { num: 4,  name: "Virgil van Dijk", pos: "CB",  injury: "Térd probléma" },
        { num: 3,  name: "Wataru Endo",     pos: "CDM", injury: "Izom (2027 január)" },
        { num: 18, name: "Cody Gakpo",      pos: "LW",  injury: "Betegség" },
        { num: 23, name: "Victor Munoz",    pos: "RW",  injury: "Betegség" },
    ],

    predicted: {
        badge: "Lehetséges kezdő",
        isOfficial: false,
        showBench: false, // Lehetséges kezdőnél csak a sérültek látszanak
        showRatings: true,
        showBenchRatings: false,
        teamName: "Liverpool",
        teamRating: 7.23,
        competition: "pl",
        matchFixture: "Liverpool – Coventry City",
        matchSeason: "2026/27 • Meccsnapi kezdőcsapat",
        source: "Sofascore",
        // Lehetséges kezdő menedzsere és játékvezetője (külön)
        manager: "Andoni Iraola",
        referee: "Tony Harrington",
        injured: [
            { num: 29, name: "Bradley Barcola", pos: "LW",  injury: "Láb (2027 január)" },
            { num: 22, name: "Hugo Ekitike",    pos: "ST",  injury: "Achilles-ín (2027 február)" },
            { num: 4,  name: "Virgil van Dijk", pos: "CB",  injury: "Térd probléma" },
            { num: 3,  name: "Wataru Endo",     pos: "CDM", injury: "Izom (2027 január)" },
            { num: 18, name: "Cody Gakpo",      pos: "LW",  injury: "Betegség" },
            { num: 23, name: "Victor Munoz",    pos: "RW",  injury: "Betegség" },
        ],
        formation: "4-2-3-1",
        lines: [
            [
                { num: 14, name: "Isak", pos: "ST", rating: 7.03 },
            ],
            [
                { num: 7,  name: "Wirtz",      pos: "LW",  rating: 7.37 },
                { num: 8,  name: "Szoboszlai", pos: "CAM", rating: 7.35 },
                { num: 73, name: "Ngumoha",    pos: "RW",  rating: 7.09 },
            ],
            [
                { num: 42, name: "Nyoni",        pos: "CDM", rating: 7.07 },
                { num: 10, name: "Mac Allister", pos: "CDM", rating: 7.13 },
            ],
            [
                { num: 6,  name: "Kerkez",  pos: "LB", rating: 6.85 },
                { num: 5,  name: "Jacquet", pos: "CB", rating: 7.29 },
                { num: 33, name: "Araújo",  pos: "CB", rating: 7.04 },
                { num: 2,  name: "Gomez",   pos: "RB", rating: 6.83, captain: true },
            ],
            [
                { num: 1,  name: "Alisson", pos: "GK", rating: 7.13, gk: true },
            ],
        ],
        bench: [],
    },

    official: {
        badge: "Hivatalos kezdő",
        isOfficial: true,
        showBench: true,
        showRatings: true,
        showBenchRatings: true, // Meccs előtt állítsd false-ra, ha még nem kell csere-értékelés
        teamName: "Liverpool",
        teamRating: 7.83,
        competition: "pl",
        matchFixture: "Aston Villa – Liverpool",
        matchSeason: "2026/27 • Meccsnapi kezdőcsapat",
        source: "Sofascore",
        // Hivatalos kezdő menedzsere és játékvezetője (külön)
        manager: "Andoni Iraola",
        referee: "Andy Madley",
        injured: [
            { num: 22, name: "Hugo Ekitike",    pos: "ST",  injury: "Achilles-ín (2027 február)" },
            { num: 4,  name: "Virgil van Dijk", pos: "CB",  injury: "Térd probléma" },
            { num: 3,  name: "Wataru Endo",     pos: "CDM", injury: "Izom (2027 január)" },
            { num: 6,  name: "Kerkez Milos",    pos: "LB",  injury: "Összesített sárga lapok (1meccs)" },
            { num: 38, name: "Ryan Gravenberch",pos: "CDM", injury: "Sarok" },
            { num: 18, name: "Cody Gakpo",      pos: "LW",  injury: "Betegség" },
            { num: 23, name: "Victor Munoz",    pos: "RW",  injury: "Betegség" },
        ],
        formation: "4-2-3-1",
        lines: [
            [
                { num: 14, name: "Isak", pos: "ST", rating: 7.0 },
            ],
            [
                { num: 11, name: "Barcola",  pos: "LW",  rating: 6.7 },
                { num: 7,  name: "Wirtz",    pos: "CAM", rating: 9.3, goals: 1, assists: 2 },
                { num: 30, name: "Frimpong", pos: "RW",  rating: 6.8 },
            ],
            [
                { num: 42, name: "Nyoni",        pos: "CDM", rating: 9.3, motm: true, goals: 1 },
                { num: 10, name: "Mac Allister", pos: "CDM", rating: 6.3, goals: 1, yellowCard: true },
            ],
            [
                { num: 21, name: "Tsimikas",   pos: "LB", rating: 6.7 },
                { num: 5,  name: "Jacquet",    pos: "CB", rating: 7.0 },
                { num: 33, name: "Araujo",     pos: "CB", rating: 7.0, yellowCard: true },
                { num: 8,  name: "Szoboszlai", pos: "RB", rating: 7.9, captain: true, assists: 2 },
            ],
            [
                { num: 1,  name: "Alisson", pos: "GK", rating: 8.3, gk: true },
            ],
        ],
        // Fix 12 hely. Ha kevesebb csere van, írd be nyugodtan, hogy "NONE"
        bench: [
            { num: 25, name: "Giorgi Mamardashvili", pos: "GK" },
            { num: 73, name: "Rio Ngumoha",         pos: "LW",  rating: 7.7 },
            { num: 2,  name: "Joe Gomez",            pos: "CB",  rating: 7.1 },
            { num: 14, name: "Federico Chiesa",      pos: "RW",  rating: 7.6, goals: 1 },
            { num: 67, name: "Lewis Koumas",         pos: "ST",  rating: 7.5, goals: 1 },
            { num: 15, name: "Giovanni Leoni",       pos: "CB",  rating: 6.7 },
            { num: 44, name: "Luke Chambers",        pos: "LB" },
            { num: 53, name: "James McConnell",      pos: "CDM" },
            { num: 79, name: "Will Wright",          pos: "ST" },
            "NONE",
            "NONE",
            "NONE",
        ],
    },
};

const TOTW_DATA = {
    pl: {
        defaultRound: "mw18",
        rounds: {
            mw1: {
                roundLabel: "1. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (aug. 25.)",
                source: "Sofascore",
                teamRating: 8.25,
                manager: "",
                referee: "",
                formation: "3-4-2-1",
                lines: [
                    [{ num: 9, name: "J. Pedro", pos: "ST", rating: 7.9 }],
                    [
                        { num: 10, name: "C. Palmer",      pos: "CAM", rating: 9.0 },
                        { num: 13, name: "J. Hinshelwood", pos: "CAM", rating: 9.0 },
                    ],
                    [
                        { num: 29, name: "M. De Cuyper",     pos: "LM", rating: 8.2 },
                        { num: 22, name: "K. Dewsbury-Hall", pos: "CM", rating: 8.6 },
                        { num: 8,  name: "M. Ødegaard",      pos: "CM", rating: 8.4 },
                        { num: 17, name: "D. Gómez",         pos: "RM", rating: 8.3 },
                    ],
                    [
                        { num: 24, name: "N. Mendy",    pos: "CB", rating: 8.0 },
                        { num: 5,  name: "L. Dunk",     pos: "CB", rating: 7.7 },
                        { num: 44, name: "L. Vušković", pos: "CB", rating: 7.9 },
                    ],
                    [{ num: 1, name: "J. Pickford", pos: "GK", rating: 8.2, gk: true }],
                ],
                bench: [],
            },
            mw2: {
                roundLabel: "2. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (szept. 1.)",
                source: "Sofascore",
                teamRating: 8.64,
                manager: "",
                referee: "",
                formation: "4-5-1",
                lines: [
                    [{ num: 9, name: "J. Pedro", pos: "ST", rating: 8.3 }],
                    [
                        { num: 76, name: "N. Williams",  pos: "LM",  rating: 8.9 },
                        { num: 8,  name: "A. Scott",     pos: "CM",  rating: 8.5 },
                        { num: 8,  name: "B. Fernandes", pos: "CAM", rating: 10.0 },
                        { num: 34, name: "G. Xhaka",     pos: "CM",  rating: 8.4 },
                        { num: 10, name: "R. Cherki",    pos: "RM",  rating: 8.6 },
                    ],
                    [
                        { num: 3,  name: "L. Hall",      pos: "LB", rating: 9.7 },
                        { num: 6,  name: "J. Tarkowski", pos: "CB", rating: 8.1 },
                        { num: 5,  name: "J. Jacquet",   pos: "CB", rating: 8.2 },
                        { num: 2,  name: "A. Dedić",     pos: "RB", rating: 7.8 },
                    ],
                    [{ num: 1, name: "K. Scherpen", pos: "GK", rating: 8.5, gk: true }],
                ],
                bench: [],
            },
            mw3: {
                roundLabel: "3. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (szept. 7.)",
                source: "Sofascore",
                teamRating: 8.40,
                manager: "",
                referee: "",
                formation: "4-4-2",
                lines: [
                    [
                        { num: 14, name: "A. Isak",    pos: "ST", rating: 8.7 },
                        { num: 9,  name: "E. Haaland", pos: "ST", rating: 8.6 },
                    ],
                    [
                        { num: 16, name: "M. Tavernier", pos: "LM", rating: 8.3 },
                        { num: 8,  name: "M. Ødegaard",  pos: "CM", rating: 9.2 },
                        { num: 8,  name: "E. Anderson",  pos: "CM", rating: 8.5 },
                        { num: 11, name: "T. George",    pos: "RM", rating: 8.2 },
                    ],
                    [
                        { num: 3,  name: "T. Mitchell",  pos: "LB", rating: 8.8 },
                        { num: 15, name: "B. Thomas",    pos: "CB", rating: 8.4 },
                        { num: 44, name: "L. Vušković",  pos: "CB", rating: 8.0 },
                        { num: 4,  name: "R. Araújo",    pos: "RB", rating: 7.4 },
                    ],
                    [{ num: 99, name: "G. Donnarumma", pos: "GK", rating: 8.8, gk: true }],
                ],
                bench: [],
            },
            mw4: {
                roundLabel: "4. forduló",
                subtitle: "2026/27 • Premier League Hét csapata",
                source: "Sofascore",
                teamRating: 8.64,
                manager: "",
                referee: "",
                formation: "3-4-3",
                lines: [
                    [
                        { num: 16, name: "M. Tavernier", pos: "LW", rating: 8.3 },
                        { num: 9,  name: "E. Haaland",   pos: "ST", rating: 8.0 },
                        { num: 7,  name: "J. Rudoni",    pos: "RW", rating: 8.5 },
                    ],
                    [
                        { num: 7,  name: "K. Schade",   pos: "LM", rating: 8.5 },
                        { num: 37, name: "J. Garner",   pos: "CM", rating: 8.3 },
                        { num: 13, name: "P. Groß",     pos: "CM", rating: 8.7 },
                        { num: 11, name: "M. Belloumi", pos: "RM", rating: 8.5 },
                    ],
                    [
                        { num: 5,  name: "L. Dunk",         pos: "CB", rating: 9.1 },
                        { num: 6,  name: "J. P. van Hecke", pos: "CB", rating: 8.2 },
                        { num: 5,  name: "J. Jacquet",      pos: "CB", rating: 8.5 },
                    ],
                    [{ num: 1, name: "B. Verbruggen", pos: "GK", rating: 9.8, gk: true }],
                ],
                bench: [],
            },
            mw5: {
                roundLabel: "5. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (szept. 21.)",
                source: "Sofascore",
                teamRating: 8.55,
                manager: "",
                referee: "",
                formation: "3-2-4-1",
                lines: [
                    [{ num: 9, name: "B. Brobbey", pos: "ST", rating: 9.8 }],
                    [
                        { num: 10, name: "E. Buendía",     pos: "LAM", rating: 8.2 },
                        { num: 10, name: "R. Cherki",      pos: "CAM", rating: 8.0 },
                        { num: 10, name: "M. Gibbs-White", pos: "CAM", rating: 8.1 },
                        { num: 24, name: "A. Semenyo",     pos: "RAM", rating: 9.5 },
                    ],
                    [
                        { num: 13, name: "P. Groß",      pos: "CDM", rating: 8.4 },
                        { num: 8,  name: "E. Fernández", pos: "CDM", rating: 8.2 },
                    ],
                    [
                        { num: 5,  name: "E. Pinnock",  pos: "CB", rating: 8.2 },
                        { num: 15, name: "B. Thomas",   pos: "CB", rating: 8.1 },
                        { num: 4,  name: "J. Schuster", pos: "CB", rating: 8.5 },
                    ],
                    [{ num: 31, name: "S. Lammens", pos: "GK", rating: 8.6, gk: true }],
                ],
                bench: [],
            },
            mw6: {
                roundLabel: "6. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (okt. 13.)",
                source: "Sofascore",
                teamRating: 8.50,
                manager: "",
                referee: "",
                formation: "4-3-3",
                lines: [
                    [
                        { num: 11, name: "J. Doku",   pos: "LW", rating: 8.7 },
                        { num: 9,  name: "J. Pedro",  pos: "ST", rating: 8.5 },
                        { num: 19, name: "B. Mbeumo", pos: "RW", rating: 8.5 },
                    ],
                    [
                        { num: 22, name: "K. Dewsbury-Hall", pos: "CM", rating: 8.4 },
                        { num: 6,  name: "J. Henderson",     pos: "CM", rating: 9.4 },
                        { num: 10, name: "R. Cherki",        pos: "CM", rating: 8.6 },
                    ],
                    [
                        { num: 3,  name: "T. Mitchell",  pos: "LB", rating: 7.8 },
                        { num: 15, name: "B. Thomas",    pos: "CB", rating: 8.3 },
                        { num: 6,  name: "J. Tarkowski", pos: "CB", rating: 8.8 },
                        { num: 24, name: "F. Kadıoğlu",  pos: "RB", rating: 7.9 },
                    ],
                    [{ num: 99, name: "G. Donnarumma", pos: "GK", rating: 8.4, gk: true }],
                ],
                bench: [],
            },
            mw7: {
                roundLabel: "7. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (okt. 20.)",
                source: "Sofascore",
                teamRating: 8.66,
                manager: "",
                referee: "",
                formation: "4-4-2",
                lines: [
                    [
                        { num: 9, name: "Evanilson",  pos: "ST", rating: 8.9 },
                        { num: 9, name: "E. Haaland", pos: "ST", rating: 9.9 },
                    ],
                    [
                        { num: 17, name: "A. Iwobi",    pos: "LM", rating: 9.8 },
                        { num: 10, name: "J. Maddison", pos: "CM", rating: 8.0 },
                        { num: 47, name: "P. Foden",    pos: "CM", rating: 8.2 },
                        { num: 7,  name: "P. Neto",     pos: "RM", rating: 9.7 },
                    ],
                    [
                        { num: 4,  name: "O. Boscagli",     pos: "LB", rating: 8.2 },
                        { num: 6,  name: "G. Magalhães",    pos: "CB", rating: 8.0 },
                        { num: 23, name: "J. Hill",         pos: "CB", rating: 8.6 },
                        { num: 6,  name: "J. P. van Hecke", pos: "RB", rating: 8.2 },
                    ],
                    [{ num: 22, name: "R. Roefs", pos: "GK", rating: 7.6, gk: true }],
                ],
                bench: [],
            },
            mw8: {
                roundLabel: "8. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (okt. 26.)",
                source: "Sofascore",
                teamRating: 8.56,
                manager: "",
                referee: "",
                formation: "3-4-3",
                lines: [
                    [
                        { num: 11, name: "M. Tel",     pos: "LW", rating: 8.1 },
                        { num: 15, name: "N. Jackson", pos: "ST", rating: 9.3 },
                        { num: 14, name: "O. Bobb",    pos: "RW", rating: 8.2 },
                    ],
                    [
                        { num: 3,  name: "L. Davis",    pos: "LM", rating: 8.1 },
                        { num: 19, name: "J. Enciso",   pos: "CM", rating: 8.3 },
                        { num: 41, name: "D. Rice",     pos: "CM", rating: 8.2 },
                        { num: 11, name: "M. Belloumi", pos: "RM", rating: 8.2 },
                    ],
                    [
                        { num: 6,  name: "G. Magalhães", pos: "CB", rating: 9.0 },
                        { num: 5,  name: "J. Jacquet",   pos: "CB", rating: 8.3 },
                        { num: 23, name: "J. Hill",      pos: "CB", rating: 9.5 },
                    ],
                    [{ num: 1, name: "Z. Suzuki", pos: "GK", rating: 9.0, gk: true }],
                ],
                bench: [],
            },
            mw9: {
                roundLabel: "9. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (nov. 3.)",
                source: "Sofascore",
                teamRating: 8.65,
                manager: "",
                referee: "",
                formation: "3-4-3",
                lines: [
                    [
                        { num: 11, name: "J. Doku",     pos: "LW", rating: 9.1 },
                        { num: 15, name: "N. Jackson",  pos: "ST", rating: 8.5 },
                        { num: 9,  name: "O. McBurnie", pos: "RW", rating: 8.4 },
                    ],
                    [
                        { num: 26, name: "A. Robertson",  pos: "LM", rating: 8.6 },
                        { num: 7,  name: "J. Rudoni",     pos: "CM", rating: 7.9 },
                        { num: 19, name: "J. Enciso",    pos: "CM", rating: 8.0 },
                        { num: 34, name: "J. Acheampong", pos: "RM", rating: 8.3 },
                    ],
                    [
                        { num: 4,  name: "E. Konsa",        pos: "CB", rating: 8.7 },
                        { num: 29, name: "W. Fofana",       pos: "CB", rating: 8.6 },
                        { num: 6,  name: "J. P. van Hecke", pos: "CB", rating: 9.8 },
                    ],
                    [{ num: 1, name: "B. Verbruggen", pos: "GK", rating: 9.6, gk: true }],
                ],
                bench: [],
            },
            mw10: {
                roundLabel: "10. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (nov. 9.)",
                source: "Sofascore",
                teamRating: 8.50,
                manager: "",
                referee: "",
                formation: "4-1-3-2",
                lines: [
                    [
                        { num: 9,  name: "L. Delap", pos: "ST", rating: 9.0 },
                        { num: 11, name: "T. Barry", pos: "ST", rating: 8.6 },
                    ],
                    [
                        { num: 7,  name: "F. Wirtz",     pos: "LM",  rating: 8.3 },
                        { num: 8,  name: "B. Fernandes", pos: "CAM", rating: 8.2 },
                        { num: 23, name: "J. Murphy",    pos: "RM",  rating: 8.2 },
                    ],
                    [{ num: 13, name: "P. Groß", pos: "CDM", rating: 8.5 }],
                    [
                        { num: 13, name: "P. Dorgu",        pos: "LB", rating: 8.4 },
                        { num: 44, name: "L. Vušković",     pos: "CB", rating: 8.2 },
                        { num: 6,  name: "J. P. van Hecke", pos: "CB", rating: 8.2 },
                        { num: 6,  name: "S. Ajayi",        pos: "RB", rating: 8.9 },
                    ],
                    [{ num: 1, name: "J. Trafford", pos: "GK", rating: 8.7, gk: true }],
                ],
                bench: [],
            },
            mw11: {
                roundLabel: "11. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (nov. 24.)",
                source: "Sofascore",
                teamRating: 8.85,
                manager: "",
                referee: "",
                formation: "4-1-4-1",
                lines: [
                    [{ num: 9, name: "O. McBurnie", pos: "ST", rating: 8.7 }],
                    [
                        { num: 73, name: "R. Ngumoha",   pos: "LM", rating: 10.0 },
                        { num: 16, name: "M. Tavernier", pos: "CM", rating: 9.1 },
                        { num: 7,  name: "F. Wirtz",     pos: "CM", rating: 10.0 },
                        { num: 20, name: "N. Madueke",   pos: "RM", rating: 8.6 },
                    ],
                    [{ num: 27, name: "V. Janelt", pos: "CDM", rating: 9.2 }],
                    [
                        { num: 23, name: "K. Lewis-Potter", pos: "LB", rating: 9.2 },
                        { num: 24, name: "A. Silva",        pos: "CB", rating: 8.2 },
                        { num: 23, name: "J. Hill",         pos: "CB", rating: 8.2 },
                        { num: 23, name: "P. Porro",        pos: "RB", rating: 8.0 },
                    ],
                    [{ num: 1, name: "C. Walton", pos: "GK", rating: 9.2, gk: true }],
                ],
                bench: [],
            },
            mw12: {
                roundLabel: "12. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (nov. 30.)",
                source: "Sofascore",
                teamRating: 8.70,
                manager: "",
                referee: "",
                formation: "4-1-3-2",
                lines: [
                    [
                        { num: 9,  name: "E. Haaland", pos: "ST", rating: 8.2 },
                        { num: 19, name: "C. Wilson",  pos: "ST", rating: 8.2 },
                    ],
                    [
                        { num: 36, name: "S. Longstaff", pos: "LM",  rating: 9.2 },
                        { num: 10, name: "J. Maddison",  pos: "CAM", rating: 9.2 },
                        { num: 19, name: "D. Ouattara",  pos: "RM",  rating: 9.1 },
                    ],
                    [{ num: 8, name: "A. Scott", pos: "CDM", rating: 8.3 }],
                    [
                        { num: 3,  name: "L. Davis",        pos: "LB", rating: 8.4 },
                        { num: 4,  name: "S. van den Berg", pos: "CB", rating: 7.9 },
                        { num: 6,  name: "J. P. van Hecke", pos: "CB", rating: 9.4 },
                        { num: 33, name: "M. Kayode",       pos: "RB", rating: 7.7 },
                    ],
                    [{ num: 1, name: "L. Horníček", pos: "GK", rating: 10.0, gk: true }],
                ],
                bench: [],
            },
            mw13: {
                roundLabel: "13. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (dec. 4.)",
                source: "Sofascore",
                teamRating: 8.36,
                manager: "",
                referee: "",
                formation: "4-2-3-1",
                lines: [
                    [{ num: 19, name: "D. Ouattara", pos: "ST", rating: 8.4 }],
                    [
                        { num: 15, name: "H. Barnes", pos: "LW",  rating: 9.1 },
                        { num: 7,  name: "F. Wirtz",  pos: "CAM", rating: 8.5 },
                        { num: 10, name: "E. Eze",    pos: "RW",  rating: 8.1 },
                    ],
                    [
                        { num: 22, name: "V. Torp",  pos: "CDM", rating: 8.1 },
                        { num: 22, name: "R. Yates", pos: "CDM", rating: 8.2 },
                    ],
                    [
                        { num: 24, name: "F. Kadıoğlu", pos: "LB", rating: 8.2 },
                        { num: 3,  name: "C. Bassey",   pos: "CB", rating: 8.3 },
                        { num: 4,  name: "V. van Dijk", pos: "CB", rating: 8.0 },
                        { num: 4,  name: "B. White",    pos: "RB", rating: 7.9 },
                    ],
                    [{ num: 1, name: "B. Verbruggen", pos: "GK", rating: 9.1, gk: true }],
                ],
                bench: [],
            },
            mw14: {
                roundLabel: "14. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (dec. 7.)",
                source: "Sofascore",
                teamRating: 8.61,
                manager: "",
                referee: "",
                formation: "3-2-4-1",
                lines: [
                    [{ num: 14, name: "J. Mateta", pos: "ST", rating: 8.4 }],
                    [
                        { num: 17, name: "I. Mbaye",     pos: "LAM", rating: 8.7 },
                        { num: 10, name: "Y. Pino",      pos: "CAM", rating: 8.4 },
                        { num: 8,  name: "B. Fernandes", pos: "CAM", rating: 10.0 },
                        { num: 11, name: "M. Belloumi",  pos: "RAM", rating: 8.3 },
                    ],
                    [
                        { num: 16, name: "A. Santos",  pos: "CDM", rating: 8.3 },
                        { num: 25, name: "M. Caicedo", pos: "CDM", rating: 8.4 },
                    ],
                    [
                        { num: 6,  name: "G. Magalhães", pos: "CB", rating: 8.2 },
                        { num: 25, name: "O. Diomande",  pos: "CB", rating: 8.2 },
                        { num: 44, name: "L. Vušković",  pos: "CB", rating: 8.7 },
                    ],
                    [{ num: 1, name: "K. Tzolakis", pos: "GK", rating: 8.8, gk: true }],
                ],
                bench: [],
            },
            mw15: {
                roundLabel: "15. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (dec. 15.)",
                source: "Sofascore",
                teamRating: 8.74,
                manager: "",
                referee: "",
                formation: "3-2-4-1",
                lines: [
                    [{ num: 19, name: "M. Fernández-Pardo", pos: "ST", rating: 8.9 }],
                    [
                        { num: 18, name: "J. Manzambi", pos: "LAM", rating: 8.7 },
                        { num: 7,  name: "F. Wirtz",    pos: "CAM", rating: 8.8 },
                        { num: 8,  name: "M. Ødegaard", pos: "CAM", rating: 8.8 },
                        { num: 27, name: "Alysson",     pos: "RAM", rating: 8.8 },
                    ],
                    [
                        { num: 8,  name: "E. Anderson", pos: "CDM", rating: 8.4 },
                        { num: 41, name: "D. Rice",     pos: "CDM", rating: 8.9 },
                    ],
                    [
                        { num: 33, name: "D. Burn",        pos: "CB", rating: 8.2 },
                        { num: 5,  name: "D. Affengruber", pos: "CB", rating: 7.9 },
                        { num: 44, name: "L. Vušković",    pos: "CB", rating: 8.5 },
                    ],
                    [{ num: 1, name: "J. Trafford", pos: "GK", rating: 9.9, gk: true }],
                ],
                bench: [],
            },
            mw16: {
                roundLabel: "16. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (dec. 22.)",
                source: "Sofascore",
                teamRating: 8.92,
                manager: "",
                referee: "",
                formation: "3-4-3",
                lines: [
                    [
                        { num: 18, name: "C. Gakpo",   pos: "LW", rating: 10.0 },
                        { num: 9,  name: "E. Haaland", pos: "ST", rating: 8.6 },
                        { num: 17, name: "D. Osorio",  pos: "RW", rating: 8.7 },
                    ],
                    [
                        { num: 15, name: "H. Barnes",    pos: "LM", rating: 10.0 },
                        { num: 8,  name: "B. Fernandes", pos: "CM", rating: 9.2 },
                        { num: 13, name: "P. Groß",      pos: "CM", rating: 9.5 },
                        { num: 17, name: "D. Gómez",     pos: "RM", rating: 10.0 },
                    ],
                    [
                        { num: 3,  name: "R. Dias",         pos: "CB", rating: 7.8 },
                        { num: 44, name: "L. Vušković",     pos: "CB", rating: 7.7 },
                        { num: 6,  name: "J. P. van Hecke", pos: "CB", rating: 8.0 },
                    ],
                    [{ num: 1, name: "B. Verbruggen", pos: "GK", rating: 8.7, gk: true }],
                ],
                bench: [],
            },
            mw17: {
                roundLabel: "17. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (dec. 28.)",
                source: "Sofascore",
                teamRating: 8.41,
                manager: "",
                referee: "",
                formation: "4-1-3-2",
                lines: [
                    [
                        { num: 9, name: "E. Haaland", pos: "ST", rating: 8.4 },
                        { num: 9, name: "J. Pedro",   pos: "ST", rating: 9.7 },
                    ],
                    [
                        { num: 19, name: "N. Sadiki",  pos: "LM",  rating: 8.7 },
                        { num: 10, name: "C. Palmer",  pos: "CAM", rating: 8.5 },
                        { num: 73, name: "R. Ngumoha", pos: "RM",  rating: 9.2 },
                    ],
                    [{ num: 8, name: "E. Anderson", pos: "CDM", rating: 8.4 }],
                    [
                        { num: 13, name: "L. O'Nien",   pos: "LB", rating: 7.8 },
                        { num: 15, name: "J. Egan",     pos: "CB", rating: 7.8 },
                        { num: 4,  name: "K. Danso",    pos: "CB", rating: 7.9 },
                        { num: 19, name: "A. Ouattara", pos: "RB", rating: 7.9 },
                    ],
                    [{ num: 31, name: "A. Kinský", pos: "GK", rating: 8.4, gk: true }],
                ],
                bench: [],
            },
            mw18: {
                roundLabel: "18. forduló",
                subtitle: "2026/27 • Premier League Hét csapata (dec. 31.)",
                source: "Sofascore",
                teamRating: 8.69,
                manager: "",
                referee: "",
                formation: "4-3-2-1",
                lines: [
                    [{ num: 11, name: "M. Rashford", pos: "ST", rating: 8.2 }],
                    [
                        { num: 27, name: "M. Rogers", pos: "LAM", rating: 8.7 },
                        { num: 7,  name: "F. Wirtz",  pos: "RAM", rating: 9.3 },
                    ],
                    [
                        { num: 42, name: "T. Nyoni",   pos: "CM", rating: 9.3 },
                        { num: 25, name: "M. Caicedo", pos: "CM", rating: 9.5 },
                        { num: 19, name: "A. Stach",   pos: "CM", rating: 9.2 },
                    ],
                    [
                        { num: 2,  name: "J. Justin",       pos: "LB", rating: 7.9 },
                        { num: 4,  name: "S. van den Berg", pos: "CB", rating: 8.4 },
                        { num: 30, name: "N. Elvedi",       pos: "CB", rating: 8.6 },
                        { num: 8, name: "D. Szoboszlai",   pos: "RB", rating: 7.9 },
                    ],
                    [{ num: 1, name: "Alisson", pos: "GK", rating: 8.3, gk: true }],
                ],
                bench: [],
            },
        },
    },
    ucl: {
        defaultRound: "md6",
        rounds: {
            md6: {
                roundLabel: "6. játéknap",
                subtitle: "2026/27 • Bajnokok Ligája Hét csapata",
                source: "Sofascore",
                teamRating: 9.03,
                manager: "",
                referee: "",
                formation: "4-1-3-2",
                lines: [
                    [
                        { num:10, name: "K.Mbappé", pos: "ST", rating: 9.7 },
                        { num: 53, name: "B.A. Yilmaz",  pos: "ST", rating: 9.1 },
                    
                    ],
                    [
                        { num: 29,  name: "B.Barcola",   pos: "LW",  rating: 9.2 },
                        { num: 42, name: "M.Gomes",        pos: "CAM", rating: 9.4 },
                        { num: 10, name: "F.Thauvin", pos: "RW",  rating: 10 },
                    ],
                    [ { num: 10, name: "P.Gueye", pos: "CDM",  rating: 8.9 },],
                    [
                    
                        { num: 4,  name: "D.Jurásek", pos: "LB", rating: 10 },
                        { num: 5,  name: "M.matvienko",  pos: "CB", rating: 8.4 },
                        { num: 30, name: "A.Obispo", pos: "CB", rating: 8.4 },
                        { num: 30, name: "I.Ganiou", pos: "RB", rating: 8.0 },
                    ],
                    [{ num: 1, name: "D.Costa", pos: "GK", rating: 8.3, gk: true }],
                ],
                bench: [],
            },
             md5: {
                roundLabel: "5. játéknap",
                subtitle: "2026/27 • Bajnokok Ligája Hét csapata",
                source: "Sofascore",
                teamRating: 8.88,
                manager: "",
                referee: "",
                formation: "4-4-2",
                lines: [
                    [
                        { num:10, name: "K.Mbappé", pos: "ST", rating: 9.5 },
                        { num: 53, name: "A.Isak",  pos: "ST", rating: 9.5 },
                    
                    ],
                    [
                        { num: 29,  name: "A.Nusa",   pos: "LM",  rating: 9.0 },
                        { num: 42, name: "J.Bellingham",pos: "CM", rating: 8.9 },
                        { num: 10, name: "R.Rosario", pos: "CM",  rating: 9.3 },
                        { num: 10, name: "T.Buchanan", pos: "RM",  rating: 8.4 },
                    ],
                    [
                    
                        { num: 4,  name: "D.Raum", pos: "LB", rating: 8.5 },
                        { num: 5,  name: "L.Costa",  pos: "CB", rating: 8.5 },
                        { num: 30, name: "X.Mbuyamba", pos: "CB", rating: 8.4 },
                        { num: 30, name: "F.Valverde", pos: "RB", rating: 9.1 },
                    ],
                    [{ num: 1, name: "Alisson", pos: "GK", rating: 8.6, gk: true }],
                ],
                bench: [],
            },
            md4: {
                roundLabel: "4. játéknap",
                subtitle: "2026/27 • Bajnokok Ligája Hét csapata",
                source: "Sofascore",
                teamRating: 9.07,
                manager: "",
                referee: "",
                formation: "4-2-3-1",
                lines: [
                    [
                        { num:10, name: "A.Doubikas", pos: "ST", rating: 10 },
                    
                    ],
                    [
                        { num: 29,  name: "D.Doué",   pos: "LW",  rating: 9.2 },
                        { num: 42, name: "A.Batrakov",pos: "CAM", rating: 9.3 },
                        { num: 10, name: "K.Jorgensen", pos: "RW",  rating: 8.9 },
                    ],
                    [
                        { num:10, name: "F.Ruiz", pos: "CDM", rating: 10 },
                        { num:10, name: "J.Neves", pos: "CDM", rating: 9.4 },
                    ],
                    [
                    
                        { num: 4,  name: "A.Brown", pos: "LB", rating: 8.6 },
                        { num: 5,  name: "J.Bednarek",  pos: "CB", rating: 8.3 },
                        { num: 30, name: "Y.Bisseck", pos: "CB", rating: 8.2 },
                        { num: 30, name: "K.Laimer", pos: "RB", rating: 8.9 },
                    ],
                    [{ num: 1, name: "Y.Sommer", pos: "GK", rating: 9.0, gk: true }],
                ],
                bench: [],
            },
            md3: {
                roundLabel: "3. játéknap",
                subtitle: "2026/27 • Bajnokok Ligája Hét csapata",
                source: "Sofascore",
                teamRating: 9.09,
                manager: "",
                referee: "",
                formation: "3-2-4-1",
                lines: [
                    [
                        { num:10, name: "S.Guirassy", pos: "ST", rating: 8.0 },
                    
                    ],
                    [
                        { num: 29,  name: "D.Doué",   pos: "LAM",  rating: 9.2 },
                        { num: 42, name: "N.Paz",pos: "CAM", rating: 9.9 },
                        { num: 10, name: "P.Foden", pos: "CAM",  rating: 10 },
                        { num:10, name: "R.Ngumoha", pos: "RAM", rating: 9.7 },
                    ],
                    [
                        { num:10, name: "S.McTominay", pos: "CDM", rating: 9.1 },
                        { num:10, name: "A.Mac Allister", pos: "CDM", rating: 9.1 },
                    ],
                    [
                    
                        
                        { num: 5,  name: "M.Hermoso",  pos: "CB", rating: 8.6 },
                        { num: 30, name: "L.Balerdi", pos: "CB", rating: 8.4 },
                        { num: 30, name: "D.Ghilardi", pos: "CB", rating: 8.5},
                    ],
                    [{ num: 1, name: "Y.Sommer", pos: "GK", rating: 9.5, gk: true }],
                ],
                bench: [],
            },
            md2: {
                roundLabel: "2. játéknap",
                subtitle: "2026/27 • Bajnokok Ligája Hét csapata",
                source: "Sofascore",
                teamRating: 9.2,
                manager: "",
                referee: "",
                formation: "4-1-3-2",
                lines: [
                    [
                        { num:10, name: "H.Kane", pos: "ST", rating: 9.2 },
                        { num: 29,  name: "N.Jackson",   pos: "ST",  rating: 9.5 },
                    ],
                    [
                        { num: 29,  name: "B.Barcola",   pos: "LM",  rating: 10 },
                        { num: 42, name: "D.Doué",pos: "CAM", rating: 9.4 },
                        { num: 10, name: "L.Yamal", pos: "RM",  rating: 9.4 },
                    ],
                    [
                        { num:10, name: "R.Barkley", pos: "CDM", rating: 8.7 },
                    ],
                    [
                    
                        { num: 29,  name: "M.Araújo",   pos: "LB",  rating: 8.5 },
                        { num: 5,  name: "J.Chabot",  pos: "CB", rating: 9.3 },
                        { num: 30, name: "R.Araújo", pos: "CB", rating: 8.4 },
                        { num: 30, name: "J.Frimpong", pos: "RB", rating: 9.2},
                    ],
                    [{ num: 1, name: "S.Pokatilov", pos: "GK", rating: 9.7, gk: true }],
                ],
                bench: [],
            },
            md1: {
                roundLabel: "1. játéknap",
                subtitle: "2026/27 • Bajnokok Ligája Hét csapata",
                source: "Sofascore",
                teamRating: 9.43,
                manager: "",
                referee: "",
                formation: "3-1-4-2",
                lines: [
                    [
                        { num:10, name: "E.Demirovic", pos: "ST", rating: 9.9 },
                        { num: 29,  name: "O.Dembélé",   pos: "ST",  rating: 10 },
                    ],
                    [
                        { num: 29,  name: "F.Torres",   pos: "LAM",  rating: 10 },
                        { num: 29,  name: "Raphinha",   pos: "CAM",  rating: 9.8 },
                        { num: 42, name: "M.Olise",pos: "CAM", rating: 10 },
                        { num: 10, name: "L.Yamal", pos: "RAM",  rating: 10 },
                    ],
                    [
                        { num:10, name: "F.Ruiz", pos: "CDM", rating: 8.9 },
                    ],
                    [
                    
                        { num: 5,  name: "L.Martínez",  pos: "CB", rating: 8.6 },
                        { num: 30, name: "A.Ribeiro", pos: "CB", rating: 8.2 },
                        { num: 30, name: "M.Bartra", pos: "CB", rating: 8.9},
                    ],
                    [{ num: 1, name: "D.Costa", pos: "GK", rating: 9.5, gk: true }],
                ],
                bench: [],
            },
        },
    },
    fa: {
        defaultRound: "r3",
        rounds: {
            r3: {
                roundLabel: "3. forduló",
                subtitle: "2026/27 • FA Cup Hét csapata(MÉG NEM VOLT MECCS RANDOM NEVEK VANNAK BENN CSAK LIVERPOOLI)",
                source: "Sofascore",
                teamRating: 7.85,
                manager: "",
                referee: "",
                formation: "4-2-3-1",
                lines: [
                    [{ num: 67, name: "Koumas", pos: "ST", rating: 8.2 }],
                    [
                        { num: 73, name: "Ngumoha",    pos: "LW",  rating: 7.9 },
                        { num: 8,  name: "Szoboszlai", pos: "CAM", rating: 8.1 },
                        { num: 14, name: "Chiesa",     pos: "RW",  rating: 8.0 },
                    ],
                    [
                        { num: 42, name: "Nyoni",     pos: "CDM", rating: 7.7 },
                        { num: 53, name: "McConnell", pos: "CDM", rating: 7.5 },
                    ],
                    [
                        { num: 44, name: "Chambers", pos: "LB", rating: 7.5 },
                        { num: 15, name: "Leoni",    pos: "CB", rating: 7.6 },
                        { num: 2,  name: "Gomez",    pos: "CB", rating: 7.8 },
                        { num: 30, name: "Frimpong", pos: "RB", rating: 7.7 },
                    ],
                    [{ num: 25, name: "Mamardashvili", pos: "GK", rating: 8.0, gk: true }],
                ],
                bench: [],
            },
        },
    },
    efl: {
        defaultRound: "qf",
        rounds: {
            qf: {
                roundLabel: "Negyeddöntő",
                subtitle: "2026/27 • EFL Cup Hét csapata",
                source: "Sofascore",
                teamRating: 8.59,
                manager: "",
                referee: "",
                formation: "4-2-3-1",
                lines: [
                    [{ num: 14, name: "T.Barry", pos: "ST", rating: 9.0 },

                    ],
                    [
                        { num: 11, name: "R.Ait-Nouri",      pos: "LW",  rating: 8.4 },
                        { num: 7,  name: "R.Cherki",        pos: "CAM", rating: 10 },
                        { num: 30, name: "V.Munoz",     pos: "RW",  rating: 9.6 },
                    ],
                    [
                        { num: 42, name: "J.Garner",        pos: "CDM", rating: 8.4 },
                        { num: 10, name: "T.Nyoni", pos: "CDM", rating: 8.6 },
                    ],
                    [
                        { num: 6,  name: "M.Nunes",     pos: "LB", rating: 8.8 },
                        { num: 5,  name: "M.Keane",    pos: "CB", rating: 7.9 },
                        { num: 33, name: "R.Dias",     pos: "CB", rating: 8.2 },
                        { num: 8,  name: "R.Lewis", pos: "RB", rating: 8.1 },
                    ],
                    [{ num: 1, name: "J.Pickford", pos: "GK", rating: 7.5, gk: true },
                        
                    ],
                ],
                bench: [],
            },
             4: {
                roundLabel: "4.forduló",
                subtitle: "2026/27 • EFL Cup Hét csapata",
                source: "Sofascore",
                teamRating: 8.42,
                manager: "",
                referee: "",
                formation: "4-3-1-2",
                lines: [
                    [{ num: 14, name: "T.Barry", pos: "ST", rating: 8.9 },
                     { num: 11, name: "G.Rutter",      pos: "ST",  rating: 9.2 },
                    ],
                    [
                        { num: 11, name: "M.Odegaard",      pos: "CAM",  rating: 8.6 }, 
                    ],
                    [
                        { num: 30, name: "J.Henderson",     pos: "CM",  rating: 8.4 },
                        { num: 30, name: "H.Hackney",     pos: "CM",  rating: 8.2 },
                        { num: 42, name: "A.Philips",        pos: "CM", rating: 8.3 },
                    ],
                    [
                        { num: 6,  name: "M.Gillesphey",     pos: "LB", rating: 8.3 },
                        { num: 5,  name: "M.Pennington",    pos: "CB", rating: 8.2 },
                        { num: 33, name: "B.Diakité",     pos: "CB", rating: 8.3 },
                        { num: 8,  name: "J.Sánchez", pos: "RB", rating: 7.9 },
                    ],
                    [{ num: 1, name: "M.Di Gregorio", pos: "GK", rating: 8.4, gk: true },

                    ],
                ],
                bench: [],
            },
            3: {
                roundLabel: "3.forduló",
                subtitle: "2026/27 • EFL Cup Hét csapata",
                source: "Sofascore",
                teamRating: 8.80,
                manager: "",
                referee: "",
                formation: "3-4-3",
                lines: [
                    [   { num: 14, name: "D.Ormerod", pos: "LW", rating: 8.9 },
                        { num: 11, name: "J.Larsen",      pos: "ST",  rating: 9.6 },
                        { num: 6,  name: "F.Samba",     pos: "RW", rating: 8.7 },
                    ],
                    [
                        { num: 30, name: "R.Cleary",     pos: "LM",  rating: 9.4 },
                        { num: 30, name: "R.Christie",     pos: "CM",  rating: 10 },
                        { num: 42, name: "C.Palmer",        pos: "CM", rating: 8.8 },
                        { num: 6,  name: "Allan",     pos: "RM", rating: 8.9 },
                    ],
                    [
                        { num: 5,  name: "H.Ahanor",    pos: "CB", rating: 8.1 },
                        { num: 33, name: "A.Silva",     pos: "CB", rating: 7.9 },
                        { num: 8,  name: "P.O'Connor", pos: "CB", rating: 8.3 },
                    ],
                    [{ num: 1, name: "J.Pereira", pos: "GK", rating: 8.3, gk: true },

                    ],
                ],
                bench: [],
            },
             2: {
                roundLabel: "2.forduló",
                subtitle: "2026/27 • EFL Cup Hét csapata",
                source: "Sofascore",
                teamRating: 8.92,
                manager: "",
                referee: "",
                formation: "3-1-4-2",
                lines: [
                    [   { num: 14, name: "C.Evans", pos: "ST", rating: 8.5 },
                        { num: 11, name: "T.Barry",      pos: "ST",  rating: 9.4 },
                    ],
                    [
                        { num: 30, name: "H.Barnes",  pos: "LAM",  rating: 9.4 },
                        { num: 42, name: "M.Núnez",  pos: "CAM", rating: 8.9 },
                        { num: 6,  name: "T.Bayliss",     pos: "CAM", rating: 8.7 },
                        { num: 6,  name: "B.Johnson",     pos: "RAM", rating: 8.5 },
                    ],
                    [   { num: 6,  name: "V.Torp",     pos: "CDM", rating: 8.7 }, 

                    ],
                    [
                        { num: 5,  name: "N.Collins",    pos: "CB", rating: 9.6 },
                        { num: 33, name: "J.Cooper",     pos: "CB", rating: 8.9 },
                        { num: 8,  name: "S.Olagunju", pos: "CB", rating: 8.3 },
                    ],
                    [{ num: 1, name: "J.McCracken", pos: "GK", rating: 9.3, gk: true },

                    ],
                ],
                bench: [],
            },
            1: {
                roundLabel: "1.forduló",
                subtitle: "2026/27 • EFL Cup Hét csapata",
                source: "Sofascore",
                teamRating: 8.76,
                manager: "",
                referee: "",
                formation: "3-4-1-2",
                lines: [
                    [   { num: 14, name: "M.Touré", pos: "ST", rating: 8.7 },
                        { num: 11, name: "Y.Salech",      pos: "ST",  rating: 8.8 },
                    ],
                    [   { num: 6,  name: "B.House",     pos: "CDM", rating: 8.5 }, 

                    ],
                    [
                        { num: 30, name: "M.Bola",  pos: "LAM",  rating: 8.9 },
                        { num: 42, name: "J.Powell",  pos: "CM", rating: 9.0 },
                        { num: 6,  name: "K.McLean",     pos: "CM", rating: 8.4 },
                        { num: 6,  name: "J.Neufville",     pos: "RAM", rating: 8.3 },
                    ],
                    [
                        { num: 5,  name: "K.Watts",    pos: "CB", rating: 8.4 },
                        { num: 33, name: "C.Okoli",     pos: "CB", rating: 8.7 },
                        { num: 8,  name: "S.Rooney", pos: "CB", rating: 8.7 },
                    ],
                    [{ num: 1, name: "J.Ward", pos: "GK", rating: 10, gk: true },

                    ],
                ],
                bench: [],
            },
        },
    },
};

const pitchBoard = document.getElementById("pitchBoard");
const benchSection = document.getElementById("benchSection");
const benchList = document.getElementById("benchList");
const benchMeta = document.getElementById("benchMeta");
const injurySection = document.getElementById("injurySection");
const injuryList = document.getElementById("injuryList");
const injuryMeta = document.getElementById("injuryMeta");
const formationLabel = document.getElementById("formationLabel");
const lineupNote = document.getElementById("lineupNote");
const statusBadge = document.getElementById("statusBadge");
const matchTitle = document.getElementById("matchTitle");
const matchMeta = document.getElementById("matchMeta");
const sourceBadge = document.getElementById("sourceBadge");
const modeButtons = document.querySelectorAll(".mode-btn");

const totwToolbar = document.getElementById("totwToolbar");
const totwRoundSelect = document.getElementById("totwRoundSelect");
const totwRoundBadge = document.getElementById("totwRoundBadge");

let currentTotwComp = "pl";
const selectedTotwRounds = {
    pl:  TOTW_DATA.pl.defaultRound,
    ucl: TOTW_DATA.ucl.defaultRound,
    fa:  TOTW_DATA.fa.defaultRound,
    efl: TOTW_DATA.efl.defaultRound,
};

// Alsó tájékoztató szöveg elrejtése
if (lineupNote) {
    lineupNote.style.display = "none";
}

function getRatingTier(rating) {
    const val = Number(rating);
    if (!Number.isFinite(val)) return "";
    if (val >= 9.0) return "rating-blue";
    if (val >= 8.0) return "rating-cyan";
    if (val >= 7.0) return "rating-green";
    if (val >= 6.5) return "rating-yellow";
    if (val >= 6.0) return "rating-orange";
    return "rating-red";
}

function formatRating(rating) {
    const val = Number(rating);
    if (!Number.isFinite(val)) return "";
    return Number.isInteger(val) ? val.toFixed(1) : String(val);
}

function computeTeamAverage(lines) {
    const ratings = (lines || [])
        .flat()
        .map(p => Number(p?.rating))
        .filter(n => Number.isFinite(n));
    if (!ratings.length) return "";
    const avg = ratings.reduce((sum, n) => sum + n, 0) / ratings.length;
    return avg.toFixed(2);
}

function buildEventPills(player, isOfficial, compact = false) {
    if (!isOfficial || !player) return "";
    const goals = Math.max(0, Number(player.goals) || 0);
    const assists = Math.max(0, Number(player.assists) || 0);
    const yellowCount = Math.max(
        0,
        Number(player.yellowCards) || (player.yellowCard ? 1 : 0)
    );
    const hasSecondYellow = Boolean(player.secondYellow);
    const hasRedCard = Boolean(player.redCard || player.red || hasSecondYellow);
    const parts = [];

    if (goals > 0) {
        parts.push(
            `<span class="event-pill event-goal" title="Gól">${goals > 1 ? `⚽×${goals}` : "⚽"}</span>`
        );
    }
    if (assists > 0) {
        parts.push(
            `<span class="event-pill event-assist" title="Gólpassz">${assists > 1 ? `👟×${assists}` : "👟"}</span>`
        );
    }
    if (yellowCount > 0 && !hasSecondYellow) {
        parts.push(
            `<span class="event-pill event-yellow" title="Sárga lap">${yellowCount > 1 ? `🟨×${yellowCount}` : "🟨"}</span>`
        );
    }
    if (hasSecondYellow) {
        parts.push(
            `<span class="event-pill event-second-yellow" title="Második sárga lap után kiállítva">🟨🟥</span>`
        );
    } else if (hasRedCard) {
        parts.push(
            `<span class="event-pill event-red" title="Piros lap">🟥</span>`
        );
    }

    if (!parts.length) return "";
    const cls = compact ? "bench-events" : "player-events";
    return `<div class="${cls}">${parts.join("")}</div>`;
}

function renderModeFromData(data, activeButtonKey, activeCompKey = "") {
    const isOfficial = Boolean(data.isOfficial);
    const isTotw = activeButtonKey === "totw";
    const showCaptainBadge = !isTotw;
    const showMotmBadge = isOfficial && !isTotw;

    const competitionKey = data.competition || MATCH_LINEUPS.competition || "";
    const compName = COMPETITION_LABELS[competitionKey] || competitionKey || "";
    const fixtureText = data.matchFixture ?? MATCH_LINEUPS.matchFixture ?? "";
    const seasonText = data.matchSeason ?? MATCH_LINEUPS.matchSeason ?? "";
    const sourceText = data.source ?? MATCH_LINEUPS.source ?? "";
    const managerName = data.manager ?? MATCH_LINEUPS.manager ?? "";
    const refereeName = data.referee ?? MATCH_LINEUPS.referee ?? "";
    const managerLabel = data.managerLabel || "Menedzser";
    const refereeLabel = data.refereeLabel || "Játékvezető";

    if (pitchBoard) {
        pitchBoard.classList.toggle("is-totw", isTotw);
    }

    if (matchTitle) {
        matchTitle.textContent = isTotw
            ? `${compName || "Hét csapata"} • Hét csapata`
            : `Liverpool FC${compName ? ` • ${compName}` : ""}`;
    }

    if (matchMeta) {
        matchMeta.textContent = fixtureText
            ? `${seasonText} • ${fixtureText}`
            : seasonText;
    }

    if (sourceBadge) {
        sourceBadge.style.display = sourceText ? "inline-flex" : "none";
        sourceBadge.textContent = sourceText ? `Forrás: ${sourceText}` : "";
    }

    if (statusBadge) {
        statusBadge.textContent = data.badge;
        statusBadge.classList.toggle("official", isOfficial);
    }

    if (formationLabel) {
        formationLabel.textContent = `Formáció: ${data.formation}`;
    }

    if (pitchBoard) {
        const showRatings = data.showRatings !== false;
        const teamName = data.teamName || "Liverpool";
        const avgText = Number.isFinite(Number(data.teamRating))
            ? Number(data.teamRating).toFixed(2)
            : computeTeamAverage(data.lines);
        const avgTier = avgText ? getRatingTier(avgText) : "";

        const teamRatingHtml = showRatings && avgText
            ? `<div class="pitch-team-rating ${avgTier}">${teamName} ${avgText}</div>`
            : "";

        const linesHtml = (data.lines || []).map(line => `
            <div class="pitch-line">
                ${line.map(p => {
                    const hasRating = showRatings && Number.isFinite(Number(p.rating));
                    const tier = hasRating ? getRatingTier(p.rating) : "";
                    const isMotm = showMotmBadge && Boolean(p.motm);
                    const isCaptain = showCaptainBadge && Boolean(p.captain);
                    const hasRedCard = isOfficial && Boolean(p.redCard || p.red || p.secondYellow);
                    return `
                        <div class="player-token ${p.gk ? "gk" : ""} ${isCaptain ? "is-captain" : ""} ${isMotm ? "is-motm" : ""} ${hasRedCard ? "is-red-card" : ""}">
                            ${isMotm ? `<span class="motm-badge" title="A meccs embere">★</span>` : ""}
                            ${isCaptain ? `<span class="captain-badge" title="Csapatkapitány">C</span>` : ""}
                            <div class="player-num">#${p.num}</div>
                            <div class="player-name">${p.name}</div>
                            <div class="player-pos">${p.pos}</div>
                            ${buildEventPills(p, isOfficial, false)}
                            ${hasRating ? `<div class="player-rating ${tier}">${formatRating(p.rating)}</div>` : ""}
                        </div>
                    `;
                }).join("")}
            </div>
        `).join("");

        const managerHtml = managerName
            ? `<div class="pitch-corner pitch-corner-bl"><span class="pitch-corner-label">${managerLabel}</span><span>${managerName}</span></div>`
            : "";

        const refereeHtml = refereeName
            ? `<div class="pitch-corner pitch-corner-br"><span class="pitch-corner-label">${refereeLabel}</span><span>${refereeName}</span></div>`
            : "";

        pitchBoard.innerHTML = `${teamRatingHtml}${linesHtml}${managerHtml}${refereeHtml}`;
    }

    if (benchSection) {
        const showBench = Boolean(data.showBench);
        benchSection.style.display = showBench ? "block" : "none";

        if (showBench && benchList) {
            const rawBench = Array.isArray(data.bench) ? data.bench : [];
            const slots = Array.from({ length: 12 }, (_, i) => rawBench[i] ?? "NONE");
            const showBenchRatings = Boolean(data.showBenchRatings);
            let realPlayerCount = 0;

            benchList.innerHTML = slots.map((p, i) => {
                const isNone = !p || (typeof p === "string" && p.trim().toUpperCase() === "NONE");
                if (isNone) {
                    return `
                        <li class="bench-empty">
                            <span>${i + 1}. NONE</span>
                            <span>—</span>
                        </li>
                    `;
                }
                realPlayerCount++;
                const hasRating = showBenchRatings && Number.isFinite(Number(p.rating));
                const tier = hasRating ? getRatingTier(p.rating) : "";
                const isMotm = showMotmBadge && Boolean(p.motm);
                const isCaptain = showCaptainBadge && Boolean(p.captain);
                return `
                    <li>
                        <span>
                            ${i + 1}. #${p.num} ${p.name}
                            ${isCaptain ? `<span class="inline-cap">C</span>` : ""}
                            ${isMotm ? `<span class="bench-motm" title="A meccs embere">★</span>` : ""}
                            ${buildEventPills(p, isOfficial, true)}
                        </span>
                        <span class="bench-right">
                            ${hasRating ? `<span class="bench-rating ${tier}">${formatRating(p.rating)}</span>` : ""}
                            <span>${p.pos}</span>
                        </span>
                    </li>
                `;
            }).join("");

            if (benchMeta) {
                benchMeta.textContent = `${realPlayerCount} fő • 5 csere`;
            }
        }
    }

    const injuredPlayers = isTotw
        ? []
        : (Array.isArray(data.injured)
            ? data.injured
            : (Array.isArray(MATCH_LINEUPS.injured) ? MATCH_LINEUPS.injured : []));

    if (injurySection && injuryList) {
        injurySection.style.display = injuredPlayers.length ? "block" : "none";
        injuryList.innerHTML = injuredPlayers.map(p => `
            <li class="injury-item">
                <div class="injury-top">
                    <span>#${p.num} ${p.name}</span>
                    <span class="injury-pos">${p.pos}</span>
                </div>
                <div class="injury-reason">${p.injury || "Sérült"}</div>
            </li>
        `).join("");

        if (injuryMeta) {
            injuryMeta.textContent = `${injuredPlayers.length} fő`;
        }
    }

    modeButtons.forEach(btn => {
        const btnMode = btn.dataset.mode;
        const btnComp = btn.dataset.comp || "";
        const active = isTotw
            ? (btnMode === "totw" && btnComp === activeCompKey)
            : (btnMode === activeButtonKey);
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
    });
}

function renderMode(modeKey) {
    if (totwToolbar) totwToolbar.style.display = "none";
    const data = MATCH_LINEUPS[modeKey] || MATCH_LINEUPS.predicted;
    renderModeFromData(data, modeKey);
}

function populateTotwRounds(compKey) {
    const compBlock = TOTW_DATA[compKey];
    if (!compBlock || !totwRoundSelect) return;

    const entries = Object.entries(compBlock.rounds || {});
    totwRoundSelect.innerHTML = entries
        .map(([roundKey, roundObj]) =>
            `<option value="${roundKey}">${roundObj.roundLabel || roundKey}</option>`
        )
        .join("");

    const activeRound =
        selectedTotwRounds[compKey] && compBlock.rounds[selectedTotwRounds[compKey]]
            ? selectedTotwRounds[compKey]
            : (compBlock.defaultRound || entries[0]?.[0] || "");

    selectedTotwRounds[compKey] = activeRound;
    totwRoundSelect.value = activeRound;
}

function renderTotw(compKey, roundKey) {
    currentTotwComp = TOTW_DATA[compKey] ? compKey : "pl";
    const compMeta = TOTW_COMPETITIONS.find(c => c.key === currentTotwComp);
    const compBlock = TOTW_DATA[currentTotwComp];
    if (!compBlock) return;

    populateTotwRounds(currentTotwComp);
    const resolvedRound =
        (roundKey && compBlock.rounds[roundKey]) ? roundKey : selectedTotwRounds[currentTotwComp];
    selectedTotwRounds[currentTotwComp] = resolvedRound;
    if (totwRoundSelect) totwRoundSelect.value = resolvedRound;

    const roundData = compBlock.rounds[resolvedRound];
    if (!roundData) return;

    if (totwToolbar) totwToolbar.style.display = "flex";
    if (totwRoundBadge) {
        totwRoundBadge.textContent = `${compMeta?.label || currentTotwComp.toUpperCase()} • ${roundData.roundLabel || resolvedRound}`;
    }

    const adapted = {
        badge: `${compMeta?.label || currentTotwComp.toUpperCase()} • Hét csapata`,
        isOfficial: true,
        showBench: false,
        showRatings: true,
        showBenchRatings: false,
        teamName: "TOTW",
        teamRating: roundData.teamRating,
        competition: currentTotwComp,
        matchFixture: roundData.roundLabel || resolvedRound,
        matchSeason: roundData.subtitle || "2026/27 • Hét csapata",
        source: roundData.source || "Sofascore",
        manager: roundData.manager || "",
        referee: roundData.referee || "",
        formation: roundData.formation || "4-3-3",
        lines: roundData.lines || [],
        bench: [],
        injured: [],
    };

    renderModeFromData(adapted, "totw", currentTotwComp);
}

modeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const mode = btn.dataset.mode;
        if (mode === "totw") {
            const comp = btn.dataset.comp || "pl";
            renderTotw(comp, selectedTotwRounds[comp]);
        } else {
            renderMode(mode);
        }
    });
});

if (totwRoundSelect) {
    totwRoundSelect.addEventListener("change", () => {
        renderTotw(currentTotwComp, totwRoundSelect.value);
    });
}

renderMode("predicted");