import { BOOKING_EMAIL, FORM_ENDPOINT } from '../content';

declare global { interface Window { __openMail?: (url: string) => void } }

export type SendResult = 'delivered' | 'email-app' | 'failed';

/** Sends a form. With no FORM_ENDPOINT set, it opens the visitor's email app with everything filled in. */
export const sendForm = async (subject: string, fields: Record<string, string>): Promise<SendResult> => {
  const filled = Object.entries(fields).filter(([, v]) => v.trim());
  if (!FORM_ENDPOINT) {
    const body = filled.map(([k, v]) => `${k}: ${v}`).join('\n');
    const url = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.__openMail ? window.__openMail(url) : (window.location.href = url);
    return 'email-app';
  }
  try {
    const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ subject, _subject: subject, ...Object.fromEntries(filled) }) });
    return r.ok ? 'delivered' : 'failed';
  } catch { return 'failed'; }
};

export const resultText: Record<SendResult, string> = {
  delivered: "Got it. Thanks for reaching out!",
  'email-app': `Your email app should be open with everything filled in. Hit send there to finish. Nothing opened? Email ${BOOKING_EMAIL}.`,
  failed: `That didn't go through. Please email ${BOOKING_EMAIL} instead.`,
};
export const read = (form: HTMLFormElement) => Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v)]));
