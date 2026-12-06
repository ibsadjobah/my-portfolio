import Image from "next/image";
import { profile, skills } from "@/data/profile";

const mainStack = ["Spring Boot", "Laravel", "React.js", "Next.js"];

// Bandeau défilant : la stack principale d'abord, puis le reste des compétences.
const stack = [
  ...mainStack,
  ...skills
    .flatMap((group) => group.items)
    .filter((item) => item.length < 26 && !mainStack.some((m) => item.includes(m))),
];

export function Hero() {
  return (
    <section className="relative -mt-[72px] overflow-hidden pt-[72px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-8 sm:pt-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </span>

          <h1 className="mt-8 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 bg-gradient-to-r from-accent to-foreground bg-clip-text text-2xl font-medium text-transparent sm:text-3xl">
            {profile.role}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted text-pretty">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projets"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition hover:-translate-y-0.5"
            >
              Voir mes projets
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-6 py-3.5 text-sm font-semibold backdrop-blur transition hover:border-accent hover:text-accent"
              >
                Télécharger mon CV
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 4v12m0 0 5-5m-5 5-5-5M5 20h14" />
                </svg>
              </a>
            )}
          </div>

          <dl className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                <dd className="text-4xl font-semibold tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-accent/40 via-transparent to-accent/10 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-2 shadow-2xl">
            <Image
              src={profile.photo}
              alt={`Portrait de ${profile.name}`}
              width={864}
              height={1080}
              sizes="(min-width: 1024px) 384px, 90vw"
              preload
              className="rounded-[1.6rem] object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-surface/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-8">
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent">Stack</p>
            <p className="mt-0.5 text-sm font-semibold">{mainStack.join(" · ")}</p>
          </div>
        </div>
      </div>

      <div className="relative border-y border-border bg-surface/60 py-5">
        <div className="mask-fade-x overflow-hidden">
          <ul className="flex w-max animate-marquee gap-10 pr-10 hover:[animation-play-state:paused]">
            {[...stack, ...stack].map((item, i) => (
              <li
                key={`${item}-${i}`}
                aria-hidden={i >= stack.length}
                className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-muted"
              >
                {item}
                <span className="text-accent">✦</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
