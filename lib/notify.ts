export type NotifyPayload = {
  name: string;
  contact: string;
};

export type NotifyErrors = {
  name?: string;
  contact?: string;
};

const STORAGE_KEY = "plaza-show-notify-v1";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_PATTERN = /^(?:\+98|0098|0)?9\d{9}$/;

export const notifyErrorCopy = {
  name: "نام را کامل‌تر بنویسید.",
  contact: "یک موبایل معتبر، مثل ۰۹۱۲۳۴۵۶۷۸۹، یا یک ایمیل وارد کنید.",
  submit: "ثبت انجام نشد. یک بار دیگر تلاش کنید.",
} as const;

export function normalizeDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const persian = PERSIAN_DIGITS.indexOf(digit);
    if (persian >= 0) {
      return String(persian);
    }
    const arabic = ARABIC_DIGITS.indexOf(digit);
    return arabic >= 0 ? String(arabic) : digit;
  });
}

export function normalizeContact(value: string): string {
  return normalizeDigits(value).replace(/[\s()-]/g, "").toLowerCase();
}

export function validateNotify(name: string, contact: string): NotifyErrors {
  const errors: NotifyErrors = {};
  const trimmedName = name.trim();
  if (trimmedName.length < 2) {
    errors.name = notifyErrorCopy.name;
  }

  const compact = normalizeContact(contact);
  const email = compact.includes("@");
  const valid = email ? EMAIL_PATTERN.test(compact) : MOBILE_PATTERN.test(compact);
  if (!valid) {
    errors.contact = notifyErrorCopy.contact;
  }

  return errors;
}

export function hasNotifyErrors(errors: NotifyErrors): boolean {
  return errors.name !== undefined || errors.contact !== undefined;
}

/**
 * TODO: Replace this stub with the real notify endpoint.
 * `payload` is already validated: `{ name, contact }`.
 * Do not log the payload.
 *
 * await fetch("/api/notify", {
 *   method: "POST",
 *   headers: { "Content-Type": "application/json" },
 *   body: JSON.stringify(payload),
 * });
 */
export async function submitNotifyRequest(payload: NotifyPayload): Promise<void> {
  if (payload.name.trim().length < 2 || payload.contact.trim().length === 0) {
    throw new Error("invalid notify payload");
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: 1, at: new Date().toISOString() }),
    );
  } catch {
    // Private mode can block storage. The confirmation still stands for this stub.
  }
}

export function hasNotifySignup(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return false;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || !("v" in parsed)) {
      return false;
    }
    return parsed.v === 1;
  } catch {
    return false;
  }
}

export function clearNotifySignup(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear when storage is unavailable.
  }
}
