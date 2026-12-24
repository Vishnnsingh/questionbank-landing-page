import { useEffect, useState } from 'react';
import { ArrowRight, BarChart2, CheckSquare, Shield, Star, X } from 'lucide-react';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.prepmagic.app';

export function OfferPopupModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      role="presentation"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="offerPopupTitle"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[420px] overflow-hidden rounded-[18px] border border-[#D1EFEA] bg-white text-[#1B2A4A] shadow-[0_24px_48px_-12px_rgba(27,42,74,0.28),0_0_0_1px_rgba(15,143,132,0.08)]"
        style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
      >
        {/* PrepMagic Mint-Teal Hero Header */}
        <div
          className="relative overflow-hidden border-b border-[#B2EAE0] px-4 py-4 sm:px-[22px] sm:pt-5 sm:pb-[18px]"
          style={{
            background: 'linear-gradient(135deg, #CCFBF1 0%, #99F6E4 52%, #6EE7D8 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-9 -right-7 h-[140px] w-[140px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 70%)',
            }}
          />

          <div className="relative z-[2] mb-3.5 flex items-center justify-between">
            <div className="inline-flex items-center gap-2">
              <img
                src="/iconb.png"
                alt="PrepMagic"
                className="size-8 rounded-lg bg-white p-0.5 object-contain shadow-[0_2px_8px_rgba(27,42,74,0.12)]"
                width={32}
                height={32}
              />
              <span className="text-[15px] font-bold tracking-[-0.01em] text-[#1B2A4A]">
                Prep<span className="text-[#0F8F84]">Magic</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close offer popup"
              className="inline-flex size-8 items-center justify-center rounded-full border border-[#1B2A4A]/15 bg-white/75 text-[#1B2A4A] transition hover:scale-105 hover:bg-white"
            >
              <X className="size-4" strokeWidth={2.4} />
            </button>
          </div>

          <div className="relative z-[2] mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-[11px] py-[5px] text-[11px] font-bold tracking-[0.03em] text-[#0F8F84] shadow-[0_2px_8px_rgba(27,42,74,0.08)]">
            <span className="size-1.5 rounded-full bg-[#0F8F84]" />
            Bihar Board (BSEB) &amp; CBSE &bull; Class 10 &amp; 12
          </div>

          <h2
            id="offerPopupTitle"
            className="relative z-[2] text-[21px] font-extrabold leading-[1.18] tracking-[-0.015em] text-[#1B2A4A] sm:text-[24px]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Unlimited Mock Tests &amp; <span className="text-[#0F8F84]">Model Paper</span> Analysis
          </h2>

          <p className="relative z-[2] mt-1.5 text-[13px] font-medium leading-[1.45] text-[#2C3E5D]">
            30,000+ Previous Year Questions aur AI performance insights ke saath board exam ki smart taiyari.
          </p>
        </div>

        {/* Price Strip */}
        <div className="flex items-center justify-between gap-3 border-b border-[#DDF3EE] bg-[#F4FBF9] px-4 py-3 sm:px-[22px] sm:py-[13px]">
          <div className="flex items-baseline gap-[7px]">
            <span className="text-[24px] font-extrabold leading-none tabular-nums text-[#0F8F84] sm:text-[28px]">
              ₹99
            </span>
            <span className="text-[12.5px] font-semibold text-[#464555]">/year</span>
            <span className="text-[13.5px] font-semibold tabular-nums text-[#8A8998] line-through">
              ₹499
            </span>
          </div>
          <span className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#1B2A4A] px-2.5 py-[5px] text-[11px] font-bold uppercase tracking-[0.03em] text-white">
            80% OFF &bull; Annual Plan
          </span>
        </div>

        {/* Body */}
        <div className="px-4 py-4 sm:px-[22px] sm:pt-[18px] sm:pb-5">
          <ul className="mb-[18px] flex list-none flex-col gap-3">
            <li className="flex items-start gap-[11px]">
              <span
                className="mt-px inline-flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-[#E6F7F5] text-[#0F8F84]"
                aria-hidden="true"
              >
                <CheckSquare className="size-[17px]" strokeWidth={2.2} />
              </span>
              <div>
                <strong className="block text-[13.5px] font-bold leading-[1.3] text-[#1B2A4A]">
                  Unlimited Mock Tests (Class 10 &amp; 12)
                </strong>
                <span className="mt-0.5 block text-[12.5px] leading-[1.4] text-[#464555]">
                  Real exam pattern timed tests — chapter-wise aur full syllabus
                </span>
              </div>
            </li>

            <li className="flex items-start gap-[11px]">
              <span
                className="mt-px inline-flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-[#E6F7F5] text-[#0F8F84]"
                aria-hidden="true"
              >
                <BarChart2 className="size-[17px]" strokeWidth={2.2} />
              </span>
              <div>
                <strong className="block text-[13.5px] font-bold leading-[1.3] text-[#1B2A4A]">
                  Model Paper Performance Analysis
                </strong>
                <span className="mt-0.5 block text-[12.5px] leading-[1.4] text-[#464555]">
                  Weak chapters, accuracy % aur personalized improvement map
                </span>
              </div>
            </li>

            <li className="flex items-start gap-[11px]">
              <span
                className="mt-px inline-flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-[#E6F7F5] text-[#0F8F84]"
                aria-hidden="true"
              >
                <Star className="size-[17px]" strokeWidth={2.2} />
              </span>
              <div>
                <strong className="block text-[13.5px] font-bold leading-[1.3] text-[#1B2A4A]">
                  10+ Years PYQ &amp; Most Repeated Hits
                </strong>
                <span className="mt-0.5 block text-[12.5px] leading-[1.4] text-[#464555]">
                  AI Exam Prediction ke saath high-probability board questions
                </span>
              </div>
            </li>
          </ul>

          {/* Primary Play Store Redirect CTA */}
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-3 rounded-[10px] bg-[#0F8F84] px-[18px] py-3 text-white shadow-[0_10px_20px_-6px_rgba(15,143,132,0.42)] transition hover:-translate-y-px hover:bg-[#0C7A70] hover:shadow-[0_14px_24px_-6px_rgba(15,143,132,0.5)] active:translate-y-0"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.995.609-1.335z"
                fill="#32BBFF"
              />
              <path
                d="M17.203 8.589L13.792 12l3.411 3.411 3.854-2.19c.73-.415.73-1.467 0-1.882l-3.854-2.75z"
                fill="#FFCE00"
              />
              <path
                d="M13.792 12L3.61 22.186c.385.34.918.46 1.44.163l12.153-6.938L13.792 12z"
                fill="#F44336"
              />
              <path
                d="M13.792 12l3.411-3.411L5.05 1.651c-.522-.297-1.055-.177-1.44.163L13.792 12z"
                fill="#4CAF50"
              />
            </svg>
            <div className="flex flex-col items-start text-left">
              <span className="text-[10px] font-semibold uppercase leading-[1.1] tracking-[0.05em] text-[#CCFBF1]">
                Get it on Google Play
              </span>
              <span className="mt-0.5 text-[15px] font-bold leading-[1.25] text-white">
                Claim ₹99 Offer on App
              </span>
            </div>
            <span className="ml-auto inline-flex items-center text-white" aria-hidden="true">
              <ArrowRight className="size-[18px]" strokeWidth={2.4} />
            </span>
          </a>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-[5px] text-[11.5px] font-medium text-[#464555]">
              <Shield className="size-3.5 text-[#0F8F84]" strokeWidth={2.5} />
              24&times;7 Access &bull; Instant Unlock
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer border-none bg-transparent px-0.5 py-1 text-[12px] font-semibold text-[#464555] underline underline-offset-[3px] hover:text-[#1B2A4A]"
            >
              Baad me dekhein
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
