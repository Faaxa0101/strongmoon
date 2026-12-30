import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import RoofingSeoContent from './RoofingSeoContent';
import roofingVideo from '../../faaxa_roofing.webm';

const data: IndustryData = {
  slug: 'roofing',
  trade: 'Roofing',
  tradePlural: 'roofing contractors',
  metaTitle: `Roofing SEO & Lead Generation for Roofers`,
  metaDescription: `Roofing SEO and lead generation for roofing contractors. Rank in the Map Pack, win more estimates and keep crews booked. 90-day results guarantee.`,
  heroEyebrow: `Roofing contractor marketing`,
  heroHeadline: <>Roofing <span className="text-blue-700">SEO and lead generation</span> that keep your crews booked.</>,
  heroSub: `FAAXA builds the complete digital marketing system for roofing contractors, from Google Map Pack dominance to AI-driven lead reactivation. Built exclusively for the trades.`,
  problemHeadline: `Storm season spikes. Dry months hurt. The cycle never stops.`,
  problemBody: `Most roofing contractors live at the mercy of weather events and word-of-mouth. When storms hit, the phone rings. When they don't, it goes quiet. A proper marketing system ends that cycle by building consistent organic demand alongside paid surge capacity, so your crew stays busy in any season.`,
  outcomes: [
    { title: `Build market authority`, desc: `Rank for the keywords your best customers type before they call anyone.` },
    { title: `Generate better referrals`, desc: `High review counts and visible credentials turn happy clients into your sales team.` },
    { title: `Know your customer`, desc: `Track which channels, messages, and zip codes drive your most profitable jobs.` },
    { title: `Scale with confidence`, desc: `A system that grows with your crew size, not one that breaks when you add trucks.` },
  ],
  services: [
    { title: 'Roofing Lead Generation', desc: 'Storm-response campaigns plus evergreen replacement and repair leads. Every enquiry is routed to a phone that gets answered and tracked through to a booked estimate.' },
    { title: 'Roofing SEO', desc: 'We optimize your website and Google Business Profile to rank for "roof replacement [city]", "roofing contractor near me", and every high-intent variation in your service area.' },
    { title: 'Google Ads for Roofers', desc: 'Storm-response campaigns that activate fast, plus evergreen campaigns for replacement and repair. Every dollar tracked to a booked estimate.' },
    { title: 'Roofing Website Design', desc: 'A conversion-engineered site with before/after galleries, financing info, and a call flow designed to get you on the phone within five seconds of the visit.' },
    { title: 'AI Search Visibility', desc: 'When homeowners ask ChatGPT or Google AI who to call for roof damage, your name shows up. We engineer the content signals that make AI models cite you.' },
    { title: 'Review Generation', desc: 'Automated post-job review requests sent to every customer. We build your Google review count fast and protect your reputation on every major platform.' },
    { title: 'Lead Reactivation', desc: 'Smart SMS and email sequences that follow up with every estimate that went cold. Most roofers leave 20 to 30% of their revenue in unconverted estimates.' },
  ],
  results: [
    { client: 'Residential Roofer · Dallas, TX', headline: '3.8× more inbound calls in 5 months', metrics: ['Organic leads: +312%', 'Google Ads cost per lead: $87 → $23', 'Map Pack: top 3 for 14 target keywords'] },
    { client: 'Storm Restoration · Nashville, TN', headline: 'Storm season booked out in record time', metrics: ['Google Ads ROAS: 8.7×', 'Booked estimates from digital: +204%', 'Review count: 8 → 147 in 6 months'] },
  ],
  testimonials: [
    { quote: `We used to rely entirely on storm chasers and referrals. FAAXA built us a system that generates consistent leads all year. Our slow months now look like our old busy months.`, name: 'Derek Salinas', role: 'Owner, Salinas Roofing Co. · San Antonio, TX' },
    { quote: `The Map Pack rankings alone paid for the first three months. Now we're showing up everywhere: Google, AI search, review sites. Customers find us before they even know who to call.`, name: 'Renee Ochoa', role: 'GM, Ochoa Roofing · Phoenix, AZ' },
    { quote: `Best marketing investment we've made in 12 years. Transparent reporting, real results, and a team that actually understands the roofing business.`, name: 'James Merritt', role: 'Owner, Merritt Roofing · Chicago, IL' },
  ],
  faqs: [
    { q: 'Do I need a roofing marketing agency, or can I do this myself?', a: `You can rank a roofing site yourself if you have the time to write content, build citations and manage reviews every week. Most owners do not, and the cost of a slow season is far higher than an agency retainer. A good roofing marketing agency takes the whole system off your plate and reports on booked estimates rather than rankings.` },
    { q: 'What is roofing lead generation and how is it different from SEO?', a: `Roofing SEO earns you visibility for the searches homeowners already make. Roofing lead generation is everything that happens after that: speed to lead, estimate follow-up, and reactivation of quotes that went cold. SEO without lead generation fills your inbox; lead generation fills your calendar.` },
    { q: 'What are the best marketing strategies for roofing contractors?', a: `For roofing, the highest-ROI channels are Google Local Services Ads (LSA), organic local SEO and Map Pack optimization, Google Search Ads, and review generation. Combining all three with AI search visibility creates a compounding system that produces leads in every season, not just after storms.` },
    { q: 'What do roofing SEO services include?', a: `Roofing SEO services cover seven workstreams: keyword and intent mapping for your service area, Google Business Profile optimization, on-page work on the pages that target commercial searches, service-area and project content, technical health including mobile speed, structured data, and reporting on booked estimates rather than rankings. Any provider that cannot describe the work in that much detail is selling a package rather than a process.` },
    { q: 'How long does it take to see results from roofing SEO?', a: `Most FAAXA roofing clients see meaningful movement in Map Pack rankings within 60 to 90 days. Paid ads produce leads in the first 2 weeks. Organic SEO compounds over 6 to 12 months, but the early wins from local optimization happen fast.` },
    { q: 'What makes FAAXA different from other roofing marketing agencies?', a: `We work exclusively with contractors and home service businesses. Every playbook we have was built for trades, not adapted from a general agency template. We understand roofing seasonality, insurance jobs, storm vs. retail sales cycles, and what a qualified roofing lead actually looks like.` },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Roofing Contractor Digital Marketing',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description: 'AI-powered digital marketing for roofing contractors including SEO, paid ads, and website design.',
    areaServed: { '@type': 'Country', name: 'United States' },
  },
  heroBgVideo: roofingVideo,
  heroBgOpacity: 80,
  seoExtension: <RoofingSeoContent />,
};

export default function RoofingPage() { return <IndustryPage data={data} />; }
