import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import PlumbingSeoContent from './PlumbingSeoContent';
import plumbingVideo from '../../faaxa_plumbing.webm';

const data: IndustryData = {
  slug: 'plumbing',
  trade: 'Plumbing',
  tradePlural: 'plumbers',
  metaTitle: 'Plumber SEO & Plumbing Marketing Agency',
  metaDescription: 'Plumbing marketing agency and plumber SEO built for contractors. Win emergency calls, high-value installs and repeat service work. 90-day guarantee.',
  heroEyebrow: 'Plumbing contractor marketing',
  heroHeadline: <>Plumber <span className="text-blue-700">SEO</span> that makes you the first one they call.</>,
  heroSub: `When a pipe bursts or a drain backs up, homeowners search fast and call the first credible result. FAAXA makes sure that's you.`,
  problemHeadline: 'Plumbing leads are urgent. Is your visibility?',
  problemBody: `Plumbing is one of the most search-driven trades in home services. When something breaks, people go to Google immediately. The companies that capture that moment are the ones with strong Map Pack presence, fast-loading mobile sites, and high review counts. FAAXA builds all three, and adds AI search visibility so you're found even when homeowners ask ChatGPT.`,
  outcomes: [
    { title: 'Emergency search dominance', desc: 'Show up first for "plumber near me", "emergency plumber [city]", and every urgent variation.' },
    { title: 'Higher service ticket value', desc: 'Position your company for whole-home repiping and commercial bids, not just drain clogs.' },
    { title: 'Review credibility', desc: 'Build the trust signals that make a first-time caller comfortable handing you their keys.' },
    { title: 'Follow-up that closes', desc: 'Automated sequences that recover estimates and quotes that never converted.' },
  ],
  services: [
    { title: 'Plumbing Lead Generation', desc: 'Emergency-intent capture around the clock, plus planned-replacement campaigns that fill the diary in the weeks you want them filled rather than the weeks you do not.' },
    { title: 'Plumbing SEO', desc: 'Own the Map Pack and organic results for emergency and non-emergency plumbing searches across your entire service area, not just your city center.' },
    { title: 'Google Ads for Plumbers', desc: 'Emergency-intent campaigns with fast activation, plus non-emergency campaigns for remodels, repipes, and water heater replacements.' },
    { title: 'Plumbing Website Design', desc: 'Fast, mobile-first site with click-to-call, service area pages, and a design that builds instant credibility.' },
    { title: 'AI Search Optimization', desc: 'Get named by ChatGPT and Google AI when homeowners search for plumbers in your area. We build the content signals that drive AI citations.' },
    { title: 'Review Automation', desc: 'Post-job review requests sent automatically to every customer. Most plumbers we work with triple their Google review count within 6 months.' },
    { title: 'Lead Nurture Sequences', desc: 'Smart follow-up for quotes that went cold and maintenance reminders that bring past customers back before they search for someone new.' },
  ],
  results: [
    { client: 'Plumbing Company · Chicago, IL', headline: 'From 18 to 61 leads per month', metrics: ['Local SEO traffic: +440%', 'Review count: 14 → 203 in 8 months', 'Conversion rate: 4.1% → 11.7%'] },
    { client: 'Emergency Plumber · Atlanta, GA', headline: '5× more emergency calls in 90 days', metrics: ['Map Pack position: #1 for 22 keywords', 'Cost per emergency call: $18', 'Booked jobs from digital: increased significantly year over year'] },
  ],
  testimonials: [
    { quote: `We went from barely showing up on Google to owning the Map Pack in three zip codes. The phone now rings more than we can handle some weeks.`, name: 'Kristen Okafor', role: 'Co-owner, Okafor Plumbing & Drains · Atlanta, GA' },
    { quote: `FAAXA understood our business immediately. They knew that plumbing leads are urgent and built our campaigns around that urgency. Results were fast.`, name: 'Ben Caruso', role: 'Owner, Caruso Plumbing · Denver, CO' },
    { quote: `The review automation alone was a game changer. We went from 14 Google reviews to over 200 in less than a year. Every new customer sees that before they call.`, name: 'Lisa Park', role: 'Operations Manager, Park Plumbing · Seattle, WA' },
  ],
  faqs: [
    { q: 'What does a plumbing marketing agency actually do?', a: `A plumbing marketing agency should own visibility and follow-up together: plumber SEO and Map Pack ranking, paid search for emergency intent, review generation after every job, and sequences that re-contact estimates that did not convert. If an agency only reports impressions and clicks, they are not managing the part that decides your revenue.` },
    { q: 'Why is plumber SEO different from general SEO?', a: `Plumbing searches are urgent. A blocked drain at 7am is not a considered purchase, so ranking third is worth far less than in a slower market, and the keywords that matter are emergency phrases rather than informational ones. Plumber SEO also has to cover the planned, high-value work separately because it converts on a different timeline.` },
    { q: 'How do plumbing companies get more leads online?', a: `The fastest path to more plumbing leads is strong Google Map Pack presence, Google LSA for pay-per-verified-lead, and a fast mobile website with click-to-call. Layer in review volume and AI search visibility, and you build a system that captures both emergency and non-emergency demand.` },
    { q: 'What should a plumber look for in a marketing agency?', a: `Ask how they separate emergency demand from planned work, because the two convert on completely different timelines. Emergency plumbing converts in minutes and depends on Map Pack position and call answering; planned work such as repipes, water heaters and remodels converts over weeks and depends on content, financing and follow-up. A plumbing marketing agency that reports one blended number for both cannot tell you which is working.` },
    { q: 'How long does it take to rank a plumbing website on Google?', a: `Most plumbing clients see meaningful Map Pack movement in 60 to 90 days. Full organic SEO compounds over 6 to 12 months. Paid ads produce leads in the first 2 weeks. We run both simultaneously so you see fast results while the long-term asset builds.` },
    { q: 'Do I need a new website to work with FAAXA?', a: `Not necessarily. We audit your current site first. If it can be optimized for conversion and SEO, we'll do that. If it's fundamentally slow or outdated, a rebuild is often the better investment, and it's included in our full-service plans.` },
  ],
  schema: { '@context': 'https://schema.org', '@type': 'Service', name: 'Plumbing Contractor Digital Marketing', provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' }, description: 'AI-powered digital marketing for plumbers and plumbing companies.', areaServed: { '@type': 'Country', name: 'United States' } },
  heroBgVideo: plumbingVideo,
  seoExtension: <PlumbingSeoContent />,
};

export default function PlumbingPage() { return <IndustryPage data={data} />; }
