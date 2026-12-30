import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import ReputationSeo from './seo/ReputationContent';
import ReviewsIllustration from '../../components/ReviewsIllustration';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { servicePricing } from '../../data/pricing';

function ReputationPricing() {
  const check = (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="8" fill="#2563EB" fillOpacity="0.12" />
      <path d="M4.5 8l2.5 2.5 4.5-4.5" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const icons = [
    <svg key="e" className="w-5 h-5 text-blue-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 2l2.4 4.8L18 8l-4 3.9.9 5.5L10 15l-4.9 2.4.9-5.5L2 8l5.6-.8z" strokeLinejoin="round"/></svg>,
    <svg key="g" className="w-5 h-5 text-blue-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 2l2.4 4.8L18 8l-4 3.9.9 5.5L10 15l-4.9 2.4.9-5.5L2 8l5.6-.8z" strokeLinejoin="round"/><circle cx="10" cy="10" r="3"/></svg>,
    <svg key="d" className="w-5 h-5 text-blue-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 10l7-7 7 7M5 8v8h10V8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  ];

  const tiers = servicePricing.reputation.tiers;

  return (
    <section className="relative z-10 bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1]">Build your review advantage automatically.</h2>
          <p className="text-zinc-500 mt-3 text-base max-w-xl">Flat monthly fee. Annual partnership. 90-day results guarantee.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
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
                  {tier.setupFee && (
                    <p className={`text-xs mt-1 ${featured ? 'text-zinc-500' : 'text-zinc-400'}`}>+ ${tier.setupFee} one-time setup</p>
                  )}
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
                  Get started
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
  slug: 'reputation',
  metaTitle: 'Reputation Management for Contractors',
  metaDescription: 'Turn every finished job into a 5-star review. FAAXA automates review generation across Google, Yelp, and Houzz for contractors. More stars means more calls.',
  heroEyebrow: 'Reputation management for contractors',
  heroHeadline: 'Turn every finished job into a 5-star review.',
  heroSub: 'You do great work. Your customers know it. But they are not posting reviews unless you ask at the right moment, on the right platform, in the right way. FAAXA automates the entire process.',
  heroCtaText: 'Start building reviews',
  heroBgColor: '#0d2218',
  heroAccentWord: '5-star',
  heroNoOverlay: true,
  heroRightContent: <ReviewsIllustration />,
  stats: [
    { value: '3× to 5×', label: 'More reviews per month', sub: 'Compared to before automated requests' },
    { value: '~24%', label: 'Review request conversion', sub: 'SMS requests sent within 2 hrs of job close' },
    { value: '4.8+', label: 'Average star rating', sub: 'Maintained across Google profiles we manage' },
  ],
  whyHeadline: 'You have 12 reviews. Your top competitor has 200. You are losing before anyone picks up the phone.',
  whyBody: (
    <>
      <p>Before a homeowner calls any contractor, they check reviews. You are letting a stranger into their home to work on their most valuable asset. They are not guessing. They are checking every contractor on the shortlist, comparing ratings side by side, and calling the one who looks most credible. If your competitor has more reviews and a higher rating, they are winning that call before you even know the lead existed.</p>
      <p>The problem is that great work does not automatically produce reviews. Satisfied customers move on. Unhappy customers are motivated to write. Without a system that asks every customer at the right moment, your profile chronically underrepresents the quality of your work, and you lose jobs to contractors who do less but ask more.</p>
      <p>FAAXA automates the ask within two hours of job completion, when satisfaction is at its peak and the experience is still fresh. One client went from 8 Google reviews to 203 in eight months, their rating moved from 4.2 to 4.9, and their Map Pack ranking jumped from position 11 to position 2. Reviews are also a direct Google ranking signal. More recent reviews at higher velocity means better Map Pack placement, which means more inbound calls at zero cost per click.</p>
      <p>Reviews are only one part of how a homeowner decides. They carry most weight when they sit on a profile that already ranks, which is the job of <Link to="/services/local-seo" className="text-blue-700 font-semibold hover:underline">local SEO for contractors</Link>, and they are increasingly what AI assistants read before naming a business, covered under <Link to="/services/ai-search" className="text-blue-700 font-semibold hover:underline">AI search visibility for contractors</Link>.</p>
    </>
  ),
  benefits: [
    { title: 'Reviews are a direct ranking signal', desc: 'Google uses review count, recency, velocity, and rating as ranking factors for Map Pack placement. More reviews at higher volume directly improve local search position.' },
    { title: 'Reviews replace word-of-mouth at scale', desc: 'For every person who asks a neighbor for a contractor recommendation, ten check Google reviews. Your online profile is now your primary referral channel.' },
    { title: 'Recency matters as much as volume', desc: 'A business with 200 old reviews loses to a competitor with 40 recent ones. Sustained review velocity is what Google and consumers both respond to.' },
    { title: 'Handled negative reviews build trust', desc: 'A professional response to a negative review signals competence to every future reader. Well-handled negatives can increase conversion rates.' },
  ],
  componentsHeadline: 'An automated reputation system that runs without you.',
  components: [
    { title: 'Automated post-job review requests', desc: 'SMS and email review requests triggered automatically when a job closes in your CRM or invoicing system. Sent within 2 hours of completion while satisfaction is highest.' },
    { title: 'Multi-platform distribution', desc: 'Review requests routed intelligently across Google, Yelp, Houzz, Angi, and trade-specific platforms based on where new reviews have the highest impact for your specific situation.' },
    { title: 'Real-time review monitoring', desc: '24/7 monitoring across all platforms with instant alerts for new reviews. You know the moment a review posts, positive or negative, so you can respond quickly.' },
    { title: 'Negative review response management', desc: 'Every negative review gets a professional, empathetic response drafted within 24 hours. We handle the strategy: acknowledging the issue, offering resolution, and demonstrating professionalism to future readers.' },
    { title: 'Review performance reporting', desc: 'Monthly reporting on review velocity, average rating trends, platform distribution, and sentiment analysis compared to your top local competitors.' },
    { title: 'AI review pattern analysis', desc: 'We analyze patterns in your reviews to identify recurring compliments worth amplifying in marketing and recurring complaints worth addressing operationally.' },
  ],
  results: [
    {
      client: 'HVAC Contractor · Houston, TX',
      headline: '8 reviews to 203 Google reviews in 8 months',
      metrics: ['Review request conversion rate: 24%', 'Average star rating: 4.2 to 4.9', 'Map Pack ranking improvement: position 11 to position 2'],
    },
    {
      client: 'Electrical Contractor · Tampa, FL',
      headline: 'Review volume tripled competitor\'s in 6 months',
      metrics: ['Google reviews generated: 147 in 6 months', 'Yelp reviews generated: 38 in 6 months', 'Organic calls from reputation improvement: +89%'],
    },
  ],
  faqs: [
    { q: 'How many reviews does a contractor need to compete in local search?', a: 'In most markets, 50 or more reviews gets you into Map Pack consideration. 100 or more puts you in a strong competitive position. 200 or more with a 4.8 or higher average makes you the dominant player in most local markets. The exact threshold varies by trade and city. We assess your specific competitive landscape and set a realistic target.' },
    { q: 'Which platforms matter most for contractor reviews?', a: 'Google is by far the most important. It affects Map Pack ranking directly and is where most homeowners check first. Yelp matters significantly for trades like plumbing and electrical in certain regions. Houzz and Angi matter for remodelers and high-ticket trades. We distribute review requests based on where the marginal review has the most impact for your situation.' },
    { q: 'How should I handle a bad review?', a: 'Never ignore it, never argue publicly, and never respond in anger. The goal of your response is not to change the mind of the person who wrote it. It is to demonstrate to future readers that you are professional, accountable, and willing to make things right. FAAXA drafts all negative review responses within 24 hours and manages the entire process on your behalf.' },
    { q: 'Is it against Google\'s policies to ask customers for reviews?', a: 'Asking customers for honest reviews is completely within Google\'s guidelines. What violates policy is offering incentives for reviews, posting fake reviews, or directing only happy customers while suppressing unhappy ones. FAAXA\'s system sends requests to all recent customers automatically. No cherry-picking, no gating. This is fully compliant and produces authentic review profiles that hold up long-term.' },
    { q: 'What CRM systems do you integrate with for review automation?', a: 'We integrate with ServiceTitan, Jobber, HouseCall Pro, FieldEdge, Salesforce, HubSpot, and most other major contractor CRM and invoicing platforms. If you use a custom or less common platform, we assess integration feasibility in the onboarding call. In most cases, a simple Zapier integration handles the job trigger even if a native integration is not available.' },
  ],
  ctaHeadline: 'Start turning finished jobs into 5-star reviews.',
  ctaBody: 'We set up your automated review generation system in under two weeks. Most clients see their first batch of new reviews within 30 days of launch.',
  ctaButtonText: 'Book a free reputation audit',
  serviceSchema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Review Generation and Reputation Management for Contractors',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description: 'Automated review generation and reputation management for contractors. Turn completed jobs into 5-star Google reviews with systematic SMS and email requests.',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: 'Online Reputation Management',
  },
  pricingSection: <ReputationPricing />,
  seoExtension: <ReputationSeo />,
};

export default function ReputationPage() {
  return <ServiceTemplate data={data} />;
}
