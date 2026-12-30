import IndustrySections from './IndustrySections';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import type { IndustryData } from './IndustryTemplate';
import { useFormSubmission } from '../../lib/useFormSubmission';
import HubSpotTracking from '../../components/HubSpotTracking';

export default function GeneralContractorsTemplate({ data }: { data: IndustryData }) {
  const { submitting, submitted, submitError, submit } = useFormSubmission();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? '').trim();
    await submit({
      name: [value('firstName'), value('lastName')].join(' '),
      email: value('email'),
      phone: value('phone'),
      company: value('company'),
      trade: data.trade,
      services: [],
      budget: '',
      message: value('goal'),
      source: 'General Contractors',
    });
  }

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

      <div className="faaxa-body offerings">
        <IndustrySections data={data} commercial />

        {/* ── CTA ── dark with sharp contrast ── */}
        <section id="contact" className="faaxa-section offer-contact">

          <div className="faaxa-shell">
            <div className="offer-split">
              <div>
                <p className="offer-label">Free strategy session</p>
                <h2>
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

              <div className="offer-form">
                <div className="p-8">
                  {submitted ? (
                    <p role="status" className="text-center"
                      ref={node => node?.scrollIntoView({ block: 'nearest' })}>Request received.</p>
                  ) : (
                    <form className="space-y-4" onSubmit={handleSubmit} aria-busy={submitting}>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="industry-first-name" className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">First name</label>
                          <input id="industry-first-name" name="firstName" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="Your first name" />
                        </div>
                        <div>
                          <label htmlFor="industry-last-name" className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Last name</label>
                          <input id="industry-last-name" name="lastName" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="Your last name" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="industry-email" className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Email</label>
                        <input id="industry-email" name="email" required type="email" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="you@company.com" />
                      </div>
                      <div>
                        <label htmlFor="industry-phone" className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Phone</label>
                        <input id="industry-phone" name="phone" required type="tel" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="+1 (555) 000-0000" />
                      </div>
                      <div>
                        <label htmlFor="industry-company-name" className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Company name</label>
                        <input id="industry-company-name" name="company" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all" placeholder="Your business name" />
                      </div>
                      <div>
                        <label htmlFor="industry-primary-goal" className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">Primary goal</label>
                        <select id="industry-primary-goal" name="goal" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-zinc-300 focus:outline-none focus:border-primary-500/50 transition-all">
                          <option>More commercial bid opportunities</option>
                          <option>Reduce reliance on referrals</option>
                          <option>Enter a new vertical or market</option>
                          <option>Build online credibility for larger bids</option>
                          <option>Expand subcontractor network</option>
                        </select>
                      </div>
                      <button type="submit" disabled={submitting} className="w-full disabled:opacity-60 bg-primary-500 hover:bg-primary-400 text-zinc-900 px-6 py-3.5 rounded-xl font-bold text-sm transition-all active:scale-[0.98] mt-2">
                        {submitting ? 'Sending...' : 'Request my free strategy session →'}
                      </button>
                      {submitError && <p role="alert" className="text-center text-red-500">{submitError}</p>}
                      <p className="text-[10px] text-zinc-600 text-center">No commitment. Response within 1 business day.</p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Internal links ── */}
        <section className="faaxa-section offer-links">
          <div className="faaxa-shell">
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
      </div>
    </>
  );
}
