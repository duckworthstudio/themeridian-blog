'use client';

import { useEffect, useRef } from 'react';
import { ads } from '@/lib/site';

const ADSENSE_SCRIPT_ID = 'adsense-loader';
const MONETAG_SCRIPT_ID = 'monetag-global-loader';

export default function AdBanner({ position = 'top' }) {
  const insRef = useRef(null);
  const adsterraRef = useRef(null);
  const requested = useRef(false);

  const client = ads.client;
  const slot =
    position === 'bottom'
      ? ads.slotBottom
      : position === 'middle'
        ? ads.slotMiddle || ads.slotTop
        : ads.slotTop;

  // Adsterra keys from environment variables
  const adsterraKey =
    position === 'bottom'
      ? process.env.NEXT_PUBLIC_ADSTERRA_BOTTOM_KEY
      : position === 'middle'
        ? process.env.NEXT_PUBLIC_ADSTERRA_MIDDLE_KEY || process.env.NEXT_PUBLIC_ADSTERRA_TOP_KEY
        : process.env.NEXT_PUBLIC_ADSTERRA_TOP_KEY;
  const adsterraHost = process.env.NEXT_PUBLIC_ADSTERRA_HOST || 'https://highperformanceformat.com';

  // Adsterra Native Banner (middle slot)
  const nativeId = process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_ID;
  const nativeSrc = process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SRC;

  // Monetag Global Tag (MultiTag / In-Page Push)
  const monetagZone = process.env.NEXT_PUBLIC_MONETAG_ZONE;
  const monetagSrc = process.env.NEXT_PUBLIC_MONETAG_SRC;

  // 1. Load Monetag global script once if configured
  useEffect(() => {
    if (!monetagZone && !monetagSrc) return;
    if (document.getElementById(MONETAG_SCRIPT_ID)) return;
    const s = document.createElement('script');
    s.id = MONETAG_SCRIPT_ID;
    s.async = true;
    s.setAttribute('data-cfasync', 'false');
    if (monetagZone) s.setAttribute('data-zone', monetagZone);
    s.src = monetagSrc || `https://alwingulla.com`;
    document.body.appendChild(s);
  }, [monetagZone, monetagSrc]);

  // 2. Load Adsterra Native Banner in middle slot if configured
  useEffect(() => {
    if (position !== 'middle' || !nativeId || !nativeSrc) return;
    const loaderId = `adsterra-native-${nativeId}`;
    if (document.getElementById(loaderId)) return;
    const s = document.createElement('script');
    s.id = loaderId;
    s.async = true;
    s.setAttribute('data-cfasync', 'false');
    s.src = nativeSrc;
    document.body.appendChild(s);
  }, [position, nativeId, nativeSrc]);

  // 3. Load Adsterra Display Banner (728x90 desktop / 320x50 mobile) if configured
  useEffect(() => {
    if (!adsterraKey || !adsterraRef.current) return;
    const box = adsterraRef.current;
    if (box.dataset.loaded === '1') return;
    box.dataset.loaded = '1';

    const isMobile = window.innerWidth < 768;
    const width = isMobile ? 320 : 728;
    const height = isMobile ? 50 : 90;

    const iframe = document.createElement('iframe');
    iframe.title = 'Sponsored advertisement';
    iframe.width = String(width);
    iframe.height = String(height);
    iframe.style.border = '0';
    iframe.style.overflow = 'hidden';
    iframe.style.maxWidth = '100%';
    iframe.scrolling = 'no';
    box.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(
        `<!doctype html><html><body style="margin:0;padding:0;display:flex;justify-content:center;background:transparent;">` +
        `<script type="text/javascript">atOptions={'key':'${adsterraKey}','format':'iframe','height':${height},'width':${width},'params':{}};<\/script>` +
        `<script type="text/javascript" src="https://${adsterraHost}/${adsterraKey}/invoke.js"><\/script>` +
        `</body></html>`
      );
      doc.close();
    }
  }, [adsterraKey, adsterraHost]);

  // 4. Load Google AdSense if configured
  useEffect(() => {
    if (!client || !slot) return;
    if (!document.getElementById(ADSENSE_SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = ADSENSE_SCRIPT_ID;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
      document.head.appendChild(script);
    }
    const ins = insRef.current;
    if (!ins || requested.current || ins.getAttribute('data-adsbygoogle-status')) return;
    requested.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  }, [client, slot]);

  const hasAdsense = Boolean(client && slot);
  const hasAdsterraBanner = Boolean(adsterraKey);
  const hasAdsterraNative = Boolean(position === 'middle' && nativeId && nativeSrc);

  if (!hasAdsense && !hasAdsterraBanner && !hasAdsterraNative) return null;

  const isInArticle = position === 'middle';

  return (
    <aside aria-label="Advertisement" className="my-8 min-h-[90px] w-full">
      <p className="mb-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-muted">
        Advertisement
      </p>

      {hasAdsterraBanner ? (
        <div ref={adsterraRef} className="flex w-full justify-center overflow-hidden" />
      ) : null}

      {hasAdsterraNative ? (
        <div id={`container-${nativeId}`} className="mx-auto max-w-4xl" />
      ) : null}

      {hasAdsense ? (
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{
            display: 'block',
            minHeight: 90,
            textAlign: isInArticle ? 'center' : undefined,
          }}
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-layout={isInArticle ? 'in-article' : undefined}
          data-ad-format={isInArticle ? 'fluid' : 'auto'}
          data-full-width-responsive="true"
        />
      ) : null}
    </aside>
  );
}
