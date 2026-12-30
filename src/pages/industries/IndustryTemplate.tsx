import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import HubSpotTracking from '../../components/HubSpotTracking';

const trades = [
  'Roofing', 'HVAC', 'Plumbing', 'Landscaping', 'Remodeling', 'Electrical',
  'Home Builders', 'General Contractors', 'Flooring', 'Windows & Siding', 'Other',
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

function IndustryContactForm() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', trade: '',
    services: [] as string[], message: '', budget: '',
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

  if (submitted) {
    return (
      <div id="contact-success" className="flex flex-col items-center justify-center py-12 text-center gap-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-primary-500/15 flex items-center justify-center animate-pulse">
            <div className="w-14 h-14 rounded-full bg-primary-500/25 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-primary-500" />
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-500 mb-2">Message received</p>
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
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label className="text-sm font-bold text-zinc-700 block mb-1.5">Full name</label>
        <input
          required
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
        <div className="grid grid-cols-2 gap-2">
          {serviceOptions.map((service) => (
            <label
              key={service}
              className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm cursor-pointer transition-all ${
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
                className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-all ${
                  form.services.includes(service)
                    ? 'bg-primary-500 border-primary-500'
                    : 'border-zinc-300 bg-white'
                }`}
              >
                {form.services.includes(service) && (
                  <CheckCircle className="w-3 h-3 text-white" />
                )}
              </div>
              <span className="text-xs leading-tight">{service}</span>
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
        className="w-full inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 disabled:opacity-60 disabled:cursor-not-allowed text-zinc-900 pl-7 pr-2 py-2 rounded-full font-bold text-sm transition-all duration-300 active:scale-[0.98] group mt-2"
      >
        {submitting ? 'Sending...' : 'Get my free strategy session'}
        <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all ml-auto">
          <ArrowRight className="w-4 h-4" />
        </span>
      </button>
      {submitError && <p className="text-xs text-red-500 text-center mt-2">{submitError}</p>}
      <p className="text-[10px] text-zinc-400 text-center mt-2">
        We never share your information. You will hear from us within 1 business day.
      </p>
    </form>
  );
}

export interface IndustryData {
  slug: string;
  trade: string;
  tradePlural: string;
  metaTitle: string;
  metaDescription: string;
  tradeLower?: string;
  heroEyebrow: string;
  heroHeadline: React.ReactNode;
  heroSub: string;
  problemHeadline: string;
  problemBody: string;
  outcomes: { title: string; desc: string }[];
  services: { title: string; desc: string }[];
  results: { client: string; headline: string; metrics: string[] }[];
  faqs: { q: string; a: string }[];
  testimonials: { quote: string; name: string; role: string }[];
  schema: object;
  heroBgVideo?: string;
  heroBgOpacity?: number;
  /**
   * Long-form body content rendered after the FAQ. Used to give an industry
   * page the depth it needs to compete for its keyword cluster instead of
   * being a thin landing page. Omitted pages render nothing.
   */
  seoExtension?: React.ReactNode;
}

export default function IndustryPage({ data }: { data: IndustryData }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://faaxa.com/industries' },
      { '@type': 'ListItem', position: 3, name: data.trade, item: `https://faaxa.com/industries/${data.slug}` },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{`${data.metaTitle} | FAAXA`}</title>
        <meta name="description" content={data.metaDescription} />
        <link rel="canonical" href={`https://faaxa.com/industries/${data.slug}`} />
        <meta property="og:title" content={`${data.metaTitle} | FAAXA`} />
        <meta property="og:description" content={data.metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:url" content={`https://faaxa.com/industries/${data.slug}`} />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <script type="application/ld+json">{JSON.stringify(data.schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <HubSpotTracking />

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-24 sm:pt-40 pb-14 sm:pb-28 overflow-hidden">
        {data.heroBgVideo && (
          <video
            src={data.heroBgVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            style={{ opacity: (data.heroBgOpacity ?? 80) / 100 }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
        )}
        {data.heroBgVideo && <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/30 pointer-events-none" />}
        <div className="max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/industries/roofing" className="hover:text-white transition-colors">Industries</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-400">{data.trade}</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4 sm:mb-6">{data.heroEyebrow}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5 sm:mb-8">{data.heroHeadline}</h1>
            <p className="text-base sm:text-xl text-white mb-8 sm:mb-12 max-w-2xl leading-relaxed">{data.heroSub}</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="#contact" className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group">
                Get my free growth plan
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
              </a>
              <a href="#services" className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all">See our services</a>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
      </section>

      {/* Problem + Outcomes */}
      <section className="relative z-10 bg-white py-12 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">The challenge</p>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-5 sm:mb-6">{data.problemHeadline}</h2>
              <p className="text-base text-zinc-500 leading-relaxed">{data.problemBody}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.outcomes.map((o, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="ring-1 ring-black/[0.06] rounded-2xl p-5 hover:ring-primary-400/30 transition-all group">
                  <div className="w-8 h-8 rounded-xl bg-green-500/10 flex items-center justify-center mb-3 group-hover:bg-green-500/20 transition-colors">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <h3 className="text-sm font-bold text-zinc-950 mb-1.5">{o.title}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{o.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative z-10 bg-zinc-50 py-12 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Our services for {data.tradePlural}</p>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
                A complete digital growth system built for your trade.
              </h2>
              <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900 hover:text-primary-600 transition-colors group whitespace-nowrap self-start">
                Talk to a specialist <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.services.map((s, i) => {
              const palettes = [
                { border: 'border-blue-400', numBg: 'bg-blue-50', numText: 'text-blue-500', cardBg: 'bg-blue-50/40' },
                { border: 'border-yellow-400', numBg: 'bg-yellow-50', numText: 'text-yellow-600', cardBg: 'bg-yellow-50/40' },
                { border: 'border-emerald-400', numBg: 'bg-emerald-50', numText: 'text-emerald-600', cardBg: 'bg-emerald-50/40' },
                { border: 'border-violet-400', numBg: 'bg-violet-50', numText: 'text-violet-600', cardBg: 'bg-violet-50/40' },
                { border: 'border-orange-400', numBg: 'bg-orange-50', numText: 'text-orange-500', cardBg: 'bg-orange-50/40' },
                { border: 'border-cyan-400', numBg: 'bg-cyan-50', numText: 'text-cyan-600', cardBg: 'bg-cyan-50/40' },
              ];
              const p = palettes[i % palettes.length];
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="rounded-2xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className={`h-1 w-full ${p.border} border-t-4`} />
                  <div className={`${p.cardBg} p-6 h-full`}>
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${p.numBg} ${p.numText} text-xs font-bold font-mono mb-4`}>{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-base font-bold text-zinc-950 mb-2 group-hover:text-primary-600 transition-colors">{s.title}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="relative z-10 bg-white py-12 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Real results</p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
              What FAAXA delivers for {data.tradePlural}.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {data.results.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-300 group">
                <div className="rounded-[calc(2rem-0.5rem)] bg-zinc-50 group-hover:bg-white p-8 h-full transition-colors duration-300">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest block mb-3">{r.client}</span>
                  <h3 className="text-2xl font-bold text-zinc-950 mb-5 leading-tight">{r.headline}</h3>
                  <ul className="space-y-2">
                    {r.metrics.map((m, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-sm text-zinc-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />{m}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 bg-zinc-50 py-12 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">{data.trade} owners speak</p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
              Straight from the field.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {data.testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-300 group">
                <div className="rounded-[calc(2rem-0.5rem)] bg-white p-7 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-5">{[...Array(5)].map((_, j) => <span key={j} className="text-primary-500 text-sm">★</span>)}</div>
                  <p className="text-sm text-zinc-600 leading-relaxed flex-1">"{t.quote}"</p>
                  <div className="mt-6 pt-4 border-t border-zinc-100">
                    <p className="text-sm font-bold text-zinc-950">{t.name}</p>
                    <p className="text-xs text-zinc-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 bg-white py-12 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">FAQ</p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1]">
              Common questions from {data.tradePlural}.
            </h2>
          </div>
          <div className="divide-y divide-zinc-100">
            {data.faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }} className="py-5 sm:py-8">
                <h3 className="text-lg font-bold text-zinc-950 mb-3">{faq.q}</h3>
                <p className="text-base text-zinc-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Long-form body content (per-industry). See IndustryData.seoExtension. */}
      {data.seoExtension}

      {/* Internal Links */}
      <section className="relative z-10 bg-zinc-50 py-10 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-zinc-950 tracking-tight mb-8">Explore more from FAAXA</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Our Services</h3>
              <ul className="space-y-1 text-sm">
                <li><Link to="/services/local-seo" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">Local SEO</Link></li>
                <li><Link to="/services/ai-search" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">AI Search Visibility</Link></li>
                <li><Link to="/services/paid-ads" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">Paid Advertising</Link></li>
                <li><Link to="/services/web-design" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">Web Design</Link></li>
                <li><Link to="/services/reputation" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">Reputation Management</Link></li>
                <li><Link to="/services/lead-reactivation" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">Lead Reactivation</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Other Industries</h3>
              <ul className="space-y-1 text-sm">
                {[
                  { name: 'Roofing', href: '/industries/roofing' },
                  { name: 'HVAC', href: '/industries/hvac' },
                  { name: 'Plumbing', href: '/industries/plumbing' },
                  { name: 'Electrical', href: '/industries/electrical' },
                  { name: 'Landscaping', href: '/industries/landscaping' },
                  { name: 'Remodeling', href: '/industries/remodeling' },
                ].filter(ind => ind.href !== `/industries/${data.slug}`).map(ind => (
                  <li key={ind.href}><Link to={ind.href} className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">{ind.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Resources</h3>
              <ul className="space-y-1 text-sm">
                <li><Link to="/blog" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">Blog</Link></li>
                <li><Link to="/plans" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">Plans</Link></li>
                <li><Link to="/company" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">About FAAXA</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">From the Blog</h3>
              <ul className="space-y-1 text-sm">
                <li><Link to="/blog/google-business-profile-contractors" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">Google Business Profile Guide</Link></li>
                <li><Link to="/blog/contractor-lead-generation-strategies" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">15 Lead Generation Strategies</Link></li>
                <li><Link to="/blog/ai-search-contractors-2026" className="block py-1.5 text-zinc-600 hover:text-primary-600 transition-colors">AI Search for Contractors</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 bg-zinc-50 py-12 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-5">Free strategy session</p>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-5 sm:mb-6">
                Ready to dominate {data.tradeLower || data.trade.toLowerCase()} marketing in your market?
              </h2>
              <p className="text-base text-zinc-500 leading-relaxed mb-10">
                We'll audit your current visibility, map your top local competitors, and build a custom 90-day growth plan for your {data.tradeLower || data.trade.toLowerCase()} business, free, no commitment required.
              </p>
              <div className="space-y-3">
                {['Audit your current marketing setup', 'Map your local competitors', 'Identify 3 quick wins for your trade', 'Build a custom 90-day growth plan', '30-minute strategy call to walk you through it'].map((s, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-zinc-600">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />{s}
                  </div>
                ))}
              </div>
            </div>
            <div className="ring-1 ring-black/[0.06] rounded-[2rem] p-2">
              <div className="rounded-[calc(2rem-0.5rem)] bg-white p-5 sm:p-8">
                <IndustryContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
