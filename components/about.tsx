import { profile } from "@/data/profile";
import { Section } from "./section";

export function About() {
  return (
    <Section id="a-propos" eyebrow="01. À propos" title="Qui suis-je ?">
      <div className="grid gap-10 md:grid-cols-[1fr_320px] md:items-start">
        <div className="space-y-5 text-lg leading-8 text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="divide-y divide-border rounded-2xl border border-border bg-surface">
          {profile.facts.map((fact) => (
            <div key={fact.label} className="px-5 py-4">
              <dt className="font-mono text-xs uppercase tracking-wide text-accent">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
