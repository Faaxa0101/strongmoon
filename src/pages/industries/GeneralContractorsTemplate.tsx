import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import type { IndustryData } from './IndustryTemplate';
import HubSpotTracking from '../../components/HubSpotTracking';

/* ── Blueprint grid SVG background ── */
function BlueprintGrid() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="gcGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
        </pattern>
        <pattern id="gcGridLarge" width="200" height="200" patternUnits="userSpaceOnUse">
          <path d="M 200 0 L 0 0 0 200" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gcGrid)" />
      <rect width="100%" height="100%" fill="url(#gcGridLarge)" />
    </svg>
  );
}

/* ── FAQ accordion ── */
function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="border-b border-zinc-200 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between gap-6 py-6 text-left group"
      >
        <div className="flex items-start gap-5">
          <span className="text-[11px] font-black text-zinc-300 font-mono mt-0.5 w-5 flex-shrink-0">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-lg font-bold text-zinc-950 group-hover:text-zinc-600 transition-colors leading-snug">{q}</span>
        </div>
        <span className="text-zinc-400 text-lg leading-none mt-0.5 flex-shrink-0 font-light">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="pb-6 pl-10 pr-8">
          <p className="text-base text-zinc-500 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function GeneralContractorsTemplate({ data }: { data: IndustryData }) {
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

      {/* ── HERO (preserved) ── */}
      <section className="relative bg-zinc-950 text-white pt-24 sm:pt-40 pb-14 sm:pb-28 overflow-hidden">
        {data.heroBgVideo && (
          <video
            src={data.heroBgVideo}
            autoPlay muted loop playsInline preload="metadata" aria-hidden="true"
            style={{ opacity: (data.heroBgOpacity ?? 80) / 100 }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
        )}
        {data.heroBgVideo && (
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/30 pointer-events-none" />
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-zinc-500 mb-6 sm:mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/industries/roofing" className="hover:text-white transition-colors">Industries</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-400">{data.trade}</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4 sm:mb-6">{data.heroEyebrow}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5 sm:mb-8">{data.heroHeadline}</h1>
            <p className="text-base sm:text-xl text-zinc-400 mb-8 sm:mb-12 max-w-2xl leading-relaxed">{data.heroSub}</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="#contact" className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-2 py-2 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group">
                Get my free growth plan
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
              </a>
              <a href="#services" className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all">See our services</a>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
      </section>

      {/* ── PROBLEM ── stark white, large editorial headline ── */}
      <section className="relative z-10 bg-white py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* top rule with label */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-300">01</span>
            <div className="flex-1 h-px bg-zinc-100" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">The Challenge</span>
          </div>

          <div className="grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16 xl:gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-zinc-950 tracking-tight leading-[1.02] mb-8">
                {data.problemHeadline}
              </h2>
              <p className="text-xl text-zinc-500 leading-relaxed max-w-2xl">{data.problemBody}</p>
            </motion.div>

            {/* Outcomes as vertical stack */}
            <div className="space-y-0 border-t border-zinc-100">
              {data.outcomes.map((o, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group py-5 border-b border-zinc-100 flex items-start gap-4 hover:bg-zinc-50 px-4 -mx-4 transition-colors duration-200"
                >
                  <span className="text-[10px] font-black text-zinc-200 font-mono mt-1 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-base font-bold text-zinc-950 mb-1.5 group-hover:text-zinc-700 transition-colors">{o.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{o.desc}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-200 group-hover:text-primary-500 group-hover:translate-x-1 transition-all ml-auto flex-shrink-0 mt-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── dark with blueprint grid ── */}
      <section id="services" className="relative z-10 bg-zinc-950 py-20 sm:py-28 overflow-hidden">
        <BlueprintGrid />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-4 mb-16">
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-600">02</span>
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">Services</span>
          </div>

          <div className="lg:grid lg:grid-cols-[320px_1fr] lg:gap-16 mb-16">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
                A full digital system built for commercial work.
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed mb-6">Every service connects. No channel runs in isolation.</p>
              <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-primary-500 hover:text-primary-400 transition-colors group">
                Talk to a specialist <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Services as editorial numbered list */}
          <div className="divide-y divide-white/5">
            {data.services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group grid grid-cols-[48px_1fr] md:grid-cols-[48px_280px_1fr] gap-6 py-7 hover:bg-white/[0.02] transition-colors px-4 -mx-4"
              >
                <span className="text-3xl font-black text-zinc-800 font-mono leading-none pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors leading-snug">{s.title}</h3>
                <p className="text-base text-zinc-400 leading-relaxed col-start-2 md:col-start-auto">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS ── large display stats ── */}
      <section className="relative z-10 bg-white py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-16">
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-300">03</span>
            <div className="flex-1 h-px bg-zinc-100" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">Results</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.05] mb-14 max-w-xl">
            What FAAXA delivers for {data.tradePlural}.
          </h2>

          <div className="space-y-4">
            {data.results.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group border border-zinc-100 hover:border-zinc-200 rounded-2xl p-8 transition-all duration-300 hover:shadow-sm"
              >
                <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-start">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 block mb-3">{r.client}</span>
                    <h3 className="text-3xl sm:text-4xl font-bold text-zinc-950 leading-tight mb-6">{r.headline}</h3>
                    <div className="flex flex-wrap gap-3">
                      {r.metrics.map((m, j) => (
                        <span key={j} className="inline-flex items-center gap-2 text-base text-zinc-600 bg-zinc-50 border border-zinc-100 px-4 py-2 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center justify-center w-16 h-16 rounded-2xl bg-zinc-50 group-hover:bg-primary-500/10 transition-colors">
                    <ArrowRight className="w-5 h-5 text-zinc-300 group-hover:text-primary-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── full-bleed editorial pull quotes ── */}
      <section className="relative z-10 bg-zinc-950 py-20 sm:py-28 overflow-hidden">
        <BlueprintGrid />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-4 mb-16">
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-600">04</span>
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">What clients say</span>
          </div>

          <div className="space-y-0 divide-y divide-white/5">
            {data.testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="py-10 grid md:grid-cols-[1fr_220px] gap-8 items-end group"
              >
                <blockquote>
                  <span className="text-4xl text-primary-500 font-black leading-none block mb-4 opacity-50">"</span>
                  <p className="text-2xl sm:text-3xl font-medium text-white leading-relaxed">{t.quote}</p>
                </blockquote>
                <div className="md:text-right">
                  <p className="text-base font-bold text-white">{t.name}</p>
                  <p className="text-sm text-zinc-500 mt-0.5">{t.role}</p>
                  <div className="flex gap-0.5 mt-3 md:justify-end">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-primary-500 text-xs">★</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── clean white accordion ── */}
      <section className="relative z-10 bg-white py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-14">
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-300">05</span>
            <div className="flex-1 h-px bg-zinc-100" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">FAQ</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.05] mb-10">
            Common questions from {data.tradePlural}.
          </h2>
          <div>
            {data.faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── dark with sharp contrast ── */}
      <section id="contact" className="relative z-10 bg-zinc-950 py-20 sm:py-28 overflow-hidden">
        <BlueprintGrid />
        {/* accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/60 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-24 items-start">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary-500 mb-6">Free strategy session</p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05] mb-5 sm:mb-6">
                Ready to build a pipeline that doesn't depend on who you know?
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed mb-10">
                We'll audit your visibility, map your top commercial search competitors, and build a custom 90-day plan. Free, no commitment.
              </p>
              <div className="space-y-3">
                {[
                  'Audit your digital presence and ad accounts',
                  'Map your top commercial search competitors',
                  'Identify the fastest path to inbound RFQ volume',
                  'Build a custom 90-day growth plan',
                  '30-minute strategy call at your convenience',
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-3 text-base text-zinc-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="p-8">
                <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">First name</label>
                      <input required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="Your first name" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Last name</label>
                      <input required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="Your last name" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Email</label>
                    <input required type="email" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="you@company.com" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Phone</label>
                    <input required type="tel" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Company name</label>
                    <input required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="Your business name" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Primary goal</label>
                    <select required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-zinc-300 focus:outline-none focus:border-primary-500/50 transition-all">
                      <option>More commercial bid opportunities</option>
                      <option>Reduce reliance on referrals</option>
                      <option>Enter a new vertical or market</option>
                      <option>Build online credibility for larger bids</option>
                      <option>Expand subcontractor network</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-primary-500 hover:bg-primary-400 text-zinc-900 px-6 py-3.5 rounded-xl font-bold text-sm transition-all active:scale-[0.98] mt-2">
                    Request my free strategy session →
                  </button>
                  <p className="text-[10px] text-zinc-600 text-center">No commitment. Response within 1 business day.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Internal links ── */}
      <section className="relative z-10 bg-white py-12 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Our Services</h3>
              <ul className="space-y-2 text-sm">
                {[
                  { name: 'Local SEO', href: '/services/local-seo' },
                  { name: 'AI Search Visibility', href: '/services/ai-search' },
                  { name: 'Paid Advertising', href: '/services/paid-ads' },
                  { name: 'Web Design', href: '/services/web-design' },
                  { name: 'Reputation Management', href: '/services/reputation' },
                  { name: 'Lead Reactivation', href: '/services/lead-reactivation' },
                ].map(s => (
                  <li key={s.href}><Link to={s.href} className="text-zinc-500 hover:text-zinc-950 transition-colors">{s.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Other Industries</h3>
              <ul className="space-y-2 text-sm">
                {[
                  { name: 'Roofing', href: '/industries/roofing' },
                  { name: 'HVAC', href: '/industries/hvac' },
                  { name: 'Plumbing', href: '/industries/plumbing' },
                  { name: 'Electrical', href: '/industries/electrical' },
                  { name: 'Landscaping', href: '/industries/landscaping' },
                  { name: 'Remodeling', href: '/industries/remodeling' },
                ].map(ind => (
                  <li key={ind.href}><Link to={ind.href} className="text-zinc-500 hover:text-zinc-950 transition-colors">{ind.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/blog" className="text-zinc-500 hover:text-zinc-950 transition-colors">Blog</Link></li>
                <li><Link to="/plans" className="text-zinc-500 hover:text-zinc-950 transition-colors">Plans & Pricing</Link></li>
                <li><Link to="/company" className="text-zinc-500 hover:text-zinc-950 transition-colors">About FAAXA</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">From the Blog</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/blog/google-business-profile-contractors" className="text-zinc-500 hover:text-zinc-950 transition-colors">Google Business Profile Guide</Link></li>
                <li><Link to="/blog/contractor-lead-generation-strategies" className="text-zinc-500 hover:text-zinc-950 transition-colors">15 Lead Generation Strategies</Link></li>
                <li><Link to="/blog/ai-search-contractors-2026" className="text-zinc-500 hover:text-zinc-950 transition-colors">AI Search for Contractors 2026</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
