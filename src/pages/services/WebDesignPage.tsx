import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import WebDesignSeo from './seo/WebDesignContent';
import contractorsHero from '../../faaxa_contractors.svg';
import ServicePlans from './ServicePlans';
import { servicePricing } from '../../data/pricing';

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
  pricingSection: (
    <ServicePlans
      title="One-time project price. You own it forever."
      subtitle="No monthly retainers. No setup fees. The project price is all-in. You own 100% of everything we build."
      tiers={servicePricing.webDesign.tiers}
      project
    />
  ),
  seoExtension: <WebDesignSeo />,
};

export default function WebDesignPage() {
  return <ServiceTemplate data={data} />;
}
