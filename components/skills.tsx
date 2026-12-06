import { skills } from "@/data/profile";
import { Section } from "./section";

export function Skills() {
  return (
    <Section
      id="competences"
      eyebrow="Compétences"
      title="Une stack complète, du backend au déploiement"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((group, i) => (
          <div
            key={group.category}
            className="reveal rounded-3xl border border-border bg-surface p-7"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold">{group.category}</h3>
              <span className="font-mono text-xs text-muted">
                0{i + 1} / 0{skills.length}
              </span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-muted transition hover:border-accent hover:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
