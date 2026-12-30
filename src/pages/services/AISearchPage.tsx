import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Eye, Zap, Users } from 'lucide-react';
import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import localMobiles from '../../faaxa_local_mobiles.svg';
import seoMobileImg from '../../faaxa_seo copy.svg';
import AISearchSeo from './seo/AISearchContent';
import ServicePlans from './ServicePlans';
import { servicePricing } from '../../data/pricing';

const geoSteps = [
  {
    icon: Sparkles,
    step: 'Step 1',
    title: 'Build Content AI Wants to Quote',
    desc: 'AI engines pull from content that answers questions directly. We reformat your pages into the structured, authoritative formats that language models prefer to cite by name.',
  },
  {
    icon: Eye,
    step: 'Step 2',
    title: 'Earn the Credibility AI Looks For',
    desc: 'Being cited requires being trusted. We build the review volume, schema signals, and third-party mentions that AI systems use to verify a business before recommending it.',
  },
  {
    icon: Zap,
    step: 'Step 3',
    title: 'Open Your Site to AI Crawlers',
    desc: 'ChatGPT, Perplexity, and Gemini use their own bots to index the web. We ensure every page is fully accessible, structured, and readable by all major AI indexing pipelines.',
  },
  {
    icon: Users,
    step: 'Step 4',
    title: 'Get Mentioned Where AI Pays Attention',
    desc: 'AI citation correlates heavily with off-site mentions. We place your business in the industry directories, publications, and forums that AI models weight as high-authority sources.',
  },
];

function GeoStepsSection() {
  return (
    <section className="faaxa-section offer-steps">
      <div className="faaxa-shell offer-split">
        <header>
          <h2>Want to See How GEO Actually Works? Here's the Process.</h2>
          <p>
            Most contractors are invisible to AI search right now. We fix that with a four-step system built specifically for home service businesses.
          </p>
          <Link to="/contact#contact-form" className="offer-button">
            Get My AI Audit <ArrowRight size={19} />
          </Link>
        </header>
        <ol>
          {geoSteps.map(s => (
            <li key={s.step}>
              <s.icon size={26} aria-hidden="true" />
              <div>
                <p>{s.step}</p>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const data: ServiceData = {
  slug: 'ai-search',
  metaTitle: 'AI Search Visibility Services for Contractors (GEO)',
  metaDescription: 'Homeowners ask ChatGPT and Perplexity to recommend contractors. FAAXA positions your business to be cited first. Get named by AI search engines. Get called by customers.',
  heroEyebrow: 'AI Search Optimization · GEO',
  heroHeadline: 'Get named by AI. Get called by customers.',
  heroSub: 'ChatGPT, Gemini, and Perplexity are replacing page-1 results for millions of local searches. FAAXA\'s GEO system makes sure your contracting business is the one they recommend by name.',
  heroCtaText: 'Get a free GEO audit',
  heroDark: true,
  heroBgColor: '#e3e0e8',
  heroAccentWord: 'named',
  heroBgImage: localMobiles,
  heroBgOpacity: 100,
  heroNoOverlay: true,
  heroBgFixed: true,
  heroBgScale: 1.13,
  heroMediaInsetRight: '5%',
  heroBgMobileImage: seoMobileImg,
  stats: [
    { value: 'Fast', label: 'AI search adoption', sub: 'ChatGPT, Gemini, Perplexity growing rapidly in local search' },
    { value: 'Early', label: 'Stage of GEO adoption', sub: 'Most contractors are not yet optimized for AI search' },
    { value: 'Few', label: 'Contractors optimized for GEO', sub: 'GEO is still an open field. First movers win.' },
  ],
  whyHeadline: 'The search landscape changed. Most contractors don\'t know it yet.',
  whyBody: (
    <>
      <p>Generative Engine Optimization (GEO) is the practice of optimizing your business to be cited and recommended by AI-powered search tools. When a homeowner types "best electrician near me" into ChatGPT or asks Google's AI Overview which roofer to call, GEO determines whether your name comes up or a competitor's does.</p>
      <p>AI search works differently from traditional search. Where Google shows ten links, AI synthesizes an answer and names specific businesses. That recommendation carries enormous authority. Users trust it the same way they trust a referral from a friend. The businesses that get named receive calls directly, often without the user ever visiting a website. This is zero-click lead generation at scale.</p>
      <p>Contractors need GEO because busy homeowners increasingly want a direct answer, not a page of links to evaluate. If your competitor is named by AI and you are not, you have already lost that customer, and they will never know you existed. We help contractors in every major US market get positioned before the window closes.</p>
      <p>Being named by an assistant rests on the same signals as being found in search. It works alongside <Link to="/services/local-seo" className="text-blue-700 font-semibold hover:underline">local SEO for contractors</Link>, which owns the Map Pack, and <Link to="/services/reputation" className="text-blue-700 font-semibold hover:underline">reputation management for contractors</Link>, because models cite businesses with visible, recent reviews.</p>
    </>
  ),
  benefits: [
    { title: 'Get named in AI answers', desc: 'When a homeowner asks ChatGPT "who is the best roofer in Austin?" your business appears by name, not buried in a list of links.' },
    { title: 'Capture zero-click leads', desc: 'AI answers do not always send users to websites. Being named in the answer IS the conversion trigger. GEO captures this new lead pattern.' },
    { title: 'Future-proof your visibility', desc: 'AI search is growing fast and adoption is accelerating. Early movers will own positions competitors cannot displace for years.' },
    { title: 'Compound with local SEO', desc: 'GEO and local SEO reinforce each other. Authority signals built for AI citation also improve Google Maps and organic rankings.' },
  ],
  componentsHeadline: 'Four pillars of generative engine optimization.',
  components: [
    { title: 'Answer-first content architecture', desc: 'We restructure your website content using the headings, formats, and entity relationships that large language models preferentially cite. AI pulls from well-organized, authoritative, answer-first content.' },
    { title: 'Trust signal development', desc: 'AI models evaluate credibility through review volume, third-party mentions, consistent business information, and content depth. We systematically build every trust signal AI systems respond to.' },
    { title: 'Technical AI crawler optimization', desc: 'Beyond Google, AI systems use their own indexing pipelines. We ensure full accessibility to GPTBot, Google-Extended, PerplexityBot, and ClaudeBot with structured data and appropriate schema markup.' },
    { title: 'Third-party authority expansion', desc: 'AI citation correlates with mentions in authoritative sources. We place your business in the publications, directories, and industry resources that AI models weight most heavily.' },
    { title: 'Entity relationship building', desc: 'AI understands businesses through entity relationships: your trade, service area, certifications, and specializations. We make these explicit through structured data and consistent content signals.' },
    { title: 'AI citation monitoring', desc: 'We track how often and where your business gets cited across ChatGPT, Gemini, Perplexity, and AI Overviews. Data drives every optimization decision.' },
  ],
  results: [
    {
      client: 'Roofing Contractor · Austin, TX',
      headline: 'Named in AI answers for 9 target queries within 90 days',
      metrics: ['ChatGPT citations: 0 to 9 for top roofing queries tracked', 'Perplexity recommendations: 4 of 6 monitored queries', 'Inbound call volume increased following GEO launch'],
    },
    {
      client: 'HVAC Company · Denver, CO',
      headline: 'Google AI Overview appearances for 14 HVAC queries',
      metrics: ['AI Overview impressions: 0 to 3,200/month', 'Schema and entity signals fully implemented', 'Combined AI and organic lead increase: +178%'],
    },
  ],
  faqs: [
    { q: 'Do I need GEO if I already have strong local SEO?', a: 'Yes. Strong traditional SEO improves your GEO starting position but the two disciplines diverge quickly. AI systems pull from content that answers questions directly, uses clear entity relationships, and has strong third-party corroboration. Many businesses with top Google rankings are completely absent from AI answers. Both are needed.' },
    { q: 'What makes a business get cited by AI instead of a competitor?', a: 'AI models weight several factors: content that directly answers questions in plain language, consistent and detailed business information across the web, high volume of positive reviews, mentions in authoritative third-party sources, and structured data that makes entity relationships explicit. FAAXA builds all of these systematically.' },
    { q: 'How long does it take to appear in AI search results?', a: 'Initial AI citation appearances typically emerge within 60 to 90 days of implementing GEO changes, starting with AI Overviews in Google Search. ChatGPT and Perplexity citations compound over 3 to 6 months as content is re-indexed and authority builds. We track progress weekly across all major AI platforms.' },
    { q: 'Which AI platforms does FAAXA optimize for?', a: 'We optimize for all major AI search platforms including Google AI Overviews, ChatGPT (including the local search features), Google Gemini, Perplexity, Microsoft Copilot, and Claude. Each has different weighting criteria, and we tailor content signals for each.' },
    { q: 'Can I measure ROI from AI search optimization?', a: 'Yes. We track AI citation frequency across platforms, AI-attributed traffic in Google Search Console, and inbound call volume attributed to AI search channels through call tracking. We report on all of these monthly alongside traditional SEO metrics.' },
  ],
  ctaHeadline: 'Find out if your competitors are already being cited by AI.',
  ctaBody: 'We run a free AI visibility audit showing how your business and your top competitors currently appear across ChatGPT, Gemini, and Google AI Overviews for your key service queries.',
  ctaButtonText: 'Get my free AI visibility audit',
  serviceSchema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Search Optimization (GEO) for Contractors',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description: 'Generative Engine Optimization services for contractors. Get cited by ChatGPT, Gemini, and Perplexity when homeowners search for local trade services.',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: 'Generative Engine Optimization',
  },
  timelineSection: <GeoStepsSection />,
  pricingSection: (
    <ServicePlans
      title="GEO plans built for first movers."
      subtitle="Flat monthly fee. Annual partnership. Start with Starter and scale as AI search grows. 90-day results guarantee."
      tiers={servicePricing.aiSearch.tiers}
    />
  ),
  seoExtension: <AISearchSeo />,
};

export default function AISearchPage() {
  return <ServiceTemplate data={data} />;
}
