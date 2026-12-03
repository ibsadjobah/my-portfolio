// ─────────────────────────────────────────────────────────────
// Toutes les informations du portfolio sont centralisées ici.
// Remplace les valeurs « À PERSONNALISER » par tes propres infos.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Prénom Nom", // À PERSONNALISER
  initials: "PN", // À PERSONNALISER
  role: "Développeur Full-Stack", // À PERSONNALISER
  location: "Ville, Pays", // À PERSONNALISER
  availability: "Disponible pour de nouvelles opportunités",
  tagline:
    "Je conçois et développe des applications web performantes, accessibles et pensées pour leurs utilisateurs.",
  about: [
    "Passionné par le développement web, je transforme des idées en produits concrets — de la conception de l'interface jusqu'au déploiement en production.",
    "J'aime travailler sur des projets qui ont un impact réel, écrire du code lisible et maintenable, et apprendre continuellement de nouvelles technologies.",
  ],
  email: "ton.email@exemple.com", // À PERSONNALISER
  siteUrl: "https://ton-portfolio.vercel.app", // À PERSONNALISER (URL après déploiement)
  cvUrl: "", // ex. "/cv.pdf" (place le fichier dans /public) — laisse vide pour masquer le bouton
  socials: [
    { label: "GitHub", href: "https://github.com/ibsadjobah" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ton-profil" }, // À PERSONNALISER
  ],
  stats: [
    { value: "3+", label: "années d'expérience" },
    { value: "15+", label: "projets réalisés" },
    { value: "10+", label: "technologies maîtrisées" },
  ],
} as const;

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML / CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "REST API", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Outils & DevOps",
    items: ["Git / GitHub", "Docker", "Vercel", "CI/CD", "Figma"],
  },
];

export type Experience = {
  period: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
};

export const experiences: Experience[] = [
  {
    period: "2024 — Aujourd'hui",
    title: "Développeur Full-Stack",
    company: "Entreprise A",
    description:
      "Développement de nouvelles fonctionnalités sur une application SaaS, amélioration des performances et mise en place de tests automatisés.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    period: "2022 — 2024",
    title: "Développeur Frontend",
    company: "Entreprise B",
    description:
      "Création d'interfaces responsives et accessibles, collaboration étroite avec l'équipe design et intégration d'API REST.",
    tags: ["React", "Tailwind CSS", "REST API"],
  },
  {
    period: "2019 — 2022",
    title: "Diplôme en Informatique",
    company: "Université / École",
    description:
      "Formation en génie logiciel, algorithmique, bases de données et gestion de projet.",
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

export const projects: Project[] = [
  {
    title: "Portfolio personnel",
    description:
      "Ce site : un portfolio rapide et responsive construit avec Next.js, TypeScript et Tailwind CSS, déployé sur Vercel.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/ibsadjobah/my-portfolio",
  },
  {
    title: "Application de gestion de tâches",
    description:
      "Application collaborative avec authentification, tableaux Kanban et synchronisation en temps réel.",
    tags: ["React", "Node.js", "MongoDB"],
    github: "",
    demo: "",
  },
  {
    title: "Plateforme e-commerce",
    description:
      "Boutique en ligne avec catalogue, panier, paiement sécurisé et tableau de bord d'administration.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    github: "",
    demo: "",
  },
];

export const navLinks = [
  { href: "#a-propos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#parcours", label: "Parcours" },
  { href: "#projets", label: "Projets" },
  { href: "#contact", label: "Contact" },
];
