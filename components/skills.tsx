import { skills } from "@/data/profile";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="competences" eyebrow="02. Compétences" title="Ma boîte à outils">
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h3 className="font-semibold">{group.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border px-3 py-1.5 text-sm text-muted"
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
