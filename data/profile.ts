// ─────────────────────────────────────────────────────────────
// Toutes les informations du portfolio sont centralisées ici.
// Remplace les valeurs « À PERSONNALISER » par tes propres infos.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Ibrahima Sadjo BAH",
  initials: "IB",
  role: "Développeur Web & Mobile",
  location: "Conakry, Guinée",
  photo: "/photo.jpg",
  availability: "Disponible pour des missions freelance",
  tagline:
    "Je conçois des applications web et mobiles robustes, du backend au déploiement, et j'automatise les processus grâce au DevOps et aux agents IA.",
  about: [
    "Diplômé en Génie Logiciel de l'Institut Supérieur d'Informatique (ISI) de Dakar, je suis développeur web et mobile basé à Conakry. J'ai travaillé dans la fintech, les télécoms et le web, notamment chez E-cash Guinée, Orange Guinée et Kiwal. Je travaille aujourd'hui en freelance et j'accompagne mes clients de la conception jusqu'à la mise en production.",
    "Aujourd'hui, je m'intéresse particulièrement à l'IA appliquée : automatiser des tâches métier avec des agents IA pour faire gagner du temps aux équipes.",
  ],
  workflow: {
    intro:
      "Ma façon de mener un projet, étape par étape :",
    steps: [
      {
        title: "Concevoir & développer",
        text: "Des applications web et mobiles complètes avec Laravel, Spring Boot, React, Next.js et Flutter.",
      },
      {
        title: "Sécuriser",
        text: "Des API protégées par l'authentification et l'autorisation (Spring Security, JWT).",
      },
      {
        title: "Tester & documenter",
        text: "Tests unitaires et d'intégration, documentation des API avec Swagger / OpenAPI.",
      },
      {
        title: "Livrer",
        text: "Conteneurisation avec Docker et déploiement automatisé via des pipelines CI/CD.",
      },
      {
        title: "Maintenir",
        text: "Suivi en production, monitoring, corrections et évolutions de l'application.",
      },
    ],
  },
  email: "bahibrahimsadio@gmail.com",
  siteUrl: "https://ton-portfolio.vercel.app", // À PERSONNALISER (URL après déploiement)
  cvUrl: "/cv-ibrahima-sadjo-bah.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/ibsadjobah" },
    // { label: "LinkedIn", href: "https://www.linkedin.com/in/ton-profil" }, // À PERSONNALISER puis décommenter
  ],
  stats: [
    { value: "3+", label: "années d'expérience" },
    { value: "5", label: "entreprises" },
    { value: "10+", label: "projets réalisés" },
  ],
} as const;

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Backend",
    items: [
      "Java / Spring Boot",
      "PHP / Laravel",
      "API REST",
      "Spring Security & JWT",
      "Spring Data JPA",
      "Swagger / OpenAPI",
      "Tests unitaires & intégration (Mockito)",
    ],
  },
  {
    category: "Frontend & Mobile",
    items: ["React.js", "Next.js", "Dart / Flutter", "Kotlin", "Intégration USSD"],
  },
  {
    category: "DevOps & Bases de données",
    items: [
      "Git / GitHub",
      "GitHub Actions",
      "GitLab CI",
      "Docker & Docker Compose",
      "Monitoring & logs",
      "PostgreSQL",
      "MySQL",
      "Firebase",
    ],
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
  points?: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    period: "Actuellement",
    title: "Développeur Web & Mobile freelance",
    company: "Indépendant",
    description:
      "Conception, développement et déploiement d'applications web et mobiles sur mesure pour des clients.",
    points: [
      "Applications web avec Laravel, Spring Boot, React et Next.js.",
      "Mise en production avec Docker et des pipelines CI/CD.",
      "Automatisation de processus métier avec des agents IA.",
    ],
    tags: ["Freelance", "Full-Stack", "DevOps", "IA"],
  },
  {
    period: "Mai 2025 — 2026", // À AJUSTER : mois de fin chez Kiwal
    title: "Développeur Web Backend",
    company: "Kiwal SARL",
    description:
      "Développement du site web de l'entreprise avec Next.js.",
    tags: ["Next.js", "React.js"],
  },
  {
    period: "Oct. 2024 — Déc. 2024",
    title: "Intégrateur USSD (stage)",
    company: "Orange Guinée",
    description: "Développement et intégration de services USSD.",
    points: [
      "Développement et intégration de solutions USSD en Kotlin.",
      "Mise à jour des applications de gestion des services proposés sur USSD.",
    ],
    tags: ["Kotlin", "USSD", "Télécoms"],
  },
  {
    period: "Juin 2024 — Sept. 2024",
    title: "Développeur Web Backend (stage)",
    company: "E-cash Guinée",
    description: "Développement backend d'applications métier en Laravel.",
    points: [
      "Application de gestion d'établissement : paiements et suivi des élèves et étudiants.",
      "Backoffice de gestion des agents : suivi des tâches et des missions, en équipe ou en individuel.",
      "Nouvelle version d'une application de taxi : historique des transactions et des courses entre chauffeurs et clients, gestion des utilisateurs.",
    ],
    tags: ["Laravel", "PHP", "Fintech"],
  },
  {
    period: "Avr. 2024",
    title: "Développeur mobile (formation)",
    company: "Orange Digital Center",
    description: "Formation Flutter et développement d'une application de chat.",
    tags: ["Flutter", "Dart"],
  },
  {
    period: "Août 2023 — Juin 2024",
    title: "Développeur Web (stage)",
    company: "Octa Solutions",
    description: "Conception et développement d'applications web et mobiles.",
    points: [
      "Application d'envoi de SMS en Spring Boot.",
      "Application de gestion des membres du patronat en Laravel.",
      "Application mobile « Jangen ».",
    ],
    tags: ["Spring Boot", "Laravel", "Mobile"],
  },
  {
    period: "2020 — 2022",
    title: "Licence professionnelle en Génie Logiciel",
    company: "Institut Supérieur d'Informatique (ISI), Dakar",
    description:
      "Conception et développement d'applications, bases de données, architecture logicielle et gestion de projet.",
    tags: ["Formation"],
  },
  {
    period: "2018 — 2019",
    title: "Génie Informatique",
    company: "Université Dakar Bourguiba (UDB)",
    description: "Fondamentaux de l'informatique et de la programmation.",
    tags: ["Formation"],
  },
];

export type Project = {
  title: string;
  category: string;
  icon: "gps" | "sms" | "rental" | "school" | "site" | "chat";
  description: string;
  highlights: string[];
  tags: string[];
  github?: string;
  demo?: string;
};

// Ajoute les liens « github » et « demo » quand ils sont disponibles.
export const projects: Project[] = [
  {
    title: "Gestion de flotte & GPS",
    category: "Logistique",
    icon: "gps",
    description:
      "Plateforme de suivi de véhicules avec intégration GPS pour localiser et gérer une flotte en temps réel.",
    highlights: [
      "Localisation des véhicules en temps réel",
      "Gestion et suivi de la flotte",
      "Intégration GPS via une API REST",
    ],
    tags: ["Spring Boot", "GPS", "API REST"],
  },
  {
    title: "Application d'envoi de SMS",
    category: "Communication",
    icon: "sms",
    description:
      "Service d'envoi de SMS exposé via une API sécurisée, pour notifier clients et utilisateurs.",
    highlights: ["Envoi unitaire et en masse", "API sécurisée (Spring Security)"],
    tags: ["Spring Boot", "Spring Security"],
  },
  {
    title: "Gestion locative",
    category: "Immobilier",
    icon: "rental",
    description:
      "Application pour les agences immobilières qui gèrent plusieurs bâtiments et mettent en location des logements meublés ou non meublés.",
    highlights: [
      "Gestion de plusieurs bâtiments",
      "Logements meublés et non meublés",
      "Suivi des locations",
    ],
    tags: ["Immobilier", "Location"], // À PERSONNALISER : technologies utilisées
  },
  {
    title: "Gestion scolaire",
    category: "Éducation",
    icon: "school",
    description:
      "Application de gestion d'établissement qui centralise la vie administrative et financière de l'école.",
    highlights: [
      "Inscriptions des élèves et étudiants",
      "Paiement et suivi des frais de scolarité",
      "Suivi des élèves et étudiants",
    ],
    tags: ["Laravel", "PHP", "MySQL"],
  },
  {
    title: "Gestion de chantier",
    category: "BTP",
    icon: "site",
    description:
      "Outil de pilotage pour suivre les chantiers, de leur lancement à leur livraison.",
    highlights: [
      "Suivi des travaux",
      "Gestion des ressources",
      "Avancement des projets",
    ],
    tags: ["Laravel", "PHP"],
  },
  {
    title: "Application de chat",
    category: "Mobile",
    icon: "chat",
    description:
      "Application mobile de messagerie développée pendant la formation Flutter de l'Orange Digital Center.",
    highlights: ["Messagerie mobile", "Interface Flutter"],
    tags: ["Flutter", "Dart"],
  },
];

export const navLinks = [
  { href: "#projets", label: "Projets" },
  { href: "#a-propos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];
