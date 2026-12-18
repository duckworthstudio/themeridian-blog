const Sk = ({ className = '' }) => <div className={`sk ${className}`} />;

function CardSkeleton() {
  return (
    <div>
      <Sk className="aspect-video w-full" />
      <div className="mt-4 flex gap-3">
        <Sk className="h-5 w-20 rounded-full" />
        <Sk className="h-5 w-24" />
      </div>
      <Sk className="mt-3 h-6 w-full" />
      <Sk className="mt-2 h-6 w-4/5" />
      <Sk className="mt-3 h-4 w-full" />
      <Sk className="mt-2 h-4 w-11/12" />
      <Sk className="mt-4 h-5 w-28" />
    </div>
  );
}

function HeroSkeleton({ lines = 2 }) {
  return (
    <div
      style={{
        backgroundColor: 'color-mix(in srgb, var(--accent) 5%, var(--bg))',
        borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
      }}
      className="border-b"
    >
      <div className="mx-auto w-full max-w-3xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <Sk className="h-7 w-48 rounded-full" />
        <Sk className="mt-5 h-10 w-full sm:h-12" />
        {lines > 1 ? <Sk className="mt-3 h-10 w-4/5 sm:h-12" /> : null}
        <Sk className="mt-5 h-5 w-full max-w-2xl" />
        <Sk className="mt-2 h-5 w-3/4 max-w-2xl" />
      </div>
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <div>
      <div
        style={{
          backgroundColor: 'color-mix(in srgb, var(--accent) 5%, var(--bg))',
          borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
        }}
        className="border-b"
      >
        <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Sk className="h-7 w-48 rounded-full" />
            <Sk className="mt-5 h-10 w-full sm:h-14" />
            <Sk className="mt-3 h-10 w-4/5 sm:h-14" />
            <Sk className="mt-5 h-5 w-full max-w-xl" />
            <Sk className="mt-2 h-5 w-3/4 max-w-xl" />
            <div className="mt-8 flex gap-3">
              <Sk className="h-12 w-36 rounded-lg" />
              <Sk className="h-12 w-36 rounded-lg" />
            </div>
          </div>
          <div className="surface-card mx-auto w-full max-w-sm rounded-2xl p-3.5">
            <Sk className="aspect-video w-full" />
            <Sk className="mt-3 h-4 w-2/3" />
            <Sk className="mt-3 h-6 w-full" />
            <Sk className="mt-2 h-4 w-4/5" />
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6">
        <Sk className="h-9 w-48" />
        <div className="mt-5 flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4].map((n) => (
            <Sk key={n} className="h-11 w-24 rounded-full" />
          ))}
        </div>
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <CardSkeleton key={n} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutSkeleton() {
  return (
    <div>
      <HeroSkeleton lines={2} />
      <div className="mx-auto -mt-10 w-full max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[0, 1, 2].map((n) => (
            <div key={n} className="surface-card flex items-center gap-4 rounded-2xl p-4">
              <Sk className="h-11 w-11 shrink-0" />
              <div className="flex-1">
                <Sk className="h-4 w-2/3" />
                <Sk className="mt-2 h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
        <Sk className="h-9 w-56" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="surface-card rounded-2xl p-6">
              <Sk className="h-11 w-11" />
              <Sk className="mt-4 h-6 w-1/2" />
              <Sk className="mt-3 h-4 w-full" />
              <Sk className="mt-2 h-4 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PolicySkeleton() {
  return (
    <div>
      <HeroSkeleton lines={1} />
      <div className="mx-auto -mt-10 w-full max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="surface-card rounded-2xl p-4">
              <Sk className="h-10 w-10" />
              <Sk className="mt-3 h-4 w-2/3" />
              <Sk className="mt-2 h-3 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[700px] px-5 pb-14 pt-6">
      <Sk className="h-6 w-32" />
      <div className="mt-6 flex gap-3">
        <Sk className="h-6 w-24 rounded-lg" />
        <Sk className="h-6 w-24" />
      </div>
      <Sk className="mt-4 h-10 w-full sm:h-12" />
      <Sk className="mt-3 h-10 w-3/4 sm:h-12" />
      <Sk className="mt-5 h-5 w-full" />
      <Sk className="mt-2 h-5 w-11/12" />
      <Sk className="mt-8 aspect-video w-full rounded-xl" />
      {[0, 1, 2].map((n) => (
        <div key={n} className="mt-8">
          <Sk className="h-4 w-full" />
          <Sk className="mt-3 h-4 w-full" />
          <Sk className="mt-3 h-4 w-11/12" />
          <Sk className="mt-3 h-4 w-4/5" />
        </div>
      ))}
    </div>
  );
}

export function FooterSkeleton() {
  return (
    <div
      style={{
        backgroundColor: 'color-mix(in srgb, var(--fg) 3%, var(--bg))',
        borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
      }}
      className="mt-20 border-t"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <div>
            <Sk className="h-8 w-44" />
            <Sk className="mt-4 h-4 w-full max-w-sm" />
            <Sk className="mt-2 h-4 w-2/3 max-w-sm" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((n) => (
              <Sk key={n} className="h-[84px] rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
