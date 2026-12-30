/**
 * Reliably send form submission data into HubSpot.
 *
 * Why this exists:
 * - HubSpot's auto-form-capture listens for native DOM submit events
 * - In a React SPA, fetch-based submissions with no-cors to Google Apps Script
 *   are unreliable — HubSpot often misses them
 * - This pushes the submission directly into HubSpot's queue
 *
 * The event appears in HubSpot under:
 *   Analytics → Custom Behavioral Events → "Form Submission"
 *
 * Usage (in your handleSubmit, AFTER your fetch succeeds):
 *   import { trackFormSubmission } from '../lib/hubspot';
 *   trackFormSubmission('contact_form', { name, email, phone, trade, ... });
 */

type FormPayload = Record<string, string | number | boolean | readonly string[]>;

declare global {
  interface Window {
    _hsq?: Array<unknown>;
  }
}

export function trackFormSubmission(formLabel: string, data: FormPayload): void {
  if (typeof window === 'undefined') return;

  const hsq = (window._hsq = window._hsq || []);

  // Strip empties
  const fields = Object.entries(data).filter(
    ([, v]) => v !== '' && v !== undefined && v !== null,
  );

  if (fields.length === 0) return;

  hsq.push([
    'trackCustomBehavioralEvent',
    {
      name: 'pe5490912_form_submit',
      properties: {
        form_name: formLabel,
        page_url: window.location.href,
        ...Object.fromEntries(fields.map(([k, v]) => [k, String(v)])),
      },
    },
  ]);
}
