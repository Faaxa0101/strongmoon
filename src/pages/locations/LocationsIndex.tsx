import '../../styles/reading.css';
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

      <div className="faaxa-body areas">
        {/* What we do */}
        <section className="faaxa-section area-services">
          <div className="faaxa-shell">
            <div className="area-intro">
              <p className="journal-label">Our services</p>
              <h2>
                Full-service contractor marketing, coast to coast.
              </h2>
              <p>
                FAAXA handles every digital marketing channel that generates leads for contractors. We are not a generalist agency — every service we offer is built specifically for the trades, with trade-specific keyword strategies, competitor benchmarks, and seasonal demand models for US contractor markets.
              </p>
            </div>
            <div>
              {services.map((s, i) => (
                <div key={i}>
                  <Link to={s.href}>
                    <span aria-hidden="true" className="area-index" />
                    <p>{s.name}</p>
                    <p>{s.desc}</p>
                    <div>
                      Learn more <ArrowRight />
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why contractor-exclusive */}
        <section className="faaxa-section area-dark area-market">
          <div className="faaxa-shell">
            <div className="area-pair">
              <div className="area-lead">
                <p className="journal-label">Why contractor-only matters</p>
                <h2>
                  We do not work with restaurants, dentists, or e-commerce. Only contractors.
                </h2>
                <div>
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
              <div className="area-benefits">
                {[
                  { title: 'Trade-specific keyword libraries', body: 'Thousands of intent-specific keywords for each trade, mapped to search volume, competition, and conversion rate in US markets.' },
                  { title: 'Seasonal demand modeling', body: 'Campaign budgets shift with demand. HVAC peaks in summer. Roofing peaks post-storm. Your budget goes where homeowners are actively searching.' },
                  { title: 'Neighborhood-level SEO targeting', body: 'We build service area pages and geo-targeted content for every city, neighborhood, and zip code in your service area.' },
                  { title: 'Contractor-specific trust signals', body: 'License numbers, insurance verification, certifications, and guarantee badges — the exact elements homeowners look for before calling a contractor.' },
                  { title: 'Review platform expertise', body: 'Google, Yelp, Houzz, Angi, HomeAdvisor. We know which platforms matter for each trade and how to build review volume on each.' },
                ].map((item, i) => (
                  <div key={i}>
                    <CheckCircle />
                    <div>
                      <p>{item.title}</p>
                      <p>{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* States grid */}
        <section className="faaxa-section area-states">
          <div className="faaxa-shell">
            <div className="area-intro">
              <p className="journal-label">All 50 states</p>
              <h2>
                Select your state. Find your city.
              </h2>
              <p>
                FAAXA serves contractors and home service businesses in every US state. Select your state to see the cities we cover and get a market-specific contractor marketing plan.
              </p>
            </div>
            <div>
              {states.map((state, i) => (
                <div key={state.slug}>
                  <Link to={`/locations/${state.slug}`}>
                    <div>
                      <span>{state.abbr}</span>
                      <ChevronRight />
                    </div>
                    <span>{state.name}</span>
                    <span>{state.cities.length} cities</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trades */}
        <section className="faaxa-section area-paper area-trades">
          <div className="faaxa-shell">
            <div className="area-intro">
              <p className="journal-label">Contractor trades</p>
              <h2>
                Marketing for every contractor trade across the United States.
              </h2>
              <p>
                Whether you are a roofer in Texas, an HVAC company in Florida, a plumber in California, or an electrician in Ohio — FAAXA has a trade-specific marketing playbook built for your business and your local market.
              </p>
            </div>
            <div>
              {trades.map((t, i) => (
                <div key={i}>
                  <Link to={t.href}>
                    <span>{t.name}</span>
                    <ChevronRight />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="faaxa-section reading-call">
          <div className="faaxa-shell">
            <p className="journal-label">Free audit, no commitment</p>
            <h2>
              Ready to become the most visible contractor in your market?
            </h2>
            <p>
              Book a free strategy call. We will audit your local search visibility, map your top competitors, identify your biggest keyword gaps, and build a 90-day plan for your trade and service area. No cost, no obligation.
            </p>
            <Link to="/contact#contact-form">
              Book a free strategy call
              <span><ArrowRight /></span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
