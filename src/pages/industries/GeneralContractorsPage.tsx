import React from 'react';
import GeneralContractorsTemplate from './GeneralContractorsTemplate';
import type { IndustryData } from './IndustryTemplate';
import contractorsVideo from '../../faaxa_contractors.webm';

const data: IndustryData = {
  slug: 'general-contractors',
  trade: 'General Contractors',
  tradePlural: 'general contractors',
  metaTitle: 'Digital Marketing for General Contractors',
  metaDescription: 'Win more commercial bids. Generate inbound RFQs. FAAXA builds marketing systems for general contractors ready to scale beyond referrals and word of mouth.',
  heroEyebrow: 'General contractor digital marketing',
  heroHeadline: <>Win <span className="text-blue-700">bigger</span> contracts. Build a pipeline that doesn't depend on who you know.</>,
  heroSub: `FAAXA builds the digital marketing system that positions general contractors for larger commercial projects, stronger subcontractor credibility, and a steady flow of inbound RFQ opportunities, so your next project isn't always one phone call away from uncertainty.`,
  problemHeadline: "Most GC pipelines are one relationship away from drying up.",
  problemBody: `General contractors often grow through relationships and referrals, which works until it doesn't. When a key client goes quiet or a major project closes out, there's no digital safety net catching new opportunities. FAAXA builds that safety net: a system that generates inbound RFQ interest, positions you credibly in commercial project searches, and keeps you visible to the owners, developers, and property managers who award the projects worth having.`,
  outcomes: [
    {
      title: 'Commercial bid positioning',
      desc: 'Be found by developers and property owners searching for qualified GCs before they issue RFQs, before your competitors even know the project exists.',
    },
    {
      title: 'Subcontractor & owner credibility',
      desc: 'A professional digital presence that signals bonding capacity, compliance history, and project scale to both subs and project owners.',
    },
    {
      title: 'Consistent project pipeline',
      desc: 'Reduce dependence on any single referral source with a diversified inbound lead system that fills gaps between major contracts.',
    },
    {
      title: 'New vertical or market entry',
      desc: 'Expand into healthcare, education, industrial, or new geographic markets with targeted campaigns that establish your brand fast.',
    },
  ],
  services: [
    {
      title: 'GC Commercial SEO',
      desc: 'FAAXA ranks your site for "general contractor [city]", "commercial construction company [area]", "tenant improvement contractor [city]", "commercial remodel contractor", and every project-type search your target owners and developers use.',
    },
    {
      title: 'Google Ads for General Contractors',
      desc: 'FAAXA runs targeted campaigns for commercial renovation, tenant improvement, ground-up construction, and industrial project searches, with lead qualification built in so only relevant project inquiries reach your team.',
    },
    {
      title: 'GC Website & Portfolio Design',
      desc: `FAAXA builds project-portfolio sites that communicate scale, bonding capacity, safety record, and expertise, designed to convert property owners and developers into RFQ conversations, not just page views.`,
    },
    {
      title: 'AI Search Visibility',
      desc: 'When commercial owners and developers ask AI assistants for general contractor recommendations in your market, FAAXA builds the authority signals and content that gets your company cited by name.',
    },
    {
      title: 'Reputation & Credibility Building',
      desc: 'FAAXA systematically generates reviews from completed project owners, captures client testimonials, and builds credential-forward content that pre-sells your capabilities before the first call.',
    },
    {
      title: 'Commercial Decision-Maker Outreach',
      desc: 'FAAXA targets property managers, developers, REITs, facility directors, and institutional owners with campaigns and messaging tailored to commercial procurement, not homeowners.',
    },
  ],
  results: [
    {
      client: 'Commercial GC · Houston, TX',
      headline: 'Inbound commercial bid opportunities surged in 6 months',
      metrics: [
        'Inbound RFQ volume: +340%',
        'Cost per qualified commercial lead: $112',
        'New client relationships from digital: 14',
        'Organic traffic to project portfolio: +490%',
      ],
    },
    {
      client: 'Tenant Improvement GC · Los Angeles, CA',
      headline: 'Top-3 Google rankings for 27 commercial search terms',
      metrics: [
        'Organic traffic: +580%',
        'Google Ads ROAS: 6.8×',
        'Qualified commercial leads from digital: increased significantly',
        'Google reviews: 9 → 61 in 7 months',
      ],
    },
  ],
  testimonials: [
    {
      quote: `We've been a referral-based business for 22 years. FAAXA changed that. Within 6 months we were getting inbound RFQ calls from property owners who found us through Google. That was completely new territory for us.`,
      name: 'Frank DiNapoli',
      role: 'President, DiNapoli Construction · Houston, TX',
    },
    {
      quote: `The commercial positioning work FAAXA did elevated how we're perceived. Clients who find us online come in with a different level of confidence. The website and project portfolio do the selling before we even get on a call.`,
      name: 'Janet Yee',
      role: 'Business Development, Pacific Coast Contractors · Los Angeles, CA',
    },
    {
      quote: `I was skeptical that digital marketing could work for a GC. FAAXA proved me wrong. We now have a predictable flow of commercial leads that supplements our referral network, and the project quality has been surprisingly strong.`,
      name: 'Mike Brennan',
      role: 'Owner, Brennan Building Group · Chicago, IL',
    },
  ],
  faqs: [
    {
      q: 'Can digital marketing really generate commercial project leads for a general contractor?',
      a: `Yes, and it's increasingly essential. Commercial property owners, developers, and facility managers now research contractors online before issuing RFQs. A GC with strong search visibility, a professional project portfolio site, and solid reviews wins consideration before competitors who rely solely on existing relationships. FAAXA is built specifically for this type of B2B contractor marketing.`,
    },
    {
      q: 'What types of commercial projects can FAAXA help a GC win?',
      a: 'FAAXA targets commercial renovation, tenant improvement, ground-up construction, healthcare facilities, retail buildout, industrial, and multi-family projects depending on your specialty and license class. We also build campaigns targeting owners, developers, and property managers who award repeat project work, not just one-off searches.',
    },
    {
      q: 'How does a general contractor build credibility online to win larger bids?',
      a: 'Credibility for GCs comes from a robust project portfolio on your website, Google reviews from project owners and clients, AI search citations when developers research your firm, and consistent professional data across commercial directories like Dodge, BuildZoom, and Houzz. FAAXA builds and maintains all of these systematically.',
    },
    {
      q: 'How long does it take to see commercial marketing results for a general contractor?',
      a: `Commercial marketing has a longer lead time than residential trades because project decision cycles are longer, often 60 to 180 days from first search to RFQ. Expect meaningful inbound activity within 90 to 120 days of launch. Paid campaigns produce leads faster. The compounding effect of SEO and reputation becomes significant at the 6 to 12 month mark and builds a durable competitive advantage.`,
    },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'General Contractor Digital Marketing',
    provider: {
      '@type': 'Organization',
      name: 'FAAXA Digital Marketing',
      url: 'https://faaxa.com',
    },
    description:
      'Digital marketing for general contractors and commercial construction companies: commercial SEO, Google Ads, portfolio websites, and RFQ lead generation.',
    areaServed: { '@type': 'Country', name: 'United States' },
  },
  heroBgVideo: contractorsVideo,
};

export default function GeneralContractorsPage() {
  return <GeneralContractorsTemplate data={data} />;
}
