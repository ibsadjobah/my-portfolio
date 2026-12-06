import { projects, type Project } from "@/data/profile";
import { Section, Tag } from "./section";

const icons: Record<Project["icon"], React.ReactNode> = {
  gps: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  sms: (
    <>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  rental: (
    <>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v8h4M18 9h2a2 2 0 0 1 2 2v11h-4" />
      <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
    </>
  ),
  school: (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
    </>
  ),
  site: (
    <>
      <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2Z" />
      <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
      <path d="M4 15v-3a6 6 0 0 1 6-6M14 6a6 6 0 0 1 6 6v3" />
    </>
  ),
  chat: (
    <>
      <rect width="14" height="20" x="5" y="2" rx="2" />
      <path d="M9 8h6M9 12h4" />
    </>
  ),
};

// Grille « bento » : les cartes 1, 4 et 5 occupent deux colonnes sur grand écran.
const wide = new Set([0, 3, 4]);

export function Projects() {
  return (
    <Section
      id="projets"
      eyebrow="Projets"
      title="Des réalisations concrètes, au service de vrais besoins"
      intro="Logistique, immobilier, éducation, BTP, communication : une sélection d'applications que j'ai conçues et développées de bout en bout."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <article
            key={project.title}
            className={`reveal group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10 ${
              wide.has(i) ? "lg:col-span-2" : ""
            }`}
          >
            <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-accent-soft via-surface to-surface">
              <div aria-hidden className="bg-dots absolute inset-0 opacity-25 [mask-image:radial-gradient(circle_at_center,#000,transparent_75%)]" />
              <span className="absolute left-5 top-5 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs font-medium backdrop-blur">
                {project.category}
              </span>
              <span aria-hidden className="absolute bottom-2 right-5 font-mono text-6xl font-bold text-accent/15">
                0{i + 1}
              </span>
              <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-accent text-accent-foreground shadow-xl shadow-accent/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {icons[project.icon]}
                </svg>
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
              <p className="mt-2 leading-7 text-muted">{project.description}</p>

              <ul className={`mt-5 grid gap-2 text-sm ${wide.has(i) ? "sm:grid-cols-2" : ""}`}>
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <svg className="mt-0.5 shrink-0 text-accent" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
                {(project.github || project.demo) && (
                  <span className="ml-auto flex gap-4 text-sm font-medium">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                        Code ↗
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                        Démo ↗
                      </a>
                    )}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
