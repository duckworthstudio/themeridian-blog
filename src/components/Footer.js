import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#15191F',
        color: '#F7F7F5',
        borderColor: 'rgba(214, 181, 140, 0.25)',
      }}
      className="mt-20 border-t"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2.5 font-editorial text-2xl font-bold tracking-tight text-[#F7F7F5]"
            >
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#C65D43]" aria-hidden="true" />
              {site.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F7F7F5]/75">
              {site.description}
            </p>
            <p className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B58C]">
              Technology · Business · Fashion · Culture
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D6B58C]">Sections</p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#F7F7F5]/80">
              <li><Link href="/category/technology" className="hover:text-[#D6B58C]">Technology</Link></li>
              <li><Link href="/category/business" className="hover:text-[#D6B58C]">Business</Link></li>
              <li><Link href="/category/fashion" className="hover:text-[#D6B58C]">Fashion &amp; Style</Link></li>
              <li><Link href="/category/culture" className="hover:text-[#D6B58C]">Culture</Link></li>
              <li><Link href="/watch" className="hover:text-[#D6B58C]">Watch</Link></li>
              <li><Link href="/jobs" className="hover:text-[#D6B58C]">Jobs Board</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D6B58C]">Publication</p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#F7F7F5]/80">
              <li><Link href="/" className="hover:text-[#D6B58C]">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#D6B58C]">About Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#D6B58C]">Privacy Policy</Link></li>
              {site.contactEmail ? (
                <li>
                  <a href={`mailto:${site.contactEmail}`} className="hover:text-[#D6B58C]">Contact</a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#F7F7F5]/15 pt-6 text-xs text-[#F7F7F5]/65">
          <p>© {year} {site.name}. Independent digital magazine.</p>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-10 shrink-0 items-center rounded-lg border border-[#F7F7F5]/20 px-3 font-medium text-[#F7F7F5] transition hover:border-[#D6B58C] hover:text-[#D6B58C]"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
