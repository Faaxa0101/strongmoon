import { useState } from 'react';
import { motion } from 'motion/react';
import { trackFormSubmission } from '../../lib/hubspot';

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzr4zJaYT2rfpFWygJ_vo6TBDSN_HHFd7nWGHgaKIWeLsVJmNfDpLw6XXOqPMizg9rGMA/exec';
const SLOTS_LEFT_TODAY = 2;
const NAVY = '#162244';
const NAVY_CARD = '#0F1B3D';
const NAVY_INPUT = '#1A2A55';

function formatUSPhone(raw: string): string {
  const lower = raw.toLowerCase();
  const xIdx = lower.indexOf('x');
  const mainSrc = xIdx >= 0 ? raw.slice(0, xIdx) : raw;
  const extSrc = xIdx >= 0 ? raw.slice(xIdx + 1) : '';
  const d = mainSrc.replace(/\D/g, '').slice(0, 10);
  const ext = extSrc.replace(/\D/g, '').slice(0, 6);
  let out = '';
  if (d.length === 0) out = '';
  else if (d.length <= 3) out = `(${d}`;
  else if (d.length <= 6) out = `(${d.slice(0, 3)}) ${d.slice(3)}`;
  else out = `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  if (ext) out += ` x${ext}`;
  else if (xIdx >= 0 && d.length === 10) out += ' x';
  return out;
}

const US_PHONE_PATTERN = '^\\(\\d{3}\\) \\d{3}-\\d{4}( x\\d{1,6})?$';

export default function AuditForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const showEmail = form.phone.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ ...form, source: 'FAAXA PRO landing' }),
    }).catch(() => {});
    setSubmitted(true);
    trackFormSubmission('pro_faaxa_audit', { ...form, source: 'FAAXA PRO landing' });
    setSubmitting(false);
  };

  return (
    <div id="audit-form" className="relative max-w-xl mx-auto scroll-mt-24">
      <div className="absolute left-1/2 -translate-x-1/2 -top-6 z-10">
        <span className="inline-flex items-center justify-center bg-amber-500 text-zinc-900 font-black text-sm tracking-[0.18em] uppercase px-6 py-2.5 rounded-full border-2" style={{ borderColor: NAVY }}>
          Free Audit
        </span>
      </div>

      <div
        className="rounded-[3rem] border-4 border-amber-400/60 p-8 sm:p-12 pt-14 sm:pt-16"
        style={{ backgroundColor: NAVY_CARD }}
      >
        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-amber-400/20 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-amber-400" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5 9-11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3 className="text-2xl font-black text-white mb-3 uppercase tracking-wide">Got it.</h3>
            <p className="text-base text-white/70 leading-relaxed">
              We will call you back within one business day with your free audit.
            </p>
          </div>
        ) : (
          <>
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide leading-snug text-center mb-8">
              See how you look<br />on Google and ChatGPT now
            </h3>

            <form onSubmit={handleSubmit}>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your Name / Company"
                className="w-full px-7 py-5 rounded-full text-white placeholder:text-white/40 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all"
                style={{ backgroundColor: NAVY_INPUT, border: '1px solid rgba(255,255,255,0.08)' }}
              />
              <input
                required
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: formatUSPhone(e.target.value) })}
                placeholder="(555) 123-4567"
                pattern={US_PHONE_PATTERN}
                title="US phone number, e.g. (555) 123-4567 or (555) 123-4567 x123"
                maxLength={22}
                className="mt-5 w-full px-7 py-5 rounded-full text-white placeholder:text-white/40 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all"
                style={{ backgroundColor: NAVY_INPUT, border: '1px solid rgba(255,255,255,0.08)' }}
              />
              <motion.div
                initial={false}
                animate={{
                  height: showEmail ? 'auto' : 0,
                  opacity: showEmail ? 1 : 0,
                  marginTop: showEmail ? 20 : 0,
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <input
                  required={showEmail}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Your Email"
                  className="w-full px-7 py-5 rounded-full text-white placeholder:text-white/40 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all"
                  style={{ backgroundColor: NAVY_INPUT, border: '1px solid rgba(255,255,255,0.08)' }}
                />
              </motion.div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-5 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-900 font-black uppercase tracking-wider text-lg sm:text-xl py-6 rounded-full transition-all hover:scale-[1.02] active:scale-[0.98] flex flex-col items-center leading-tight"
              >
                <span>{submitting ? 'Sending...' : 'I Want More Clients'}</span>
                <span className="text-xs font-bold tracking-[0.18em] opacity-80 mt-1">Free and fast</span>
              </button>

              {/* TCPA + privacy consent — required directly under submit */}
              <p className="mt-4 text-[11px] leading-snug text-white/50 text-left">
                By clicking, I agree to receive calls, SMS, and emails from FAAXA at the number and address provided, including via automated technology. Consent is not a condition of purchase. Message and data rates may apply. Reply STOP to opt out. See our{' '}
                <a href="/legal/privacy-policy" className="underline hover:text-amber-400">Privacy Policy</a> and{' '}
                <a href="/legal/terms-of-service" className="underline hover:text-amber-400">Terms</a>.
              </p>
            </form>

            <div className="flex items-center justify-center gap-2 mt-7">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-white/60">
                Only {SLOTS_LEFT_TODAY} slots left today
              </span>
            </div>
          </>
        )}
      </div>

      {/* 90-day guarantee anchor */}
      <div className="mt-8 mx-auto max-w-md flex items-start gap-4 px-6 py-5 rounded-[2rem] border-2 border-green-400/40 bg-green-400/5">
        <div className="text-3xl">🛡️</div>
        <div className="text-left">
          <p className="text-sm font-black tracking-[0.18em] uppercase text-green-400 mb-1">90-Day Satisfaction Guarantee</p>
          <p className="text-sm text-white/70 leading-snug">
            If you are not satisfied with progress in 90 days, we keep working at no additional cost. Terms apply, see your Services Agreement.
          </p>
        </div>
      </div>
    </div>
  );
}
