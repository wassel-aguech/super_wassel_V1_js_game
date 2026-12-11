/* ============================================================
   SUPER WASSEL - Catalogue des jeux
   Pour ajouter un jeu :
   1. Déposer le fichier HTML dans ce dossier.
   2. Ajouter sa cover dans covers/<slug>.jpg.
   3. Ajouter une entrée dans window.SW_GAMES ci-dessous.
   ============================================================ */

window.SW_CATEGORIES = [
  { name: "2D",        icon: "🎮", desc: "Pixel-art et jeux en flat",      c1: "#38bdf8", c2: "#6366f1" },
  { name: "3D",        icon: "🧊", desc: "Mondes en volume",               c1: "#a855f7", c2: "#ec4899" },
  { name: "Action",    icon: "💥", desc: "Réflexes et adrénaline",         c1: "#ff3d6e", c2: "#ff9a00" },
  { name: "Course",    icon: "🏎️", desc: "Vitesse et circuits",            c1: "#22d3ee", c2: "#3b82f6" },
  { name: "Aventure",  icon: "🗺️", desc: "Explore et découvre",            c1: "#34d399", c2: "#facc15" },
  { name: "Arcade",    icon: "🕹️", desc: "Scores et records",              c1: "#facc15", c2: "#ef4444" },
  { name: "Puzzle",    icon: "🧩", desc: "Réfléchis, déduis",              c1: "#8b5cf6", c2: "#22d3ee" },
  { name: "Sport",     icon: "⚽", desc: "Stades et compétition",          c1: "#f97316", c2: "#ef4444" },
  { name: "Chasse",    icon: "🎯", desc: "Vise juste, enchaîne",           c1: "#f59e0b", c2: "#ef4444" },
  { name: "Survie",    icon: "🧟", desc: "Tiens le plus longtemps",        c1: "#84cc16", c2: "#22c55e" },
  { name: "Guerre",    icon: "🎖️", desc: "Missions et combats",           c1: "#64748b", c2: "#ef4444" },
  { name: "Stratégie", icon: "🏰", desc: "Défends ton territoire",         c1: "#0ea5e9", c2: "#8b5cf6" },
  { name: "Tower Defense", icon: "🛡️", desc: "Tours, vagues et défense",   c1: "#14b8a6", c2: "#0ea5e9" },
  { name: "Casino",    icon: "🎰", desc: "Jetons virtuels et fun",         c1: "#fbbf24", c2: "#f43f5e" }
];

window.SW_GAMES = [
  {
    slug: "happy-farm",
    title: "Happy Farm — La Ferme Heureuse",
    file: "happy-farm.html",
    desc: "Cultive tes champs, récolte des légumes, élève des animaux et développe ta ferme.",
    cats: ["2D", "Aventure", "Stratégie"],
    c1: "#75b94a", c2: "#f4c85a",
    cover: "covers/happy-farm.svg",
    isNew: true
  },
  {
    slug: "super-wassel",
    title: "Super Wassel",
    file: "super_wassel_V1_js_game/index.html",
    desc: "Plateforme rétro en 5 niveaux : cours, saute, dash et tire.",
    cats: ["2D", "Aventure", "Arcade"],
    c1: "#22d3ee", c2: "#8b5cf6",
    cover: "covers/super-wassel.jpg",
    featured: true
  },
  {
    slug: "wassel-racer-2050",
    title: "Wassel Racer 2050",
    file: "wassel-racer-2050.html",
    desc: "Course nocturne dans Neo-Kairo, 5 rivaux, drift et nitro.",
    cats: ["3D", "Course"],
    c1: "#0ea5e9", c2: "#6366f1",
    featured: true
  },
  {
    slug: "aether-isle-2050",
    title: "Aether Isle 2050",
    file: "aether-isle-2050-pro.html",
    desc: "Explore une île céleste, collecte les cristaux et affronte le boss.",
    cats: ["3D", "Aventure", "Action"],
    c1: "#38bdf8", c2: "#a855f7",
    featured: true
  },
  {
    slug: "neon-survivors",
    title: "Neon Survivors",
    file: "jeu-2d-neon-survivors-pro.html",
    desc: "Survis aux hordes néon et terrasse le boss.",
    cats: ["2D", "Survie", "Action", "Arcade"],
    c1: "#ff3d6e", c2: "#8b5cf6",
    featured: true
  },
  {
    slug: "boxe-reelle-3d",
    title: "Boxe Réelle 3D",
    file: "jeu-3d-boxe-reel.html",
    desc: "Enchaîne jab, direct, crochet et uppercut sur le ring.",
    cats: ["3D", "Sport", "Action"],
    c1: "#f97316", c2: "#ef4444",
    featured: true
  },
  {
    slug: "storm-corsair",
    title: "Storm Corsair",
    file: "storm-corsair-pro.html",
    desc: "Pilote un navire pirate, améliore-le et affronte le Kraken.",
    cats: ["3D", "Aventure", "Action"],
    c1: "#14b8a6", c2: "#0ea5e9",
    featured: true
  },
  {
    slug: "stumble-royale-2050",
    title: "Stumble Royale 2050",
    file: "stumble-royale-2050.html",
    desc: "Course d'obstacles contre 11 concurrents, qualifie-toi dans les 6 premiers.",
    cats: ["3D", "Course", "Arcade"],
    c1: "#f472b6", c2: "#8b5cf6",
    featured: true
  },
  {
    slug: "superwassel-rush",
    title: "SuperWassel Rush",
    file: "superwassel-rush.html",
    desc: "Esquive le trafic, frôle les voitures et ramasse les pièces.",
    cats: ["3D", "Course", "Arcade"],
    c1: "#f59e0b", c2: "#ef4444",
    featured: true
  },
  {
    slug: "space-defender-3d",
    title: "Space Defender 3D",
    file: "space-defender-3d.html",
    desc: "Défends la galaxie, détruis les vagues et affronte le boss.",
    cats: ["3D", "Action", "Arcade"],
    c1: "#6366f1", c2: "#22d3ee"
  },
  {
    slug: "cyber-dash",
    title: "Cyber Dash",
    file: "jeu-2d-cyber-dash-pro.html",
    desc: "Dash dans un monde cyber, esquive et tranche les ennemis.",
    cats: ["2D", "Action", "Arcade"],
    c1: "#22d3ee", c2: "#a855f7"
  },
  {
    slug: "wassel-zombie-survival-pro",
    title: "Wassel Zombie Survival Pro",
    file: "wassel-zombie-survival-pro.html",
    desc: "Survis aux vagues de zombies et tiens le plus longtemps possible.",
    cats: ["3D", "Survie", "Action"],
    c1: "#84cc16", c2: "#16a34a"
  },
  {
    slug: "roo-2050",
    title: "ROO 2050",
    file: "roo-2050.html",
    desc: "Pilote Roo, kangourou-boxeur au jetpack, à travers 5 stages.",
    cats: ["2D", "Action", "Aventure", "Arcade"],
    c1: "#f59e0b", c2: "#22d3ee"
  },
  {
    slug: "hyper-tunnel-pro",
    title: "Hyper Tunnel Pro",
    file: "jeu-3d-hyper-tunnel-pro.html",
    desc: "Tire, esquive et active le turbo dans un tunnel futuriste.",
    cats: ["3D", "Action", "Arcade"],
    c1: "#8b5cf6", c2: "#ec4899"
  },
  {
    slug: "shadow-blade-2050",
    title: "Shadow Blade 2050",
    file: "shadow-blade-2050-pro.html",
    desc: "Combat dans une ville cyberpunk, améliore tes modules et affronte le boss.",
    cats: ["2D", "Action", "Aventure"],
    c1: "#6366f1", c2: "#ef4444"
  },
  {
    slug: "wassel-tank-war",
    title: "Wassel Tank War",
    file: "wassel-tank-war.html",
    desc: "Mène ton char et tes soldats contre chars et hélicoptères.",
    cats: ["3D", "Action", "Guerre"],
    c1: "#64748b", c2: "#f59e0b"
  },
  {
    slug: "pluie-etoiles",
    title: "Pluie d'Étoiles",
    file: "jeu-2d-pluie-etoiles.html",
    desc: "Attrape les étoiles, enchaîne les combos et évite les pierres.",
    cats: ["2D", "Arcade"],
    c1: "#22d3ee", c2: "#facc15"
  },
  {
    slug: "jet-surge",
    title: "Jet Surge",
    file: "jet-surge-pro.html",
    desc: "Pilote un jet, franchis les portes et garde la première place.",
    cats: ["3D", "Course", "Arcade"],
    c1: "#0ea5e9", c2: "#22d3ee"
  },
  {
    slug: "super-wassel-penalty-2050",
    title: "Super Wassel Penalty 2050",
    file: "super-wassel-penalty-2050.html",
    desc: "Tirs au but dans un stade futuriste, 5 penaltys contre un gardien intelligent.",
    cats: ["3D", "Sport", "Arcade"],
    c1: "#22c55e", c2: "#0ea5e9"
  },
  {
    slug: "neon-dodge-pro",
    title: "Neon Dodge Pro",
    file: "neon-dodge-pro.html",
    desc: "Esquive les obstacles néon et bats ton record.",
    cats: ["2D", "Arcade", "Action"],
    c1: "#ff3d6e", c2: "#facc15"
  },
  {
    slug: "star-strike-pro",
    title: "Star Strike Pro",
    file: "star-strike-pro.html",
    desc: "Affronte des vagues spatiales, protège ta coque et bombarde les ennemis.",
    cats: ["3D", "Action", "Arcade"],
    c1: "#a855f7", c2: "#f59e0b"
  },
  {
    slug: "operation-sable",
    title: "Opération Sable",
    file: "operation-sable.html",
    desc: "Missions de guerre 2D : tire, recharges et lance des grenades.",
    cats: ["2D", "Action", "Guerre"],
    c1: "#f59e0b", c2: "#ef4444"
  },
  {
    slug: "wassel-vol",
    title: "Wassel Vol",
    file: "wassel-vol.html",
    desc: "Pilote ton avion, traverse un maximum d'anneaux et évite la mer.",
    cats: ["3D", "Course", "Arcade"],
    c1: "#38bdf8", c2: "#34d399"
  },
  {
    slug: "gardiens-du-val",
    title: "Gardiens du Val",
    file: "gardiens-du-val.html",
    desc: "Place tes tours, résiste aux vagues et protège le val.",
    cats: ["2D", "Stratégie", "Tower Defense", "Aventure"],
    c1: "#34d399", c2: "#facc15"
  },
  {
    slug: "course-neon-3d",
    title: "Course Néon 3D",
    file: "jeu-3d-course-neon.html",
    desc: "Change de voie, saute les blocs et ramasse les pièces.",
    cats: ["3D", "Course", "Arcade"],
    c1: "#22d3ee", c2: "#3b82f6"
  },
  {
    slug: "superwassel-casino",
    title: "SuperWassel Casino",
    file: "superwassel-casino.html",
    desc: "Machine à sous, roulette et dés dans un casino futuriste.",
    cats: ["2D", "Casino"],
    c1: "#fbbf24", c2: "#f43f5e"
  },
  {
    slug: "gate-runner-pro",
    title: "Gate Runner Pro",
    file: "gate-runner-pro.html",
    desc: "Traverse les portes, agrandis ta foule et finis le niveau.",
    cats: ["2D", "Course", "Arcade"],
    c1: "#34d399", c2: "#22d3ee"
  },
  {
    slug: "space-shooter-pro",
    title: "Space Shooter Pro",
    file: "space-shooter-pro.html",
    desc: "Pilote ton vaisseau et tire automatiquement sur les ennemis.",
    cats: ["2D", "Action", "Arcade"],
    c1: "#8b5cf6", c2: "#22d3ee"
  },
  {
    slug: "bunker-3d-hd",
    title: "Bunker 3D HD",
    file: "bunker-3d-hd.html",
    desc: "Infiltration FPS : avance dans le bunker, vise et tire.",
    cats: ["3D", "Action", "Guerre"],
    c1: "#64748b", c2: "#ef4444"
  },
  {
    slug: "neon-drift",
    title: "Neon Drift",
    file: "jeu-3d-neon-drift.html",
    desc: "Drifte, dépasse et utilise le nitro pour survivre.",
    cats: ["3D", "Course", "Arcade"],
    c1: "#ec4899", c2: "#22d3ee"
  },
  {
    slug: "super-wassel-arcade",
    title: "Super Wassel Arcade",
    file: "super-wassel-arcade.html",
    desc: "Snake 2D et Cube Runner 3D dans une compilation arcade.",
    cats: ["2D", "3D", "Arcade"],
    c1: "#facc15", c2: "#8b5cf6"
  },
  {
    slug: "pulse-dash-pro",
    title: "Pulse Dash Pro",
    file: "pulse-dash-pro.html",
    desc: "Cours le plus loin possible en esquivant les obstacles.",
    cats: ["2D", "Course", "Arcade"],
    c1: "#22d3ee", c2: "#84cc16"
  },
  {
    slug: "cyber-rush-pro",
    title: "Cyber Rush Pro",
    file: "cyber-rush-pro.html",
    desc: "Fonce dans un tunnel cyber, collecte les cellules et bats ton record.",
    cats: ["3D", "Course", "Arcade"],
    c1: "#0ea5e9", c2: "#a855f7"
  },
  {
    slug: "shadow-blade-pro",
    title: "Shadow Blade Pro",
    file: "shadow-blade-pro.html",
    desc: "Enchaîne les combos et terrasse les boss à la lame.",
    cats: ["2D", "Action", "Arcade"],
    c1: "#ef4444", c2: "#6366f1"
  },
  {
    slug: "superwassel-slots",
    title: "SuperWassel Slots",
    file: "superwassel-slots.html",
    desc: "Lance les rouleaux, décroche les bonus et enchaîne les spins.",
    cats: ["2D", "Casino"],
    c1: "#fbbf24", c2: "#f97316"
  },
  {
    slug: "super-wassel-war-arcade-2050",
    title: "Super Wassel War Arcade 2050",
    file: "super-wassel-war-arcade-2050.html",
    desc: "Arcade de guerre futuriste, repousse les vagues ennemies.",
    cats: ["3D", "Guerre", "Action", "Arcade"],
    c1: "#ef4444", c2: "#64748b"
  },
  {
    slug: "stack-tower-pro",
    title: "Stack Tower Pro",
    file: "stack-tower-pro.html",
    desc: "Empile les blocs avec précision et construis la plus haute tour.",
    cats: ["3D", "Arcade", "Puzzle"],
    c1: "#8b5cf6", c2: "#22d3ee"
  },
  {
    slug: "tempete-de-feu",
    title: "Tempête de Feu",
    file: "tempete-de-feu.html",
    desc: "Pilote un chasseur, mitraille et bombarde, puis abats le bombardier géant.",
    cats: ["2D", "Action", "Guerre"],
    c1: "#f97316", c2: "#ef4444"
  },
  {
    slug: "wassel-racing-pro",
    title: "Wassel Racing Pro",
    file: "wassel-racing-pro.html",
    desc: "Choisis ta couleur, frôle les voitures et active le nitro.",
    cats: ["3D", "Course", "Arcade"],
    c1: "#22d3ee", c2: "#f43f5e"
  },
  {
    slug: "arena-shooter-pro",
    title: "Arena Shooter Pro",
    file: "arena-shooter-pro.html",
    desc: "Survis aux vagues d'ennemis dans une arène néon.",
    cats: ["2D", "Action", "Arcade"],
    c1: "#ff3d6e", c2: "#ff9a00"
  },
  {
    slug: "void-survivors-pro",
    title: "Void Survivors Pro",
    file: "void-survivors-pro.html",
    desc: "Survis dans le vide, élimine les ennemis et monte de niveau.",
    cats: ["2D", "Survie", "Action"],
    c1: "#6366f1", c2: "#84cc16"
  },
  {
    slug: "super-wassel-adventure-2050",
    title: "Super Wassel Adventure 2050",
    file: "super-wassel-adventure-2050.html",
    desc: "Aventure 3D : explore, combats et trouve les trésors.",
    cats: ["3D", "Aventure", "Action"],
    c1: "#f59e0b", c2: "#22d3ee"
  },
  {
    slug: "wassel-horse-race-2050",
    title: "Wassel Horse Race 2050",
    file: "wassel-horse-race-2050.html",
    desc: "Hippodrome holographique, 5 pur-sang et 4 haies à franchir.",
    cats: ["3D", "Sport", "Course"],
    c1: "#a855f7", c2: "#fbbf24"
  },
  {
    slug: "lumen-link",
    title: "Lumen Link",
    file: "lumen-link.html",
    desc: "Relie les paires de lumens sur une grille néon et résous douze niveaux de puzzle.",
    cats: ["2D", "Puzzle", "Arcade"],
    c1: "#22d3ee", c2: "#a855f7",
    cover: "covers/lumen-link.jpg"
  },
  {
    slug: "nano-defense-2050",
    title: "Nano Defense 2050",
    file: "nano-defense-2050.html",
    desc: "Place tes tourelles, améliore-les et défends le cœur nano pendant douze vagues.",
    cats: ["2D", "Stratégie", "Tower Defense", "Action"],
    c1: "#34d399", c2: "#22d3ee",
    cover: "covers/nano-defense-2050.jpg"
  },
  {
    slug: "neon-ascent-3d",
    title: "Neon Ascent 3D",
    file: "neon-ascent-3d.html",
    desc: "Grimpe une tour néon, saute de plateforme en plateforme et collecte les noyaux d'énergie.",
    cats: ["3D", "Arcade", "Aventure"],
    c1: "#22d3ee", c2: "#8b5cf6",
    cover: "covers/neon-ascent-3d.jpg"
  },
  {
    slug: "cyber-hoops-3d",
    title: "Cyber Hoops 3D",
    file: "cyber-hoops-3d.html",
    desc: "Marque un maximum de paniers en 60 secondes et enchaîne les séries sur un terrain néon.",
    cats: ["3D", "Sport", "Arcade"],
    c1: "#fb923c", c2: "#fbbf24",
    cover: "covers/cyber-hoops-3d.jpg"
  },
  {
    slug: "neon-2048",
    title: "Néon 2048",
    file: "neon-2048.html",
    desc: "Fusionne les tuiles lumineuses jusqu'à atteindre 2048.",
    cats: ["2D", "Puzzle"],
    c1: "#8b5cf6", c2: "#22d3ee",
    cover: "covers/neon-2048.jpg"
  },
  {
    slug: "snake-neon",
    title: "Snake Néon",
    file: "snake-neon.html",
    desc: "Le serpent classique en néon : mange, grandis, accélère.",
    cats: ["2D", "Arcade"],
    c1: "#22c55e", c2: "#22d3ee",
    cover: "covers/snake-neon.jpg"
  },
  {
    slug: "wassel-basket",
    title: "Wassel Basket",
    file: "wassel-basket.html",
    desc: "Vise, glisse, tire : 60 secondes pour marquer un max de paniers.",
    cats: ["2D", "Sport", "Arcade"],
    c1: "#f97316", c2: "#ef4444",
    cover: "covers/wassel-basket.jpg"
  },
  {
    slug: "turbo-lane",
    title: "Turbo Lane",
    file: "turbo-lane.html",
    desc: "Autoroute néon : esquive le trafic et pulvérise tout en nitro.",
    cats: ["2D", "Course", "Action"],
    c1: "#ec4899", c2: "#6366f1",
    cover: "covers/turbo-lane.jpg"
  },
  {
    slug: "casse-briques-neon",
    title: "Casse-Briques Néon",
    file: "casse-briques-neon.html",
    desc: "Casse-briques néon : 8 niveaux, bonus, multi-balles et laser.",
    cats: ["2D", "Action", "Arcade"],
    c1: "#38bdf8", c2: "#a855f7",
    cover: "covers/casse-briques-neon.jpg"
  },
  {
    slug: "neon-tower-3d",
    title: "Neon Tower 3D",
    file: "neon-tower-3d.html",
    desc: "Tower defense 3D : construis tes tourelles et repousse douze vagues de drones.",
    cats: ["3D", "Tower Defense", "Stratégie", "Action"],
    c1: "#22d3ee", c2: "#8b5cf6",
    cover: "covers/neon-tower-3d.jpg",
    isNew: true
  },
  {
    slug: "wassel-strike-3d",
    title: "Wassel Strike 3D",
    file: "wassel-strike-3d.html",
    desc: "Arène 3D : esquive, tire et survis aux vagues de drones et aux boss.",
    cats: ["3D", "Action", "Arcade"],
    c1: "#ff3d6e", c2: "#8b5cf6",
    cover: "covers/wassel-strike-3d.jpg",
    isNew: true
  },
  {
    slug: "wassel-football-3d",
    title: "Wassel Football 3D",
    file: "wassel-football-3d.html",
    desc: "Vise la lucarne, charge ta frappe et trompe le gardien sur dix tirs.",
    cats: ["3D", "Sport", "Action"],
    c1: "#34d399", c2: "#22d3ee",
    cover: "covers/wassel-football-3d.jpg",
    isNew: true
  },
  {
    slug: "sky-hunter-2050",
    title: "Sky Hunter 2050",
    file: "sky-hunter-2050.html",
    desc: "Chasse aux oiseaux néon : enchaîne les tirs, évite le hibou protégé.",
    cats: ["2D", "Chasse", "Action", "Arcade"],
    c1: "#ffd23f", c2: "#ff7a1a",
    cover: "covers/sky-hunter-2050.jpg",
    isNew: true
  }
];

// Couvertures WebP déjà présentes dans le dépôt (les JPG restent disponibles en secours).
window.SW_WEBP_COVERS = ["aether-isle-2050","arena-shooter-pro","boxe-reelle-3d","bunker-3d-hd","casse-briques-neon","course-neon-3d","cyber-dash","cyber-hoops-3d","cyber-rush-pro","gardiens-du-val","gate-runner-pro","hyper-tunnel-pro","jet-surge","lumen-link","nano-defense-2050","neon-2048","neon-ascent-3d","neon-dodge-pro","neon-drift","neon-survivors","operation-sable","pluie-etoiles","pulse-dash-pro","roo-2050","shadow-blade-2050","shadow-blade-pro","snake-neon","space-defender-3d","space-shooter-pro","stack-tower-pro","star-strike-pro","storm-corsair","stumble-royale-2050","super-wassel","super-wassel-adventure-2050","super-wassel-arcade","super-wassel-penalty-2050","super-wassel-war-arcade-2050","superwassel-casino","superwassel-rush","superwassel-slots","tempete-de-feu","turbo-lane","void-survivors-pro","wassel-basket","wassel-horse-race-2050","wassel-racer-2050","wassel-racing-pro","wassel-tank-war","wassel-vol","wassel-zombie-survival-pro","neon-tower-3d","wassel-strike-3d","wassel-football-3d","sky-hunter-2050"];
