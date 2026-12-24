import { apiClient, getApiErrorMessage, type ApiPayload } from './client';

export type ModelPaperLeadAction = 'download' | 'view';

export type ModelPaperMeta = {
  class_level: '10' | '12';
  paper_id: string;
  paper_title: string;
  file_name: string;
  action_type: ModelPaperLeadAction;
};

export type VerifiedModelPaperLead = {
  leadToken: string;
  name: string;
  mobileNumber: string;
  verifiedAt: number;
};

const STORAGE_KEY = 'prepmagic_model_paper_lead_v1';
const LEAD_TTL_MS = 365 * 24 * 60 * 60 * 1000;

export function formatIndianMobileInput(text: string): string {
  let digits = String(text || '').replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length > 10) digits = digits.slice(2);
  if (digits.startsWith('0') && digits.length > 10) digits = digits.slice(1);
  return digits.slice(0, 10);
}

export function isValidIndianMobile(mobile: string): boolean {
  return /^[6-9]\d{9}$/.test(mobile);
}

export function maskIndianMobile(mobile: string): string {
  const digits = formatIndianMobileInput(mobile);
  if (digits.length !== 10) return 'your WhatsApp number';
  return `+91 ${digits.slice(0, 2)}****${digits.slice(-2)}`;
}

export function readVerifiedModelPaperLead(): VerifiedModelPaperLead | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<VerifiedModelPaperLead>;
    if (
      !parsed?.leadToken ||
      !parsed?.name ||
      !parsed?.mobileNumber ||
      !isValidIndianMobile(parsed.mobileNumber)
    ) {
      return null;
    }
    const verifiedAt = Number(parsed.verifiedAt) || 0;
    if (!verifiedAt || Date.now() - verifiedAt > LEAD_TTL_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return {
      leadToken: parsed.leadToken,
      name: parsed.name,
      mobileNumber: parsed.mobileNumber,
      verifiedAt,
    };
  } catch {
    return null;
  }
}

export function saveVerifiedModelPaperLead(lead: VerifiedModelPaperLead): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lead));
  } catch {
    /* ignore storage quota/privacy mode */
  }
}

export function clearVerifiedModelPaperLead(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export async function sendModelPaperLeadOtp(
  payload: { name: string; mobile_number: string } & Partial<ModelPaperMeta>,
): Promise<{
  already_verified?: boolean;
  verified?: boolean;
  lead_token?: string;
  mobile_number: string;
  name: string;
  expires_in_seconds?: number;
  resend_cooldown_seconds?: number;
}> {
  try {
    const { data } = await apiClient.post<
      ApiPayload<{
        already_verified?: boolean;
        verified?: boolean;
        lead_token?: string;
        mobile_number?: string;
        name?: string;
        expires_in_seconds?: number;
        resend_cooldown_seconds?: number;
      }>
    >('/api/v1/user-app/model-paper-leads/send-otp', {
      name: String(payload.name || '').trim(),
      mobile_number: formatIndianMobileInput(payload.mobile_number),
      class_level: payload.class_level,
      paper_id: payload.paper_id,
      paper_title: payload.paper_title,
      file_name: payload.file_name,
      action_type: payload.action_type,
    });
    return {
      already_verified: Boolean(data?.data?.already_verified),
      verified: Boolean(data?.data?.verified),
      lead_token: data?.data?.lead_token,
      mobile_number: data?.data?.mobile_number || formatIndianMobileInput(payload.mobile_number),
      name: data?.data?.name || String(payload.name || '').trim(),
      expires_in_seconds: data?.data?.expires_in_seconds,
      resend_cooldown_seconds: data?.data?.resend_cooldown_seconds,
    };
  } catch (error) {
    throw new Error(getApiErrorMessage(error, 'Could not send WhatsApp OTP.'));
  }
}

export async function verifyModelPaperLeadOtp(
  payload: { name: string; mobile_number: string; otp: string } & Partial<ModelPaperMeta>,
): Promise<VerifiedModelPaperLead> {
  try {
    const { data } = await apiClient.post<
      ApiPayload<{
        verified?: boolean;
        lead_token?: string;
        name?: string;
        mobile_number?: string;
      }>
    >('/api/v1/user-app/model-paper-leads/verify-otp', {
      name: String(payload.name || '').trim(),
      mobile_number: formatIndianMobileInput(payload.mobile_number),
      otp: String(payload.otp || '').trim(),
      class_level: payload.class_level,
      paper_id: payload.paper_id,
      paper_title: payload.paper_title,
      file_name: payload.file_name,
      action_type: payload.action_type,
    });
    const res = data?.data;
    if (!res?.lead_token || !res?.mobile_number) {
      throw new Error('Invalid verification response.');
    }
    return {
      leadToken: res.lead_token,
      name: res.name || String(payload.name || '').trim(),
      mobileNumber: res.mobile_number,
      verifiedAt: Date.now(),
    };
  } catch (error) {
    throw new Error(getApiErrorMessage(error, 'WhatsApp OTP verification failed.'));
  }
}

export async function trackModelPaperDownload(
  payload: { lead_token: string } & Partial<ModelPaperMeta>,
): Promise<{ ok: boolean; unauthorized: boolean }> {
  try {
    await apiClient.post('/api/v1/user-app/model-paper-leads/track-download', payload);
    return { ok: true, unauthorized: false };
  } catch (error) {
    const status = (error as { response?: { status?: number } })?.response?.status;
    return { ok: false, unauthorized: status === 401 };
  }
}
