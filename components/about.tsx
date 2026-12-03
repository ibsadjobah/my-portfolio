import { profile } from "@/data/profile";
import { Section } from "./section";

export function About() {
  return (
    <Section id="a-propos" eyebrow="01. À propos" title="Qui suis-je ?">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
        <div className="space-y-5 text-lg leading-8 text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Basé à <span className="text-foreground">{profile.location}</span>.
          </p>
        </div>
        {/* Remplace ce bloc par une photo : <Image src="/photo.jpg" ... /> depuis next/image */}
        <div className="mx-auto flex h-56 w-56 items-center justify-center rounded-2xl border border-border bg-surface font-mono text-5xl font-semibold text-accent">
          {profile.initials}
        </div>
      </div>
    </Section>
  );
}
