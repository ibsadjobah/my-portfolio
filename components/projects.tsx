import { projects } from "@/data/profile";
import { Section, Tag } from "./section";

export function Projects() {
  return (
    <Section id="projets" eyebrow="04. Projets" title="Réalisations récentes">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent"
          >
            <h3 className="text-lg font-semibold group-hover:text-accent">
              {project.title}
            </h3>
            <p className="mt-3 flex-1 leading-7 text-muted">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            {(project.github || project.demo) && (
              <div className="mt-6 flex gap-5 text-sm font-medium">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                    Code →
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                    Démo →
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
