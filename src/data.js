// Tout le contenu du portfolio est ici : modifiez ce fichier pour mettre à jour le site.

export const profile = {
  name: "Ahamed Seidou",
  role: "Développeur web full-stack junior.",
  availability: "Disponible pour un poste junior ou un stage",
  intro:
    "Fraîchement diplômé en Systèmes Informatiques et Logiciels, je conçois des applications web complètes avec React, Node.js, PHP et PostgreSQL, de l'interface jusqu'au déploiement. Basé à Cotonou (Akpakpa), au Bénin.",
  email: "seydouahamed9@gmail.com",
  phoneDisplay: "+229 01 69 00 73 00",
  phone: "+2290169007300",
  whatsapp: "https://wa.me/2290169007300",
  github: "https://github.com/Ahamed311",
  githubLabel: "github.com/Ahamed311",
};

export const nav = [
  { label: "À propos", href: "#apropos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Parcours", href: "#parcours" },
];

export const ticker = [
  "React", "Node.js", "PostgreSQL", "JavaScript", "TypeScript",
  "PHP", "Next.js", "MySQL", "Git & GitHub",
];

export const about = {
  title: "Rigoureux, curieux, et prêt à construire.",
  paragraphs: [
    "Jeune diplômé en Systèmes Informatiques et Logiciels (licence obtenue en juin 2026), je suis spécialisé dans le développement web full-stack et la conception de bases de données.",
    "Ma première expérience en gestion logistique m'a appris la rigueur, le suivi et le respect des délais. Motivé et autonome, je cherche une équipe où contribuer à des projets concrets et progresser rapidement.",
  ],
  facts: [
    ["Localisation", "Akpakpa, Cotonou — Bénin"],
    ["Formation", "Licence SIL — UATM-GASA, 2026"],
    ["Langues", "Français, Anglais"],
    ["Centres d'intérêt", "Football, tennis, musique"],
  ],
};

export const skills = [
  { title: "Front-end", desc: "Interfaces web réactives et responsives.",
    tags: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Back-end", desc: "API REST, logique serveur et traitement des données.",
    tags: ["Node.js", "Express", "NestJS", "PHP", "API REST"] },
  { title: "Bases de données", desc: "Conception, modélisation et gestion de bases relationnelles.",
    tags: ["PostgreSQL", "MySQL", "Prisma", "Modélisation"] },
  { title: "Méthodes", desc: "De l'analyse au suivi de projet.",
    tags: ["Analyse", "Conception", "Suivi de projet", "Collaboratif"] },
  { title: "Outils", desc: "Versionner, conteneuriser et déployer.",
    tags: ["Git & GitHub", "VS Code", "Docker", "Vercel", "Render"] },
];

export const qualities = [
  "Rigueur et organisation", "Autonomie", "Esprit d'équipe", "Communication", "Curiosité",
];

export const projects = [
  {
    kind: "Projet personnel · Full-stack",
    title: "Gestion des courses familiales",
    desc: "Application web pour suivre les achats d'un foyer : ajout d'un achat (produit, prix, date), historique trié par date, produit le plus acheté et bilan total des dépenses. API REST en Node.js/Express connectée à PostgreSQL, interface en React, déployée en ligne.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Docker", "Vercel"],
    links: [
      { label: "Voir la démo", href: "https://gestion-courses-familiales.vercel.app" },
      { label: "Code sur GitHub", href: "https://github.com/Ahamed311/gestion-courses-familiales" },
    ],
  },
  {
    kind: "Projet personnel · Full-stack",
    title: "Plateforme de cours et de quiz",
    desc: "Plateforme d'apprentissage organisée en modules, cours et quiz à choix multiples, avec soumission des réponses et calcul du score. Backend NestJS avec Prisma et PostgreSQL, frontend Next.js en TypeScript.",
    tags: ["Next.js", "React", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Tailwind CSS"],
    links: [
      { label: "Voir le site", href: "https://course-platform-backend-three.vercel.app" },
      { label: "Code sur GitHub", href: "https://github.com/Ahamed311/course-platform-backend" },
    ],
  },
  {
    kind: "Projet de formation · PHP",
    title: "Marchés du Bénin",
    desc: "Application de gestion des marchés du Bénin et de leurs villes : liste des marchés en cartes (photo, capacité), ajout, modification et suppression des marchés et des villes, avec une base de données MySQL.",
    tags: ["PHP", "MySQL", "Bootstrap", "CRUD"],
    links: [{ label: "Code sur GitHub", href: "https://github.com/Ahamed311/marchesBenin" }],
  },
];

export const journey = [
  { years: "2024 — 2026", title: "Licence en Systèmes Informatiques et Logiciels", org: "UATM-GASA Formation",
    desc: "Diplôme obtenu en juin 2026. Développement web full-stack, conception de bases de données, analyse et suivi de projets." },
  { years: "2023 — 2024", title: "Contrôleur de dépôt", org: "SOBEBRA · Nov. 2023 – Août 2024",
    desc: "Suivi des stocks et des livraisons, vérification de la conformité des produits et des documents. Rigueur, organisation et attention aux détails." },
  { years: "2022", title: "Baccalauréat série D", org: "Collège Le Rocher",
    desc: "Obtention du baccalauréat scientifique." },
];
