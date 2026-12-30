import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import ReputationSeo from './seo/ReputationContent';
import ReviewsIllustration from '../../components/ReviewsIllustration';
import { Link } from 'react-router-dom';
import ServicePlans from './ServicePlans';
import { servicePricing } from '../../data/pricing';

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
  pricingSection: (
    <ServicePlans
      title="Build your review advantage automatically."
      subtitle="Flat monthly fee. Annual partnership. 90-day results guarantee."
      tiers={servicePricing.reputation.tiers}
    />
  ),
  seoExtension: <ReputationSeo />,
};

export default function ReputationPage() {
  return <ServiceTemplate data={data} />;
}
