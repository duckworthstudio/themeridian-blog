import Link from 'next/link';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import { buildMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = buildMeta({
  title: 'Privacy Policy',
  description: `How ${site.name} uses cookies, analytics and advertising, and the choices you have.`,
  path: '/privacy-policy',
});

const LAST_UPDATED = 'December 15, 2026';

const SUMMARY = [
  { icon: 'user', title: 'No accounts', text: 'Nothing to sign up for.' },
  { icon: 'shield', title: 'Never sold', text: 'We do not sell personal information.' },
  { icon: 'megaphone', title: 'Ads labelled', text: 'Always marked as advertising.' },
  { icon: 'check', title: 'You can opt out', text: 'Links to every control below.' },
];

const JUMP = [
  { href: '#collect', label: 'What we collect' },
  { href: '#services', label: 'Who helps us' },
  { href: '#advertising', label: 'Advertising' },
  { href: '#choices', label: 'Your choices' },
  { href: '#rights', label: 'Your rights' },
  { href: '#contact', label: 'Contact' },
];

const SERVICES = [
  {
    icon: 'chart',
    name: 'Google Analytics 4',
    text: 'Shows us which articles are read, how far videos are watched and which links are clicked. It sets cookies and receives your IP address and usage data.',
    href: 'https://google.com',
    label: 'How Google uses information',
  },
  {
    icon: 'eye',
    name: 'Microsoft Clarity',
    text: 'Anonymised behaviour data such as clicks, taps, scrolling and heatmaps, so we can fix confusing pages. It sets cookies.',
    href: 'https://microsoft.com',
    label: 'Microsoft Privacy Statement',
  },
  {
    icon: 'megaphone',
    name: 'Google AdSense',
    text: 'Serves the ads that keep this site free. Google and its partners use cookies to choose and measure ads. More in the Advertising section.',
    href: 'https://google.com',
    label: 'Google advertising policies',
  },
  {
    icon: 'chat',
    name: 'Comments',
    text: 'If enabled, comments come from Giscus (which uses GitHub Discussions) or Cusdis, and load only when you scroll to them. What you post is public.',
    href: 'https://github.com',
    label: 'GitHub privacy statement',
  },
  {
    icon: 'cloud',
    name: 'Cloudflare',
    text: 'Hosts the site. It processes requests, including IP addresses, to deliver pages and protect against abuse.',
    href: 'https://cloudflare.com',
    label: 'Cloudflare privacy policy',
  },
];

const CHOICES = [
  { href: 'https://google.com', label: 'Google Ads Settings' },
  { href: 'https://aboutads.info', label: 'aboutads.info opt-out' },
  { href: 'https://google.com', label: 'Analytics opt-out add-on' },
];

const sectionClass = 'mx-auto w-full max-w-3xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-10';

function SectionTitle({ id, icon, children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="surface-tint grid h-11 w-11 shrink-0 place-items-center rounded-xl text-accent">
        <Icon name={icon} size={22} />
      </span>
      <h2 id={id} className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main id="main">
      <PageHero
        badge={`Last updated ${LAST_UPDATED}`}
        title="Your privacy, in plain English."
        intro={`What ${site.name} and our partners collect, why, and how to say no. We do not ask you to create an account, and we do not sell personal information.`}
      />

      <div className="relative z-20 mx-auto -mt-10 w-full max-w-4xl px-4 sm:px-6">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {SUMMARY.map((item) => (
            <li
              key={item.title}
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
              }}
              className="rounded-2xl border p-4 shadow-md"
            >
              <span className="surface-tint grid h-10 w-10 place-items-center rounded-xl text-accent">
                <Icon name={item.icon} size={20} />
              </span>
              <p className="mt-3 font-heading font-semibold text-fg">{item.title}</p>
              <p className="text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <nav aria-label="On this page" className="mx-auto mt-8 w-full max-w-3xl px-4 sm:px-6">
        <ul className="flex flex-wrap gap-2">
          {JUMP.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
                }}
                className="inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-medium text-fg transition hover:border-accent hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <section id="collect" aria-labelledby="collect-title" className={sectionClass}>
        <SectionTitle id="collect-title" icon="storage">
          What we collect
        </SectionTitle>
        <div className="article-body mt-4 text-[1.05rem]">
          <p>
            When you visit, your browser sends technical data such as your IP address, browser type, device
            type, referring page and the pages you view. The services below use cookies and similar
            technologies to collect it.
          </p>
          <p>
            Cookies are small files stored on your device. We also use your browser&rsquo;s local storage:
            when you press Like, Love or &ldquo;Was this helpful?&rdquo;, your choice is saved on your
            device so you cannot vote twice. You can block or delete cookies and clear local storage in your
            browser settings; the site keeps working, although some features may behave differently.
          </p>
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className={sectionClass}>
        <SectionTitle id="services-title" icon="cookie">
          Who helps us run the site
        </SectionTitle>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <li
              key={service.name}
              className="surface-card flex flex-col rounded-2xl p-5 transition hover:border-accent"
            >
              <span className="surface-tint grid h-11 w-11 place-items-center rounded-xl text-accent">
                <Icon name={service.icon} size={22} />
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-fg">{service.name}</h3>
              <p className="mt-1 flex-1 text-[0.95rem] leading-relaxed text-muted">{service.text}</p>
              <a
                href={service.href}
                className="mt-3 inline-flex min-h-[44px] items-center text-sm font-medium text-accent hover:underline"
              >
                {service.label} →
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="advertising" aria-labelledby="advertising-title" className={sectionClass}>
        <SectionTitle id="advertising-title" icon="megaphone">
          Advertising
        </SectionTitle>
        <div className="article-body mt-4 text-[1.05rem]">
          <p>
            We show ads provided by Google AdSense and its advertising partners. Third-party vendors,
            including Google, use cookies to serve ads based on your previous visits to this and other
            websites. Google&rsquo;s use of advertising cookies enables it and its partners to serve ads to
            you based on your visit to this site and other sites on the internet.
          </p>
          <p>
            Ads are always labelled &ldquo;Advertisement&rdquo; and kept separate from the writing.
          </p>
        </div>
      </section>

      <section id="choices" aria-labelledby="choices-title" className={sectionClass}>
        <SectionTitle id="choices-title" icon="check">
          Your choices
        </SectionTitle>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
          You decide what is collected. These tools put the controls in your hands:
        </p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {CHOICES.map((choice) => (
            <li key={choice.href}>
              <a
                href={choice.href}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-accent px-5 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
              >
                {choice.label} →
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          You can also block cookies in your browser, or clear this site&rsquo;s data at any time.
        </p>
      </section>

      <section id="rights" aria-labelledby="rights-title" className={sectionClass}>
        <SectionTitle id="rights-title" icon="scale">
          Your rights
        </SectionTitle>
        <div className="article-body mt-4 text-[1.05rem]">
          <p>
            Depending on where you live (for example the European Economic Area, the United Kingdom, or
            California), you may have rights to access, correct, delete or restrict the use of your personal
            information, and to object to certain processing. Because we do not hold accounts or direct
            identifiers, most data is held by the services above; you can exercise your rights with them
            using the links in this policy.
          </p>
        </div>

        <div className="surface-card mt-6 flex items-start gap-4 rounded-2xl p-5">
          <span className="surface-tint grid h-11 w-11 shrink-0 place-items-center rounded-xl text-accent">
            <Icon name="smile" size={22} />
          </span>
          <div>
            <h3 className="font-heading text-lg font-bold text-fg">Children</h3>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">
              This site is not directed at children under 13, and we do not knowingly collect personal
              information from them.
            </p>
          </div>
        </div>

        <div className="surface-card mt-4 flex items-start gap-4 rounded-2xl p-5">
          <span className="surface-tint grid h-11 w-11 shrink-0 place-items-center rounded-xl text-accent">
            <Icon name="refresh" size={22} />
          </span>
          <div>
            <h3 className="font-heading text-lg font-bold text-fg">Changes to this policy</h3>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">
              We may update this policy as the site or the law changes. The date at the top shows when it was
              last revised.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="mx-auto w-full max-w-3xl scroll-mt-20 px-4 pb-8 pt-8 sm:px-6">
        <div className="surface-tint rounded-3xl p-6 sm:p-10">
          <h2 id="contact-title" className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            Questions about this policy?
          </h2>
          <p className="mt-2 max-w-md text-lg text-muted">
            We read every message and answer in plain English.
          </p>
          <div className="mt-5">
            {site.contactEmail ? (
              <a
                href={`mailto:${site.contactEmail}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-6 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
              >
                <Icon name="mail" size={18} />
                {site.contactEmail}
              </a>
            ) : (
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-accent px-6 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
              >
                Leave a comment on any article →
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
