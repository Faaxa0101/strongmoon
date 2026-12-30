import { Fragment, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import HubSpotTracking from '../components/HubSpotTracking';

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzr4zJaYT2rfpFWygJ_vo6TBDSN_HHFd7nWGHgaKIWeLsVJmNfDpLw6XXOqPMizg9rGMA/exec';

const SPOTS_TAKEN = 6;
const SPOTS_TOTAL = 10;
const SPOTS_LEFT = SPOTS_TOTAL - SPOTS_TAKEN;

const offer = [
  'Full AI visibility audit (ChatGPT, Gemini, Perplexity, Google AI Overviews)',
  '3 specific gaps identified, ranked by revenue impact',
  '90-day personalised AI search strategy you can act on alone',
  '30-min 1-on-1 strategy call with a FAAXA specialist',
];

const steps = [
  { n: '1', title: 'Book Your Slot', desc: 'Pick a time. Takes under 60 seconds. We only run 10 per month.' },
  { n: '2', title: 'We Run Your Audit', desc: 'We pull your AI visibility data by hand. Map Pack, citations, gaps.' },
  { n: '3', title: 'You Get Your Strategy', desc: 'A 30-minute call. You walk away with a written plan. Yours to keep.' },
];

const testimonials = [
  {
    quote: 'I thought we were doing fine, we rank #3 on Google. But the audit showed we don’t appear in a single AI search result. ChatGPT was recommending three competitors by name every time someone searched for roofers in Dallas. Fixed two of the gaps in a week. Got our first AI citation within 10 days. Eye-opening doesn’t cover it.',
    name: 'Danny Russo',
    role: 'Russo Roofing, Dallas TX',
  },
  {
    quote: 'Booked the call expecting a sales pitch. Instead they pulled up our business live on ChatGPT and Perplexity and showed me exactly where we were invisible. Walked away with a written 90-day plan. Signed up for the full strategy two days later. Within 3 weeks we had our first AI mention. Best marketing decision I’ve made this year.',
    name: 'Steve Marchetti',
    role: 'Marchetti HVAC, Phoenix AZ',
  },
  {
    quote: 'We weren’t getting the results we expected from our marketing spend. The audit showed why, we were completely invisible in AI search while competitors were getting cited constantly. Switched strategy within two weeks. First month after: 6 new inbound leads we could directly trace back to AI search. Numbers don’t lie.',
    name: 'Carlos Vega',
    role: 'Vega General Contractors, Miami FL',
  },
  {
    quote: 'I was sceptical going in, I’ve had too many “free audits” that were really just sales calls in disguise. This was different. They showed me exactly which AI platforms were ignoring us and why. Signed up for the full programme the same week. Three months later we’re showing up in ChatGPT results for electricians in Chicago. Worth every penny.',
    name: 'Sandra Howell',
    role: 'Howell Electrical Services, Chicago IL',
  },
];

const faqs = [
  {
    q: 'Is this actually free?',
    a: 'Yes. No credit card, no payment, no trial. We give away 10 audits per month because the case studies they produce are worth more to us than the time we put in. You owe us nothing.',
  },
  {
    q: 'Is this just a sales pitch?',
    a: 'No. The audit is built and delivered before the call. The call walks you through the findings. We mention what working with us looks like only if you ask. If you do not, you keep the strategy and we move on.',
  },
  {
    q: 'How long does the call take?',
    a: 'Exactly 30 minutes. We respect your time. The audit document does the heavy lifting in advance, so the call focuses on the 3 fixes that matter most for your business.',
  },
  {
    q: 'Is this for my type of business?',
    a: 'If you are a contractor, home service business, or local service operator in the US, yes. We do not work with restaurants, dentists, or e-commerce. If you book and you are not a fit, we tell you on the call and refund nothing because the audit was free.',
  },
  {
    q: 'What happens after the call?',
    a: 'You keep your audit and your 90-day strategy. If you want help executing, we will quote you. If not, you act on it yourself or hand it to your current team. No follow-up sales sequences.',
  },
];

function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="bg-white rounded-2xl ring-1 ring-black/[0.06] overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
      >
        <span className="text-sm sm:text-base font-bold text-zinc-950">{q}</span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full bg-primary-500/10 group-hover:bg-primary-500/20 flex items-center justify-center text-primary-600 transition-all ${isOpen ? 'rotate-45' : ''}`}>
          <svg className="w-3.5 h-3.5" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </span>
      </button>
      {isOpen && (
        <div className="px-6 pb-5 text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 pt-4">{a}</div>
      )}
    </div>
  );
}

export default function NyNjVisibilityPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ ...form, source: 'AI Visibility Audit landing' }),
    }).catch(() => {});
    setSubmitted(true);
    setSubmitting(false);
  };

  const openBooking = () => {
    setShowModal(true);
    setSubmitted(false);
  };

  return (
    <>
      <Helmet>
        <title>Get 8–12 More Booked Jobs Per Month From AI Search | Free Audit for Contractors</title>
        <meta name="description" content="Free 30-minute AI visibility audit for contractors and home service owners. See why homeowners are calling competitors instead of you, and the 3 fixes that flip it." />
        <link rel="canonical" href="https://faaxa.com/ai-visibility" />
        <meta property="og:title" content="Get 8–12 More Booked Jobs Per Month From AI Search" />
        <meta property="og:description" content="Free 30-minute AI visibility audit. Built for contractors and home service business owners. Only 10 spots per month." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://faaxa.com/ai-visibility" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta name="robots" content="index,follow" />
      </Helmet>
      <HubSpotTracking />

      <div className="font-sans text-zinc-950 bg-white">

        {/* ─── SECTION 1: HERO ─── */}
        <section className="relative bg-zinc-950 text-white overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary-500/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(rgba(245,197,24,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,0.5) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 80%)',
            }}
          />

          <div className="relative max-w-5xl mx-auto px-5 sm:px-8 pt-20 sm:pt-32 pb-24 sm:pb-32 text-center">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/30 rounded-full px-3 py-1.5 mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
              <span className="text-[11px] font-black tracking-[0.2em] uppercase text-primary-400">For Contractors &amp; Home Service Owners</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-[-0.02em] leading-[1.04] mb-5 max-w-4xl mx-auto"
            >
              Get 8–12 More Booked Jobs From AI Search <span className="text-primary-500">Before Your Competitor Takes Your Spot.</span>
            </motion.h1>

            {/* Micro-scarcity stamp directly under headline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-sm sm:text-base font-bold text-red-300 mb-6 tracking-tight"
            >
              AI picks 2–3 contractors per zip code. After that, the shortlist closes.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl mx-auto mb-8"
            >
              In 30 minutes, we'll show you in writing exactly which AI platforms are recommending your competitors instead of you, plus the 3 fixes that flip it inside 90 days.
            </motion.p>

            {/* Value preview — 3 quick bullets above CTA */}
            <motion.ul
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-9 text-sm text-white/80"
            >
              {[
                'Full AI visibility audit',
                '3 priority fixes, ranked by revenue',
                '90-day strategy, yours to keep',
              ].map((b) => (
                <li key={b} className="inline-flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary-500 flex-shrink-0" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span className="font-semibold">{b}</span>
                </li>
              ))}
            </motion.ul>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              onClick={openBooking}
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3.5 rounded-full font-black text-base sm:text-lg transition-all group shadow-2xl shadow-primary-500/20"
            >
              Book My Free Audit
              <span className="w-10 h-10 rounded-full bg-zinc-900/15 flex items-center justify-center group-hover:bg-zinc-900/25 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </motion.button>

            {/* Value tease right under the button */}
            <p className="mt-4 text-sm text-white/70">
              <span className="line-through text-white/30">$497 value</span>{' '}
              <span className="font-black text-primary-500">FREE today.</span>{' '}
              <span className="text-white/50">No credit card.</span>
            </p>

            {/* Scarcity as its own visual unit */}
            <div className="mt-5 inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-[0.14em] text-red-300">
                Only {SPOTS_LEFT} of {SPOTS_TOTAL} spots left this month
              </span>
            </div>

            <p className="mt-6 text-xs text-white/35">50+ contractors audited across the US</p>
          </div>
        </section>

        {/* ─── SECTION 2: TRUST BAR ─── */}
        <section className="bg-white border-b border-zinc-100 py-10">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0.5 text-primary-500">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <svg key={i} className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 1l2.7 6.1 6.6.6-5 4.4 1.5 6.5L10 15.3l-5.8 3.3 1.5-6.5-5-4.4 6.6-.6L10 1z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-bold text-zinc-700 whitespace-nowrap">5.0 rating</span>
              </div>

              <div className="hidden sm:block h-8 w-px bg-zinc-200" />

              <div className="flex items-center gap-2 text-sm">
                <span className="font-black text-zinc-950">50+</span>
                <span className="text-zinc-600">contractors audited</span>
              </div>

              <div className="hidden sm:block h-8 w-px bg-zinc-200" />

              <div className="flex items-center gap-2 text-sm">
                <span className="font-black text-zinc-950">10+</span>
                <span className="text-zinc-600">trades served</span>
              </div>

              <div className="hidden sm:block h-8 w-px bg-zinc-200" />

              <div className="flex items-center gap-2 text-sm">
                <span className="font-black text-primary-600">90-day</span>
                <span className="text-zinc-600">results guarantee</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 3: PROBLEM BLOCK ─── */}
        <section className="bg-zinc-50 py-20 sm:py-28">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-4">If this sounds familiar</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight mb-6">
              Your Phone Isn't Ringing<br className="hidden sm:block" /> Like It Used To.
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed mb-14">
              You're spending more on Google than you did a year ago, and getting fewer calls. Meanwhile the contractor down the road is booked out three weeks. Here's what's actually happening.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  icon: '❌',
                  title: 'Your Google Ads cost more, deliver less',
                  body: 'Every quarter you raise your bid just to get the same calls. CPCs are up 40% in most home service categories since 2024 and the trend is not slowing.',
                },
                {
                  icon: '❌',
                  title: 'Homeowners stopped clicking your link',
                  body: '60% of "best roofer near me" searches now end on the Google results page. The AI writes the answer above your listing. Nobody scrolls.',
                },
                {
                  icon: '❌',
                  title: 'ChatGPT is recommending the guy down the road',
                  body: 'Homeowners ask ChatGPT for a contractor and it lists 3 names. If your competitor is one of them and you are not, you lose the job before the phone ever rings.',
                },
              ].map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-white rounded-2xl ring-1 ring-black/[0.05] p-6 sm:p-8 text-left"
                >
                  <div className="text-2xl mb-4">{p.icon}</div>
                  <h3 className="text-lg font-black text-zinc-950 mb-2 leading-tight">{p.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{p.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 3.5: COST OF WAITING (urgency math) ─── */}
        <section className="relative bg-zinc-950 text-white py-20 sm:py-28 overflow-hidden">
          <div className="absolute top-0 left-1/3 w-[600px] h-[400px] bg-red-500/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-primary-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-3 py-1.5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                <span className="text-[11px] font-black tracking-[0.18em] uppercase text-red-300">Happening right now in your zip code</span>
              </div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-[-0.01em] leading-[1.06] mb-6 max-w-3xl mx-auto">
                Every Week You Wait,<br className="hidden sm:block" />{' '}
                <span className="text-primary-500">Another Contractor Takes Your Spot.</span>
              </h2>
              <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-2xl mx-auto">
                AI search citations compound. The contractor cited today is harder to displace tomorrow. By next quarter, your zip code's AI shortlist is locked. Here's what that costs you.
              </p>
            </div>

            {/* The math — 3 stat tiles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {[
                {
                  big: '$40K–$120K',
                  label: 'in lost revenue per year',
                  body: 'That is what 1 job per week looks like, at a $1,500–$4,500 average ticket. Lost to a competitor named by an AI before your phone ever rings.',
                },
                {
                  big: '6–12 months',
                  label: 'is the window',
                  body: 'Early movers in each trade get cited cheap. Late movers spend 5x–10x as much to break in once a competitor owns the shortlist. The window closes by mid-2027.',
                },
                {
                  big: '60%',
                  label: 'of searches end with no click',
                  body: 'Google AI Overviews already answer the majority of "best [trade] near me" queries on-page. If your business is not in the answer, the searcher never sees you exist.',
                },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 sm:p-8 text-left backdrop-blur"
                >
                  <p className="text-4xl sm:text-5xl font-black text-primary-500 tracking-[-0.02em] leading-none mb-2">{s.big}</p>
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-white/60 mb-4">{s.label}</p>
                  <p className="text-sm text-white/70 leading-relaxed">{s.body}</p>
                </motion.div>
              ))}
            </div>

            {/* Early-mover frame */}
            <div className="bg-primary-500/8 border border-primary-500/30 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto text-center">
              <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                <span className="font-black text-primary-500">The good news:</span> this isn't extinction, it's a window. The contractors who get audited and start fixing gaps in the next 90 days will own their zip code's AI shortlist for the next decade. The ones who wait will pay to dislodge them.
              </p>
              <button
                onClick={openBooking}
                className="mt-6 inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3.5 rounded-full font-black text-base sm:text-lg transition-all group"
              >
                Get In Front Of The Wave
                <span className="w-10 h-10 rounded-full bg-zinc-900/15 flex items-center justify-center group-hover:bg-zinc-900/25 transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* ─── SECTION 4: OFFER BLOCK ─── */}
        <section className="bg-white py-20 sm:py-28">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-4">The offer</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight mb-12">
              Here's What You Get, Free, No Strings Attached
            </h2>

            <ul className="space-y-3 text-left mb-10 max-w-xl mx-auto">
              {offer.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-start gap-4 bg-zinc-50 ring-1 ring-black/[0.04] rounded-2xl p-5"
                >
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-500 text-zinc-900 flex items-center justify-center text-sm font-black">✓</span>
                  <span className="text-base text-zinc-800 leading-snug font-semibold">{item}</span>
                </motion.li>
              ))}
            </ul>

            <p className="text-lg sm:text-xl font-bold text-zinc-700 mb-8">
              Total value: <span className="line-through text-zinc-400">$497</span>. Yours <span className="text-primary-600 font-black">FREE</span>.
            </p>

            <button
              onClick={openBooking}
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3.5 rounded-full font-black text-base sm:text-lg transition-all group"
            >
              Claim My Free Audit
              <span className="w-10 h-10 rounded-full bg-zinc-900/15 flex items-center justify-center group-hover:bg-zinc-900/25 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
          </div>
        </section>

        {/* ─── SECTION 5: SCARCITY BLOCK ─── */}
        <section className="relative bg-zinc-950 text-white py-20 sm:py-28 overflow-hidden">
          <div className="absolute top-0 left-1/3 w-[500px] h-[400px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4">Scarcity</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight mb-12">
              We Only Audit 10 Businesses Per Month.
            </h2>

            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-8 mb-10 backdrop-blur">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black uppercase tracking-[0.18em] text-white/50">This month</span>
                <span className="text-sm font-bold text-white">{SPOTS_TAKEN} of {SPOTS_TOTAL} spots taken</span>
              </div>

              <div className="grid grid-cols-10 gap-1.5 mb-4">
                {Array.from({ length: SPOTS_TOTAL }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-3 rounded-full ${i < SPOTS_TAKEN ? 'bg-primary-500' : 'bg-white/10'}`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-white/40">Taken</span>
                <span className="text-primary-500 font-black">{SPOTS_LEFT} spots left</span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-xl mx-auto mb-10">
              Every week you wait, a competitor in your area adapts. Your spot closes before 2027 does.
            </p>

            <button
              onClick={openBooking}
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3.5 rounded-full font-black text-base sm:text-lg transition-all group"
            >
              Secure My Spot Now
              <span className="w-10 h-10 rounded-full bg-zinc-900/15 flex items-center justify-center group-hover:bg-zinc-900/25 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
          </div>
        </section>

        {/* ─── SECTION 6: HOW IT WORKS ─── */}
        <section className="bg-white py-20 sm:py-28">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-4">How it works</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight mb-14">
              3 Steps. 30 Minutes. Zero Fluff.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-6 md:gap-4">
              {steps.map((s, i) => (
                <Fragment key={s.n}>
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="bg-zinc-50 ring-1 ring-black/[0.05] rounded-2xl p-6 sm:p-8 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-500 text-zinc-900 text-xl font-black mb-4">
                      {s.n}
                    </div>
                    <h3 className="text-lg font-black text-zinc-950 mb-2">{s.title}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{s.desc}</p>
                  </motion.div>
                  {i < steps.length - 1 && (
                    <div className="hidden md:flex items-center justify-center text-primary-500">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 7: SOCIAL PROOF ─── */}
        <section className="bg-zinc-50 py-20 sm:py-28">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-4 text-center">Social proof</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight text-center mb-14">
              Real Businesses. Real Results.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-white rounded-2xl ring-1 ring-black/[0.05] p-8"
                >
                  <div className="flex items-center gap-0.5 text-primary-500 mb-5">
                    {[0, 1, 2, 3, 4].map((j) => (
                      <svg key={j} className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 1l2.7 6.1 6.6.6-5 4.4 1.5 6.5L10 15.3l-5.8 3.3 1.5-6.5-5-4.4 6.6-.6L10 1z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-base sm:text-lg text-zinc-800 leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                  <div className="border-t border-zinc-100 pt-4">
                    <p className="text-sm font-black text-zinc-950">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 8: FAQ ─── */}
        <section className="bg-white py-20 sm:py-28">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-4 text-center">FAQ</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight text-center mb-14">
              You're Probably Wondering...
            </h2>

            <div className="space-y-3">
              {faqs.map((f, i) => (
                <FAQItem
                  key={f.q}
                  q={f.q}
                  a={f.a}
                  isOpen={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 9: FINAL CTA ─── */}
        <section className="relative bg-zinc-950 text-white overflow-hidden py-24 sm:py-32">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary-500/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-[-0.02em] leading-[1.06] mb-6">
              Don't Wait Until 2027 to Find Out You're <span className="text-primary-500">Invisible.</span>
            </h2>
            <p className="text-base sm:text-xl text-zinc-300 leading-relaxed mb-10 max-w-xl mx-auto">
              The audit is free. The strategy is yours to keep. The spots are running out.
            </p>
            <button
              onClick={openBooking}
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-8 pr-3 py-4 rounded-full font-black text-base sm:text-xl transition-all group shadow-2xl shadow-primary-500/20"
            >
              Book My Free AI Visibility Audit Now
              <span className="w-11 h-11 rounded-full bg-zinc-900/15 flex items-center justify-center group-hover:bg-zinc-900/25 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
          </div>
        </section>

        {/* ─── SECTION 10: FOOTER ─── */}
        <footer className="bg-zinc-950 text-zinc-400 py-10 border-t border-white/5">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white">FAAXA</span>
              <span className="text-zinc-600 text-sm">·</span>
              <a href="https://faaxa.com" className="text-sm text-zinc-400 hover:text-primary-500 transition-colors">faaxa.com</a>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="/legal/privacy-policy" className="hover:text-primary-500 transition-colors">Privacy Policy</a>
              <a href="/contact" className="hover:text-primary-500 transition-colors">Contact</a>
            </div>
            <p className="text-xs text-zinc-500">© 2026 FAAXA. All rights reserved.</p>
          </div>
        </footer>

        {/* ─── BOOKING MODAL ─── */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-500 transition-colors"
                aria-label="Close"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>

              {submitted ? (
                <div className="text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-primary-500/15 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-primary-600" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5 9-11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <h3 className="text-2xl font-black text-zinc-950 mb-3">Your spot is reserved.</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                    Check your email inside 24 hours. We will send your audit booking link and start pulling your data.
                  </p>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-sm font-black text-primary-600 hover:text-primary-700"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-primary-600 mb-2">{SPOTS_LEFT} spots left this month</p>
                  <h3 className="text-2xl font-black text-zinc-950 leading-tight mb-2">Reserve your free audit.</h3>
                  <p className="text-sm text-zinc-500 mb-6">Four fields. We do the rest.</p>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    />
                    <input
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Company name"
                      className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    />
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Email"
                      className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    />
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone"
                      className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-primary-500 hover:bg-primary-400 disabled:opacity-60 text-zinc-900 font-black py-4 rounded-full transition-colors text-base"
                    >
                      {submitting ? 'Reserving...' : 'Reserve My Spot'}
                    </button>
                    <p className="text-[11px] text-zinc-400 text-center pt-1">
                      Free. No credit card. No follow-up sales sequence.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </>
  );
}
