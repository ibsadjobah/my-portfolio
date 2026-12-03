import { experiences } from "@/data/profile";
import { Section, Tag } from "./section";

export function ExperienceSection() {
  return (
    <Section id="parcours" eyebrow="03. Parcours" title="Expérience & formation">
      <ol className="relative space-y-10 border-l border-border pl-8">
        {experiences.map((exp) => (
          <li key={`${exp.title}-${exp.period}`} className="relative">
            <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
            <p className="font-mono text-sm text-muted">{exp.period}</p>
            <h3 className="mt-1 text-xl font-semibold">
              {exp.title}{" "}
              <span className="text-accent">· {exp.company}</span>
            </h3>
            <p className="mt-3 max-w-3xl leading-7 text-muted">
              {exp.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
