import TelemetryTracker from '@/components/TelemetryTracker';
import GlobalKeyboardControls from '@/components/GlobalKeyboardControls';
import { Inter, Manrope, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import NavigationProvider from '@/components/NavigationProvider';
import RouteGate from '@/components/RouteGate';
import SkeletonGate from '@/components/SkeletonGate';
import { FooterSkeleton } from '@/components/Skeletons';
import { getAllPosts } from '@/lib/sanityClient';
import { analyticsIds, site } from '@/lib/site';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F7F5' },
    { media: '(prefers-color-scheme: dark)', color: '#15191F' },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default async function RootLayout({ children }) {
  const { ga, clarity } = analyticsIds;
  const allPosts = await getAllPosts();
  const navPosts = allPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    estimatedReadTime: p.estimatedReadTime,
    tags: (p.tags || []).map((t) => t?.label).filter(Boolean),
  }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${playfair.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.sk-gate-skeleton{display:none!important}.sk-gate-content[hidden]{display:block!important}`}</style>
        </noscript>
      </head>
      <body id="top" className="flex min-h-screen flex-col">
        <NavigationProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>

          <GlobalKeyboardControls />
          <TelemetryTracker />
          <Navbar posts={navPosts} />

          <div className="flex-1">
            <RouteGate>{children}</RouteGate>
          </div>

          <SkeletonGate skeleton={<FooterSkeleton />} label="footer">
            <Footer />
          </SkeletonGate>
        </NavigationProvider>

        {ga ? (
          <>
            <Script src={`https://googletagmanager.com{ga}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${ga}');`}
            </Script>
          </>
        ) : null}

        {clarity ? (
          <Script id="clarity-init" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://clarity.ms"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${clarity}");`}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
