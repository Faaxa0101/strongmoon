import { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { trackFormSubmission } from '../lib/hubspot';

const trades = [
  'Roofing',
  'HVAC',
  'Plumbing',
  'Landscaping',
  'Remodeling',
  'Electrical',
  'Home Builders',
  'General Contractors',
  'Flooring',
  'Windows & Siding',
  'Other',
];

const serviceOptions = [
  'Local SEO & Google Maps',
  'Paid Ads (Google / Meta)',
  'Website Design & Development',
  'AI Search Optimization',
  'Reputation & Review Management',
  'Lead Reactivation',
];

const budgetRanges = [
  'Under $2,000/month',
  '$2,000 - $5,000/month',
  '$5,000 - $10,000/month',
  '$10,000+/month',
  'Not sure yet',
];

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzr4zJaYT2rfpFWygJ_vo6TBDSN_HHFd7nWGHgaKIWeLsVJmNfDpLw6XXOqPMizg9rGMA/exec';

interface ContactFormProps {
  headline?: string;
  subheadline?: string;
}

export default function ContactForm({ headline = "Let's build your growth plan.", subheadline = "Tell us about your business and we'll audit your current setup, map your local competitive landscape, and build a custom action plan. Free, no obligation." }: ContactFormProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    trade: '',
    services: [] as string[],
    message: '',
    budget: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(form),
      }).catch(() => {});

      setSubmitted(true);
      trackFormSubmission('contact_form', form);
      setTimeout(() => {
        document.getElementById('contact-success')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    } catch {
      setSubmitError('Something went wrong. Please email us directly at hello@faaxa.com');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  return (
    <section id="contact" className="relative z-10 bg-white py-16 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-5">Free strategy session</p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-5 sm:mb-6">{headline}</h2>
            <p className="text-base text-zinc-500 leading-relaxed mb-10">{subheadline}</p>
            <div className="space-y-4">
              {[
                { num: '01', text: 'We audit your current marketing and local visibility' },
                { num: '02', text: "We map your top 5 competitors and what they're doing right" },
                { num: '03', text: 'We identify 3 quick wins specific to your trade and market' },
                { num: '04', text: 'We build a custom 90-day growth plan. Yours to keep.' },
                { num: '05', text: 'We walk you through it on a 30-minute call' },
              ].map(step => (
                <div key={step.num} className="flex gap-4 items-start">
                  <span className="text-xs font-bold text-zinc-300 font-mono mt-0.5 w-5 flex-shrink-0">{step.num}</span>
                  <span className="text-sm text-zinc-600 leading-relaxed">{step.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="ring-1 ring-black/[0.06] rounded-[2rem] p-2">
            <div className="rounded-[calc(2rem-0.5rem)] bg-white p-5 sm:p-8">
              {submitted ? (
                <div id="contact-success" className="flex flex-col items-center justify-center py-12 text-center gap-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center animate-pulse">
                      <div className="w-14 h-14 rounded-full bg-green-500/25 flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600 mb-2">Message received</p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-3">You're on our radar.</h3>
                    <p className="text-zinc-500 max-w-xs mx-auto leading-relaxed">Our team will review your details and reach out within <span className="font-semibold text-zinc-700">1 business day</span> with a custom growth plan.</p>
                  </div>
                  <div className="w-full border-t border-zinc-100 pt-6 flex flex-col gap-2">
                    <div className="flex items-center gap-3 bg-zinc-50 rounded-xl px-4 py-3 text-sm text-zinc-600">
                      <span className="text-lg">📬</span> Check your inbox. We will email you first.
                    </div>
                    <div className="flex items-center gap-3 bg-zinc-50 rounded-xl px-4 py-3 text-sm text-zinc-600">
                      <span className="text-lg">📞</span> Expect a call within 24 hours during business hours.
                    </div>
                  </div>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div>
                    <label className="text-sm font-bold text-zinc-700 block mb-1.5">Full name</label>
                    <input
                      required
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                      placeholder="Marcus Webb"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold text-zinc-700 block mb-1.5">Email address</label>
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                        placeholder="marcus@company.com"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold text-zinc-700 block mb-1.5">Phone number</label>
                      <input
                        required
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-zinc-700 block mb-1.5">Company name</label>
                    <input
                      required
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                      placeholder="Webb HVAC Services"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-zinc-700 block mb-1.5">Your trade</label>
                    <select
                      required
                      value={form.trade}
                      onChange={(e) => setForm({ ...form, trade: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                    >
                      <option value="">Select your trade...</option>
                      {trades.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-zinc-700 block mb-3">Services you are interested in</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {serviceOptions.map((service) => (
                        <label
                          key={service}
                          className={`flex items-center gap-2.5 p-3.5 rounded-xl border cursor-pointer transition-all ${
                            form.services.includes(service)
                              ? 'border-primary-400 bg-primary-500/5 text-zinc-900'
                              : 'border-zinc-200 text-zinc-600 hover:border-zinc-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={form.services.includes(service)}
                            onChange={() => toggleService(service)}
                            className="sr-only"
                          />
                          <div
                            className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 transition-all ${
                              form.services.includes(service)
                                ? 'bg-primary-500 border-primary-500'
                                : 'border-zinc-300 bg-white'
                            }`}
                          >
                            {form.services.includes(service) && (
                              <CheckCircle className="w-3.5 h-3.5 text-white" />
                            )}
                          </div>
                          <span className="text-sm leading-tight">{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-zinc-700 block mb-1.5">Monthly marketing budget</label>
                    <select
                      required
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                    >
                      <option value="">Select a range...</option>
                      {budgetRanges.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-zinc-700 block mb-1.5">Tell us about your goals</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all resize-none"
                      placeholder="What are your biggest marketing challenges? What does success look like for your business this year?"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 disabled:opacity-60 disabled:cursor-not-allowed text-zinc-900 pl-7 pr-2 py-3.5 rounded-full font-bold text-sm transition-all duration-300 active:scale-[0.98] group mt-2"
                  >
                    {submitting ? 'Sending...' : 'Get my free strategy session'}
                    <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all ml-auto">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                  {submitError && <p className="text-xs text-red-500 text-center mt-2">{submitError}</p>}
                  <p className="text-xs text-zinc-500 text-center mt-2">
                    We never share your information. You will hear from us within 1 business day.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
