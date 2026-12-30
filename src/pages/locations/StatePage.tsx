import '../../styles/reading.css';
import { Helmet } from 'react-helmet-async';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight, CheckCircle } from 'lucide-react';
import { getState } from '../../data/locations';

const serviceList = [
  { name: 'Local SEO for Contractors', href: '/services/local-seo', desc: 'Rank in the Google Map Pack and top organic results for every city and neighborhood in your service area.' },
  { name: 'AI Search Visibility (GEO)', href: '/services/ai-search', desc: 'Get cited by ChatGPT, Gemini, and Perplexity when homeowners ask AI assistants for contractor recommendations.' },
  { name: 'Google Ads and Local Service Ads', href: '/services/paid-ads', desc: 'Pay-per-lead and pay-per-click campaigns that generate inbound calls from homeowners actively searching for your services.' },
  { name: 'Contractor Website Design', href: '/services/web-design', desc: 'Conversion-optimized contractor websites built to load fast, rank well, and turn visitors into booked jobs.' },
  { name: 'Reputation Management', href: '/services/reputation', desc: 'Automated Google and Yelp review generation to build the social proof that wins competitive local markets.' },
  { name: 'Lead Reactivation', href: '/services/lead-reactivation', desc: 'SMS and email sequences that re-engage cold leads in your CRM and convert them into scheduled appointments.' },
];

const tradeList = [
  { name: 'Roofing contractors', href: '/industries/roofing' },
  { name: 'HVAC companies', href: '/industries/hvac' },
  { name: 'Plumbers', href: '/industries/plumbing' },
  { name: 'Electricians', href: '/industries/electrical' },
  { name: 'Landscaping businesses', href: '/industries/landscaping' },
  { name: 'Remodeling contractors', href: '/industries/remodeling' },
  { name: 'Home builders', href: '/industries/home-builders' },
  { name: 'General contractors', href: '/industries/general-contractors' },
  { name: 'Flooring companies', href: '/industries/flooring' },
  { name: 'Windows and siding contractors', href: '/industries/windows-siding' },
];

export default function StatePage() {
  const { stateSlug } = useParams<{ stateSlug: string }>();
  const stateData = getState(stateSlug ?? '');

  if (!stateData) return <Navigate to="/locations" replace />;

  const { name, abbr, cities, slug } = stateData;

  const metaTitle = `Contractor Marketing in ${name} | Local SEO, Google Ads & Web Design | FAAXA`;
  const metaDesc = `FAAXA provides contractor and home service digital marketing across ${name}. Local SEO, Google Ads, AI search visibility, and web design for ${abbr} contractors. 90-day results guarantee.`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://faaxa.com/locations' },
      { '@type': 'ListItem', position: 3, name: `Contractor Marketing in ${name}`, item: `https://faaxa.com/locations/${slug}` },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Contractor Marketing in ${name}, ${abbr}`,
    provider: {
      '@type': 'Organization',
      name: 'FAAXA Digital Marketing',
      url: 'https://faaxa.com',
      email: 'hello@faaxa.com',
      hasMap: 'https://maps.app.goo.gl/pB6ung1uKEiMqUEx5',
      sameAs: ['https://www.linkedin.com/company/faaxa', 'https://www.facebook.com/faaxa', 'https://x.com/faaxa', 'https://maps.app.goo.gl/pB6ung1uKEiMqUEx5'],
    },
    areaServed: {
      '@type': 'State',
      name,
      containedInPlace: { '@type': 'Country', name: 'United States' },
    },
    description: metaDesc,
    serviceType: 'Digital Marketing for Contractors and Home Service Businesses',
    url: `https://faaxa.com/locations/${slug}`,
  };

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href={`https://faaxa.com/locations/${slug}`} />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://faaxa.com/locations/${slug}`} />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta name="geo.region" content={`US-${abbr}`} />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-primary-500/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-blue-600/6 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/40 mb-8 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/locations" className="hover:text-white transition-colors">Service Areas</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/70">{name}</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">{abbr} · {cities.length} cities · All trades</p>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] mb-6">
              Contractor and home service marketing in <span className="text-primary-500">{name}.</span>
            </h1>
            <p className="text-lg text-white/60 max-w-3xl leading-relaxed mb-4">
              FAAXA is the only full-service digital marketing agency built exclusively for contractors in {name}. We generate more inbound leads for roofing, HVAC, plumbing, electrical, landscaping, remodeling, and general contracting businesses across every major {abbr} market.
            </p>
            <p className="text-base text-white/35 max-w-3xl leading-relaxed mb-8">
              Local SEO, Google Ads, AI search visibility, web design, reputation management, and lead reactivation — all under one roof, all built for the trades. 90-day results guarantee. Annual partnership.
            </p>
            <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-3 rounded-full font-bold text-base transition-all group">
              Get a free {name} strategy call
              <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="faaxa-body areas">
        {/* Cities */}
        <section className="faaxa-section area-cities">
          <div className="faaxa-shell">
            <div className="area-intro">
              <p className="journal-label">Cities we serve in {name}</p>
              <h2>
                Find your city. See what we can do for your {abbr} contracting business.
              </h2>
              <p>
                We serve contractors in every major {name} market. Select your city for local competitor data, keyword insights, and a tailored marketing plan for your trade.
              </p>
            </div>
            <div>
              {cities.map((c, i) => (
                <div key={c.slug}>
                  <Link to={`/locations/${slug}/${c.slug}`}>
                    <p>{c.name}</p>
                    <p>{name} · {abbr}</p>
                    <div>
                      See local marketing plan <ArrowRight />
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About the market */}
        <section className="faaxa-section area-paper area-market">
          <div className="faaxa-shell">
            <div className="area-pair">
              <div className="area-lead">
                <p className="journal-label">Contractor marketing in {name}</p>
                <h2>
                  Why {name} contractors need a specialized digital marketing partner.
                </h2>
                <div>
                  <p>
                    The home services market in {name} is one of the most competitive in the country. Homeowners are searching Google, using AI assistants, and reading reviews before they contact any contractor. The businesses winning the most jobs are not necessarily the best at the work — they are the most visible online.
                  </p>
                  <p>
                    General marketing agencies do not understand the contractor market in {name}. They do not know the seasonal demand curves, the trade-specific keyword intent, the review platforms that matter most, or the local signals that move the Google Map Pack in {abbr} markets. FAAXA does — because we work exclusively with contractors and home service businesses. Nothing else.
                  </p>
                  <p>
                    We built our playbook helping 100+ contractors generate consistent leads. Every strategy we bring to {name} contractors is tested, measured, and optimized around what actually works in competitive local markets. Not theory — results.
                  </p>
                </div>
              </div>
              <div className="area-benefits">
                {[
                  { title: 'You own every asset we build', body: 'Your website, ad accounts, content, and data belong to you from day one. If you leave, everything comes with you.' },
                  { title: 'Annual partnership', body: 'Paid plans are an annual partnership backed by the 90-day results guarantee. SEO, ads, and reputation compound over months, so 12 months gives us the runway to do real work and prove it.' },
                  { title: '90-day results guarantee', body: 'Measurable improvement in your lead flow within 90 days or we refund your investment. We define success together before we start.' },
                  { title: 'Flat monthly fee', body: 'You pay a flat rate, never a percentage of your ad spend. No incentive to inflate your budget. Your growth is our only goal.' },
                  { title: 'Live in 14 days', body: 'Full onboarding, strategy approval, and go-live within 14 days of signing. No 6-week ramp-up periods.' },
                  { title: 'Trades-only focus', body: `No restaurants, no dentists, no e-commerce. Every benchmark and keyword list we use in ${name} is built for contractors.` },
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

        {/* Services */}
        <section className="faaxa-section area-services">
          <div className="faaxa-shell">
            <div className="area-intro">
              <p className="journal-label">Services for {abbr} contractors</p>
              <h2>
                Every digital marketing service your {name} contracting business needs.
              </h2>
              <p>
                FAAXA covers every channel that generates leads for contractors in {name}: organic search, paid advertising, AI visibility, website conversion, review generation, and lead nurturing. One team, every channel.
              </p>
            </div>
            <div>
              {serviceList.map((s, i) => (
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

        {/* Trades */}
        <section className="faaxa-section area-dark area-trades">
          <div className="faaxa-shell">
            <div className="area-pair">
              <div className="area-lead">
                <p className="journal-label">Contractor trades in {name}</p>
                <h2>
                  We work with every type of contractor and home service business in {abbr}.
                </h2>
                <p>
                  FAAXA does not have a general marketing playbook. We have ten trade-specific playbooks — one for each contractor category — built from real data across competitive markets. Whether you are a roofing company in {cities[0]?.name} or an HVAC contractor in {cities[1]?.name}, we bring a strategy built specifically for your trade and your city.
                </p>
              </div>
              <div>
                {tradeList.map((trade, i) => (
                  <Link key={i} to={trade.href}>
                    <ChevronRight />
                    <span>{trade.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="faaxa-section reading-call">
          <div className="faaxa-shell">
            <p className="journal-label">{name} · Free audit</p>
            <h2>
              Ready to grow your contracting business across {name}?
            </h2>
            <p>
              Book a free strategy call. We will audit your current visibility in your {abbr} market, map your top competitors, identify your biggest ranking gaps, and build a custom 90-day plan for your trade and service area.
            </p>
            <div>
              <Link to="/contact#contact-form">
                Book a free strategy call
                <span><ArrowRight /></span>
              </Link>
              <Link to="/locations">View all states</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
