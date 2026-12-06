import { experiences } from "@/data/profile";
import { Section, Tag } from "./section";

export function ExperienceSection() {
  return (
    <Section id="parcours" eyebrow="Parcours" title="Expérience & formation">
      <ol className="border-t border-border">
        {experiences.map((exp, i) => (
          <li
            key={`${exp.title}-${exp.period}`}
            className="reveal grid items-start gap-3 border-b border-border py-8 md:grid-cols-[220px_1fr] md:gap-10"
          >
            <p className="flex items-center gap-2 font-mono text-sm text-muted md:pt-1.5">
              {i === 0 && <span className="h-2 w-2 rounded-full bg-emerald-500" />}
              {exp.period}
            </p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{exp.title}</h3>
              <p className="mt-1 font-medium text-accent">{exp.company}</p>
              <p className="mt-3 max-w-3xl leading-7 text-muted">{exp.description}</p>
              {exp.points && (
                <ul className="mt-3 max-w-3xl list-disc space-y-1 pl-5 leading-7 text-muted marker:text-accent">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
