import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import PaidAdsSeo from './seo/PaidAdsContent';
import AdsIllustration from '../../components/AdsIllustration';
import { Link } from 'react-router-dom';
import contractorsBg from '../../faaxa_contractors.svg';
import ServicePlans from './ServicePlans';
import { servicePricing } from '../../data/pricing';

const data: ServiceData = {
  slug: 'paid-ads',
  metaTitle: 'Google Ads Management & Paid Ads for Contractors',
  metaDescription: 'Google Ads for contractors, managed exclusively for the trades. Search Ads, Local Services Ads and Meta Ads with every dollar tracked to a booked job.',
  heroEyebrow: 'Google Ads and paid advertising',
  heroHeadline: 'Stop wasting ad spend. Track every dollar to a booked job.',
  heroSub: 'Most contractor ad campaigns bleed money on broad keywords, weak landing pages, and untracked conversions. FAAXA rebuilds your paid ads foundation so every dollar has a measurable return.',
  heroCtaText: 'Get a free ad account audit',
  heroAccentWord: 'dollar',
  heroBgImage: contractorsBg,
  heroBgOpacity: 15,
  heroRightContent: <AdsIllustration />,
  stats: [
    { value: '7× to 9×', label: 'Return on ad spend', sub: 'Range seen across roofing, HVAC, and plumbing clients' },
    { value: '$23–$41', label: 'Cost per lead', sub: 'Typical range after campaign optimization' },
    { value: '4', label: 'Ad platforms managed', sub: 'Google, Meta, Reddit, LinkedIn' },
  ],
  whyHeadline: 'Most paid ad programs run one channel poorly. We run all of them together.',
  whyBody: (
    <>
      <p>The contractor two cities over is not smarter than you. He found an agency that does not run the same campaign for roofers and dentists. Most generalist agencies take your budget, plug in broad keywords, and let the algorithm sort it out. The result: you pay $150 per click on terms that attract people who cannot afford you, in zip codes outside your service area, on a landing page built for a plumber in a different state.</p>
      <p>FAAXA manages Google, Meta, Reddit, and LinkedIn under one program with a unified attribution model. Google captures homeowners who are already searching. Meta builds demand before they start looking. LinkedIn reaches commercial buyers and property managers that search campaigns never touch. Every channel has a specific job. We deploy each one correctly and connect all spend back to booked jobs, not clicks.</p>
      <p>We close the attribution loop most agencies leave open. CRM integration, dynamic call tracking, and cross-platform conversion data train Google's and Meta's algorithms on real job revenue, not form fills. That data advantage compounds every month. By month three your cost per booked job is shrinking while your competitor's is holding flat or going up.</p>
      <p>Ads bring the enquiry in; what happens next decides whether it becomes a job. Pair paid search with <Link to="/services/lead-reactivation" className="text-blue-700 font-semibold hover:underline">lead reactivation for contractors</Link> so quotes that went cold keep working, and with <Link to="/services/ai-search" className="text-blue-700 font-semibold hover:underline">AI search visibility services</Link> for the homeowners who never see an ad because they asked an assistant instead.</p>
    </>
  ),
  benefits: [
    { title: 'Multi-channel, unified attribution', desc: 'One dashboard connects spend across Google, Meta, Reddit, and LinkedIn to actual booked jobs. No more guessing which channel is working.' },
    { title: 'Each platform, its right job', desc: 'Search captures active buyers. Social builds demand upstream. LinkedIn targets commercial decision-makers. Reddit reaches niche intent audiences. We deploy each correctly.' },
    { title: 'Full-funnel conversion tracking', desc: 'Dynamic call tracking, CRM integration, and cross-platform conversion data feed real revenue signals into every bidding algorithm across every channel.' },
    { title: 'Flat fee, you own everything', desc: 'We charge a flat management fee. You own all accounts and campaigns outright. We never take a percentage of spend or hold your data hostage.' },
  ],
  componentsHeadline: 'Every paid channel, run the right way.',
  components: [
    { title: 'Google Local Services Ads', desc: 'The highest-intent placement in search. LSAs show above all other results with a Google Guaranteed badge and charge per verified lead, not per click. We handle verification, bid caps, and lead dispute management to drive maximum volume at minimum cost.' },
    { title: 'Google Search Ads', desc: 'Exact and phrase match campaigns targeting buyers who are actively searching for your service right now. Dedicated landing pages, negative keyword lists that eliminate waste, and smart bidding trained on actual job revenue, not just conversions.' },
    { title: 'Meta Ads (Facebook & Instagram)', desc: 'Audience-first campaigns targeting homeowners by location, income, homeownership status, and behavioral signals. Meta creates demand before buyers start searching, and retargets your site visitors and CRM lists to close them after they do.' },
    { title: 'Reddit Ads', desc: 'Subreddit and interest targeting that puts your brand in front of highly specific audiences researching home improvement, new construction, and trade services. Lower CPCs, less competition, and surprisingly high intent in the right communities.' },
    { title: 'LinkedIn Ads', desc: 'B2B campaign targeting for contractors chasing commercial work. Reach property managers, facility directors, developers, and GCs by title, company size, and industry. LinkedIn is the only platform where you can reach commercial procurement decision-makers directly.' },
    { title: 'Cross-channel attribution and reporting', desc: 'Unified tracking across every platform with CRM integration, call recording, and dynamic number insertion. Every lead is matched to the exact campaign, channel, and ad that generated it. One report shows your real ROAS across the entire program.' },
  ],
  results: [
    {
      client: 'Roofing Contractor · Nashville, TN',
      headline: '8.7× ROAS on Google Ads and 47 LSA leads per month in one storm season',
      metrics: ['Google Ads ROAS: 8.7x', 'Meta retargeting recovered estimate no-shows', 'LSA lead volume: 47 verified leads/month', 'Cost per booked estimate: reduced from $94 to $31'],
    },
    {
      client: 'Commercial GC · Houston, TX',
      headline: '14 qualified commercial RFQs from LinkedIn in 90 days',
      metrics: ['LinkedIn cost per commercial lead: $118', 'Google Ads ROAS: 7.2x', 'Reddit drove meaningful top-of-funnel traffic', '14 qualified RFQs generated in 90 days'],
    },
  ],
  faqs: [
    { q: 'Do I need to advertise on every platform?', a: 'Not necessarily. The right channel mix depends on your trade, average job value, and whether you are targeting residential homeowners or commercial buyers. For most residential contractors, Google Search plus Meta is the starting point. LinkedIn makes sense when you are pursuing commercial contracts. Reddit works well for niche services with active research communities. We recommend the mix that fits your growth targets and budget.' },
    { q: 'What budget do I need to run paid ads effectively?', a: 'For Google Search Ads, $1,500 per month is the floor for collecting enough data to optimize. $3,000 and above is where volume becomes meaningful. Meta campaigns can produce results from $500 to $1,000 per month. LinkedIn has higher minimum CPCs so it becomes cost-efficient at $1,000 or more per month. We scope budgets based on your market, competitive density, and target job volume.' },
    { q: 'How do you track ROI across multiple ad platforms?', a: 'We install dynamic call tracking numbers that route to your business line, integrate with your CRM to capture form submissions across every channel, and push conversion values into each platform based on your average job size. Every platform sees real revenue signals, not just clicks. You receive a single unified report showing spend, leads, booked jobs, and estimated revenue per channel and per campaign.' },
    { q: 'How is FAAXA different from a typical ad agency?', a: 'Most agencies specialize in one platform, charge a percentage of your ad spend, and optimize for clicks or impressions. FAAXA manages every paid channel under one flat fee, owns none of your accounts, and optimizes for booked job revenue. Our incentive is to reduce your cost per job, not to increase your spend.' },
    { q: 'How long does it take for paid ads to produce results?', a: 'Google Ads and LSAs can generate inbound calls within the first week. Meta typically builds momentum over 30 to 45 days as the algorithm finds your best-converting audiences. LinkedIn and Reddit require 45 to 60 days to exit the learning phase. Full multi-channel efficiency usually peaks around month 3 when all bidding algorithms have enough conversion data to optimize properly.' },
  ],
  pricingSection: (
    <ServicePlans
      title="Pick the scope that fits your growth target."
      subtitle="Flat monthly fee. You own all accounts. No percentage-of-spend. Annual partnership backed by the 90-day results guarantee."
      tiers={servicePricing.paidAds.tiers}
    />
  ),
  ctaHeadline: 'Get a free audit of your current paid ad accounts.',
  ctaBody: 'One of our senior ad specialists, who has personally managed contractor accounts from $1,500 to $50,000 per month, will review every active campaign, identify wasted spend, and show you exactly what a rebuilt program would produce for your trade and market. Not a bot. Not a junior analyst. The person who would run your account.',
  ctaButtonText: 'Request my free ad audit',
  serviceSchema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Paid Advertising Management for Contractors',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description: 'Multi-channel paid advertising management for contractors: Google Ads, LSAs, Meta Ads, Reddit Ads, and LinkedIn Ads with unified attribution and full-funnel conversion tracking.',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: 'Paid Advertising Management',
  },
  seoExtension: <PaidAdsSeo />,
};

export default function PaidAdsPage() {
  return <ServiceTemplate data={data} />;
}
