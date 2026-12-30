import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import HvacSeoContent from './HvacSeoContent';
import hvacVideo from '../../faaxa_hvac.webm';

const data: IndustryData = {
  slug: 'hvac',
  trade: 'HVAC',
  tradeLower: 'HVAC',
  tradePlural: 'HVAC contractors',
  metaTitle: 'HVAC Marketing Agency & HVAC SEO',
  metaDescription: 'HVAC marketing agency built for contractors. HVAC SEO and lead generation that fill the dispatch board year-round, not only in peak season.',
  heroEyebrow: 'HVAC contractor marketing',
  heroHeadline: <>HVAC marketing that fills your <span className="text-blue-700">dispatch board</span> year-round.</>,
  heroSub: 'FAAXA builds the complete digital growth system for HVAC companies. Local SEO, paid ads, AI search visibility, and automated follow-up. All integrated, all tracked.',
  problemHeadline: 'Summer and winter fill your calendar. Spring and fall drain your crew.',
  problemBody: 'HVAC revenue lives and dies by temperature. The companies that break free from seasonal inconsistency are the ones that built a marketing system, not just a Google listing. FAAXA turns your off-season into a lead-generation period by capturing maintenance agreements, equipment upgrades, and early replacement inquiries year-round.',
  outcomes: [
    { title: 'Year-round lead flow', desc: 'Maintenance contracts and shoulder-season demand keep your techs busy even when temps are mild.' },
    { title: 'Higher average ticket', desc: 'Positioning and targeting that attracts replacement and install jobs, not just service calls.' },
    { title: 'Faster dispatch speed', desc: 'Emergency search visibility means your number is the first one found when the AC fails at 9pm.' },
    { title: 'Predictable pipeline', desc: `A dashboard that shows you exactly what's coming so you can staff accordingly.` },
  ],
  services: [
    { title: 'HVAC Lead Generation', desc: 'Maintenance-plan campaigns that smooth the shoulder months, financing-led messaging for high-ticket replacements, and tune-up offers that fill the schedule without discounting the work you want.' },
    { title: 'HVAC Local SEO', desc: 'Dominate "AC repair [city]", "HVAC installation near me", and emergency queries. We build your local authority so Google sends you calls before your competitors.' },
    { title: 'Google Ads for HVAC', desc: 'Emergency campaigns that turn on fast during heat waves and cold snaps, plus evergreen install campaigns with full revenue attribution.' },
    { title: 'HVAC Website Design', desc: 'A conversion-optimized site built for fast load times, mobile calls, and financing integrations that help you close larger replacement jobs.' },
    { title: 'AI Search Optimization', desc: 'When homeowners ask AI assistants for HVAC recommendations in your city, your company gets named. We engineer that visibility systematically.' },
    { title: 'Reputation Management', desc: 'Automated review collection after every service call. Build the review volume that makes you the obvious choice when customers compare options.' },
    { title: 'Seasonal Lead Campaigns', desc: 'Pre-season email and SMS campaigns to your past customer base, the highest-converting list you already own.' },
  ],
  results: [
    { client: 'HVAC Contractor · Phoenix, AZ', headline: 'Cooling season booked solid with record job volume', metrics: ['Google Ads ROAS: 9.4×', 'Booked jobs from paid search: +188%', 'Avg ticket size: up 34%'] },
    { client: 'HVAC Company · Columbus, OH', headline: 'Year-round leads. Slow months eliminated.', metrics: ['Off-season lead volume: +340%', 'Maintenance agreement signups: +89', 'Cost per booked job: $31'] },
  ],
  testimonials: [
    { quote: `Our slow months used to be brutal. Now we run maintenance campaigns through spring and fall and keep our techs busy. FAAXA built that system for us in the first 60 days.`, name: 'Aaron Tillman', role: 'Owner, Tillman HVAC · Columbus, OH' },
    { quote: `The emergency search ranking alone was worth the investment. We now show up first when someone's AC breaks at midnight. That's 6 to 8 extra calls a week we weren't getting before.`, name: 'Sandra Tran', role: 'Owner, Tran HVAC Services · Houston, TX' },
    { quote: `I've never had an agency that understood HVAC the way FAAXA does. They know the seasonal cycles, the margins, what a good job looks like. Completely different experience.`, name: 'Ray Dominguez', role: 'Owner, Dominguez Comfort Systems · Las Vegas, NV' },
  ],
   faqs: [
    { q: 'What should I look for in an HVAC marketing agency?', a: `Ask how they plan for seasonality. Generic agencies build one evergreen campaign and wonder why February is quiet. An HVAC marketing agency should show you a calendar that treats heating season and cooling season as two different businesses sharing one brand, and should report on booked calls rather than clicks.` },
    { q: 'How does HVAC SEO differ from paid ads for HVAC companies?', a: `HVAC SEO compounds. It takes 60 to 90 days to move but keeps producing without ongoing spend, which matters because HVAC customers do not buy often enough to make paid-only economics work. Paid ads produce calls in the first two weeks and cover the gaps while SEO builds.` },
    { q: 'What marketing works best for HVAC companies?', a: `The highest-converting channels for HVAC are Google Local Services Ads, local SEO and Map Pack, Google Search Ads for emergency terms, and reputation management. Combined with a strong website and follow-up automation, these create a system that produces leads in every season.` },
    { q: 'How do I get more HVAC leads in the off-season?', a: `Off-season lead generation for HVAC comes from maintenance contract campaigns, proactive outreach to past customers, content targeting early-replacement intent, and building email/SMS sequences that activate when temperature forecasts change. FAAXA builds all of this into your system from day one.` },
    { q: 'How quickly can I expect results from HVAC marketing?', a: `Paid campaigns typically produce leads within 7 to 14 days. Local SEO improvements show measurable movement within 60 to 90 days. By month 6, the compounding effect of all channels working together is significant.` },
    { q: 'Does FAAXA only work with HVAC companies?', a: `FAAXA works exclusively with contractors and home service businesses. We specialize deeply in trades like HVAC, roofing, plumbing, and landscaping. That focus means our playbooks are built for your specific sales cycle, seasonality, and customer type.` },
  ],
  schema: { '@context': 'https://schema.org', '@type': 'Service', name: 'HVAC Contractor Digital Marketing', provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' }, description: 'AI-powered digital marketing for HVAC contractors.', areaServed: { '@type': 'Country', name: 'United States' } },
  heroBgVideo: hvacVideo,
  heroBgOpacity: 80,
  seoExtension: <HvacSeoContent />,
};

export default function HVACPage() { return <IndustryPage data={data} />; }
