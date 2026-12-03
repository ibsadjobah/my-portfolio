import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-5xl flex-col px-6 py-24 sm:py-32">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {profile.availability}
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          Bonjour, je suis{" "}
          <span className="text-accent">{profile.name}</span>
        </h1>
        <p className="mt-3 text-2xl font-medium text-muted sm:text-3xl">
          {profile.role}
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projets"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Voir mes projets
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
          >
            Me contacter
          </a>
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              download
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
            >
              Télécharger mon CV
            </a>
          )}
        </div>

        <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-3xl font-semibold">{stat.value}</dd>
              <dd className="mt-1 text-sm text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
