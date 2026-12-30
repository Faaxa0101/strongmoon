import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight, CheckCircle } from 'lucide-react';
import { states } from '../../data/locations';

const services = [
  { name: 'Local SEO for Contractors', href: '/services/local-seo', desc: 'Google Map Pack domination, Google Business Profile optimization, citation cleanup, and geo-targeted content for every city and neighborhood in your service area.' },
  { name: 'AI Search Visibility (GEO)', href: '/services/ai-search', desc: 'Get cited by ChatGPT, Gemini, and Perplexity when homeowners in your market ask AI assistants to recommend a contractor.' },
  { name: 'Google Ads and Local Service Ads', href: '/services/paid-ads', desc: 'Trade-specific Google Search and LSA campaigns that generate inbound calls from homeowners actively searching for your services right now.' },
  { name: 'Contractor Website Design', href: '/services/web-design', desc: 'Fast-loading, mobile-first contractor websites engineered to convert visitors into booked jobs. Live within 14 days of signing.' },
  { name: 'Reputation Management', href: '/services/reputation', desc: 'Automated review generation on Google, Yelp, and Houzz. Build the social proof that converts competitive local markets.' },
  { name: 'Lead Reactivation', href: '/services/lead-reactivation', desc: 'SMS and email sequences that re-engage cold leads in your CRM and turn old contacts into scheduled appointments.' },
];

const trades = [
  { name: 'Roofing', href: '/industries/roofing' },
  { name: 'HVAC', href: '/industries/hvac' },
  { name: 'Plumbing', href: '/industries/plumbing' },
  { name: 'Electrical', href: '/industries/electrical' },
  { name: 'Landscaping', href: '/industries/landscaping' },
  { name: 'Remodeling', href: '/industries/remodeling' },
  { name: 'Home Builders', href: '/industries/home-builders' },
  { name: 'General Contractors', href: '/industries/general-contractors' },
  { name: 'Flooring', href: '/industries/flooring' },
  { name: 'Windows & Siding', href: '/industries/windows-siding' },
];

export default function LocationsIndex() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
      { '@type': 'ListItem', position: 2, name: 'Contractor Marketing Service Areas', item: 'https://faaxa.com/locations' },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Contractor and Home Service Digital Marketing',
    provider: {
      '@type': 'Organization',
      name: 'FAAXA Digital Marketing',
      url: 'https://faaxa.com',
      email: 'hello@faaxa.com',
      hasMap: 'https://maps.app.goo.gl/pB6ung1uKEiMqUEx5',
      sameAs: ['https://www.linkedin.com/company/faaxa', 'https://www.facebook.com/faaxa', 'https://x.com/faaxa', 'https://maps.app.goo.gl/pB6ung1uKEiMqUEx5'],
    },
    areaServed: { '@type': 'Country', name: 'United States' },
    description: 'Full-service digital marketing for contractors and home service businesses across all 50 US states. Local SEO, Google Ads, AI search visibility, web design, reputation management, and lead reactivation.',
    serviceType: ['Local SEO', 'Google Ads', 'Web Design', 'Reputation Management', 'Lead Generation', 'AI Search Visibility'],
    url: 'https://faaxa.com/locations',
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '2500',
      highPrice: '8000',
      priceCurrency: 'USD',
      priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'USD', unitText: 'MONTH' },
    },
  };

  return (
    <>
      <Helmet>
        <title>Contractor Marketing Across All 50 States | FAAXA</title>
        <meta name="description" content="FAAXA serves contractors across all 50 US states with Local SEO, Google Ads, and full-stack marketing systems built for the trades. 90-day results guarantee." />
        <link rel="canonical" href="https://faaxa.com/locations" />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content="Contractor Marketing Across All 50 States | FAAXA" />
        <meta property="og:description" content="FAAXA serves contractors across all 50 US states. Local SEO, Google Ads, web design, and lead generation built for the trades. Find your market." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://faaxa.com/locations" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="absolute top-0 right-0 w-[700px] h-[500px] bg-primary-500/8 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[300px] bg-blue-600/6 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/70">Service Areas</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">50 states · 250 cities · All trades</p>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] mb-5">
                Contractor marketing.<br />
                <span className="text-primary-500">Everywhere in the US.</span>
              </h1>
              <p className="text-lg text-white/60 max-w-xl leading-relaxed mb-4">
                FAAXA builds Local SEO, Google Ads, AI search visibility, and web design systems exclusively for contractors and home service businesses across every US state and major city.
              </p>
              <p className="text-base text-white/35 max-w-xl leading-relaxed mb-8">
                Roofing, HVAC, plumbing, electrical, landscaping, remodeling, flooring, windows, siding, and general contracting. Every trade. Every market. 90-day results guarantee. Annual partnership.
              </p>
              <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-3 rounded-full font-bold text-base transition-all group">
                Get a free strategy call
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-2 gap-4">
              {[
                { num: '50', label: 'States covered', sub: 'All 50 US states' },
                { num: '250+', label: 'Cities served', sub: 'Major metro to mid-size' },
                { num: '10', label: 'Contractor trades', sub: 'Roofing, HVAC, plumbing, and more' },
                { num: '90', label: 'Day guarantee', sub: 'Results or full refund' },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 border border-white/8 rounded-2xl p-5 text-center">
                  <p className="text-3xl font-black text-white mb-1">{item.num}</p>
                  <p className="text-xs font-bold text-primary-400 mb-0.5">{item.label}</p>
                  <p className="text-[10px] text-zinc-500">{item.sub}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">Our services</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-3">
              Full-service contractor marketing, coast to coast.
            </h2>
            <p className="text-base text-zinc-500 max-w-3xl leading-relaxed">
              FAAXA handles every digital marketing channel that generates leads for contractors. We are not a generalist agency — every service we offer is built specifically for the trades, with trade-specific keyword strategies, competitor benchmarks, and seasonal demand models for US contractor markets.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}>
                <Link to={s.href} className="group flex flex-col gap-3 bg-zinc-50 rounded-2xl p-6 ring-1 ring-black/[0.04] hover:ring-primary-400/30 hover:bg-primary-500/4 transition-all h-full">
                  <p className="text-sm font-black text-zinc-900 group-hover:text-primary-600 transition-colors">{s.name}</p>
                  <p className="text-sm text-zinc-500 leading-relaxed flex-1">{s.desc}</p>
                  <div className="flex items-center gap-1 text-xs font-bold text-primary-500 group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why contractor-exclusive */}
      <section className="bg-zinc-950 py-14 sm:py-20 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-primary-500/8 rounded-full blur-[120px] pointer-events-none" />
          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4">Why contractor-only matters</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                We do not work with restaurants, dentists, or e-commerce. Only contractors.
              </h2>
              <div className="space-y-4 text-base text-zinc-400 leading-relaxed">
                <p>
                  Every marketing agency claims to serve contractors. Very few actually specialize. The difference shows up immediately: in the keyword lists they use, the ad copy they write, the review platforms they prioritize, and the local signals they understand.
                </p>
                <p>
                  FAAXA built its entire playbook on contractor marketing — 100+ businesses across roofing, HVAC, plumbing, electrical, landscaping, remodeling, and general contracting. We know the search intent behind "emergency HVAC repair near me" versus "new roof estimate." We know which months drive storm-chasing roofing demand and which months are slow for landscapers. We know what homeowners look for before calling a plumber at 11pm.
                </p>
                <p>
                  That knowledge — specific, tested, trade-level — is what separates FAAXA results from what a generalist agency can deliver for your contracting business, in any city, in any state.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Trade-specific keyword libraries', body: 'Thousands of intent-specific keywords for each trade, mapped to search volume, competition, and conversion rate in US markets.' },
                { title: 'Seasonal demand modeling', body: 'Campaign budgets shift with demand. HVAC peaks in summer. Roofing peaks post-storm. Your budget goes where homeowners are actively searching.' },
                { title: 'Neighborhood-level SEO targeting', body: 'We build service area pages and geo-targeted content for every city, neighborhood, and zip code in your service area.' },
                { title: 'Contractor-specific trust signals', body: 'License numbers, insurance verification, certifications, and guarantee badges — the exact elements homeowners look for before calling a contractor.' },
                { title: 'Review platform expertise', body: 'Google, Yelp, Houzz, Angi, HomeAdvisor. We know which platforms matter for each trade and how to build review volume on each.' },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-start gap-3 p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-white mb-0.5">{item.title}</p>
                    <p className="text-xs text-zinc-400 leading-relaxed">{item.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* States grid */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">All 50 states</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-3">
              Select your state. Find your city.
            </h2>
            <p className="text-base text-zinc-500 max-w-2xl">
              FAAXA serves contractors and home service businesses in every US state. Select your state to see the cities we cover and get a market-specific contractor marketing plan.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {states.map((state, i) => (
              <motion.div key={state.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: (i % 10) * 0.02 }}>
                <Link
                  to={`/locations/${state.slug}`}
                  className="group flex flex-col gap-1 p-4 rounded-xl ring-1 ring-black/[0.06] hover:ring-primary-400/40 hover:bg-primary-500/4 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-zinc-900 group-hover:text-primary-600 transition-colors">{state.abbr}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-primary-500 transition-colors" />
                  </div>
                  <span className="text-xs text-zinc-500">{state.name}</span>
                  <span className="text-[10px] text-zinc-400">{state.cities.length} cities</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trades */}
      <section className="bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">Contractor trades</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-3">
              Marketing for every contractor trade across the United States.
            </h2>
            <p className="text-base text-zinc-500 max-w-3xl">
              Whether you are a roofer in Texas, an HVAC company in Florida, a plumber in California, or an electrician in Ohio — FAAXA has a trade-specific marketing playbook built for your business and your local market.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {trades.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.04 }}>
                <Link to={t.href} className="group flex items-center justify-between px-4 py-3.5 rounded-xl ring-1 ring-black/[0.06] bg-white hover:ring-primary-400/40 hover:bg-primary-500/4 transition-all">
                  <span className="text-sm font-medium text-zinc-800 group-hover:text-primary-600 transition-colors">{t.name}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-primary-500 transition-colors" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-950 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">Free audit, no commitment</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.1] mb-5">
            Ready to become the most visible contractor in your market?
          </h2>
          <p className="text-base text-zinc-400 mb-8 max-w-xl mx-auto">
            Book a free strategy call. We will audit your local search visibility, map your top competitors, identify your biggest keyword gaps, and build a 90-day plan for your trade and service area. No cost, no obligation.
          </p>
          <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2.5 rounded-full font-bold text-base transition-all group">
            Book a free strategy call
            <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
          </Link>
        </div>
      </section>
    </>
  );
}
