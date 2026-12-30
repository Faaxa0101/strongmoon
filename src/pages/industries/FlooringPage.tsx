import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import flooringVideo from '../../faaxa_flooring.webm';

const data: IndustryData = {
  slug: 'flooring',
  trade: 'Flooring',
  tradePlural: 'flooring contractors',
  metaTitle: 'Digital Marketing for Flooring Contractors',
  metaDescription: 'Be the flooring company every homeowner finds first. FAAXA builds Local SEO and Google Ads for hardwood, LVP, tile, and commercial flooring contractors.',
  heroEyebrow: 'Flooring contractor marketing',
  heroHeadline: <>Be the flooring company homeowners <span className="text-blue-700">always</span> find first.</>,
  heroSub: `FAAXA builds the digital marketing system that puts flooring contractors in front of homeowners searching for hardwood installation, luxury vinyl, tile, and commercial flooring, right when they're ready to buy.`,
  problemHeadline: 'Flooring is a visual purchase. Your digital presence needs to prove your work before anyone calls.',
  problemBody: 'Homeowners buying new floors do their research. They scroll through photos, read reviews, and compare multiple companies before making a single call. Flooring contractors who win this comparison are the ones with a strong visual portfolio, high review counts, and dominant local search presence. FAAXA builds that complete picture, so when a homeowner is ready to invest in their floors, your company is the obvious first call.',
  outcomes: [
    { title: 'Installation lead volume', desc: 'Capture homeowners searching for hardwood, LVP, tile, and carpet installation across your full service area.' },
    { title: 'Commercial project pipeline', desc: 'Attract builders, property managers, and commercial developers who need flooring at scale.' },
    { title: 'Visual portfolio authority', desc: 'Showcase your best work to buyers who make decisions based on what they see, not just what they read.' },
    { title: 'Repair and replacement demand', desc: 'Capture homeowners searching for flooring repair, refinishing, and replacement. Recurring revenue most flooring companies miss.' },
  ],
  services: [
    { title: 'Flooring SEO', desc: 'Rank for "hardwood floor installation [city]", "LVP flooring contractor near me", "tile installer [city]", "flooring company near me", every search your best customers make before picking up the phone.' },
    { title: 'Google Ads for Flooring', desc: 'Installation and replacement campaigns with landing pages tailored to each flooring type. Every ad dollar tracked to a specific product category and job size.' },
    { title: 'Flooring Website Design', desc: 'A visual-first site built around your project gallery, product categories, and a quote request flow that converts visitors into booked consultations.' },
    { title: 'AI Search Visibility', desc: 'Get cited by ChatGPT and Google AI when homeowners ask for flooring contractors in your area. We build the authority signals that earn those mentions.' },
    { title: 'Review Generation', desc: 'Automated review requests after every installation. Build the photo reviews and star ratings that make your portfolio visible before a homeowner even clicks your website.' },
    { title: 'Commercial Flooring Campaigns', desc: 'Targeted digital campaigns for builders, property managers, hotel renovations, and commercial office fit-outs, the high-volume contracts that stabilize your revenue.' },
  ],
  results: [
    { client: 'Flooring Contractor · Minneapolis, MN', headline: 'From 12 to 48 installation leads per month', metrics: ['Organic traffic: +510%', 'Map Pack: top 3 for 19 flooring keywords', 'Google Ads cost per lead: $41', 'Review count: 9 → 178 in 9 months'] },
    { client: 'Commercial Flooring Co. · Dallas, TX', headline: 'Commercial contract pipeline transformed in 8 months', metrics: ['Commercial inquiry volume: +390%', 'Builder account relationships: +11', 'Booked jobs from digital leads: increased significantly'] },
  ],
  testimonials: [
    { quote: `Our showroom foot traffic doubled in 4 months. FAAXA drove homeowners through Google who were actively planning a remodel, not just browsing. The close rate on those leads is incredible.`, name: 'Sarah Johansson', role: 'Owner, Johansson Floors · Minneapolis, MN' },
    { quote: `The commercial campaign FAAXA built opened doors we couldn't reach through cold calls. We landed two hotel contracts and a builder account in the first six months. Those relationships alone changed our business.`, name: 'Eddie Malone', role: 'Sales Director, Malone Commercial Flooring · Dallas, TX' },
    { quote: `I had no idea AI search was a thing until FAAXA explained it. Now homeowners come in saying an AI told them to call us. It's a completely different kind of lead, they're already sold before we talk.`, name: 'Maria Estrada', role: 'Owner, Estrada Flooring & Tile · San Diego, CA' },
  ],
  faqs: [
    { q: 'How do flooring companies get more installation leads online?', a: 'The highest-converting channels for flooring contractors are local SEO for product-specific searches (hardwood, LVP, tile, carpet), Google Ads for active installation intent, and a visual website that builds confidence through project photos and reviews. FAAXA combines all three and adds AI search visibility for complete market coverage.' },
    { q: 'What is the best way to market a flooring business to homeowners?', a: 'Homeowners researching flooring make decisions based on visual evidence and peer reviews. The most effective marketing combines a strong photo portfolio on your website and Google Business Profile, a high review count with photo reviews, and local search ads that reach homeowners in active remodel mode. FAAXA builds and manages all of it.' },
    { q: 'Can FAAXA help a flooring company win commercial contracts?', a: 'Yes. Commercial flooring requires separate targeting (builders, property managers, hospitality, office tenants) and different positioning than residential. FAAXA builds commercial-specific campaigns and outreach systems that position you as the professional partner builders and developers want to call, not just the cheapest option on a bid sheet.' },
    { q: 'How quickly can a flooring contractor see results from digital marketing?', a: 'Google Ads produce leads within 1 to 2 weeks for active installation searches. Map Pack and local SEO improvements appear within 60 to 90 days. A well-optimized Google Business Profile with strong photo reviews can produce a measurable jump in calls within the first month. FAAXA runs all channels in parallel so early wins fund long-term growth.' },
  ],
  schema: { '@context': 'https://schema.org', '@type': 'Service', name: 'Flooring Contractor Digital Marketing', provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' }, description: 'AI-powered digital marketing for flooring contractors and flooring installation companies.', areaServed: { '@type': 'Country', name: 'United States' } },
  heroBgVideo: flooringVideo,
};

export default function FlooringPage() { return <IndustryPage data={data} />; }
