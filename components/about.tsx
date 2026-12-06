import { profile } from "@/data/profile";
import { Section } from "./section";

export function About() {
  return (
    <Section id="a-propos" eyebrow="À propos" title="Du besoin métier à l'application en production">
      <div className="reveal grid gap-6 text-lg leading-8 text-muted text-pretty md:grid-cols-2 md:gap-12">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-20">
        <h3 className="reveal text-sm font-medium uppercase tracking-[0.2em] text-foreground">
          {profile.workflow.intro.replace(/\s*:\s*$/, "")}
        </h3>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {profile.workflow.steps.map((step, i) => (
            <li
              key={step.title}
              className="reveal group relative rounded-3xl border border-border bg-surface p-6 transition hover:border-accent/60"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft font-mono text-sm font-semibold text-accent transition group-hover:bg-accent group-hover:text-accent-foreground">
                  0{i + 1}
                </span>
                {i < profile.workflow.steps.length - 1 && (
                  <span aria-hidden className="hidden h-px flex-1 bg-gradient-to-r from-border to-transparent lg:block" />
                )}
              </div>
              <h4 className="mt-5 font-semibold text-foreground">{step.title}</h4>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
