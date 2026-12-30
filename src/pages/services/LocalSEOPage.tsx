import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import localSeoVideo from '../../faaxa_local_seo.webm';
import contractorsMobileImg from '../../faaxa_contractors copy.svg';
import LocalSeoSeo from './seo/LocalSeoContent';
import { servicePricing } from '../../data/pricing';
import PricingSheet from '../../components/PricingSheet';

function LocalSeoPricing() {
  return <PricingSheet tiers={servicePricing.localSeo.tiers} />;
}

const data: ServiceData = {
  slug: 'local-seo',
  metaTitle: 'Local SEO for Contractors',
  metaDescription: 'Rank in the Google Map Pack for every city you serve. FAAXA drives inbound calls from homeowners actively searching for your trade. 90-day results guarantee.',
  heroEyebrow: 'Local SEO for contractors',
  heroHeadline: 'Own every local search in your service area.',
  heroSub: 'When a homeowner in your city searches for your trade, FAAXA makes sure they find you first. In Google Maps, in organic results, and in AI-generated answers.',
  heroCtaText: 'Get a free local SEO audit',
  heroAccentWord: 'Own',
  heroDark: true,
  heroBgColor: '#e3e0e8',
  heroBgVideo: localSeoVideo,
  heroBgMobileImage: contractorsMobileImg,
  heroBgOpacity: 100,
  // Keep the tablet inside the hero box. The earlier heroVideoOverflow setting
  // lifted the video 130% tall with overflow visible, so the tablet bled over
  // the next section on wide viewports.
  heroBgScale: 1,
  heroNoOverlay: true,
  heroVideoOverflow: false,
  stats: [
    { value: '+287%', label: 'Organic inbound calls', sub: 'HVAC contractor, Dallas, 4 months in' },
    { value: 'Top 3', label: 'Map Pack position', sub: 'For primary keywords in your market' },
    { value: 'High', label: 'Client retention rate', sub: 'Contractors stay because results compound' },
  ],
  whyHeadline: 'The contractor two streets over is ranking for your city. Here is what that is costing you every week.',
  whyBody: (
    <>
      <p>Right now, someone in your market is searching "roofer near me" or "HVAC company Dallas." That person is calling in the next ten minutes. If you are not in the top three Google Map Pack positions, they are not finding you. They are calling the competitor who is there. Every week that continues, you are paying for those leads to go somewhere else.</p>
      <p>The Map Pack sits above every organic result on the page. It is the first thing homeowners see and it captures the majority of clicks. If your business is not in those three slots for your primary keywords, you are invisible to most buyers who are actively ready to hire. FAAXA's system is built to put you there and keep you there through algorithm changes, not just spike you for 30 days.</p>
      <p>What separates FAAXA from any generalist SEO agency is that we only work with contractors. We know which citations move the needle for plumbers versus roofers. We know what the Map Pack algorithm weights differently in Houston versus Chicago. We apply a playbook built from real contractor campaigns, not a generic framework with your trade name swapped in.</p>
    </>
  ),
  benefits: [
    { title: 'Google Map Pack dominance', desc: 'The Map Pack sits above all organic results and captures the majority of clicks on local searches. Appearing in the top 3 is the single most impactful visibility position for any contractor.' },
    { title: 'Geo-targeted coverage', desc: 'Expand authority across every city, neighborhood, and zip code you serve, not just your registered business address.' },
    { title: 'High-intent traffic only', desc: 'Local searchers have purchase intent. Someone searching "emergency plumber near me" is calling in the next five minutes.' },
    { title: 'Sustainable competitive gap', desc: 'Deep local optimization builds a moat competitors cannot close quickly. Early movers compound advantage for years.' },
  ],
  componentsHeadline: 'Six components. One integrated local SEO system.',
  components: [
    { title: 'Google Business Profile optimization', desc: 'Complete GBP buildout covering services, photos, Q&A, attributes, and weekly post cadence. The single highest-impact local SEO action for any contractor.' },
    { title: 'Local citation building and cleanup', desc: 'Build consistent NAP citations across 80+ directories. Clean up conflicting existing citations that confuse Google\'s local ranking algorithm.' },
    { title: 'Localized content creation', desc: 'City and neighborhood landing pages that rank for "[service] + [location]" queries across your full service area, not just your business address city.' },
    { title: 'On-page and technical optimization', desc: 'Schema markup, local keyword integration, internal link architecture, site speed, and Core Web Vitals improvements that directly affect local ranking.' },
    { title: 'Local link building', desc: 'High-quality local backlinks from chambers of commerce, industry associations, local news, and community sites that build geographic authority signals.' },
    { title: 'Review strategy and management', desc: 'Systematic review generation across Google, Yelp, and trade-specific platforms. Review velocity and recency are direct local ranking factors.' },
  ],
  results: [
    {
      client: 'HVAC Contractor · Dallas, TX',
      headline: 'Map Pack top 3 for 22 target keywords in 4 months',
      metrics: ['Organic inbound calls: +287%', 'Google Maps views: +412%', 'Cost per inbound lead: $0 (organic)'],
    },
    {
      client: 'Plumbing Company · Chicago, IL',
      headline: 'Organic lead volume more than tripled in the first year',
      metrics: ['Map Pack rankings: 8 to 31 top-3 keywords', 'Citation consistency score: 61% to 98%', 'Google review count: 14 to 203 in 9 months'],
    },
  ],
  faqs: [
    { q: 'How long does local SEO take to show results?', a: 'Google Business Profile optimizations often show Map Pack movement within 30 to 60 days. Citation building and on-page work compound over 3 to 6 months. Full organic authority builds over 6 to 12 months. We run paid ads in parallel so you see immediate results while the organic asset builds.' },
    { q: 'What is the Google Map Pack and why does it matter for contractors?', a: 'The Map Pack is the block of three local business listings Google shows above organic results for local searches. It captures the majority of clicks on local search results pages. For contractors, being in the top three Map Pack results is the single most impactful visibility position available, delivering high-intent leads at zero cost per click.' },
    { q: 'Is local SEO different from regular SEO?', a: 'Yes, significantly. Local SEO focuses on Google Business Profile optimization, local citations, review volume and velocity, proximity signals, and localized content. These factors determine Map Pack ranking. Traditional SEO focuses on domain authority and content depth, which affect organic results but not Map Pack placement. Contractors need both, but local SEO produces results faster.' },
    { q: 'Which cities does FAAXA provide local SEO for?', a: 'We serve contractors in all 50 US states and every major metro area including New York, Los Angeles, Chicago, Houston, Phoenix, Philadelphia, San Antonio, San Diego, Dallas, Austin, Jacksonville, Fort Worth, Columbus, Charlotte, Indianapolis, San Francisco, Seattle, Denver, Nashville, and hundreds of mid-size markets.' },
    { q: 'How does FAAXA track local SEO results?', a: 'Every client gets a live dashboard showing keyword ranking positions, Map Pack rankings across all target zip codes, call volume by channel, and organic traffic trends. You see the data in real time, not once a month in a PDF report.' },
  ],
  pricingSection: <LocalSeoPricing />,
  ctaHeadline: 'Claim your free local SEO audit.',
  ctaBody: 'An HVAC contractor in Dallas went from invisible to the top 3 Map Pack in under four months. We showed him exactly what was broken and fixed it in the right order. We will do the same for you: audit your Map Pack position, GBP completeness, citation consistency, and review standing, then hand you a prioritized fix list with no obligation.',
  ctaButtonText: 'Request my free audit',
  serviceSchema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Local SEO for Contractors',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description: 'Local SEO services for contractors and home service businesses across the United States, including Google Business Profile optimization, citation building, and localized content creation.',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: 'Local Search Engine Optimization',
  },
  seoExtension: <LocalSeoSeo />,
};

export default function LocalSEOPage() {
  return <ServiceTemplate data={data} />;
}
