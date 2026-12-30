import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import electricianVideo from '../../faaxa_electrician.webm';

const data: IndustryData = {
  slug: 'electrical',
  trade: 'Electrical',
  tradePlural: 'electricians',
  metaTitle: 'Digital Marketing for Electricians',
  metaDescription: 'Market your electrical business for high-value jobs: panel upgrades, EV charger installs, generator hookups, and commercial electrical work. FAAXA gets you found first.',
  heroEyebrow: 'Electrician digital marketing',
  heroHeadline: <>Be the electrician everyone finds and <span className="text-blue-700">trusts</span>.</>,
  heroSub:
    `FAAXA builds the complete digital marketing engine that puts licensed electricians in front of homeowners and commercial buyers searching for panel upgrades, EV charger installs, standby generator hookups, and emergency electrical work, in every zip code you serve.`,
  problemHeadline: 'High-value electrical jobs go to whoever ranks first. That should be you.',
  problemBody:
    `Panel upgrades average $2,500 to $4,500. A whole-home generator install can hit $12,000. EV charger jobs are exploding in every suburban market. The electricians winning those jobs aren't the most experienced. They're the most visible. If your Google Business Profile isn't in the top three, if your website doesn't load fast or build trust instantly, competitors are taking work that should be yours. FAAXA fixes every layer of that visibility gap.`,
  outcomes: [
    {
      title: 'Panel upgrade pipeline',
      desc: 'Own the search results for 200-amp panel upgrades, service entrance replacements, and sub-panel additions in your target zip codes.',
    },
    {
      title: 'EV & generator leads',
      desc: 'Capture the fastest-growing electrical service categories, Level 2 EV charger installations and standby generator hookups, before your competitors wake up.',
    },
    {
      title: 'Emergency call capture',
      desc: 'Be the first name a homeowner sees at midnight when they have a tripped main breaker or a sparking panel. Speed + visibility = the job.',
    },
    {
      title: 'Commercial project flow',
      desc: 'Attract property managers, general contractors, and commercial facilities teams looking for a licensed electrical sub with a proven track record.',
    },
  ],
  services: [
    {
      title: 'Electrical SEO',
      desc: 'FAAXA optimizes your site and Google Business Profile to rank for "panel upgrade [city]", "EV charger installation near me", "generator installation electrician", and every high-intent electrical query across your service area.',
    },
    {
      title: 'Google Ads for Electricians',
      desc: 'FAAXA runs separate campaigns for emergency calls, panel upgrades, EV chargers, and generator installs, each with its own bidding logic, ad copy, and landing page so every dollar traces back to a booked job.',
    },
    {
      title: 'Electrician Website Design',
      desc: 'FAAXA builds fast, trust-forward websites that feature licensing badges, service galleries, financing options, and a call flow engineered to convert a nervous homeowner into a booked appointment.',
    },
    {
      title: 'AI Search Visibility',
      desc: 'When homeowners ask ChatGPT or Google AI Overview who installs EV chargers or generators locally, FAAXA engineers the content and authority signals that get your business cited by name.',
    },
    {
      title: 'Review Generation & Reputation',
      desc: 'FAAXA automates post-job review requests across Google, Yelp, and Angi so your review count compounds month over month, the single biggest trust factor for safety-sensitive electrical work.',
    },
    {
      title: 'Commercial Electrical Outreach',
      desc: 'FAAXA targets property managers, GCs, and facilities directors with separate campaigns and messaging designed for commercial electrical decision-makers, not homeowners.',
    },
  ],
  results: [
    {
      client: 'Electrical Contractor · Chicago, IL',
      headline: '4.2× growth in panel upgrade and generator leads',
      metrics: [
        'Organic traffic: +390%',
        'Generator install leads: +340%',
        'EV charger leads: +280%',
        'Cost per booked job: $29',
        'Map Pack: top 3 for 22 target keywords',
      ],
    },
    {
      client: 'Residential Electrician · Tampa, FL',
      headline: 'Booked jobs more than doubled in 11 months',
      metrics: [
        'Review count: 11 → 187 in 8 months',
        'Google Ads ROAS: 9.1×',
        'First-call close rate: 41% → 74%',
        'Average job value increased 38%',
      ],
    },
  ],
  testimonials: [
    {
      quote:
        `Panel upgrades and EV charger installs are now our top two job types by revenue. FAAXA positioned us perfectly for where homeowner demand is actually going.`,
      name: 'David Kim',
      role: 'Owner, Kim Electric · Chicago, IL',
    },
    {
      quote:
        `I was skeptical, but the generator install leads alone paid for FAAXA in the first month. We went from invisible to booked out six weeks in advance.`,
      name: 'Amanda Flores',
      role: 'Owner, Flores Electrical Services · Tampa, FL',
    },
    {
      quote:
        `We're showing up for emergency calls at 11pm, EV charger searches on weekends, and commercial bid inquiries on Monday mornings. FAAXA built a system that never sleeps.`,
      name: 'Connor Walsh',
      role: 'GM, Walsh Electric · Boston, MA',
    },
  ],
  faqs: [
    {
      q: 'What are the best marketing strategies for electricians in 2025?',
      a: 'The highest-ROI channels for electrical contractors are Google Local Services Ads (pay-per-verified-lead), Map Pack SEO, and dedicated landing pages for high-value services like panel upgrades, generator installs, and EV chargers. FAAXA layers AI search optimization on top so your business gets cited when homeowners research through ChatGPT or Google AI Overview.',
    },
    {
      q: 'How do electricians get more EV charger installation leads?',
      a: 'EV charger installation is a rapidly growing category with low competition in most markets. FAAXA builds dedicated service pages, targeted Google Ads campaigns, and local SEO optimized specifically for Level 2 charger installs, capturing demand before most electricians realize how big the opportunity is.',
    },
    {
      q: 'How do I market standby generator installation as an electrician?',
      a: 'Generator leads are high-value and high-intent. Homeowners searching "standby generator installation near me" or "whole home generator hookup [city]" are ready to buy. FAAXA builds generator-specific landing pages, runs targeted search ads, and optimizes your GBP to surface in map results for these searches.',
    },
    {
      q: 'How important are Google reviews for an electrical contractor?',
      a: 'Reviews are mission-critical for electricians because homeowners trust you with a safety-sensitive system. Businesses with 100+ Google reviews consistently win clicks over competitors with fewer, regardless of ranking position. FAAXA implements post-job review automation that compounds your review count every month without requiring any manual effort from you.',
    },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Electrician Digital Marketing',
    provider: {
      '@type': 'Organization',
      name: 'FAAXA Digital Marketing',
      url: 'https://faaxa.com',
    },
    description:
      'AI-powered digital marketing for electricians and electrical contractors: SEO, Google Ads, website design, and AI search visibility for panel upgrades, EV chargers, generator installs, and commercial electrical work.',
    areaServed: { '@type': 'Country', name: 'United States' },
  },
  heroBgVideo: electricianVideo,
};

export default function ElectricalPage() {
  return <IndustryPage data={data} />;
}
