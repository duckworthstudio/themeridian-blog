export default function PageHero({ badge, title, intro, children }) {
  return (
    <section
      style={{
        backgroundColor: 'color-mix(in srgb, var(--accent) 5%, var(--bg))',
        borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
      }}
      className="relative overflow-hidden border-b"
    >
      <div className="mx-auto w-full max-w-3xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        {badge ? (
          <p className="surface-tint inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {badge}
          </p>
        ) : null}
        <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.12] tracking-tight text-fg sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>
        {children}
      </div>
    </section>
  );
}
