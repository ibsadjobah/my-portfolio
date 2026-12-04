import { profile } from "@/data/profile";
import { Section } from "./section";

export function Contact() {
  return (
    <Section id="contact" eyebrow="05. Contact" title="Travaillons ensemble">
      <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
        <p className="max-w-2xl text-lg leading-8 text-muted">
          Un projet, une opportunité ou simplement une question ? Ma boîte de
          réception est toujours ouverte — je vous répondrai rapidement.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          {profile.email}
        </a>
        <ul className="mt-8 flex flex-wrap gap-6 text-sm">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent"
              >
                {social.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
