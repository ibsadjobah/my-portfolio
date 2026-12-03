// ─────────────────────────────────────────────────────────────
// Toutes les informations du portfolio sont centralisées ici.
// Remplace les valeurs « À PERSONNALISER » par tes propres infos.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Ibrahima Sadjo BAH",
  initials: "IB",
  role: "Développeur Web & Mobile",
  location: "Conakry, Guinée",
  availability: "Disponible pour de nouvelles opportunités",
  tagline:
    "Je conçois des applications web et mobiles robustes, du backend au déploiement, et j'automatise les processus grâce au DevOps et aux agents IA.",
  about: [
    "Diplômé en Génie Logiciel de l'Institut Supérieur d'Informatique (ISI) de Dakar, je suis développeur web et mobile basé à Conakry. J'ai travaillé dans la fintech, les télécoms et le web, chez eCash Guinée, Orange Guinée et Kiwal.",
    "Je développe des applications complètes avec Laravel, Spring Boot, React et Next.js : gestion scolaire, envoi de SMS, suivi de flotte par GPS, e-commerce… Je mets aussi en place des chaînes CI/CD, la conteneurisation avec Docker et le monitoring.",
    "Aujourd'hui, je m'intéresse particulièrement à l'IA appliquée : automatiser des tâches métier avec des agents IA pour faire gagner du temps aux équipes.",
  ],
  email: "bahibrahimsadio@gmail.com",
  siteUrl: "https://ton-portfolio.vercel.app", // À PERSONNALISER (URL après déploiement)
  cvUrl: "", // ex. "/cv.pdf" (place le fichier dans /public) — laisse vide pour masquer le bouton
  socials: [
    { label: "GitHub", href: "https://github.com/ibsadjobah" },
    // { label: "LinkedIn", href: "https://www.linkedin.com/in/ton-profil" }, // À PERSONNALISER puis décommenter
  ],
  stats: [
    { value: "3", label: "entreprises" },
    { value: "5+", label: "projets réalisés" },
    { value: "10+", label: "technologies maîtrisées" },
  ],
} as const;

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Frontend & Mobile",
    items: ["React.js", "Next.js", "Applications mobiles", "Intégration USSD"],
  },
  {
    category: "Backend",
    items: ["Laravel", "Spring Boot", "API REST", "Intégration GPS", "Passerelles SMS"],
  },
  {
    category: "DevOps",
    items: ["CI/CD", "GitHub Actions", "GitLab CI", "Docker", "Conteneurisation", "Monitoring"],
  },
  {
    category: "Intelligence artificielle",
    items: ["Agents IA", "Automatisation de processus"],
  },
];

export type Experience = {
  period: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
};

// Ajoute les dates dans « period » (ex. "2023 — 2024").
export const experiences: Experience[] = [
  {
    period: "Expérience",
    title: "Développeur Next.js",
    company: "Kiwal",
    description:
      "Développement d'interfaces web modernes et performantes avec Next.js et React.",
    tags: ["Next.js", "React.js"],
  },
  {
    period: "Expérience",
    title: "Intégrateur USSD",
    company: "Orange Guinée",
    description:
      "Intégration et mise en place de services USSD pour les utilisateurs mobiles.",
    tags: ["USSD", "Mobile", "Télécoms"],
  },
  {
    period: "Expérience",
    title: "Développeur Laravel",
    company: "eCash Guinée",
    description:
      "Développement et maintenance d'applications backend Laravel dans le secteur de la fintech.",
    tags: ["Laravel", "PHP", "Fintech"],
  },
  {
    period: "2022",
    title: "Diplôme en Génie Logiciel",
    company: "Institut Supérieur d'Informatique (ISI), Dakar",
    description:
      "Formation en génie logiciel : conception et développement d'applications, bases de données, architecture logicielle et gestion de projet.",
    tags: ["Formation"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
};

// Ajoute les liens « github » et « demo » quand ils sont disponibles.
export const projects: Project[] = [
  {
    title: "Gestion de flotte & GPS",
    description:
      "Plateforme de suivi de véhicules avec intégration GPS pour localiser et gérer une flotte en temps réel.",
    tags: ["Spring Boot", "GPS", "API REST"],
  },
  {
    title: "Application d'envoi de SMS",
    description:
      "Service d'envoi de SMS (unitaires et en masse) exposé via une API, pour notifier clients et utilisateurs.",
    tags: ["Spring Boot", "SMS", "API REST"],
  },
  {
    title: "Application e-commerce",
    description:
      "Boutique en ligne avec catalogue de produits, panier et gestion des commandes.",
    tags: ["Next.js", "React.js"],
  },
  {
    title: "Gestion scolaire",
    description:
      "Application de gestion d'établissement : élèves, classes, notes, emplois du temps et suivi administratif.",
    tags: ["Laravel", "PHP"],
  },
  {
    title: "Gestion de chantier",
    description:
      "Outil de pilotage de chantiers : suivi des travaux, des ressources et de l'avancement des projets.",
    tags: ["Laravel", "PHP"],
  },
  {
    title: "Portfolio personnel",
    description:
      "Ce site : un portfolio rapide et responsive construit avec Next.js, TypeScript et Tailwind CSS.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/ibsadjobah/my-portfolio",
  },
];

export const navLinks = [
  { href: "#a-propos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#parcours", label: "Parcours" },
  { href: "#projets", label: "Projets" },
  { href: "#contact", label: "Contact" },
];
