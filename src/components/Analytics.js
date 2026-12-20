'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { trackVisitor } from '@/lib/liveSanity';

export default function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID || 'G-J3FRTTPRMT';
  const clarity = process.env.NEXT_PUBLIC_CLARITY_ID;

  useEffect(() => {
    trackVisitor();
  }, []);

  return (
    <>
      {ga ? (
        <>
          <Script
            src={`https://googletagmanager.com{ga}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga}', { page_path: window.location.pathname });
            `}
          </Script>
        </>
      ) : null}

      {clarity ? (
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://clarity.ms"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarity}");
          `}
        </Script>
      ) : null}
    </>
  );
}
