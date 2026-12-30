import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import landscapingVideo from '../../faaxa_landscaping.webm';

const data: IndustryData = {
  slug: 'landscaping',
  trade: 'Landscaping',
  tradePlural: 'landscaping companies',
  metaTitle: 'Digital Marketing for Landscaping Companies',
  metaDescription: 'Book out your schedule before the season starts. FAAXA helps landscaping companies fill their calendar with Local SEO, Google Ads, and seasonal campaigns.',
  heroEyebrow: 'Landscaping company marketing',
  heroHeadline: <>Book out your schedule <span className="text-blue-700">before</span> the season even starts.</>,
  heroSub: 'FAAXA builds the digital marketing system that fills your landscaping calendar with recurring clients, design jobs, and commercial contracts, before your competitors even start advertising.',
  problemHeadline: `Landscaping revenue is seasonal. Your marketing system shouldn't be.`,
  problemBody: `Most landscaping companies ramp up marketing in spring and shut it down in fall. The companies that build recurring revenue and full commercial pipelines are the ones running their digital presence year-round. Pre-season campaigns, maintenance contract offers, and AI search visibility combine to make your schedule predictable, not reactive.`,
  outcomes: [
    { title: 'Pre-season bookings', desc: 'Start spring with a full calendar, not an empty one, by running lead generation through winter.' },
    { title: 'Recurring contract base', desc: 'Build the maintenance and lawn care contracts that create predictable monthly revenue.' },
    { title: 'Commercial pipeline', desc: 'Attract HOAs, property managers, and commercial clients with targeted outreach and visibility.' },
    { title: 'Local brand authority', desc: 'Become the most visible and trusted landscaping company in your market area.' },
  ],
  services: [
    { title: 'Landscaping SEO', desc: 'Rank for "landscaping company near me", "lawn care service [city]", "landscape design [city]", and every high-value term in your service area.' },
    { title: 'Google Ads for Landscapers', desc: 'Seasonal campaigns for spring and fall with pre-booking incentives, plus evergreen campaigns for design and hardscape projects year-round.' },
    { title: 'Landscaping Website Design', desc: 'A visual, portfolio-forward site that showcases your work and converts visitors into booked consultations for design and maintenance.' },
    { title: 'AI Search Visibility', desc: 'Get cited by AI assistants when homeowners and property managers ask for landscaping recommendations in your service area.' },
    { title: 'Review & Reputation', desc: 'Automated review requests after every completed job. Before/after photo sharing tools that amplify your best work across review platforms.' },
    { title: 'Pre-Season Campaigns', desc: 'Email and SMS campaigns to your existing customer base that generate renewals and upsells before your competitors start advertising in spring.' },
  ],
  results: [
    { client: 'Landscaping Co. · Austin, TX', headline: '7× ROI on a fixed $4,200/month budget', metrics: ['New recurring contracts booked: +22 in Q1', 'Named in local AI search results for landscaping queries', 'Commercial inquiry volume: up significantly'] },
    { client: 'Lawn & Landscape · Denver, CO', headline: 'Fully booked 6 weeks before spring', metrics: ['Pre-season leads: +380%', 'Maintenance contract signups: +61', 'Commercial inquiries: +140%'] },
  ],
  testimonials: [
    { quote: `For the first time in 8 years, we started spring fully booked. FAAXA ran our pre-season campaigns through January and February and we hit capacity before March.`, name: 'Tom Reznick', role: 'Owner, Reznick Landscaping · Denver, CO' },
    { quote: `The commercial pipeline work alone was worth it. We landed 4 HOA contracts in the first 6 months because FAAXA made us visible to property managers searching online.`, name: 'Patricia Nguyen', role: 'Owner, GreenScape Pro · Sacramento, CA' },
    { quote: `My reviews went from 12 to 180 in one year. Every new client now mentions seeing our work on Google or getting recommended by an AI assistant. That was unimaginable two years ago.`, name: 'Carlos Rivera', role: 'GM, Rivera Landscape Group · Phoenix, AZ' },
  ],
  faqs: [
    { q: 'How do landscaping companies get more clients online?', a: 'The highest-ROI channels for landscaping are local SEO for design and maintenance terms, Google Ads targeting high-intent searches, review generation for trust, and pre-season email campaigns to your existing base. Combined with AI search visibility, these create year-round demand.' },
    { q: 'What is a realistic budget for landscaping marketing?', a: 'Landscaping companies doing $300K to $2M typically invest $2,000 to $5,000/month. Larger operations with commercial targets invest more. FAAXA provides full ROI tracking so you know exactly which channels produce your highest-value contracts.' },
    { q: 'Can FAAXA help with commercial landscaping leads?', a: 'Yes. We build dedicated campaigns targeting property managers, HOAs, commercial real estate owners, and facility managers. Commercial landscaping requires different targeting and messaging than residential, we handle both as part of your integrated system.' },
    { q: 'How do I compete with large national landscaping franchises?', a: `Local authority beats brand recognition in home services. A local company with 200+ Google reviews, strong Map Pack presence, and AI search citations will outperform a national franchise with none of those signals. That's exactly what FAAXA builds.` },
  ],
  schema: { '@context': 'https://schema.org', '@type': 'Service', name: 'Landscaping Company Digital Marketing', provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' }, description: 'AI-powered digital marketing for landscaping companies.', areaServed: { '@type': 'Country', name: 'United States' } },
  heroBgVideo: landscapingVideo,
};

export default function LandscapingPage() { return <IndustryPage data={data} />; }
