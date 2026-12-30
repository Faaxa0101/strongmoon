import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import WebDesignSeo from './seo/WebDesignContent';
import contractorsHero from '../../faaxa_contractors.svg';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { servicePricing } from '../../data/pricing';

function WebDesignPricing() {
  const check = (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="8" fill="#2563EB" fillOpacity="0.12" />
      <path d="M4.5 8l2.5 2.5 4.5-4.5" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const icons = [
    <svg key="l" className="w-5 h-5 text-blue-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 2l1.5 4.5H16l-3.5 2.5 1.5 4.5L10 11l-4 2.5 1.5-4.5L4 6.5h4.5z" strokeLinejoin="round"/></svg>,
    <svg key="s" className="w-5 h-5 text-blue-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="16" height="12" rx="1.5"/><path d="M8 19h4M10 15v4" strokeLinecap="round"/></svg>,
    <svg key="a" className="w-5 h-5 text-blue-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="16" height="12" rx="1.5"/><path d="M6 7h8M6 10h5M8 19h4M10 15v4" strokeLinecap="round"/></svg>,
    <svg key="c" className="w-5 h-5 text-blue-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="16" height="12" rx="1.5"/><path d="M6 7h8M6 10h8M6 13h5M8 19h4M10 15v4" strokeLinecap="round"/></svg>,
  ];

  const tiers = servicePricing.webDesign.tiers;

  return (
    <section className="relative z-10 bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1]">One-time project price. You own it forever.</h2>
          <p className="text-zinc-500 mt-3 text-base max-w-xl">No monthly retainers. No setup fees. The project price is all-in. You own 100% of everything we build.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {tiers.map((tier, i) => {
            const featured = !!tier.badge;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-2xl p-7 flex flex-col ${featured ? 'bg-zinc-950 text-white shadow-2xl' : 'bg-white border border-zinc-200'}`}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 bg-primary-500 text-zinc-900 text-[10px] font-black uppercase tracking-[0.15em] px-3.5 py-1.5 rounded-full shadow-lg">
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor"><path d="M6 1l1.2 3.6H11L8.4 6.8l.9 3.6L6 8.6l-3.3 1.8.9-3.6L1 4.6h3.8z"/></svg>
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className={`text-xl font-bold tracking-tight ${featured ? 'text-white' : 'text-zinc-950'}`}>{tier.name}</h3>
                    <p className={`text-sm mt-1.5 leading-snug ${featured ? 'text-zinc-400' : 'text-zinc-500'}`}>{tier.bestFor}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ml-4 ${featured ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
                    {icons[i]}
                  </div>
                </div>

                <div className="mb-6">
                  <span className={`text-3xl font-black tracking-tight ${featured ? 'text-white' : 'text-zinc-950'}`}>{tier.priceLabel}</span>
                  <p className={`text-xs mt-1 ${featured ? 'text-zinc-500' : 'text-zinc-400'}`}>All-in project price, no hidden fees</p>
                </div>

                {i > 0 && (
                  <p className={`text-xs font-semibold mb-4 flex items-center gap-1.5 ${featured ? 'text-blue-400' : 'text-blue-600'}`}>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5"/><path d="M5 7l2 2 2-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    Everything in {tiers[i - 1].name}, plus:
                  </p>
                )}
                {i === 0 && (
                  <p className={`text-[10px] font-bold uppercase tracking-wider mb-4 ${featured ? 'text-zinc-500' : 'text-zinc-400'}`}>Package Details</p>
                )}

                <ul className="space-y-2.5 flex-1 mb-7">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2">
                      {check}
                      <span className={`text-sm ${featured ? 'text-zinc-300' : 'text-zinc-700'}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact#contact-form"
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                    featured
                      ? 'bg-primary-500 text-zinc-900 hover:bg-primary-400'
                      : 'bg-zinc-950 text-white hover:bg-zinc-800'
                  }`}
                >
                  {tier.price === null ? 'Get a custom quote' : 'Get started'}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const data: ServiceData = {
  slug: 'web-design',
  metaTitle: 'Contractor Website Design That Converts',
  metaDescription: 'Mobile-first, SEO-optimized contractor websites built to convert visitors into phone calls. Proven conversion architecture. Core Web Vitals ready. Scoped to your market and quoted per project.',
  heroEyebrow: 'Contractor website design',
  heroHeadline: 'A contractor website built to convert, not just look good.',
  heroAccentWord: 'convert',
  heroSub: 'A beautiful site that does not generate calls is an expensive brochure. FAAXA designs contractor websites with one goal: turning visitors into booked jobs.',
  heroCtaText: 'Get a free website audit',
  heroBgImage: contractorsHero,
  heroBgOpacity: 70,
  stats: [
    { value: '2% → 12%', label: 'Conversion rate, before/after', sub: 'Example: plumbing site rebuild, Seattle' },
    { value: 'Sub 2s', label: 'Mobile load time', sub: 'Core Web Vitals optimized' },
    { value: '3 weeks', label: 'Avg time to launch', sub: 'From kickoff to live site' },
  ],
  whyHeadline: 'Why most contractor websites do not generate leads.',
  whyBody: (
    <>
      <p>If your site converts at 3% instead of 9%, two-thirds of every person who found you left without calling. That is not a design problem. That is your money walking out the door. Every month that continues, you are funding leads for your competitors who have a faster site, a clearer call path, and a phone number that is visible on mobile without pinching the screen.</p>
      <p>Most contractor sites are built by designers who care about how things look, not whether the phone rings. Conversion design is a different discipline. It is about information hierarchy: what a visitor needs to see first, second, and third before they decide to call. It is about trust: what proof you present, in what order, to overcome the hesitation of letting a stranger into their home. It is about friction: how many taps it takes to get from "I need a roofer" to someone answering.</p>
      <p>FAAXA builds every site around those principles. Visual quality is high. Every layout decision is justified by its effect on conversion rate. A plumbing site rebuild in Seattle moved from 2.1% to 11.8% conversion. A remodeling site in Atlanta tripled weekly quote requests. The sites also rank, because SEO architecture is built in from day one, not added as an afterthought two years later.</p>
    </>
  ),
  benefits: [
    { title: 'Mobile-first design', desc: 'Most contractor searches happen on mobile. We design on mobile first: large tap targets, click-to-call visible immediately, no pinching or zooming.' },
    { title: 'Sub-2-second load times', desc: 'Page speed is a ranking and conversion factor. We target sub-2-second mobile loads through image optimization, CDN delivery, and clean code.' },
    { title: 'Built-in local SEO', desc: 'Schema markup, optimized metadata, internal link architecture, and city landing pages built in from day one so the site ranks from launch.' },
    { title: 'CMS you can update yourself', desc: 'Add job photos, update pricing, post seasonal offers, and add service pages without waiting on a developer or paying for changes.' },
  ],
  componentsHeadline: 'Everything a high-converting contractor site needs.',
  components: [
    { title: 'Conversion-engineered layout', desc: 'Phone number in header, hero, and footer on every page. Sticky call bar on mobile. Short forms with minimal fields. Trust signals at every decision point.' },
    { title: 'Before and after galleries', desc: 'Visual proof is the single most powerful trust builder for contractors. We build gallery systems that showcase work in before/after format with structured data for Google Search.' },
    { title: 'Speed and performance optimization', desc: 'Image compression, lazy loading, CDN delivery, and elimination of render-blocking resources. Every 100ms faster increases conversion rate measurably.' },
    { title: 'Local SEO architecture', desc: 'Dedicated service pages, city and neighborhood landing pages, schema markup, and clean internal linking built to rank for "[service] + [location]" queries.' },
    { title: 'Trust and social proof integration', desc: 'Google review widgets, license and insurance badges, years in business callouts, and certification logos placed at every point where visitors hesitate.' },
    { title: 'Analytics and call tracking', desc: 'Google Analytics 4, Google Search Console, and dynamic call tracking installed and configured so you know exactly which pages and channels generate calls.' },
  ],
  results: [
    {
      client: 'Plumbing Company · Seattle, WA',
      headline: 'Conversion rate went from 2.1% to 11.8% after rebuild',
      metrics: ['Monthly contact form submissions: 4 to 31', 'Inbound calls from organic: +204%', 'Google page speed score: 34 to 91 (mobile)'],
    },
    {
      client: 'Remodeling Contractor · Atlanta, GA',
      headline: 'New site ranked for 47 new keywords within 90 days',
      metrics: ['Organic sessions in month 3: +312%', 'Average session duration: 1:12 to 3:47', 'Quote request form submissions: 3x previous site'],
    },
  ],
  faqs: [
    { q: 'Should I rebuild my site or just optimize the existing one?', a: 'It depends on your starting point. If your current site is on a modern platform, loads reasonably, and has a defensible structure, we can often optimize it in 4 to 6 weeks for a fraction of a rebuild cost. If it is slow, outdated, or fundamentally structured wrong for conversion and SEO, a rebuild produces better results faster. We audit your current site and give you an honest recommendation.' },
    { q: 'What does a contractor website from FAAXA cost?', a: 'FAAXA contractor sites come in four packages: Launch (up to 6 fully SEO-optimized pages designed to rank and convert from day one), Starter (8 pages with deeper local SEO architecture), Authority (city landing pages, gallery systems, full trust signal integration), and Custom (multi-location, multi-trade builds). All packages are all-in project prices with no hidden fees. Contact us for pricing.' },
    { q: 'How long does a website build take?', a: 'A standard contractor site takes 3 to 5 weeks from kickoff to launch. Week 1 is discovery and content collection, week 2 is design review, weeks 3 to 4 are build and revision, and week 5 is testing and launch. Complex builds with many pages or integrations take 6 to 8 weeks. Timeline depends significantly on how quickly you can review and provide feedback.' },
    { q: 'What platform do you build on?', a: 'Most FAAXA sites are built on Webflow, which delivers clean code, fast performance, and an editing experience that does not require a developer. For clients who need WordPress due to existing SEO history or specific plugin requirements, we build on WordPress with a Gutenberg-based theme. We avoid page builders like Elementor, which add bloat and reduce performance.' },
    { q: 'Will my new site rank on Google?', a: 'Yes. Every site we build includes full on-page SEO: optimized title tags and meta descriptions, schema markup for LocalBusiness and Service entities, clean heading hierarchy, image alt text, fast load times, and an internal link architecture designed to distribute page authority effectively. We also build city and service landing pages if your market requires them.' },
  ],
  ctaHeadline: 'Get a free conversion audit of your current website.',
  ctaBody: 'Most audits reveal at least one issue costing 20 to 40% of inbound leads. The longer it sits unfixed, the more jobs go to a competitor with a faster site and a clearer call path. We will review your speed, mobile experience, conversion path, and SEO readiness, and hand you a prioritized fix list with no obligation.',
  ctaButtonText: 'Get my free website audit',
  serviceSchema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Contractor Website Design',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description: 'Contractor website design and development built for conversion, SEO, and speed. Mobile-first sites designed to turn visitors into booked jobs.',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: 'Web Design and Development',
  },
  pricingSection: <WebDesignPricing />,
  seoExtension: <WebDesignSeo />,
};

export default function WebDesignPage() {
  return <ServiceTemplate data={data} />;
}
