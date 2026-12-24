import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  MessageCircle,
  Shield,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  formatIndianMobileInput,
  isValidIndianMobile,
  maskIndianMobile,
  saveVerifiedModelPaperLead,
  sendModelPaperLeadOtp,
  verifyModelPaperLeadOtp,
  type ModelPaperLeadAction,
  type VerifiedModelPaperLead,
} from '../api/model-paper-lead-api';
import {
  classifyOtpSendError,
  formatVerifyCountdown,
  VERIFY_MOBILE_RESEND_SECONDS,
} from '../lib/verify-mobile-ui';
import { AuthAlert } from './auth-ui';
import { InputOTP, InputOTPGroup, InputOTPSlot } from './ui/input-otp';

const OTP_SIZE = 6;

export type SelectedModelPaperTarget = {
  id: string;
  code: string;
  subject: string;
  language: string;
  fileName: string;
  pdfPath: string;
  classLevel: '10' | '12';
  action: ModelPaperLeadAction;
};

export function ModelPaperLeadModal({
  target,
  defaultClassLevel = '10',
  open,
  onOpenChange,
  onVerified,
}: {
  target: SelectedModelPaperTarget | null;
  defaultClassLevel?: '10' | '12';
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onVerified: (lead: VerifiedModelPaperLead, target: SelectedModelPaperTarget | null) => void;
}) {
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const activeClassLevel = target?.classLevel || defaultClassLevel;
  const cleanedMobile = formatIndianMobileInput(mobile);
  const mobileValid = isValidIndianMobile(cleanedMobile);

  useEffect(() => {
    if (!open) {
      setError('');
      setOtp('');
      setStep('details');
      return;
    }
    if (step === 'details') {
      const t = window.setTimeout(() => nameInputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
  }, [open, step]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenChange, open]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setInterval(() => {
      setCountdown((c) => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [countdown]);

  const handleSendOtp = useCallback(
    async (event?: FormEvent) => {
      event?.preventDefault();
      if (isSending) return;

      const trimmedName = name.trim().replace(/\s+/g, ' ');
      const nextMobile = formatIndianMobileInput(mobile);

      if (trimmedName.length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      if (!isValidIndianMobile(nextMobile)) {
        setError('Please enter a valid 10-digit WhatsApp number.');
        return;
      }

      setError('');
      setIsSending(true);
      try {
        const res = await sendModelPaperLeadOtp({
          name: trimmedName,
          mobile_number: nextMobile,
          class_level: activeClassLevel,
          paper_id: target?.id,
          paper_title: target ? `${target.subject} (${target.language})` : undefined,
          file_name: target?.fileName,
          action_type: target?.action,
        });

        if (res.already_verified && res.lead_token) {
          const verifiedLead: VerifiedModelPaperLead = {
            leadToken: res.lead_token,
            name: res.name || trimmedName,
            mobileNumber: res.mobile_number || nextMobile,
            verifiedAt: Date.now(),
          };
          saveVerifiedModelPaperLead(verifiedLead);
          setStep('details');
          setOtp('');
          onVerified(verifiedLead, target);
          return;
        }

        setName(res.name || trimmedName);
        setMobile(res.mobile_number || nextMobile);
        setOtp('');
        setCountdown(res.resend_cooldown_seconds || VERIFY_MOBILE_RESEND_SECONDS);
        setStep('otp');
      } catch (err) {
        const raw = err instanceof Error ? err.message : '';
        const kind = classifyOtpSendError(raw);
        if (kind === 'cooldown') {
          setStep('otp');
          setCountdown(VERIFY_MOBILE_RESEND_SECONDS);
          setError('Please wait 1 minute before requesting another code.');
        } else if (kind === 'whatsapp') {
          setStep('details');
          setError('Please enter your active WhatsApp number.');
        } else {
          setError(raw || 'Could not send WhatsApp OTP. Please try again.');
        }
      } finally {
        setIsSending(false);
      }
    },
    [activeClassLevel, isSending, mobile, name, onVerified, target],
  );

  const handleVerifyOtp = useCallback(
    async (event?: FormEvent) => {
      event?.preventDefault();
      if (isVerifying) return;

      const code = otp.trim();
      if (!/^\d{6}$/.test(code)) {
        setError('Enter the 6-digit OTP sent on your WhatsApp.');
        return;
      }

      setError('');
      setIsVerifying(true);
      try {
        const lead = await verifyModelPaperLeadOtp({
          name: name.trim(),
          mobile_number: mobile,
          otp: code,
          class_level: activeClassLevel,
          paper_id: target?.id,
          paper_title: target ? `${target.subject} (${target.language})` : undefined,
          file_name: target?.fileName,
          action_type: target?.action,
        });
        saveVerifiedModelPaperLead(lead);
        setStep('details');
        setOtp('');
        onVerified(lead, target);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'OTP verification failed.');
      } finally {
        setIsVerifying(false);
      }
    },
    [activeClassLevel, isVerifying, mobile, name, onVerified, otp, target],
  );

  useEffect(() => {
    if (open && step === 'otp' && otp.length === OTP_SIZE && !isVerifying) {
      void handleVerifyOtp();
    }
  }, [handleVerifyOtp, isVerifying, open, otp, step]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      role="presentation"
      onClick={() => onOpenChange(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="leadModalTitle"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[430px] overflow-hidden rounded-[18px] border border-[#D1EFEA] bg-white text-[#1B2A4A] shadow-[0_24px_48px_-12px_rgba(27,42,74,0.28),0_0_0_1px_rgba(15,143,132,0.08)]"
        style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
      >
        {/* Mint-Teal Brand Hero Header */}
        <div
          className="relative overflow-hidden border-b border-[#B2EAE0] px-5 py-4 sm:px-[22px] sm:pt-5 sm:pb-[18px]"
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
              onClick={() => onOpenChange(false)}
              aria-label="Close verification modal"
              className="inline-flex size-8 items-center justify-center rounded-full border border-[#1B2A4A]/15 bg-white/75 text-[#1B2A4A] transition hover:scale-105 hover:bg-white"
            >
              <X className="size-4" strokeWidth={2.4} />
            </button>
          </div>

          <div className="relative z-[2] mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-[11px] py-[5px] text-[11px] font-bold tracking-[0.03em] text-[#0F8F84] shadow-[0_2px_8px_rgba(27,42,74,0.08)]">
            <MessageCircle className="size-3.5 text-[#25D366]" />
            WhatsApp 1-Time Verification &bull; Free PDF
          </div>

          <h2
            id="leadModalTitle"
            className="relative z-[2] text-[22px] font-extrabold leading-[1.18] tracking-[-0.015em] text-[#1B2A4A] sm:text-[24px]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {step === 'details' ? (
              <>
                Unlock <span className="text-[#0F8F84]">Model Paper</span> 2027 PDF
              </>
            ) : (
              <>
                Verify <span className="text-[#0F8F84]">WhatsApp</span> OTP
              </>
            )}
          </h2>

          <p className="relative z-[2] mt-1.5 text-[13px] font-medium leading-[1.45] text-[#2C3E5D]">
            {step === 'details'
              ? 'Ek baar apna Name aur WhatsApp number verify karein — sabhi 10th & 12th papers free download honge.'
              : `Humne ${maskIndianMobile(mobile)} par 6-digit WhatsApp code bheja hai.`}
          </p>
        </div>

        {/* Selected Paper Strip */}
        <div className="flex items-center justify-between gap-3 border-b border-[#DDF3EE] bg-[#F4FBF9] px-5 py-3 sm:px-[22px]">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F5] text-[#0F8F84]">
              <FileText className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-bold text-[#1B2A4A]">
                {target ? `Class ${target.classLevel} · ${target.subject}` : `Class ${activeClassLevel} · All 2027 Papers`}
              </p>
              <p className="truncate text-[11.5px] font-medium text-[#464555]">
                {target ? `Code ${target.code} · ${target.language} Medium` : 'Instant access to all 10th & 12th PDFs'}
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center rounded-lg bg-[#1B2A4A] px-2.5 py-[5px] text-[10.5px] font-bold uppercase tracking-[0.04em] text-white">
            100% Free
          </span>
        </div>

        {/* Body */}
        <div className="px-5 py-4 sm:px-[22px] sm:pt-4 sm:pb-5">
          {/* 2-Step Indicator */}
          <div className="mb-4 flex items-center gap-2 text-[11px] font-bold">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                step === 'details'
                  ? 'bg-[#0F8F84] text-white'
                  : 'bg-[#E6F7F5] text-[#0F8F84]'
              }`}
            >
              {step === 'otp' ? <CheckCircle2 className="size-3.5" /> : <span>1</span>}
              Name &amp; Phone
            </span>
            <span className="h-px flex-1 bg-[#DDF3EE]" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                step === 'otp'
                  ? 'bg-[#0F8F84] text-white'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              <span>2</span>
              WhatsApp OTP
            </span>
          </div>

          {error ? (
            <div className="mb-4">
              <AuthAlert variant="error">{error}</AuthAlert>
            </div>
          ) : null}

          {step === 'details' ? (
            <form onSubmit={handleSendOtp} className="space-y-3.5">
              <div>
                <label
                  htmlFor="lead_full_name"
                  className="mb-1.5 block text-xs font-bold text-[#1B2A4A]"
                >
                  Full Name
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 focus-within:border-[#0F8F84] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0F8F84]/15">
                  <span className="pl-3 text-slate-400" aria-hidden>
                    <User className="size-4" />
                  </span>
                  <input
                    ref={nameInputRef}
                    id="lead_full_name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Apna poora naam likhein"
                    autoComplete="name"
                    className="w-full bg-transparent px-3 py-2.5 text-sm font-medium text-[#1B2A4A] outline-none placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="lead_whatsapp_number"
                  className="mb-1.5 block text-xs font-bold text-[#1B2A4A]"
                >
                  WhatsApp Phone Number
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 focus-within:border-[#0F8F84] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0F8F84]/15">
                  <span
                    className="flex shrink-0 items-center gap-1.5 border-r border-slate-200 bg-white/70 px-3 py-2.5 text-xs font-bold text-[#1B2A4A]"
                    aria-label="India country code"
                  >
                    <span aria-hidden>🇮🇳</span>
                    <span>+91</span>
                  </span>
                  <input
                    id="lead_whatsapp_number"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(formatIndianMobileInput(e.target.value))}
                    placeholder="10-digit WhatsApp number"
                    autoComplete="tel"
                    className="w-full bg-transparent px-3 py-2.5 text-sm font-medium text-[#1B2A4A] outline-none placeholder:text-slate-400"
                    required
                  />
                  <span className="flex items-center pr-3" aria-hidden>
                    {mobileValid ? (
                      <CheckCircle2 className="size-4 text-emerald-600" />
                    ) : (
                      <MessageCircle className="size-4 text-[#25D366]" />
                    )}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="mt-1 flex h-12 w-full items-center justify-center gap-2.5 rounded-[10px] bg-[#0F8F84] px-5 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(15,143,132,0.42)] transition hover:-translate-y-px hover:bg-[#0C7A70] hover:shadow-[0_14px_24px_-6px_rgba(15,143,132,0.5)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isSending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending OTP on WhatsApp…
                  </>
                ) : (
                  <>
                    <MessageCircle className="size-4" />
                    <span>Send WhatsApp OTP</span>
                    <ArrowRight className="ml-auto size-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-[#DDF3EE] bg-[#F4FBF9] px-3.5 py-2 text-xs">
                <span className="text-[#2C3E5D]">
                  <strong className="text-[#1B2A4A]">{name}</strong> &bull; {maskIndianMobile(mobile)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStep('details');
                    setOtp('');
                    setError('');
                  }}
                  className="font-bold text-[#0F8F84] hover:underline"
                >
                  Change
                </button>
              </div>

              <div>
                <label className="mb-2 block text-center text-xs font-bold text-[#1B2A4A]">
                  Enter 6-Digit WhatsApp OTP
                </label>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={OTP_SIZE}
                    value={otp}
                    onChange={(val) => setOtp(val.replace(/\D/g, '').slice(0, OTP_SIZE))}
                    autoFocus
                  >
                    <InputOTPGroup className="gap-2">
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <InputOTPSlot
                          key={idx}
                          index={idx}
                          className="size-11 rounded-xl border border-[#B2EAE0] bg-[#F4FBF9] text-base font-bold text-[#1B2A4A] shadow-xs first:rounded-xl first:border-l last:rounded-xl data-[active=true]:border-[#0F8F84] data-[active=true]:bg-white data-[active=true]:ring-2 data-[active=true]:ring-[#0F8F84]/25 sm:size-12 sm:text-lg"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>

              <button
                type="submit"
                disabled={isVerifying || otp.length !== OTP_SIZE}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#0F8F84] px-5 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(15,143,132,0.42)] transition hover:-translate-y-px hover:bg-[#0C7A70] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Verifying OTP…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="size-4" />
                    <span>
                      {!target
                        ? 'Verify & Unlock All PDFs'
                        : target.action === 'view'
                          ? 'Verify & Open PDF'
                          : 'Verify & Download PDF'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isSending || countdown > 0}
                onClick={() => void handleSendOtp()}
                className="w-full text-center text-xs font-bold text-[#0F8F84] hover:underline disabled:opacity-45 disabled:no-underline"
              >
                {isSending
                  ? 'Sending…'
                  : countdown > 0
                    ? `Resend OTP in ${formatVerifyCountdown(countdown)}`
                    : 'Resend OTP on WhatsApp'}
              </button>
            </form>
          )}

          {/* Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#464555]">
              <Shield className="size-3.5 text-[#0F8F84]" strokeWidth={2.4} />
              1-time verify &bull; All 41 PDFs unlock
            </span>
            <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0F8F84]">
              <Sparkles className="size-3.5" />
              Instant Download
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
