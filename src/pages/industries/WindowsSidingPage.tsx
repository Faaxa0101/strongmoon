import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import windowsVideo from '../../faaxa_windows.webm';

const data: IndustryData = {
  slug: 'windows-siding',
  trade: 'Windows & Siding',
  tradePlural: 'window and siding contractors',
  metaTitle: 'Window & Siding Contractor Marketing',
  metaDescription: 'Fill your install schedule year-round. FAAXA builds Local SEO and Google Ads for window and siding contractors. Energy efficiency positioning that converts.',
  heroEyebrow: 'Window & siding contractor marketing',
  heroHeadline: <>Stop chasing tire-kickers. Fill your schedule with <span className="text-blue-700">serious</span> buyers.</>,
  heroSub: 'FAAXA builds complete digital marketing systems for window replacement and siding contractors, from Map Pack dominance to AI-powered follow-up that turns every estimate into a signed contract.',
  problemHeadline: 'Every door-to-door canvasser in your market is taking jobs that should be yours.',
  problemBody: `Window and siding contractors with the strongest online presence win the jobs before competitors even knock on the door. Homeowners research energy upgrades online, compare reviews, and get estimates from whoever shows up first in search. Without a proper digital system, you're invisible to the most motivated buyers in your market.`,
  outcomes: [
    { title: 'Capture energy-upgrade demand', desc: 'Rank for high-intent searches around window replacement, new siding, and energy-efficiency upgrades.' },
    { title: 'Beat door-knockers at their own game', desc: 'Appear in search results before competitors reach the door, at a fraction of their customer acquisition cost.' },
    { title: 'Win insurance and storm work', desc: 'Show up when homeowners search for siding repair after hail events or storm damage. The highest-urgency, fastest-close jobs in the market.' },
    { title: 'Build recurring referral networks', desc: 'Strong reviews and visibility attract realtors, contractors, and property managers who send consistent referral volume.' },
  ],
  services: [
    { title: 'Windows & Siding SEO', desc: 'We rank your site for "window replacement [city]", "siding contractor near me", "vinyl siding installation [area]", and every high-intent search across your territory.' },
    { title: 'Google Ads for Window & Siding', desc: 'Storm-triggered and evergreen campaigns targeting homeowners actively comparing quotes. Every click tracked to a booked estimate.' },
    { title: 'Contractor Website Design', desc: 'A portfolio-led site featuring product galleries, financing options, energy-savings calculators, and a quote request flow optimized to convert visitors fast.' },
    { title: 'AI Search Visibility', desc: 'When homeowners ask AI tools for window or siding recommendations in your area, FAAXA engineers the signals that get your business cited.' },
    { title: 'Review Generation', desc: 'Post-job review requests sent automatically after every completed install. Review count and recency directly impact your Map Pack ranking.' },
    { title: 'Lead Reactivation', desc: 'Smart follow-up sequences for every estimate that went cold. Most window and siding contractors lose 20 to 35% of their pipeline to slow follow-up.' },
  ],
  results: [
    { client: 'Window Replacement Co. · Minneapolis, MN', headline: '3.4× more quote requests in 4 months', metrics: ['Organic leads: +267%', 'Google Ads cost per lead: $112 → $38', 'Map Pack: top 3 for 16 target keywords'] },
    { client: 'Exterior Remodeling Co. · Columbus, OH', headline: 'Record season for booked projects from digital', metrics: ['Google Ads ROAS: 6.4×', 'Estimate volume from digital: +198%', 'Review count: 14 → 189 in 7 months'] },
  ],
  testimonials: [
    { quote: `We used to rely on door-knockers and TV ads. FAAXA built us a digital pipeline that generates more quotes per week than our whole canvassing team used to bring in per month.`, name: 'Paul Hendricks', role: 'Owner, Hendricks Exteriors · Minneapolis, MN' },
    { quote: `After the hail storm last spring, we were the first company that showed up in every neighborhood search. FAAXA had us positioned perfectly and we closed more storm work in 6 weeks than we had all of the prior year.`, name: 'Lisa Carver', role: 'GM, Carver Window & Siding · Columbus, OH' },
    { quote: `The ROI on our Google Ads is the best we've ever seen. FAAXA knows exactly how homeowners search for windows and siding, they built campaigns we never could have figured out ourselves.`, name: 'Anthony Ruiz', role: 'Owner, Premier Exteriors · Phoenix, AZ' },
  ],
  faqs: [
    { q: 'What are the best marketing strategies for window and siding contractors?', a: 'For window and siding contractors, the highest-ROI channels are Google Local Services Ads, local SEO and Map Pack optimization, Google Search Ads targeting specific products and services, and systematic review generation. Adding storm-triggered ad campaigns and lead reactivation creates a complete system that generates consistent work, not just seasonal spikes.' },
    { q: 'How do window and siding contractors get more leads online?', a: 'The fastest path to more online leads is a fully optimized Google Business Profile, consistent 5-star reviews, and targeted search campaigns. FAAXA combines all three with localized content, product-specific landing pages, and AI follow-up to maximize conversion at every stage of the buying journey.' },
    { q: 'How long does it take for window and siding SEO to work?', a: 'Most FAAXA window and siding clients see Map Pack movement within 60 to 90 days. Paid ads produce qualified leads within the first two weeks. Organic authority compounds over 6 to 12 months as content, reviews, and citations accumulate.' },
    { q: 'How much should window and siding contractors spend on marketing?', a: `Window and siding companies doing $500K to $3M in annual revenue typically invest $3,000 to $7,000/month in marketing. FAAXA's integrated plans are custom-scoped to your market and growth targets. We provide full attribution reporting so you always know your cost per lead and cost per closed job. Contact us for pricing.` },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Window & Siding Contractor Digital Marketing',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description: 'AI-powered digital marketing for window and siding contractors including SEO, paid ads, and website design.',
    areaServed: { '@type': 'Country', name: 'United States' },
  },
  heroBgVideo: windowsVideo,
};

export default function WindowsSidingPage() { return <IndustryPage data={data} />; }
