import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import HubSpotTracking from '../components/HubSpotTracking';
import {
  ArrowRight, ChevronDown, Star, Check, CheckCircle, ChevronLeft, ChevronRight,
} from 'lucide-react';
import contractorsBg from '../faaxa_contractors.svg';

/* ─────────────── DATA ─────────────── */

const testimonials = [
  {
    stat: '224%',
    statLabel: 'More Inbound Calls',
    quote: 'Before FAAXA we relied entirely on referrals. Now we have a real pipeline. Homeowners find us on Google, see our reviews, and call before they even check a competitor.',
    name: 'Ryan Kowalski',
    company: 'Kowalski Heating & Cooling',
    location: 'Milwaukee, WI',
  },
  {
    stat: '7.1×',
    statLabel: 'Return on Ad Spend',
    quote: "Every dollar we put into ads comes back multiplied. The targeting is precise and the landing pages actually convert. I track it live and the numbers don't lie.",
    name: 'Alexis Nguyen',
    company: 'Nguyen Plumbing Solutions',
    location: 'Houston, TX',
  },
  {
    stat: '58',
    statLabel: 'Map Pack Keywords Ranked',
    quote: "We used to be invisible on Google. Now we show up for searches we didn't even know existed. Calls started climbing in month two and haven't stopped.",
    name: 'Brian Castillo',
    company: 'Castillo Electrical Services',
    location: 'Las Vegas, NV',
  },
  {
    stat: '147',
    statLabel: 'New Reviews in 5 Months',
    quote: 'Our reputation used to be word of mouth only. Now we have 147 five-star reviews and homeowners bring them up on the first call. It closes jobs before we even quote.',
    name: 'Sandra Park',
    company: 'Park Roofing Group',
    location: 'Charlotte, NC',
  },
  {
    stat: '2 to 5',
    statLabel: 'Crews in 18 Months',
    quote: "Went from two crews to five in under two years. Couldn't have scaled that fast without a system keeping the phones ringing every single week.",
    name: 'Darnell Hughes',
    company: 'Hughes General Contracting',
    location: 'Nashville, TN',
  },
];

const plans = [
  {
    name: 'Foundation',
    badge: null as string | null,
    badgeStyle: '',
    price: 'Contact us',
    unit: 'for custom pricing',
    tagline: 'Build your local presence and generate inbound calls within 60 days.',
    ideal: 'Solo operators and contractors new to digital marketing.',
    valueStack: [
      { label: 'Local SEO + Map Pack management', value: '' },
      { label: 'Google Business Profile optimization', value: '' },
      { label: 'Review generation (Google)', value: '' },
      { label: 'Website audit + conversion fixes', value: '' },
      { label: 'Monthly performance reporting', value: '' },
      { label: 'Dedicated account manager', value: '' },
      { label: 'Monthly strategy call', value: '' },
    ],
    stackTotal: '',
    savePer: 0,
    highlight: false,
    cta: 'Start with Foundation',
  },
  {
    name: 'Growth',
    badge: 'Most Popular' as string | null,
    badgeStyle: 'bg-primary-500 text-zinc-900',
    price: 'Contact us',
    unit: 'for custom pricing',
    tagline: 'Everything in Foundation, plus paid ads, AI search, and lead reactivation.',
    ideal: 'Growing contractors ready to scale leads and revenue.',
    valueStack: [
      { label: 'Everything in Foundation', value: '' },
      { label: 'Google Ads management (LSA + Search)', value: '' },
      { label: 'AI Search visibility, get cited by ChatGPT + Perplexity', value: '' },
      { label: 'Multi-platform reputation management', value: '' },
      { label: 'Lead reactivation sequences (Lite)', value: '' },
      { label: 'Live performance dashboard', value: '' },
      { label: 'Bi-weekly calls, Senior Account Manager', value: '' },
    ],
    stackTotal: '',
    savePer: 0,
    highlight: true,
    cta: 'Start with Growth',
  },
  {
    name: 'Dominance',
    badge: 'Full Power' as string | null,
    badgeStyle: 'bg-zinc-900 text-white',
    price: 'Contact us',
    unit: 'for custom pricing',
    tagline: 'Full omnichannel market ownership. One contractor per city wins. This is how.',
    ideal: 'Multi-truck operations ready to own their entire service area.',
    valueStack: [
      { label: 'Everything in Growth', value: '' },
      { label: 'Custom website design + refinement', value: '' },
      { label: 'Omnichannel ads (Google + Meta + Reddit + LinkedIn)', value: '' },
      { label: 'AI Search, Market Leader tier', value: '' },
      { label: 'Content marketing + monthly blog', value: '' },
      { label: 'Lead reactivation Pro (unlimited contacts)', value: '' },
      { label: 'Multi-location SEO strategy', value: '' },
      { label: 'Weekly calls, dedicated senior strategist', value: '' },
    ],
    stackTotal: '',
    savePer: 0,
    highlight: false,
    cta: 'Start with Dominance',
  },
];

const comparisonRows = [
  { label: 'Paid Advertising',     foundation: 'No',              growth: 'Google LSA + Search',  dominance: 'Omnichannel' },
  { label: 'AI Search (GEO)',      foundation: 'No',              growth: 'Starter',              dominance: 'Market Leader' },
  { label: 'Lead Reactivation',    foundation: 'No',              growth: 'Lite',                 dominance: 'Pro' },
  { label: 'Reputation Platforms', foundation: 'Google',          growth: 'Multi-platform',       dominance: 'All platforms' },
  { label: 'Live Dashboard',       foundation: 'No',              growth: '✓',                    dominance: '✓' },
  { label: 'Strategy Calls',       foundation: 'Monthly',         growth: 'Bi-weekly',            dominance: 'Weekly' },
  { label: 'Strategist Level',     foundation: 'Account Manager', growth: 'Senior AM',            dominance: 'Senior Strategist' },
  { label: 'Custom Website',       foundation: 'No',              growth: 'No',                   dominance: '✓' },
  { label: 'Multi-location SEO',   foundation: 'No',              growth: 'No',                   dominance: '✓' },
];

const individualServices = [
  { name: 'Local SEO',                     price: 'Contact us for pricing', href: '/services/local-seo',        tag: 'SEO' },
  { name: 'AI Search Visibility (GEO)',    price: 'Contact us for pricing', href: '/services/ai-search',         tag: 'AI' },
  { name: 'Website Design',                price: 'Contact us for pricing', href: '/services/web-design',        tag: 'Web' },
  { name: 'Paid Advertising',              price: 'Contact us for pricing', href: '/services/paid-ads',          tag: 'Ads' },
  { name: 'Reputation Management',         price: 'Contact us for pricing', href: '/services/reputation',        tag: 'Rep' },
  { name: 'Lead Reactivation',             price: 'Contact us for pricing', href: '/services/lead-reactivation', tag: 'CRM' },
];

const caseStudies = [
  { company: 'Kowalski Heating & Cooling', metric1: '224% More Inbound Calls',          metric2: 'Cost Per Lead Cut in Half' },
  { company: 'Nguyen Plumbing Solutions',  metric1: '7.1× Return on Ad Spend',        metric2: 'Top 3 Google Maps in 60 Days' },
  { company: 'Castillo Electrical',        metric1: '58 Map Pack Keywords Ranked',    metric2: '3× More Estimate Requests' },
  { company: 'Park Roofing Group',         metric1: '147 New Reviews in 5 Months',    metric2: '91% Positive Sentiment Score' },
  { company: 'Hughes General Contracting', metric1: 'Scaled from 2 Crews to 5',        metric2: '187% More Booked Jobs' },
  { company: 'Varela Windows & Siding',    metric1: '44 New Keywords in Top 3',       metric2: 'Organic Traffic More Than Tripled' },
];

const faqs = [
  {
    q: 'How is pricing determined?',
    a: 'Pricing is custom per client. We scope it against three variables: market competitiveness (how many other contractors you are competing against), your growth goals (lead volume targets, booked job targets), and number of locations. After a free audit, we give you a tailored quote with no surprises. Contact us for pricing.',
  },
  {
    q: 'Which plan is right for me?',
    a: 'Foundation is for contractors building their local presence from scratch. Growth is the most popular: it adds paid ads, AI search, and lead reactivation to Foundation. Dominance is for multi-truck operations that want full omnichannel coverage, custom website, and a dedicated senior strategist. All paid plans are an annual partnership backed by the 90-day results guarantee. Contact us for pricing.',
  },
  {
    q: 'Can I start with just one service?',
    a: 'Yes. Every service is available standalone. Clients on the Growth or Dominance plans benefit from all six channels reinforcing each other, which compounds results over time. Contact us for pricing.',
  },
  {
    q: 'How long until I see results?',
    a: 'Paid advertising campaigns typically show results within the first two to four weeks. Local SEO improvements are visible within 60 to 90 days. AI search visibility and reputation compound over 3 to 6 months. We back this with a 90-day results guarantee.',
  },
  {
    q: 'What is your commitment period?',
    a: 'Paid plans are an annual partnership. SEO, paid ads, and reputation compound over months, so 12 months gives us the runway to do the work and prove it. The first 90 days are backed by our results guarantee. You own every asset from day one. Our free 90-day pilot is currently full (all 3 spots claimed), but you can join the waitlist for the next round.',
  },
];

const awards = [
  'Google Ads Certified',
  'Meta Blueprint Certified',
  'Google Analytics Certified',
  'Semrush Certified',
  'Webflow Partner',
];

/* ─────────────── SUB-COMPONENTS ─────────────── */

function TestimonialsCarousel() {
  const [idx, setIdx] = useState(0);
  const total = testimonials.length;
  const prev = () => setIdx(i => (i - 1 + total) % total);
  const next = () => setIdx(i => (i + 1) % total);

  // Show 1 on mobile, up to 3 on desktop; clamp so we don't go past end
  const visible = testimonials.slice(idx, idx + 3);

  return (
    <section className="relative z-10 bg-zinc-950 py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-blue-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-primary-500/6 rounded-full blur-[100px]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4">Client Stories</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08]">
              Real Results for{' '}
              <span className="text-blue-400">Real Contractors</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-xl border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((t, i) => (
              <motion.div
                key={`${idx}-${i}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col gap-4 ${i === 1 ? 'bg-primary-500' : 'bg-white/5 border border-white/10'} ${i > 0 ? 'hidden md:flex' : ''}`}
              >
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className={`w-3.5 h-3.5 ${i === 1 ? 'fill-zinc-900 text-zinc-900' : 'fill-primary-500 text-primary-500'}`} />
                  ))}
                </div>
                <div>
                  <p className={`text-3xl font-black leading-none mb-1 ${i === 1 ? 'text-zinc-900' : 'text-white'}`}>{t.stat}</p>
                  <p className={`text-xs font-semibold uppercase tracking-wider ${i === 1 ? 'text-zinc-700' : 'text-white/40'}`}>{t.statLabel}</p>
                </div>
                <p className={`text-sm leading-relaxed flex-1 ${i === 1 ? 'text-zinc-800' : 'text-white/60'}`}>"{t.quote}"</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i === 1 ? 'bg-zinc-900/15 text-zinc-900' : 'bg-white/10 text-white'}`}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${i === 1 ? 'text-zinc-900' : 'text-white'}`}>{t.name}</p>
                    <p className={`text-xs ${i === 1 ? 'text-zinc-700' : 'text-white/40'}`}>{t.company} · {t.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`p-2 rounded-full transition-all ${i === idx ? 'w-6 h-3 bg-primary-500' : 'w-3 h-3 bg-white/20 hover:bg-white/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlansSection() {
  return (
    <section className="relative z-10 bg-zinc-50 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Scarcity — above the fold */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-full px-5 py-2.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse flex-shrink-0" />
            <p className="text-sm font-bold text-amber-900">We accept 25 new clients per quarter. Limited spots remaining this quarter.</p>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-primary-500/15 text-primary-700 mb-5">Growth Plans</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.08] max-w-3xl mx-auto">
            Choose Your Growth Level
          </h2>
          <p className="text-zinc-500 mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            Every plan shows you exactly what you get and what it would cost to buy individually. The difference is your deal.
          </p>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-12 mt-4">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-3xl p-6 sm:p-8 ${
                plan.highlight
                  ? 'bg-white ring-2 ring-primary-500 shadow-2xl shadow-primary-500/10'
                  : 'bg-white ring-1 ring-black/[0.06]'
              }`}
            >
              {plan.badge && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <span className={`text-xs font-black uppercase tracking-[0.15em] px-5 py-1.5 rounded-full whitespace-nowrap ${plan.badgeStyle}`}>
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan name + price */}
              <div className="mb-5 mt-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">{plan.name}</p>
                <p className="text-3xl font-black text-zinc-950 leading-tight">{plan.price}</p>
                <p className="text-zinc-500 text-sm mt-1">{plan.unit}</p>
              </div>

              {/* Tagline */}
              <p className="text-sm text-zinc-500 leading-relaxed mb-1">{plan.tagline}</p>
              <p className="text-[11px] font-semibold text-zinc-400 mb-5">Best for: {plan.ideal}</p>

              {/* Value stack */}
              <div className="mb-5 rounded-xl overflow-hidden border border-zinc-100 flex-1">
                <div className="bg-zinc-50 px-4 py-2.5 flex items-center justify-between border-b border-zinc-100">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">What you get</span>
                </div>
                <ul className="divide-y divide-zinc-100">
                  {plan.valueStack.map((item, j) => {
                    const isInherit = item.label.startsWith('Everything in');
                    return (
                      <li key={j} className={`flex items-center gap-3 px-4 py-2.5 ${isInherit ? 'bg-blue-50' : ''}`}>
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 ${isInherit ? 'bg-blue-200' : 'bg-primary-500'}`}>
                            <Check className={`w-2 h-2 ${isInherit ? 'text-blue-700' : 'text-zinc-900'}`} strokeWidth={3.5} />
                          </div>
                          <span className={`text-xs leading-tight ${isInherit ? 'font-semibold text-blue-700' : 'text-zinc-700'}`}>{item.label}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className={`px-4 py-3 flex items-center justify-center ${plan.highlight ? 'bg-primary-500' : 'bg-zinc-900'}`}>
                  <span className={`text-xs font-black uppercase tracking-wide ${plan.highlight ? 'text-zinc-900' : 'text-white'}`}>Contact us for pricing</span>
                </div>
              </div>

              {/* CTA */}
              <Link
                to="/contact#contact-form"
                className={`w-full text-center py-3.5 px-6 rounded-2xl font-bold text-sm transition-all ${
                  plan.highlight
                    ? 'bg-primary-500 hover:bg-primary-400 text-zinc-900'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'
                }`}
              >
                {plan.cta}
              </Link>
              <p className="text-center text-[11px] text-zinc-400 mt-2.5 leading-snug">
                90-day results guarantee. If you don't see measurable lead growth, we keep working for free.
              </p>
            </motion.div>
          ))}
        </div>

        {/* Guarantee section */}
        <div className="max-w-4xl mx-auto mb-14">
          <div className="bg-zinc-950 rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8">
            <div className="flex-shrink-0 text-center">
              <div className="w-24 h-24 rounded-full bg-primary-500 flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl font-black text-zinc-900">90</span>
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-primary-500">Day Guarantee</p>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-black text-white mb-2">If you don't see more leads in 90 days, we keep working for free.</h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-5">That's a quarter of free work. We track every metric through a live dashboard so there's never any ambiguity about what's working. The 90-day window is the same as our guarantee, because that's how long real results take to prove themselves. After that, you stay because the numbers make sense.</p>
              <div className="flex flex-wrap gap-3">
                {[
                  'Annual partnership',
                  'You own everything we build',
                  'Live in 14 days',
                  '90-day results guarantee',
                ].map((g, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs text-zinc-300">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                    {g}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Comparison table */}
        <div className="max-w-5xl mx-auto overflow-x-auto px-0 sm:px-0">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8">Plan Comparison</p>
          <div className="min-w-[560px] rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/[0.08]">
            {/* Table header */}
            <div className="grid grid-cols-4">
              <div className="bg-zinc-900 px-6 py-5 flex items-center justify-center text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Feature</span>
              </div>
              {[
                { label: 'Foundation', sub: 'Contact us', highlight: false },
                { label: 'Growth', sub: 'Contact us', highlight: true },
                { label: 'Dominance', sub: 'Contact us', highlight: false },
              ].map((h, i) => (
                <div key={i} className={`px-6 py-5 text-center flex flex-col items-center justify-center ${h.highlight ? 'bg-primary-500' : 'bg-zinc-900'}`}>
                  <p className={`text-sm font-black uppercase tracking-wider ${h.highlight ? 'text-zinc-900' : 'text-white'}`}>{h.label}</p>
                  <p className={`text-xs mt-1 font-medium ${h.highlight ? 'text-zinc-800' : 'text-zinc-400'}`}>{h.sub}</p>
                </div>
              ))}
            </div>
            {/* Rows */}
            {comparisonRows.map((row, i) => (
              <div key={i} className={`grid grid-cols-4 border-b border-zinc-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-zinc-50'}`}>
                <div className="px-6 py-4 text-sm font-semibold text-zinc-700 flex items-center">{row.label}</div>
                {[row.foundation, row.growth, row.dominance].map((val, j) => (
                  <div key={j} className={`px-6 py-4 text-center flex items-center justify-center ${j === 1 ? 'bg-primary-500/8' : ''}`}>
                    {val === 'No' ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-zinc-100">
                        <span className="text-zinc-400 text-xs font-bold">—</span>
                      </span>
                    ) : val === '✓' ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-green-100">
                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      </span>
                    ) : (
                      <span className={`text-sm font-semibold ${j === 1 ? 'text-primary-700' : 'text-zinc-700'}`}>{val}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
          {/* Pricing note */}
          <p className="text-center text-xs text-zinc-400 mt-5">
            Final pricing is customized based on your market size, service area, and growth targets. All quotes are provided after a free strategy consultation.
          </p>
        </div>
      </div>
    </section>
  );
}

function IndividualServices() {
  return (
    <section className="relative z-10 bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4">A La Carte</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">Or Explore Individual Services</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {individualServices.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group bg-zinc-50 hover:bg-zinc-100 rounded-2xl p-6 ring-1 ring-black/[0.05] hover:ring-primary-400/30 transition-all duration-300"
            >
              <span className="inline-block text-[9px] font-black uppercase tracking-[0.15em] px-2.5 py-1 rounded-lg bg-primary-500/15 text-primary-700 mb-4">{s.tag}</span>
              <h3 className="text-base font-bold text-zinc-950 mb-2 leading-snug">{s.name}</h3>
              <p className="text-sm font-bold text-zinc-700 mb-4">{s.price}</p>
              <Link
                to={s.href}
                className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700 group-hover:gap-2 transition-all"
              >
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Pro tip */}
        <div className="max-w-3xl mx-auto bg-blue-50 border border-blue-200/60 rounded-2xl p-5 flex gap-4 items-start">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-xs font-black">!</span>
          </div>
          <div>
            <p className="text-sm font-bold text-blue-900 mb-1">Pro Tip</p>
            <p className="text-sm text-blue-700">Clients on the Growth or Dominance plans benefit from all six channels reinforcing each other. When SEO, ads, reviews, and AI visibility compound together, the effect is greater than any single service working alone. Bundling beats buying individually.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudiesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
  };

  return (
    <section className="relative z-10 bg-zinc-50 py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4">Portfolio</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">Our Relevant Projects</h2>
            <p className="text-base text-zinc-500 mt-2">Real contractors, real websites, real results.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => scroll('left')} className="w-10 h-10 rounded-xl border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:border-zinc-400 transition-all">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => scroll('right')} className="w-10 h-10 rounded-xl border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:border-zinc-400 transition-all">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {caseStudies.map((cs, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex-shrink-0 w-72 sm:w-80 snap-start bg-white rounded-2xl ring-1 ring-black/[0.06] p-6 hover:ring-primary-400/30 transition-all duration-300"
            >
              {/* Logo placeholder */}
              <div className="w-full h-14 rounded-xl bg-zinc-100 flex items-center justify-center mb-5">
                <span className="text-xs font-black text-zinc-400 tracking-wide uppercase">{cs.company.split(' ')[0]}</span>
              </div>
              <div className="space-y-3 mb-5">
                <div className="bg-zinc-50 rounded-xl px-4 py-3">
                  <p className="text-base font-black text-zinc-950">{cs.metric1}</p>
                </div>
                <div className="bg-zinc-50 rounded-xl px-4 py-3">
                  <p className="text-base font-black text-zinc-950">{cs.metric2}</p>
                </div>
              </div>
              <p className="text-sm font-semibold text-zinc-500">{cs.company}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AwardsBar() {
  return (
    <section className="relative z-10 bg-white py-14 border-y border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-8">Platform Certifications</p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {awards.map((a, i) => (
            <div key={i} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50">
              <div className="w-2 h-2 rounded-full bg-primary-500" />
              <span className="text-xs font-bold text-zinc-600 whitespace-nowrap">{a}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative z-10 bg-zinc-50 py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">Let's Answer Your Marketing Questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="bg-white rounded-2xl ring-1 ring-black/[0.06] overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-sm font-bold text-zinc-950">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-zinc-400 flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-zinc-500 leading-relaxed border-t border-zinc-100 pt-4">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const growthTrades = [
  'Roofing', 'HVAC', 'Plumbing', 'Landscaping', 'Remodeling', 'Electrical',
  'Home Builders', 'General Contractors', 'Flooring', 'Windows & Siding', 'Other',
];

const growthServiceOptions = [
  'Local SEO & Google Maps',
  'Paid Ads (Google / Meta)',
  'Website Design & Development',
  'AI Search Optimization',
  'Reputation & Review Management',
  'Lead Reactivation',
];

const growthBudgetRanges = [
  'Under $2,000/month',
  '$2,000 - $5,000/month',
  '$5,000 - $10,000/month',
  '$10,000+/month',
  'Not sure yet',
];

const GROWTH_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzr4zJaYT2rfpFWygJ_vo6TBDSN_HHFd7nWGHgaKIWeLsVJmNfDpLw6XXOqPMizg9rGMA/exec';

function ContactFormSection() {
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
      fetch(GROWTH_APPS_SCRIPT_URL, {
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

  return (
    <section className="relative z-10 bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: image */}
          <div className="relative hidden lg:block">
            <div className="aspect-[4/5] rounded-3xl bg-zinc-100 overflow-hidden">
              <img
                src={contractorsBg}
                alt="FAAXA contractor marketing team"
                loading="lazy"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary-500 rounded-2xl p-5 shadow-xl">
              <p className="text-2xl font-black text-zinc-900 leading-none">100+</p>
              <p className="text-xs font-semibold text-zinc-700 mt-1">Contractors Served</p>
            </div>
          </div>

          {/* Right: form */}
          <div className="ring-1 ring-black/[0.06] rounded-[2rem] p-2">
            <div className="rounded-[calc(2rem-0.5rem)] bg-white p-8">
              {submitted ? (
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
              ) : (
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
                      {growthTrades.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-zinc-700 block mb-3">Services you are interested in</label>
                    <div className="grid grid-cols-2 gap-2">
                      {growthServiceOptions.map((service) => (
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
                      {growthBudgetRanges.map((b) => (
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
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── MAIN PAGE ─────────────── */

export default function GrowthPlansPage() {
  return (
    <>
      <Helmet>
        <title>Contractor Marketing Plans | FAAXA</title>
        <meta name="description" content="Three all-in-one marketing systems for contractors. Foundation, Growth, and Dominance. Everything under one roof. 90-day results guarantee. Contact us for pricing." />
        <link rel="canonical" href="https://faaxa.com/growth-plans" />
        <meta property="og:title" content="Contractor Marketing Plans | FAAXA" />
        <meta property="og:description" content="Three all-in-one marketing systems for contractors. Foundation, Growth, and Dominance. 90-day results guarantee. Contact us for pricing." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:url" content="https://faaxa.com/growth-plans" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
            { '@type': 'ListItem', position: 2, name: 'Growth Plans', item: 'https://faaxa.com/growth-plans' },
          ],
        })}</script>
      </Helmet>
      <HubSpotTracking />

      {/* ── Hero ── */}
      <section className="relative min-h-[60vh] sm:min-h-[90vh] flex flex-col justify-end pb-0 overflow-hidden bg-zinc-950">
        {/* bg image */}
        <div className="absolute inset-0">
          <img src={contractorsBg} alt="" loading="lazy" className="w-full h-full object-cover opacity-[0.85]" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/50 to-zinc-950" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8 pt-24 sm:pt-36 pb-14 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-6">Plans</p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.04] mb-6">
              Stop chasing jobs.<br />
              Start <span className="text-blue-700">choosing</span> them.
            </h1>
            <p className="text-lg sm:text-xl text-white leading-relaxed max-w-2xl mb-10">
              Every plan includes a full value stack so you see exactly what you get and what it would cost to buy individually. 90-day commitment. Results in 90 days or we keep working for free.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact#contact-form"
                className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3 rounded-2xl font-bold text-base transition-all group"
              >
                Schedule Your Free Audit
                <span className="w-10 h-10 rounded-xl bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/15 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <a
                href="#flagship"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white/50 text-white px-6 py-3 rounded-2xl font-semibold text-base transition-all"
              >
                View Pricing Below
              </a>
            </div>
          </motion.div>
        </div>

        {/* Trust bar */}
        <div className="relative z-10 border-t border-white/10 bg-zinc-900/60 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 divide-x divide-white/10">
              {[
                { stat: '4.9★', sub: 'Average rating' },
                { stat: '100+', sub: 'Contractors Served' },
                { stat: '90-Day', sub: 'Results Guarantee' },
              ].map((item, i) => (
                <div key={i} className="py-4 sm:py-5 px-2 sm:px-8 text-center">
                  <p className="text-xs sm:text-base font-black text-white">{item.stat}</p>
                  <p className="text-[10px] sm:text-xs text-white/40 mt-0.5 leading-tight">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pinned Testimonials ── */}
      <section className="relative z-10 bg-white py-14 sm:py-20 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-8">What contractors say</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                stat: '224%',
                statLabel: 'More Inbound Calls',
                quote: 'Before FAAXA we relied entirely on referrals. Now we have a real pipeline. Homeowners find us on Google, see our reviews, and call before they even check a competitor.',
                name: 'Ryan Kowalski',
                company: 'Kowalski Heating & Cooling',
                location: 'Milwaukee, WI',
              },
              {
                stat: '7.1×',
                statLabel: 'Return on Ad Spend',
                quote: "Every dollar we put into ads comes back multiplied. The targeting is precise and the landing pages actually convert. I track it live and the numbers don't lie.",
                name: 'Alexis Nguyen',
                company: 'Nguyen Plumbing Solutions',
                location: 'Houston, TX',
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="bg-zinc-950 rounded-2xl p-8 flex flex-col gap-4"
              >
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-primary-500 text-primary-500" />
                  ))}
                </div>
                <div>
                  <p className="text-4xl font-black text-primary-500 leading-none mb-1">{t.stat}</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">{t.statLabel}</p>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.company} · {t.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <TestimonialsCarousel />

      {/* ── Flagship ── */}
      <div id="flagship">
        <PlansSection />
      </div>

      {/* ── Individual Services ── */}
      <IndividualServices />

      {/* ── Case Studies ── */}
      <CaseStudiesCarousel />

      {/* ── Awards ── */}
      <AwardsBar />

      {/* ── FAQ ── */}
      <FAQSection />

      {/* ── Contact Form ── */}
      <ContactFormSection />

      {/* ── Footer CTA Banner ── */}
      <section className="relative z-10 bg-zinc-950 py-20 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-[600px] h-[400px] bg-primary-500/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/3 w-[400px] h-[300px] bg-blue-600/8 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-6">Take the First Step</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06] mb-5">
              Ready to Grow?
            </h2>
            <p className="text-lg text-white/50 leading-relaxed max-w-xl mx-auto mb-6">
              Stop chasing slow seasons. We build the system that keeps your crews busy year-round, in every market condition.
            </p>
            <div className="flex items-center justify-center gap-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse flex-shrink-0" />
              <p className="text-sm font-medium text-amber-400">25 client limit per quarter. Spots are filling now.</p>
            </div>
            <Link
              to="/contact#contact-form"
              className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-8 pr-3 py-3.5 rounded-2xl font-bold text-base transition-all group"
            >
              Book My Free Growth Call
              <span className="w-11 h-11 rounded-xl bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/15 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
