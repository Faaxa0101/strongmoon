import { motion } from 'motion/react';
import { CheckCircle, ArrowRight, ChevronRight, X } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { bundledPlans, comparisonTable } from '../data/pricing';

const included = [
  'Live performance dashboard',
  'Dedicated account manager',
  'Full asset ownership (website, content, accounts)',
  'Annual partnership',
  '90-day results guarantee',
  'Onboarding in under 14 days',
  'Proactive strategy updates for algorithm changes',
  'Transparent reporting with full data access',
];

const faqs = [
  { q: 'How much does FAAXA cost?', a: 'Pricing is custom per client based on your market size, service area, and growth goals. Every plan is scoped after a free strategy consultation. Contact us for pricing.' },
  { q: 'What is your commitment period?', a: 'Paid plans are an annual partnership. SEO, ads, and reputation compound over months, not days, so we ask for 12 months to do real work and prove it. The first 90 days are backed by our results guarantee. You own every asset from day one. Our free 90-day pilot is currently full, all 3 spots are claimed, but you can join the waitlist for the next round.' },
  { q: 'What is the 90-day guarantee?', a: 'If you do not see measurable improvement in your lead flow within 90 days of launch, we will refund your investment. We define "measurable improvement" before we start, based on agreed-upon KPIs. This guarantee applies to all plans.' },
  { q: 'How long does onboarding take?', a: 'Most clients are fully onboarded and live within 14 days of signing up. This includes website setup, ad account configuration, review system activation, and SEO foundation work. Complex builds (custom websites, multi-location setups) may take up to 30 days.' },
  { q: 'Do I own the website and assets you create?', a: 'Yes. You own 100% of everything we build: your website, your content, your ad accounts, your data, and your review systems. If you ever decide to leave FAAXA, everything transfers to you with no restrictions.' },
  { q: 'Can I switch plans later?', a: 'Yes. You can upgrade or downgrade your plan at any time. Most clients start with Foundation or Growth and upgrade as their business scales and they see ROI from the initial investment.' },
];

function renderCell(val: boolean | string) {
  if (typeof val === 'string') return <span className="text-xs font-medium text-zinc-600">{val}</span>;
  return val ? <CheckCircle className="w-4 h-4 text-green-600 mx-auto" /> : <X className="w-4 h-4 text-zinc-300 mx-auto" />;
}

export default function PlansPage() {
  const productSchema = bundledPlans.map(p => ({
    '@type': 'Product',
    name: `FAAXA ${p.name} Plan`,
    description: p.desc,
    brand: { '@type': 'Organization', name: 'FAAXA Digital Marketing' },
  }));

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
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
      { '@type': 'ListItem', position: 2, name: 'Plans', item: 'https://faaxa.com/plans' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Contractor Marketing Plans & Growth Programs | FAAXA</title>
        <meta name="description" content="Contractor marketing plans scoped to your market, your trade and your growth targets. No rate card, no percentage of ad spend, 90-day results guarantee." />
        <link rel="canonical" href="https://faaxa.com/plans" />
        <meta property="og:title" content="Contractor Marketing Plans & Growth Programs | FAAXA" />
        <meta property="og:description" content="Contractor marketing plans scoped to your market, your trade and your growth targets. No rate card, no percentage of ad spend, 90-day results guarantee." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:url" content="https://faaxa.com/plans" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': productSchema })}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-24 sm:pt-32 pb-14 sm:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-zinc-500 mb-6 sm:mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-400">Plans</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4 sm:mb-6">Plans & Pricing</p>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5 sm:mb-8">Pick your plan. <span className="text-blue-700">Own</span> your market.</h1>
            <p className="text-base sm:text-xl text-zinc-400 leading-relaxed max-w-2xl">Annual partnership. No hidden fees. No guesswork. Choose the plan that fits your stage, and upgrade as you grow. Results in 90 days or your money back.</p>

            {/* Pilot status — closed, waitlist via /pilot */}
            <Link to="/pilot" className="mt-6 inline-flex items-center gap-2.5 bg-white/[0.04] hover:bg-white/[0.08] border border-primary-500/30 hover:border-primary-500/50 rounded-full pl-3 pr-4 py-1.5 transition-all group">
              <span className="inline-flex items-center gap-1.5 bg-zinc-800 text-primary-400 border border-primary-500/40 text-[10px] font-black uppercase tracking-[0.14em] px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                Pilot full
              </span>
              <span className="text-xs font-bold text-white">Free 90-day pilot is closed. Join the waitlist for the next round.</span>
              <span className="text-primary-400 group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none translate-y-1/3" />
      </section>

      {/* How Plans Work */}
      <section className="relative z-10 bg-white py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight mb-6">How our plans work</h2>
          <p className="text-base text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            Every FAAXA plan is a complete marketing system, not a collection of disconnected services. We combine <Link to="/services/local-seo" className="text-primary-600 font-semibold hover:underline">Local SEO</Link>, <Link to="/services/paid-ads" className="text-primary-600 font-semibold hover:underline">paid advertising</Link>, <Link to="/services/ai-search" className="text-primary-600 font-semibold hover:underline">AI search visibility</Link>, <Link to="/services/web-design" className="text-primary-600 font-semibold hover:underline">web design</Link>, <Link to="/services/reputation" className="text-primary-600 font-semibold hover:underline">reputation management</Link>, and <Link to="/services/lead-reactivation" className="text-primary-600 font-semibold hover:underline">lead reactivation</Link> into integrated systems where every channel reinforces the others. The result: predictable, measurable lead flow that compounds over time.
          </p>
        </div>
      </section>

      {/* Plan Cards */}
      <section className="relative z-10 bg-zinc-50 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {bundledPlans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white rounded-3xl p-8 lg:p-10 border-2 relative flex flex-col ${plan.popular ? 'border-primary-500 shadow-xl shadow-primary-500/10' : 'border-zinc-200'}`}
              >
                {plan.popular && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-500 text-zinc-900 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">Most Popular</span>
                )}
                <h3 className="text-2xl font-bold text-zinc-950 mb-2">{plan.name}</h3>
                <p className="text-sm text-zinc-500 mb-6 leading-relaxed">{plan.desc}</p>
                <div className="mb-8">
                  <span className="text-3xl font-bold text-zinc-950">{plan.priceLabel}</span>
                </div>
                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm text-zinc-600">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact#contact-form" className={`w-full py-4 rounded-xl font-bold text-center transition-all block ${plan.popular ? 'bg-primary-500 text-zinc-900 hover:bg-primary-400' : 'bg-zinc-950 text-white hover:bg-zinc-800'}`}>
                  Get a Custom Quote
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="relative z-10 bg-white py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight mb-4">Compare plans side by side</h2>
            <p className="text-base text-zinc-500">See exactly what is included in each plan.</p>
          </div>
          <div className="overflow-x-auto">
            <p className="text-xs text-zinc-400 text-right mb-2 sm:hidden">← Scroll to compare →</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-zinc-200">
                  <th className="text-left py-4 pr-4 font-bold text-zinc-950 w-1/3">Feature</th>
                  <th className="py-4 px-4 font-bold text-zinc-950 text-center">Foundation</th>
                  <th className="py-4 px-4 font-bold text-primary-600 text-center">Growth</th>
                  <th className="py-4 px-4 font-bold text-zinc-950 text-center">Dominance</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row, i) => (
                  <tr key={i} className="border-b border-zinc-100">
                    <td className="py-3.5 pr-4 text-zinc-700">{row.label}</td>
                    <td className="py-3.5 px-4 text-center">{renderCell(row.foundation)}</td>
                    <td className="py-3.5 px-4 text-center">{renderCell(row.growth)}</td>
                    <td className="py-3.5 px-4 text-center">{renderCell(row.dominance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Included in Every Plan */}
      <section className="relative z-10 bg-zinc-50 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight mb-4">Included in every plan</h2>
            <p className="text-base text-zinc-500">These commitments come standard, regardless of which plan you choose.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {included.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-start gap-3 bg-white p-5 rounded-xl ring-1 ring-black/[0.04]">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-zinc-800">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 90-Day Guarantee */}
      <section className="relative z-10 bg-zinc-950 py-20 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-[500px] h-[400px] bg-primary-500/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6">90-day results guarantee.</h2>
          <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-8">
            If you do not see measurable improvement in your lead flow within 90 days of launch, we refund your investment. We define success metrics together before we start, so there is no ambiguity. We take on the risk so you do not have to.
          </p>
          <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-2 py-2.5 rounded-full font-bold text-base transition-all group">
            Claim your guarantee
            <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
          </Link>
        </div>
      </section>

      {/* US Pilot Program — closed */}
      <section className="relative z-10 bg-primary-500 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-zinc-900/20 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 bg-zinc-900 text-primary-400 border border-zinc-900/40 text-[10px] font-black uppercase tracking-[0.18em] px-3 py-1 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Pilot full · applications closed
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight leading-[1.1] mb-5">Our US pilot program is fully claimed.</h2>
          <p className="text-base text-zinc-900/70 leading-relaxed max-w-2xl mx-auto mb-8">
            All 3 anchor spots have been filled by US contractors. We will reopen a new round once these case studies are complete. Until then, you can either join the waitlist or start on a paid plan now, both backed by our 90-day results guarantee.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
            {[
              { label: 'Round 1', title: 'Closed', desc: 'All 3 contractors selected, onboarded, and live. Case studies in progress.' },
              { label: 'Now', title: 'Waitlist', desc: 'Add your business and we will reach out first when the next round opens.' },
              { label: 'Paid plans', title: 'Open', desc: 'Foundation, Growth, and Dominance plans are accepting new clients with the 90-day guarantee.' },
            ].map((step, i) => (
              <div key={i} className="bg-zinc-900/10 rounded-2xl p-5">
                <p className="text-xs font-bold text-zinc-900/50 mb-1">{step.label}</p>
                <h3 className="text-base font-bold text-zinc-900 mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-900/65 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 text-white pl-7 pr-2 py-2.5 rounded-full font-bold text-base transition-all group">
            Join the waitlist or get a quote
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
          </Link>
          <p className="text-xs text-zinc-900/50 mt-4">Pilot round 1 is full. We will reopen applications when capacity allows.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 bg-white py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">FAQ</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1]">Common pricing and plan questions.</h2>
          </div>
          <div className="divide-y divide-zinc-100">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }} className="py-8">
                <h3 className="text-lg font-bold text-zinc-950 mb-3">{faq.q}</h3>
                <p className="text-base text-zinc-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 bg-zinc-50 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight mb-4">Not sure which plan is right?</h2>
          <p className="text-base text-zinc-500 mb-8 max-w-xl mx-auto">Book a free strategy call. We will audit your current marketing, understand your goals, and recommend the plan that fits your business.</p>
          <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-zinc-950 hover:bg-zinc-800 text-white pl-7 pr-2 py-2.5 rounded-full font-bold text-base transition-all group">
            Book a free strategy call
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
          </Link>
        </div>
      </section>
    </>
  );
}
