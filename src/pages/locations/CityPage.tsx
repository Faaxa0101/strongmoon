import { Helmet } from 'react-helmet-async';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight, CheckCircle, Star, TrendingUp, Search, MousePointer, Globe, MessageSquare, RotateCcw } from 'lucide-react';
import { getCity } from '../../data/locations';

const guarantees = [
  '90-day results guarantee or your money back',
  'Full asset ownership — your website, ads, and data',
  'Annual partnership backed by the 90-day results guarantee',
  'Live and running within 14 days of signing',
  'Flat monthly fee, never a percentage of ad spend',
  'Dedicated senior strategist from day one',
];

const services = [
  {
    icon: Search,
    name: 'Local SEO for Contractors',
    slug: '/services/local-seo',
    tagline: 'Dominate the Google Map Pack',
    keywords: ['contractor SEO', 'local SEO for contractors', 'home service SEO', 'Google Maps ranking', 'Map Pack optimization'],
    detail: (city: string, state: string) =>
      `Our Local SEO system gets your contracting business into the Google Map Pack and top organic results for every high-intent search in ${city}, ${state}. We optimize your Google Business Profile, build geo-targeted service pages for every neighborhood you cover, clean up citation inconsistencies across 80+ directories, and build authoritative local backlinks. Most contractors in ${city} see Map Pack movement within 45 days and significant lead increase by month three.`,
  },
  {
    icon: Globe,
    name: 'AI Search Visibility (GEO)',
    slug: '/services/ai-search',
    tagline: 'Get cited by ChatGPT, Gemini, Perplexity',
    keywords: ['AI search for contractors', 'ChatGPT contractor marketing', 'GEO for home services', 'Gemini contractor recommendations'],
    detail: (city: string, state: string) =>
      `Homeowners in ${city} increasingly ask AI assistants — ChatGPT, Gemini, Perplexity, and Google AI Overviews — for contractor recommendations before they ever open a search results page. FAAXA's Generative Engine Optimization (GEO) system positions your business as the authoritative contractor in ${city} across every AI platform. We build your entity authority, get your business cited in training-quality content, and monitor AI mention share weekly.`,
  },
  {
    icon: MousePointer,
    name: 'Google Ads and Local Service Ads',
    slug: '/services/paid-ads',
    tagline: 'Calls today, not just rankings',
    keywords: ['Google Ads for contractors', 'Local Service Ads', 'PPC for home services', 'contractor Google Ads', 'pay per lead contractors'],
    detail: (city: string, state: string) =>
      `Our paid advertising team manages Google Search Ads and Local Service Ads campaigns specifically built for the ${city}, ${state} market. We build trade-specific keyword lists, write ad copy proven to generate calls over clicks, set up call tracking and conversion attribution, and optimize bids weekly based on cost-per-lead data. No wasted spend. Every dollar traced to a real lead.`,
  },
  {
    icon: Globe,
    name: 'Contractor Website Design',
    slug: '/services/web-design',
    tagline: 'Sites built to book jobs',
    keywords: ['contractor website design', 'home service website', 'contractor web design', 'HVAC website', 'roofing website design'],
    detail: (city: string, _state: string) =>
      `A contractor website that does not convert is a liability, not an asset. FAAXA builds conversion-engineered contractor websites for ${city} businesses — fast-loading, mobile-first, and structured to pass every Core Web Vital benchmark Google uses for ranking. Every site includes SEO-optimized service pages, city and neighborhood landing pages, trust signals, review widgets, and a clear conversion path from first visit to booked call.`,
  },
  {
    icon: Star,
    name: 'Reputation Management',
    slug: '/services/reputation',
    tagline: 'More 5-star reviews on autopilot',
    keywords: ['contractor reputation management', 'Google reviews for contractors', 'home service reviews', 'contractor review generation'],
    detail: (city: string, state: string) =>
      `In ${city}'s competitive contractor market, your review count and rating are the first thing homeowners evaluate. FAAXA's reputation system automates review requests via SMS and email, monitors your brand across Google, Yelp, Houzz, and Facebook, flags negative reviews for rapid response, and helps you build the kind of social proof that converts fence-sitters into booked jobs.`,
  },
  {
    icon: MessageSquare,
    name: 'Lead Reactivation',
    slug: '/services/lead-reactivation',
    tagline: 'Revenue from leads you already paid for',
    keywords: ['contractor lead reactivation', 'home service CRM marketing', 'contractor SMS marketing', 'lead nurturing for contractors'],
    detail: (city: string, _state: string) =>
      `Most contractors have hundreds of unconverted leads sitting in their CRM from past inquiries, old quotes, and website contacts. FAAXA's lead reactivation system deploys automated SMS and email sequences — up to 12 touchpoints over 90 days — to re-engage every cold contact in your ${city} database. The average contractor sees 10 to 20 booked jobs from their first reactivation campaign.`,
  },
];

const industries = [
  { name: 'Roofing', href: '/industries/roofing', keyword: 'roofing contractor marketing' },
  { name: 'HVAC', href: '/industries/hvac', keyword: 'HVAC marketing' },
  { name: 'Plumbing', href: '/industries/plumbing', keyword: 'plumber marketing' },
  { name: 'Electrical', href: '/industries/electrical', keyword: 'electrician marketing' },
  { name: 'Landscaping', href: '/industries/landscaping', keyword: 'landscaping marketing' },
  { name: 'Remodeling', href: '/industries/remodeling', keyword: 'remodeling contractor marketing' },
  { name: 'Home Builders', href: '/industries/home-builders', keyword: 'home builder marketing' },
  { name: 'General Contractors', href: '/industries/general-contractors', keyword: 'general contractor marketing' },
  { name: 'Flooring', href: '/industries/flooring', keyword: 'flooring contractor marketing' },
  { name: 'Windows & Siding', href: '/industries/windows-siding', keyword: 'windows siding contractor marketing' },
];

export default function CityPage() {
  const { stateSlug, citySlug } = useParams<{ stateSlug: string; citySlug: string }>();
  const result = getCity(stateSlug ?? '', citySlug ?? '');

  if (!result) return <Navigate to="/locations" replace />;

  const { state, city } = result;
  const { name: cityName } = city;
  const { name: stateName, abbr, slug: stSlug } = state;

  const metaTitle = `Contractor Marketing in ${cityName}, ${abbr} | Local SEO, Google Ads & Web Design | FAAXA`;
  const metaDesc = `Digital marketing for contractors and home service businesses in ${cityName}, ${stateName}. Local SEO, Google Ads, AI search visibility, web design, and lead generation. 90-day results guarantee. Annual partnership.`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Contractor and Home Service Marketing in ${cityName}, ${abbr}`,
    provider: {
      '@type': 'Organization',
      name: 'FAAXA Digital Marketing',
      url: 'https://faaxa.com',
      email: 'hello@faaxa.com',
      hasMap: 'https://maps.app.goo.gl/pB6ung1uKEiMqUEx5',
      sameAs: ['https://www.linkedin.com/company/faaxa', 'https://www.facebook.com/faaxa', 'https://x.com/faaxa', 'https://maps.app.goo.gl/pB6ung1uKEiMqUEx5'],
    },
    areaServed: {
      '@type': 'City',
      name: cityName,
      containedInPlace: { '@type': 'State', name: stateName, containedInPlace: { '@type': 'Country', name: 'United States' } },
    },
    description: metaDesc,
    serviceType: ['Local SEO', 'Google Ads Management', 'Web Design', 'Reputation Management', 'Lead Generation', 'AI Search Visibility'],
    url: `https://faaxa.com/locations/${stSlug}/${citySlug}`,
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '2500',
      highPrice: '8000',
      priceCurrency: 'USD',
      priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'USD', unitText: 'MONTH' },
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Contractor Marketing Services',
      itemListElement: services.map((s, i) => ({
        '@type': 'Offer',
        position: i + 1,
        itemOffered: { '@type': 'Service', name: s.name, url: `https://faaxa.com${s.slug}` },
      })),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How does FAAXA help contractors in ${cityName}, ${stateName}?`,
        acceptedAnswer: { '@type': 'Answer', text: `FAAXA builds full-service digital marketing systems exclusively for contractors and home service businesses in ${cityName}, ${stateName}. Our services include Local SEO, Google Ads, AI search visibility (GEO), contractor website design, reputation management, and lead reactivation. Every engagement is backed by a 90-day results guarantee: measurable improvement in lead flow or we refund your investment.` },
      },
      {
        '@type': 'Question',
        name: `What trades do you serve in ${cityName}?`,
        acceptedAnswer: { '@type': 'Answer', text: `We work exclusively with contractors and home service businesses in ${cityName}. This includes roofing contractors, HVAC companies, plumbers, electricians, landscapers, remodeling contractors, home builders, general contractors, flooring companies, and window and siding businesses.` },
      },
      {
        '@type': 'Question',
        name: `How long does it take to see results from contractor marketing in ${cityName}?`,
        acceptedAnswer: { '@type': 'Answer', text: `Most contractors in ${cityName} see measurable improvement in local search rankings within 45 to 60 days and a significant increase in inbound leads by the 90-day mark. Google Ads campaigns generate leads from week one. Local SEO results compound over time and continue growing beyond the initial 90 days.` },
      },
      {
        '@type': 'Question',
        name: `How much does contractor marketing cost in ${cityName}?`,
        acceptedAnswer: { '@type': 'Answer', text: `Pricing for contractors in ${cityName} is custom-built per client, scoped against your trade, market size, service area, and growth goals. Plans range from a focused Local SEO foundation to full-service omnichannel coverage with paid ads, AI search, web design, reputation, and lead reactivation. All paid plans are an annual partnership backed by the 90-day results guarantee. Contact us for pricing.` },
      },
      {
        '@type': 'Question',
        name: `What is FAAXA's commitment period for ${cityName} contractors?`,
        acceptedAnswer: { '@type': 'Answer', text: `Paid plans are an annual partnership. SEO, ads, and reputation compound over months, so 12 months gives us the runway to do real work and prove it. The first 90 days are backed by our results guarantee. You own every asset from day one, including your website, ad accounts, content, and data. Our free 90-day pilot is currently full (all 3 spots claimed). Contractors can join the waitlist at faaxa.com/pilot for the next round.` },
      },
      {
        '@type': 'Question',
        name: `What is Local SEO for contractors in ${cityName}?`,
        acceptedAnswer: { '@type': 'Answer', text: `Local SEO for contractors in ${cityName} means optimizing your Google Business Profile, building location-specific service pages, generating consistent reviews, cleaning up business citations, and earning local backlinks so that your contracting business ranks in the Google Map Pack and top organic results when homeowners in ${cityName} search for services you offer.` },
      },
      {
        '@type': 'Question',
        name: `Can FAAXA help my ${cityName} contracting business get more Google reviews?`,
        acceptedAnswer: { '@type': 'Answer', text: `Yes. FAAXA's reputation management system automates review requests via SMS and email after every completed job, monitors your review profiles across Google, Yelp, Houzz, and Facebook, and helps you respond to reviews quickly. Contractors using our system in similar markets typically see 3 to 5 new reviews per week within the first 30 days.` },
      },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://faaxa.com/locations' },
      { '@type': 'ListItem', position: 3, name: `${stateName} Contractor Marketing`, item: `https://faaxa.com/locations/${stSlug}` },
      { '@type': 'ListItem', position: 4, name: `Contractor Marketing in ${cityName}, ${abbr}`, item: `https://faaxa.com/locations/${stSlug}/${citySlug}` },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href={`https://faaxa.com/locations/${stSlug}/${citySlug}`} />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://faaxa.com/locations/${stSlug}/${citySlug}`} />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="geo.region" content={`US-${abbr}`} />
        <meta name="geo.placename" content={`${cityName}, ${stateName}`} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[500px] bg-primary-500/8 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-blue-600/6 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/40 mb-8 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/locations" className="hover:text-white transition-colors">Service Areas</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={`/locations/${stSlug}`} className="hover:text-white transition-colors">{stateName}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/70">{cityName}</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">
                Contractor marketing · {cityName}, {abbr}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] mb-6">
                More leads for<br />contractors in<br />
                <span className="text-primary-500">{cityName}, {abbr}.</span>
              </h1>
              <p className="text-lg text-white/60 leading-relaxed mb-3">
                FAAXA is the only full-service digital marketing agency built exclusively for contractors and home service businesses in {cityName}, {stateName}. We handle Local SEO, Google Ads, AI search visibility, contractor website design, reputation management, and lead reactivation.
              </p>
              <p className="text-base text-white/40 leading-relaxed mb-8">
                Every engagement is backed by a 90-day results guarantee. If you do not see measurable improvement in your lead flow, we refund your investment. Annual partnership. Full asset ownership.
              </p>
              <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-3 rounded-full font-bold text-base transition-all group">
                Get a free {cityName} strategy call
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white/5 border border-white/8 rounded-3xl p-8">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary-500 mb-6">Every engagement includes</p>
              <div className="space-y-3.5">
                {guarantees.map((g, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white/80 leading-snug">{g}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/8">
                <p className="text-xs text-zinc-500 mb-1">Pricing</p>
                <p className="text-2xl font-black text-white leading-tight">Contact us for pricing</p>
                <p className="text-xs text-zinc-500 mt-1">Custom-scoped per client</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why contractors in [city] need this */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4">The {cityName} contractor landscape</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-6">
                The best contractors in {cityName} are rarely the most visible ones online.
              </h2>
              <div className="space-y-4 text-base text-zinc-600 leading-relaxed">
                <p>
                  Homeowners in {cityName} do not ask their neighbors for contractor recommendations anymore. They search Google, ask ChatGPT, check Yelp reviews, and visit websites before they ever pick up the phone. If your contracting business is not ranking in those results, you are losing jobs to competitors who are not better at the work — they are just better at being found.
                </p>
                <p>
                  The {cityName} home services market is competitive and growing. Roofing, HVAC, plumbing, electrical, remodeling, and landscaping contractors are all competing for the same high-intent searches. The businesses that invest in digital marketing consistently win more jobs, charge higher rates, and keep their crews busy year-round. The ones that rely on referrals and word of mouth alone are the ones chasing work in the slow season.
                </p>
                <p>
                  FAAXA was built to solve this problem. We work exclusively with contractors and home service businesses — no restaurants, no dentists, no e-commerce. Our entire playbook, every strategy, every benchmark, and every tool we use is built for the trades. That focus is why our clients see results that generalist agencies cannot replicate.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { stat: '90', label: 'Day results guarantee', detail: 'Measurable lead flow improvement or full refund' },
                { stat: '100+', label: 'Contractors served', detail: 'Roofing, HVAC, plumbing, electrical, and more' },
                { stat: '14', label: 'Days to go live', detail: 'Full onboarding and launch within two weeks' },
                { stat: '2×', label: 'Less than US agency pricing', detail: 'Lean European team, no NYC overhead passed to you' },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="bg-zinc-50 rounded-2xl p-6 ring-1 ring-black/[0.05]">
                  <p className="text-4xl font-black text-zinc-950 tracking-tight mb-1">{item.stat}</p>
                  <p className="text-sm font-bold text-zinc-800 mb-1">{item.label}</p>
                  <p className="text-xs text-zinc-400 leading-snug">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services — full detail */}
      <section className="bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">Services for {cityName} contractors</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-3">
              Every marketing channel your contracting business needs — managed by one focused team.
            </h2>
            <p className="text-base text-zinc-500 max-w-3xl leading-relaxed">
              FAAXA handles every digital marketing channel for contractors in {cityName}, {stateName}. Local SEO, paid advertising, AI search visibility, website design, reputation management, and lead reactivation — all under one roof, all built specifically for the trades.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-5">
            {services.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}
                className="bg-white rounded-2xl p-7 ring-1 ring-black/[0.06] hover:ring-primary-400/30 transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <s.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <Link to={s.slug} className="text-base font-black text-zinc-950 hover:text-primary-600 transition-colors">{s.name}</Link>
                    <p className="text-xs font-bold text-primary-500 mt-0.5">{s.tagline}</p>
                  </div>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed mb-4">{s.detail(cityName, stateName)}</p>
                <div className="flex flex-wrap gap-2">
                  {s.keywords.map((kw, ki) => (
                    <span key={ki} className="text-[10px] font-medium text-zinc-400 bg-zinc-50 border border-zinc-100 rounded-full px-2.5 py-1">{kw}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">Trades we serve in {cityName}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-3">
              Marketing for every contractor trade in {cityName}, {abbr}.
            </h2>
            <p className="text-base text-zinc-500 max-w-3xl leading-relaxed">
              We do not work with restaurants, dentists, or e-commerce stores. Every strategy, benchmark, and keyword list we use is built around contractor and home service businesses in {cityName} and across {stateName}. That focus is our edge.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
            {industries.map((ind, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.04 }}>
                <Link to={ind.href} className="group flex flex-col gap-2 px-4 py-4 rounded-xl ring-1 ring-black/[0.06] hover:ring-primary-400/40 hover:bg-primary-500/4 transition-all">
                  <span className="text-sm font-bold text-zinc-900 group-hover:text-primary-600 transition-colors leading-tight">{ind.name}</span>
                  <span className="text-[10px] text-zinc-400 leading-snug">{ind.keyword} in {cityName}</span>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="bg-zinc-950 rounded-2xl p-7 sm:p-10">
            <div className="grid sm:grid-cols-3 gap-8">
              {[
                { icon: TrendingUp, title: 'Trade-specific keyword strategy', body: `Every keyword list we build for ${cityName} is trade-specific. We know the difference between how homeowners search for a roofer versus an HVAC company versus a plumber, and we build separate campaigns for each.` },
                { icon: Search, title: 'Neighborhood-level targeting', body: `We do not just target ${cityName}. We build service area pages and ad campaigns for every neighborhood, suburb, and zip code in your service area, so you rank wherever your trucks go.` },
                { icon: RotateCcw, title: 'Seasonal strategy built in', body: `Contractor demand in ${cityName} shifts by season. Our campaigns adapt: HVAC ramp-up in summer, roofing post-storm, remodeling in spring. Your budget goes where demand is highest, automatically.` },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary-500/15 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-primary-400" />
                  </div>
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-3">
              From first call to first results in {cityName} in 90 days or less.
            </h2>
            <p className="text-base text-zinc-500 max-w-2xl mx-auto">
              Every FAAXA engagement follows the same systematic onboarding process. No guesswork, no delays, no handoffs between sales and delivery.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { num: '01', title: 'Free Audit', body: `We analyze your current visibility in ${cityName}: Google rankings, GBP health, competitor gap, review profile, and website conversion rate. No cost, no commitment.` },
              { num: '02', title: 'Custom Strategy', body: `We build a 90-day growth plan specific to your trade, your ${cityName} service area, your budget, and your goals. You approve every detail before we start.` },
              { num: '03', title: 'Build', body: `Our team builds your marketing infrastructure: website, SEO foundation, Google Ads accounts, GBP optimization, review automation, and lead reactivation sequences.` },
              { num: '04', title: 'Launch', body: `Everything goes live within 14 days. Ads start running, SEO starts compounding, reviews start flowing. You get a live dashboard with real-time data from day one.` },
              { num: '05', title: 'Optimize', body: `We monitor, test, and optimize every channel weekly. Monthly strategy calls keep you informed. If something is not working, we fix it — not hide it.` },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.07 }}
                className="bg-white rounded-2xl p-6 ring-1 ring-black/[0.06]">
                <span className="text-xs font-bold text-primary-500 font-mono block mb-3">{s.num}</span>
                <h3 className="text-sm font-bold text-zinc-950 mb-2">{s.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1]">
              Contractor marketing in {cityName}: common questions.
            </h2>
          </div>
          <div className="divide-y divide-zinc-100">
            {faqSchema.mainEntity.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="py-6">
                <h3 className="text-base font-bold text-zinc-950 mb-2">{faq.name}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{faq.acceptedAnswer.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-950 py-16 sm:py-24 overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary-500/8 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">{cityName}, {abbr} · Free strategy call</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-5">
              Ready to become the most visible contractor in {cityName}?
            </h2>
            <p className="text-base text-zinc-400 mb-8 max-w-2xl mx-auto">
              Book a free strategy call. We will audit your {cityName} competitors, map your current search visibility, identify your highest-value keyword gaps, and build a 90-day plan specific to your trade and service area. No cost. No obligation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2.5 rounded-full font-bold text-base transition-all group">
                Book a free strategy call
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
              </Link>
              <Link to={`/locations/${stSlug}`} className="text-sm text-zinc-400 hover:text-white transition-colors">Other cities in {stateName}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
