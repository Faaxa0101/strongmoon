import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import buildersVideo from '../../faaxa_builders.webm';

const data: IndustryData = {
  slug: 'home-builders',
  trade: 'Home Builders',
  tradePlural: 'custom home builders',
  metaTitle: 'Digital Marketing for Home Builders',
  metaDescription: 'Fill your project pipeline. FAAXA drives model home traffic, accelerates lot sales, and markets spec homes to qualified buyers for custom home builders.',
  heroEyebrow: 'Home builder digital marketing',
  heroHeadline: <>Fill your pipeline. Close <span className="text-blue-700">faster</span>. Build a brand that outlasts the market.</>,
  heroSub:
    'FAAXA builds the complete digital marketing engine for custom home builders, from driving qualified buyers to your model home, to ranking for "custom home builder [city]", to generating a steady pipeline of new construction projects before your current homes close.',
  problemHeadline: "Referrals fill yesterday's pipeline. Digital fills tomorrow's.",
  problemBody:
    "Most custom builders close 80% of jobs through referrals and past clients, which means when market conditions shift, the phone goes quiet. A marketing system that generates consistent inbound interest from qualified buyers gives you negotiating leverage, shorter lot absorption timelines, and the ability to plan 12 to 24 months ahead. FAAXA builds that system.",
  outcomes: [
    {
      title: 'Qualified buyer traffic',
      desc: 'Drive pre-qualified prospects to your model home, showroom, or virtual tour: buyers already researching custom builds in your price range.',
    },
    {
      title: 'Faster lot & spec home sales',
      desc: 'Targeted paid and organic campaigns that put your available lots and spec homes in front of buyers actively looking in your subdivisions and price tier.',
    },
    {
      title: 'Project pipeline depth',
      desc: 'Build a 12 to 18 month forward pipeline so you can plan labor, subcontractors, and materials without the feast-or-famine cycle.',
    },
    {
      title: 'Brand authority in your market',
      desc: "Position your company as the premier custom builder in your region with content, reviews, and visibility that competitors can't easily replicate.",
    },
  ],
  services: [
    {
      title: 'Home Builder SEO',
      desc: 'FAAXA ranks your website for "custom home builder [city]", "new construction homes [county]", "build a house on my lot [state]", and every high-intent query your ideal buyers type when they start researching.',
    },
    {
      title: 'Google & Meta Ads for Builders',
      desc: 'FAAXA runs search campaigns targeting active homebuyers and retargeting campaigns that keep your model homes and spec inventory in front of prospects across every device and platform.',
    },
    {
      title: 'Home Builder Website Design',
      desc: 'FAAXA builds visually stunning, conversion-optimized builder websites with virtual tour integration, floor plan galleries, interactive lot maps, and lead capture designed for high-consideration purchase decisions.',
    },
    {
      title: 'Model Home & Lot Sales Campaigns',
      desc: 'FAAXA creates dedicated campaigns for each active community or spec home, driving appointment traffic, virtual walkthroughs, and lot reservation inquiries directly into your CRM.',
    },
    {
      title: 'AI Search & Content Authority',
      desc: 'When buyers research custom builders on Google AI Overview or ChatGPT, FAAXA engineers the content and authority signals that surface your name, critical for high-consideration purchases with long research timelines.',
    },
    {
      title: 'Review & Reputation Management',
      desc: 'FAAXA automates post-close review requests across Google, Houzz, and Zillow so your social proof grows with every home you deliver and every community you open.',
    },
  ],
  results: [
    {
      client: 'Custom Home Builder · Austin, TX',
      headline: 'Lot absorption time cut from 14 months to 5 months',
      metrics: [
        'Organic leads from search: +427%',
        'Model home appointment requests: +310%',
        'Spec home days-on-market: 127 → 43',
        'Pipeline backlog: 4 → 17 active projects',
      ],
    },
    {
      client: 'Residential Developer · Charlotte, NC',
      headline: 'Lot absorption pace accelerated dramatically with FAAXA campaigns',
      metrics: [
        'Google Ads ROAS: 14.2×',
        'Cost per qualified buyer inquiry: $74',
        'Community page organic traffic: +580%',
        'Houzz & Google reviews: 6 → 89 in 9 months',
      ],
    },
  ],
  testimonials: [
    {
      quote:
        "We went from relying entirely on realtor referrals to having a 14-month forward pipeline. FAAXA turned our website from a digital brochure into our best salesperson.",
      name: 'Daniel Foley',
      role: 'Owner, Foley Custom Homes · Austin, TX',
    },
    {
      quote:
        "Our spec homes used to sit for four to five months. Now they're under contract in 30 to 45 days. The targeted community campaign FAAXA built was a complete game-changer for our absorption rate.",
      name: 'Rachel Stanton',
      role: 'VP Sales, Stanton Development Group · Charlotte, NC',
    },
    {
      quote:
        "FAAXA understands the builder sales cycle. They know buyers take 90 days to decide, so they built a retargeting and nurture system that keeps us top-of-mind the entire time.",
      name: 'Greg Nakamura',
      role: 'Owner, Nakamura Build Group · Denver, CO',
    },
  ],
  faqs: [
    {
      q: 'What digital marketing strategies work best for custom home builders?',
      a: "Custom home builders benefit most from a combination of local SEO for high-intent queries, Google Search Ads targeting active buyers, and Meta retargeting campaigns that nurture prospects through a 60 to 120 day decision cycle. FAAXA layers model-home-specific landing pages and community campaigns on top to drive direct appointment requests, not just generic website visits.",
    },
    {
      q: 'How do home builders generate leads online for spec homes and available lots?',
      a: 'The most effective approach is dedicated landing pages for each community or spec home, paired with hyperlocal Google Ads and Facebook/Instagram campaigns targeting in-market homebuyers by income, geography, and search behavior. FAAXA builds this infrastructure for each active inventory release so you get trackable ROI per lot.',
    },
    {
      q: 'How long does SEO take to generate leads for a home builder?',
      a: 'Paid campaigns from FAAXA can generate qualified buyer inquiries within the first two weeks. Organic SEO for competitive terms like "custom home builder [city]" typically shows meaningful ranking movement within 90 to 120 days. The full compounding effect, consistent top-3 rankings across your service area, builds over 6 to 12 months and becomes a durable asset.',
    },
    {
      q: 'Can FAAXA help a home builder market to both lot buyers and custom build clients?',
      a: "Yes. FAAXA segments campaigns by buyer intent: lot buyers, spec home shoppers, and custom build prospects all have different search behaviors, timelines, and decision criteria. We build separate funnels for each segment so messaging is precise and conversion rates are higher than with a one-size-fits-all approach.",
    },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Home Builder Digital Marketing',
    provider: {
      '@type': 'Organization',
      name: 'FAAXA Digital Marketing',
      url: 'https://faaxa.com',
    },
    description:
      'Digital marketing for custom home builders and residential developers: SEO, Google Ads, model home campaigns, lot sales, and project pipeline generation.',
    areaServed: { '@type': 'Country', name: 'United States' },
  },
  heroBgVideo: buildersVideo,
  heroBgOpacity: 80,
};

export default function HomeBuildersPage() {
  return <IndustryPage data={data} />;
}
