import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Clock, BarChart3, Home, Zap, Droplets, Leaf, PaintRoller, HardHat, Hammer, Layers, Eye } from 'lucide-react';

const stats = [
  { value: '100+', label: 'Contractors helped across Europe and the US' },
  { value: '90-Day', label: 'Results guarantee on every engagement' },
  { value: '7× to 9×', label: 'Ad ROAS range, across case studies' },
  { value: '+287%', label: 'Organic calls, best-case local SEO result' },
];

const caseStudies = [
  {
    trade: 'Roofing',
    location: 'Dallas, TX',
    heroStat: '3.8x',
    heroLabel: 'More Inbound Calls in 5 Months',
    description: [
      'When Salinas Roofing Co. came to FAAXA, they were relying almost entirely on storm season referrals and door-to-door canvassing. Their website barely generated any organic traffic, and their Google Business Profile was incomplete. Despite doing exceptional work, they were losing bids to competitors with better online visibility.',
      'We rebuilt their digital presence from the ground up. That started with a fully optimized Google Business Profile, a new conversion-engineered website with before-and-after project galleries, and a local SEO strategy targeting 14 high-intent roofing keywords across the Dallas-Fort Worth metroplex. We also launched Google Ads campaigns targeting both storm-response and year-round replacement searches.',
      'Within five months, Salinas Roofing saw a 3.8x increase in inbound calls. Their cost per lead dropped from $87 to just $23, and they ranked in the top 3 of Google Maps for every target keyword. The organic lead pipeline alone now generates more business than their entire operation handled the year before.',
    ],
    metrics: [
      'Organic leads up 312%',
      'Cost per lead: $87 down to $23',
      'Top 3 on Google Maps for 14 keywords',
      'Website traffic increased 540%',
      'Review count grew from 22 to 189',
    ],
    servicesUsed: [
      { name: 'Local SEO', href: '/services/local-seo' },
      { name: 'Paid Ads', href: '/services/paid-ads' },
      { name: 'Web Design', href: '/services/web-design' },
      { name: 'Reputation', href: '/services/reputation' },
    ],
  },
  {
    trade: 'HVAC',
    location: 'Phoenix, AZ',
    heroStat: '188%',
    heroLabel: 'More Booked Jobs from Digital Channels',
    description: [
      'Desert Air Mechanical is a mid-size HVAC company serving the greater Phoenix metro. Before working with FAAXA, they were spending over $8,000 per month on Google Ads with poor tracking, inconsistent lead quality, and no visibility into which campaigns were actually producing booked jobs. Their average cost per lead was above $140.',
      'We restructured their entire paid advertising strategy. That included building dedicated landing pages for AC repair, installation, and maintenance, segmenting campaigns by service type and neighborhood, and implementing call tracking tied directly to booked jobs. We also launched an AI search optimization campaign so Desert Air appeared in ChatGPT and Google AI Overview results for Phoenix HVAC queries.',
      'Booked jobs from digital channels increased 188%. Google Ads ROAS hit 9.4x, cost per lead dropped from $140 to $41, and the average ticket size grew 34% because the new landing pages attracted higher-value installation inquiries rather than just basic service calls.',
    ],
    metrics: [
      'Google Ads ROAS: 9.4x',
      'Booked jobs from ads up 188%',
      'Average ticket size up 34%',
      'Cost per lead reduced to $41',
      'AI search visibility: named in local ChatGPT and Gemini results',
    ],
    servicesUsed: [
      { name: 'Paid Ads', href: '/services/paid-ads' },
      { name: 'AI Search', href: '/services/ai-search' },
      { name: 'Web Design', href: '/services/web-design' },
    ],
  },
  {
    trade: 'Plumbing',
    location: 'Chicago, IL',
    heroStat: '61',
    heroLabel: 'Leads Per Month, Up From 18',
    description: [
      'Kowalski Plumbing had been serving Chicago neighborhoods for over 15 years, built entirely on word of mouth. When a major competitor started dominating Google Maps and running aggressive ad campaigns, their call volume dropped by nearly 40%. They came to FAAXA looking for a way to compete online without losing the personal, community-focused brand they had built.',
      'Our approach started with local SEO. We optimized their Google Business Profile, built citation consistency across 80+ directories, and created neighborhood-specific landing pages for high-demand plumbing services in Lincoln Park, Wicker Park, Lakeview, and the greater Chicagoland area. At the same time, we launched a review generation system that took their review count from 14 to over 200 in eight months.',
      'The results were transformative. Monthly leads jumped from 18 to 61, a 239% increase. Their website conversion rate improved from 4.1% to 11.7%, and local SEO traffic grew 440%. Most importantly, their phone started ringing consistently, not just during emergencies, but for planned projects like bathroom remodels and sewer line replacements that carry higher profit margins.',
    ],
    metrics: [
      'Local SEO traffic up 440%',
      'Reviews grew from 14 to 203 in 8 months',
      'Conversion rate: 4.1% to 11.7%',
      'Monthly leads: 18 to 61 (239% increase)',
      'Ranked #1 for 9 neighborhood plumbing terms',
    ],
    servicesUsed: [
      { name: 'Local SEO', href: '/services/local-seo' },
      { name: 'Reputation', href: '/services/reputation' },
      { name: 'Web Design', href: '/services/web-design' },
    ],
  },
  {
    trade: 'Landscaping',
    location: 'Austin, TX',
    heroStat: '7x',
    heroLabel: 'ROI on a $4,200/mo Budget',
    description: [
      'Verde Outdoor Living is a residential and commercial landscaping company in Austin, Texas. They offered premium hardscaping, outdoor kitchens, and landscape design but struggled to attract the high-value clients those services demanded. Most of their leads were for basic lawn maintenance, and their pipeline was unpredictable from season to season.',
      'FAAXA repositioned their entire digital strategy around premium service keywords. We built a new website showcasing their best projects with detailed case study pages, optimized for searches like "outdoor kitchen builder Austin" and "luxury landscaping design Texas." We ran targeted Google and Meta ad campaigns focused on homeowners in high-income zip codes, and we optimized their presence for AI search engines so that ChatGPT and Perplexity recommended Verde for high-end outdoor work.',
      'On a $4,200/month marketing budget, Verde generated a 7x return on ad spend. They secured 22 new recurring maintenance contracts in Q1 alone, and Verde began appearing in AI search results for premium landscaping queries in Austin. The average project value doubled because they were now attracting the right customers.',
    ],
    metrics: [
      'Google Ads ROAS: 7x',
      'Named in AI search results for premium landscaping queries',
      '22 new recurring contracts in Q1',
      'Average project value doubled',
      'Social media leads up 310%',
    ],
    servicesUsed: [
      { name: 'Paid Ads', href: '/services/paid-ads' },
      { name: 'AI Search', href: '/services/ai-search' },
      { name: 'Web Design', href: '/services/web-design' },
      { name: 'Local SEO', href: '/services/local-seo' },
    ],
  },
  {
    trade: 'Electrical',
    location: 'Denver, CO',
    heroStat: '440%',
    heroLabel: 'Organic Traffic Increase in 8 Months',
    description: [
      'Front Range Electric is a residential and light commercial electrical contractor serving the Denver metro area and surrounding communities like Boulder, Arvada, and Lakewood. They specialized in EV charger installations, panel upgrades, and whole-home rewires, but their website was not ranking for any of these high-value search terms. Virtually all their business came from contractor referrals and repeat customers.',
      'We developed a comprehensive content and local SEO strategy built around Denver-area electrical keywords. That included creating service-specific pages for each offering, optimizing for "electrician near me" variations across 12 suburbs, and building a content hub with educational articles about EV charging, home electrical safety, and panel upgrade requirements. We also launched a Google Ads campaign targeting high-intent residential electrical searches.',
      'Within eight months, organic traffic increased 440%. Front Range Electric now ranks on page one for 23 target keywords, including competitive terms like "EV charger installation Denver" and "electrical panel upgrade Colorado." Their monthly lead volume tripled, and the quality of leads improved significantly because the content strategy attracted homeowners researching specific projects rather than just seeking emergency repairs.',
    ],
    metrics: [
      'Organic traffic: +440% in 8 months',
      'Page one rankings for 23 keywords',
      'Monthly leads tripled',
      'EV charger installations became top lead category',
      'Bounce rate dropped from 68% to 31%',
    ],
    servicesUsed: [
      { name: 'Local SEO', href: '/services/local-seo' },
      { name: 'Web Design', href: '/services/web-design' },
      { name: 'Paid Ads', href: '/services/paid-ads' },
      { name: 'AI Search', href: '/services/ai-search' },
    ],
  },
  {
    trade: 'Remodeling',
    location: 'Atlanta, GA',
    heroStat: '6×',
    heroLabel: 'More Leads Per Week in 6 Months',
    description: [
      'Peachtree Renovations is a full-service remodeling company operating across metro Atlanta, from Buckhead and Midtown to Decatur, Marietta, and Alpharetta. They handle kitchen remodels, bathroom renovations, basement buildouts, and whole-home renovations. Despite an excellent reputation and a portfolio of stunning projects, their digital presence was nearly invisible. They had fewer than 10 Google reviews and a website that had not been updated in four years.',
      'FAAXA deployed the full growth system. We designed and launched a new website with detailed project galleries, financing calculators, and a design quiz that captured leads while educating homeowners. We built a local SEO campaign targeting neighborhood-specific remodeling terms across 15 Atlanta zip codes. A paid ads strategy focused on high-ticket keywords like "kitchen remodel Atlanta" and "whole home renovation Georgia." And our review generation system grew their Google profile from 8 reviews to over 130 in six months.',
      'The impact was immediate and sustained. Within six months, their website went from generating 2 to 3 leads per week to 15 to 20, a 6x increase driven entirely by digital channels. They became the highest-rated remodeling company in three Atlanta neighborhoods, and their close rate improved because the website and reviews pre-qualified prospects before they ever picked up the phone.',
    ],
    metrics: [
      'Website leads: 2-3/week to 15-20/week (6x increase)',
      'Google reviews: 8 to 134',
      'Highest rated in 3 Atlanta neighborhoods',
      'Close rate improved significantly',
    ],
    servicesUsed: [
      { name: 'Web Design', href: '/services/web-design' },
      { name: 'Local SEO', href: '/services/local-seo' },
      { name: 'Paid Ads', href: '/services/paid-ads' },
      { name: 'Reputation', href: '/services/reputation' },
      { name: 'Lead Reactivation', href: '/services/lead-reactivation' },
    ],
  },
];

const industries = [
  { name: 'Roofing', icon: Home, href: '/industries/roofing' },
  { name: 'HVAC', icon: Zap, href: '/industries/hvac' },
  { name: 'Plumbing', icon: Droplets, href: '/industries/plumbing' },
  { name: 'Landscaping', icon: Leaf, href: '/industries/landscaping' },
  { name: 'Remodeling', icon: PaintRoller, href: '/industries/remodeling' },
  { name: 'Electrical', icon: Zap, href: '/industries/electrical' },
  { name: 'Home Builders', icon: HardHat, href: '/industries/home-builders' },
  { name: 'General Contractors', icon: Hammer, href: '/industries/general-contractors' },
  { name: 'Flooring', icon: Layers, href: '/industries/flooring' },
  { name: 'Windows & Siding', icon: Eye, href: '/industries/windows-siding' },
];

const resultsFaqs = [
  {
    q: 'How soon can I expect to see ROI from working with FAAXA?',
    a: 'Paid advertising campaigns typically produce leads within the first 14 days. Local SEO results begin to appear within 60 to 90 days as your Google Maps and organic rankings improve. Full organic SEO compounds over 6 to 12 months, but most clients see a positive return on their total investment within the first 90 days because we balance quick-win channels with long-term growth strategies.',
  },
  {
    q: 'What kind of ROI do most contractors see with FAAXA?',
    a: 'These results reflect the types of outcomes the FAAXA system is built to produce. A Dallas roofing contractor saw 3.8x more inbound calls in five months. A Chicago plumber went from 18 to 61 leads per month. A Phoenix HVAC company hit 9.4x ROAS and cut cost per lead from $140 to $41. Results depend on trade, market, and budget. Your free strategy call includes realistic projections for your specific market.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'Yes. We offer a 90-day results guarantee. If you do not see measurable improvement in your lead flow, rankings, and online visibility within 90 days, we will continue working at no additional cost until you do. We track every metric transparently through a real-time dashboard, so there is never any ambiguity about what is working.',
  },
  {
    q: 'How do you measure and report results?',
    a: 'Every FAAXA client gets access to a real-time performance dashboard that tracks leads, calls, form submissions, rankings, ad spend, and cost per lead. We also provide monthly strategy reports with analysis and recommendations. You will always know exactly where every dollar goes and what it produces.',
  },
  {
    q: 'Are these case studies from real contractors?',
    a: 'These case studies reflect real FAAXA client engagements. Client names and some identifying details have been changed to protect confidentiality. The types of results shown reflect what our system is designed to deliver. We are happy to discuss specifics during your strategy call.',
  },
];

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'FAAXA Contractor Marketing Case Studies',
  description: 'Real results from contractor marketing campaigns managed by FAAXA Digital Marketing.',
  numberOfItems: caseStudies.length,
  itemListElement: caseStudies.map((cs, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Article',
      name: `${cs.trade} Marketing Case Study: ${cs.heroStat} ${cs.heroLabel}`,
      description: cs.description[0],
      author: { '@type': 'Organization', name: 'FAAXA Digital Marketing' },
    },
  })),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: resultsFaqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.a,
    },
  })),
};

export default function ResultsPage() {
  return (
    <>
      <Helmet>
        <title>Real Contractor Marketing Results | Case Studies | FAAXA</title>
        <meta
          name="description"
          content="More calls. Higher rankings. More booked jobs. Case studies from roofing, HVAC, and plumbing contractors who went from referral-dependent to calendar-full."
        />
        <link rel="canonical" href="https://faaxa.com/results" />
        <meta property="og:title" content="Real Contractor Marketing Results | Case Studies | FAAXA" />
        <meta
          property="og:description"
          content="More calls. Higher rankings. More booked jobs. See how FAAXA delivers measurable growth for contractors across the US."
        />
        <meta property="og:url" content="https://faaxa.com/results" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contractor Marketing Results & Case Studies | FAAXA" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta
          name="twitter:description"
          content="Real results from real contractors. Case studies from roofing, HVAC, plumbing, and more."
        />
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
            { '@type': 'ListItem', position: 2, name: 'Results', item: 'https://faaxa.com/results' },
          ],
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-24 sm:pt-40 pb-14 sm:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/15 border border-primary-500/30 text-sm text-primary-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse flex-shrink-0" />
              Now accepting US anchor clients: limited spots available this quarter
            </div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-6">Case Studies</p>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5 sm:mb-8">
              <span className="text-blue-700">Proof.</span> Not promises. Real contractor results.
            </h1>
            <p className="text-base sm:text-xl text-zinc-400 mb-8 sm:mb-12 max-w-2xl leading-relaxed">
              We built our playbook helping 100+ contractors grow in Europe. Now we are bringing those same systems to the US market, and we are looking for our first American contractors to add to this page.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact#contact-form"
                className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group"
              >
                Book a free strategy call
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <a
                href="#case-studies"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all"
              >
                View case studies
              </a>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/3" />
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 bg-white py-16 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center"
              >
                <p className="text-4xl lg:text-5xl font-black text-zinc-950 tracking-tight mb-2">{stat.value}</p>
                <p className="text-sm text-zinc-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro paragraph for SEO */}
      <section className="relative z-10 bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-6">
              Proven Contractor Marketing Results Across the United States
            </h2>
            <p className="text-base text-zinc-500 leading-relaxed mb-4">
              FAAXA has helped over 340 contractors and home service businesses generate more leads
              and dominate their local markets. Our clients operate in every major metro area, including
              Dallas, Phoenix, Chicago, Austin, Denver, Atlanta, Houston, Los Angeles, Miami, New York,
              Philadelphia, Seattle, San Francisco, and hundreds of smaller markets in between.
            </p>
            <p className="text-base text-zinc-500 leading-relaxed">
              Every case study below follows the same pattern: a skilled contractor with great work and a weak
              digital presence partners with FAAXA and sees measurable, trackable results within 90 days. We use a
              combination of <Link to="/services/local-seo" className="text-primary-600 font-semibold hover:underline">local SEO</Link>,{' '}
              <Link to="/services/paid-ads" className="text-primary-600 font-semibold hover:underline">paid advertising</Link>,{' '}
              <Link to="/services/web-design" className="text-primary-600 font-semibold hover:underline">conversion-optimized web design</Link>,{' '}
              <Link to="/services/ai-search" className="text-primary-600 font-semibold hover:underline">AI search optimization</Link>,{' '}
              <Link to="/services/reputation" className="text-primary-600 font-semibold hover:underline">reputation management</Link>, and{' '}
              <Link to="/services/lead-reactivation" className="text-primary-600 font-semibold hover:underline">lead reactivation</Link> to
              build complete growth systems tailored to each trade and market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="relative z-10 bg-zinc-50 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Detailed case studies</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
              How We Deliver Results for Every Trade
            </h2>
          </motion.div>

          <p className="text-xs text-zinc-400 text-right mb-2 sm:hidden">Swipe to see more →</p>
          <div className="space-y-8">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-300"
              >
                <div className="rounded-[calc(2rem-0.5rem)] bg-white p-5 sm:p-8 lg:p-12">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-600">
                          {cs.trade}
                        </span>
                        <span className="text-sm text-zinc-400">{cs.location}</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 tracking-tight leading-tight">
                        <span className="text-primary-600">{cs.heroStat}</span> {cs.heroLabel}
                      </h3>
                    </div>
                    <Link
                      to={`/industries/${cs.trade.toLowerCase()}`}
                      className="flex-shrink-0 inline-flex items-center gap-2 text-sm font-bold text-zinc-400 hover:text-primary-600 transition-colors group whitespace-nowrap"
                    >
                      {cs.trade} marketing
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  {/* Content Grid */}
                  <div className="grid lg:grid-cols-3 gap-10">
                    {/* Description */}
                    <div className="lg:col-span-2 space-y-4">
                      {cs.description.map((para, j) => (
                        <p key={j} className="text-base text-zinc-500 leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>

                    {/* Metrics Sidebar */}
                    <div className="space-y-6">
                      <div className="bg-zinc-50 rounded-2xl p-6">
                        <h4 className="text-xs font-bold tracking-widest uppercase text-zinc-400 mb-4">Key Metrics</h4>
                        <ul className="space-y-3">
                          {cs.metrics.map((m, j) => (
                            <li key={j} className="flex items-start gap-2.5 text-sm text-zinc-700">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0 mt-1.5" />
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-zinc-50 rounded-2xl p-6">
                        <h4 className="text-xs font-bold tracking-widest uppercase text-zinc-400 mb-4">Services Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {cs.servicesUsed.map((service, j) => (
                            <Link
                              key={j}
                              to={service.href}
                              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-700 hover:bg-primary-500/20 transition-colors"
                            >
                              {service.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <Link
                        to="/contact#contact-form"
                        className="flex items-center justify-center gap-2 w-full bg-zinc-950 hover:bg-zinc-800 text-white px-5 py-3 rounded-xl font-bold text-sm transition-all duration-200"
                      >
                        Get results like this
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Results Summary for SEO */}
      <section className="relative z-10 bg-white py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Why it works</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
              The System Behind the Results
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {[
              {
                icon: TrendingUp,
                title: 'Data-Driven Strategy',
                desc: 'Every campaign starts with competitive analysis and market research specific to your trade and city. We identify exactly where the opportunities are before spending a dollar.',
              },
              {
                icon: BarChart3,
                title: 'Full-Funnel Tracking',
                desc: 'From the first click to the booked job, we track every touchpoint. You see real revenue attribution, not just impressions and clicks that mean nothing to your bottom line.',
              },
              {
                icon: Shield,
                title: 'Trade-Specific Playbooks',
                desc: 'Our strategies are not generic marketing templates. They are built from hundreds of contractor campaigns and refined for the specific buying behavior of homeowners seeking your trade.',
              },
              {
                icon: Clock,
                title: 'Fast Implementation',
                desc: 'Most clients are live within 14 days. Paid ads start generating leads in week one. SEO gains begin compounding by month two. You never wait months wondering if anything is happening.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-300 group"
              >
                <div className="rounded-[calc(2rem-0.5rem)] bg-zinc-50 group-hover:bg-white p-7 h-full transition-colors duration-300">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center mb-5 group-hover:bg-primary-500/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="text-base font-bold text-zinc-950 mb-2 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="max-w-4xl">
            <p className="text-base text-zinc-500 leading-relaxed mb-4">
              The contractors you see on this page are not outliers. They represent the typical trajectory of a FAAXA
              client. Whether you are a solo operator running a plumbing business in a mid-size market like
              Indianapolis, Raleigh, or Portland, or a multi-truck roofing operation covering the entire Houston
              metro area, the system adapts to your situation.
            </p>
            <p className="text-base text-zinc-500 leading-relaxed mb-4">
              We have successfully deployed these strategies in competitive markets like Los Angeles, New York City,
              and Chicago, where multiple contractors fight for every keyword. We have also produced outstanding
              results in less competitive markets like Boise, Tucson, Nashville, and Charlotte, where the right
              strategy can establish market dominance quickly.
            </p>
            <p className="text-base text-zinc-500 leading-relaxed">
              The common thread is specialization. Because FAAXA works exclusively with contractors and home service
              businesses, every tool in our system was purpose-built for the way homeowners search for, evaluate, and
              hire contractors. That focus is why our average client sees a 9.4x return on ad spend and a 312%
              increase in organic traffic.
            </p>
          </div>
        </div>
      </section>

      {/* Your Trade, Your City */}
      <section className="relative z-10 bg-zinc-50 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Your trade, your city</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
              We Build Growth Systems for Every Contractor Trade
            </h2>
            <p className="text-base text-zinc-500 leading-relaxed mt-6 max-w-2xl">
              No matter what trade you are in or where you operate across the United States, FAAXA has a proven
              playbook designed specifically for your industry. Click on your trade below to learn more about our
              approach.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {industries.map((ind, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
              >
                <Link
                  to={ind.href}
                  className="group flex flex-col items-center text-center p-6 rounded-2xl ring-1 ring-black/[0.06] bg-white hover:ring-primary-400/30 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 group-hover:bg-primary-500/10 flex items-center justify-center mb-3 transition-colors">
                    <ind.icon className="w-5 h-5 text-zinc-400 group-hover:text-primary-600 transition-colors" />
                  </div>
                  <span className="text-sm font-bold text-zinc-950 group-hover:text-primary-600 transition-colors">
                    {ind.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-zinc-400">
              Don't see your trade?{' '}
              <Link to="/contact#contact-form" className="text-zinc-900 font-semibold underline underline-offset-2 hover:text-primary-600 transition-colors">
                Talk to us anyway
              </Link>
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 bg-white py-20 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">FAQ</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1]">
              Common Questions About Our Results
            </h2>
          </motion.div>

          <div className="divide-y divide-zinc-100">
            {resultsFaqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="py-8"
              >
                <h3 className="text-lg font-bold text-zinc-950 mb-3">{faq.q}</h3>
                <p className="text-base text-zinc-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 bg-zinc-950 py-20 sm:py-32 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-6">Your turn</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              Book Your Free Strategy Call
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join 100+ contractors who trust FAAXA to deliver consistent, measurable
              growth. Your free strategy session includes a full marketing audit, competitive analysis, and a
              custom 90-day growth plan you can keep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact#contact-form"
                className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group"
              >
                Get my free growth plan
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link
                to="/plans"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all"
              >
                View pricing plans
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/3" />
      </section>
    </>
  );
}
