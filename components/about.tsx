import { profile } from "@/data/profile";
import { Section } from "./section";

export function About() {
  return (
    <Section id="a-propos" eyebrow="01. À propos" title="Qui suis-je ?">
      <div className="grid gap-10 md:grid-cols-[1fr_320px] md:items-start">
        <div className="space-y-5 text-lg leading-8 text-muted">
          <p>{profile.about[0]}</p>

          <div>
            <p>{profile.workflow.intro}</p>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {profile.workflow.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <span className="font-mono text-sm text-accent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm">{profile.workflow.examples}</p>
          </div>

          {profile.about.slice(1).map((paragraph) => (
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
