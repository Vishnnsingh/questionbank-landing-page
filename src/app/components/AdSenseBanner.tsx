import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const DEFAULT_AD_CLIENT = 'ca-pub-1388320601091557';

type AdSenseBannerProps = {
  slot: string;
  client?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
  fullWidthResponsive?: boolean;
  className?: string;
};

/**
 * Non-blocking Google AdSense banner.
 * - Reuses the single async adsbygoogle.js script already loaded in index.html.
 * - Guarded against React StrictMode double-push and ad-blocker errors.
 * - Collapses cleanly when unfilled so it never breaks surrounding layout blocks.
 */
export function AdSenseBanner({
  slot,
  client = DEFAULT_AD_CLIENT,
  format = 'auto',
  fullWidthResponsive = true,
  className = '',
}: AdSenseBannerProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = insRef.current;
    if (!el || pushedRef.current || typeof window === 'undefined') return;

    // Watch for AdSense marking the slot as unfilled and collapse cleanly.
    let observer: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        if (el.getAttribute('data-ad-status') === 'unfilled') {
          setHidden(true);
        }
      });
      observer.observe(el, {
        attributes: true,
        attributeFilter: ['data-ad-status'],
      });
    }

    const pushAd = () => {
      if (pushedRef.current || !insRef.current) return;
      try {
        pushedRef.current = true;
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // Ignore ad-blocker / duplicate-push errors so page blocks are never affected.
        setHidden(true);
      }
    };

    // Defer slightly so surrounding layout has painted and has non-zero width.
    const timer = window.setTimeout(pushAd, 150);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [slot]);

  if (hidden) return null;

  return (
    <div
      className={`mx-auto w-full max-w-[1130px] overflow-hidden px-4 sm:px-6 lg:px-8 ${className}`}
      aria-label="Advertisement"
    >
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '100%' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
      />
    </div>
  );
}
