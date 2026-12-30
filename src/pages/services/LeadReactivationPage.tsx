import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import LeadReactivationSeo from './seo/LeadReactivationContent';
import LeadGrowthChart from '../../components/LeadGrowthChart';
import { Link } from 'react-router-dom';
import ServicePlans from './ServicePlans';
import { servicePricing } from '../../data/pricing';

const data: ServiceData = {
  slug: 'lead-reactivation',
  metaTitle: 'Lead Reactivation for Contractors & Builders',
  metaDescription: 'Your cold leads still have the problem. FAAXA\'s automated SMS and email sequences bring them back without lifting a finger. Built for contractors, builders and remodelers, and scoped to your list.',
  heroEyebrow: 'Lead reactivation and follow-up automation',
  heroHeadline: 'Your cold leads still have the problem. Make sure they call you.',
  heroSub: 'Every contractor has a database full of leads that went cold. Those prospects still have the problem. They have not hired anyone. FAAXA\'s automated reactivation system brings them back without you lifting a finger.',
  heroCtaText: 'See my reactivation opportunity',
  heroAccentWord: 'call',
  heroRightContent: <LeadGrowthChart />,
  stats: [
    { value: '8–12×', label: 'Follow-up touchpoints', sub: 'Across SMS, email, and CRM over 90 days' },
    { value: '90', label: 'Day reactivation window', sub: 'Timed sequences that re-open dormant leads' },
    { value: '4–8×', label: 'Higher response rate', sub: 'Vs generic email blasts. Contextual messaging wins.' },
  ],
  whyHeadline: 'Cold leads are not lost leads. They are paused decisions.',
  whyBody: (
    <>
      <p>If you have 200 to 500 leads sitting in your CRM that never converted, and 10% of them can be reactivated, and your average job value is $3,000, that is $60,000 to $150,000 sitting in a database you already paid to build. You paid $75 to $200 per lead to get those people into your pipeline. They did not say no. They went quiet. That is a fundamentally different situation, and it is recoverable.</p>
      <p>A lead goes cold for timing, not disinterest. The homeowner got busy, needed financing, was waiting for a better season, or was comparing quotes and then forgot. In almost none of those cases did they decide against the project or call a competitor. They paused. While they are paused, the contractor who follows up consistently is the one who gets the job when they resume. Most contractors follow up once or twice then write the lead off. That is the gap FAAXA fills.</p>
      <p>FAAXA's reactivation system sends 8 to 12 touchpoints across SMS and email over 90 days, each message personalized to the original job type, quote amount, and time elapsed. The messages feel like a person reaching out, not a mass blast, because they are contextual to what the prospect actually asked about. Response rates run 4 to 8 times higher than generic email campaigns. Reactivating one dormant list commonly produces more revenue than a full month of new lead acquisition.</p>
      <p>Reactivation fills the diary you already paid to build. To keep filling it with new work, pair it with <Link to="/services/paid-ads" className="text-blue-700 font-semibold hover:underline">Google Ads management for contractors</Link> for the demand that is searching today, and <Link to="/services/lead-generation" className="text-blue-700 font-semibold hover:underline">lead generation for contractors</Link> for the path from first enquiry to booked estimate.</p>
    </>
  ),
  benefits: [
    { title: 'Timing mismatch, not disinterest', desc: 'Most cold leads went quiet because of timing, not because they chose a competitor. They still have the problem and they are still looking for a solution.' },
    { title: 'No manual work required', desc: 'Once integrated with your CRM, sequences trigger automatically when leads go cold. No list management, no manual sending, no forgetting.' },
    { title: 'Personalized to job type', desc: 'Messages reference the original inquiry type, job size, and time elapsed. They feel personal because they are contextual, not generic mass blasts.' },
    { title: 'Works across channels', desc: 'SMS at optimal times, email nurture sequences, and CRM-triggered follow-ups across the channels where different prospect types respond best.' },
  ],
  componentsHeadline: 'A complete multi-channel reactivation system.',
  components: [
    { title: 'SMS reactivation sequences', desc: 'Text-based sequences deployed at day 3, 7, 14, and 30 after a lead goes cold. SMS is read far faster than email. Short, conversational messages that re-open dialogue without pressure.' },
    { title: 'Email nurture campaigns', desc: 'Multi-touch email sequences providing value: seasonal maintenance tips, financing options, and limited-time promotions that keep your brand present until the prospect is ready.' },
    { title: 'Quote expiry reminders', desc: 'Automated follow-up at 7, 14, and 30 days after quote delivery for any estimate that has not been responded to. Creates urgency and recovers 15 to 20% of quotes that would otherwise close silently.' },
    { title: 'Seasonal re-engagement', desc: 'Automated campaigns triggered by seasonal relevance: HVAC leads in spring and fall, roofing leads after storm events, exterior painting leads in spring. We time outreach when the need peaks.' },
    { title: 'CRM integration', desc: 'We integrate with ServiceTitan, Jobber, HubSpot, and any major platform to trigger sequences automatically based on lead status changes. No manual list exports required.' },
    { title: 'Performance tracking', desc: 'Full funnel reporting showing contacts enrolled, messages sent, responses received, appointments booked, and jobs closed from reactivated leads. Real revenue attribution.' },
  ],
  results: [
    {
      client: 'Roofing Contractor · Denver, CO',
      headline: '31 booked jobs recovered from a dormant CRM lead list',
      metrics: ['Cold leads in database: 847', 'Sequences deployed: 8-touch over 90 days', 'Reactivated to booked job: 31'],
    },
    {
      client: 'HVAC Company · Charlotte, NC',
      headline: '60 appointments booked from leads that had gone cold for 90+ days',
      metrics: ['Dormant leads enrolled: 214', 'Reactivated to appointment: 60', 'Response rate vs prior manual follow-up: 4× higher'],
    },
  ],
  faqs: [
    { q: 'What counts as a cold lead?', a: 'A cold lead is any contact in your database who inquired, received a quote, or expressed interest but has not been engaged in 14 or more days and has not converted to a booked job. This includes form submissions that were never contacted, phone inquiries that did not book, quotes sent but never responded to, and past customers who have not returned. Most contractor databases have 200 to 2,000 of these sitting idle.' },
    { q: 'What is the best follow-up timing for cold leads?', a: 'The optimal sequence we use runs at day 1, day 3, day 7, day 14, day 21, day 30, day 45, day 60, and day 90. SMS performs best at 7 to 8pm on weekdays and Saturday mornings. Email performs best Sunday evenings and Tuesday or Wednesday mornings. We handle all timing automatically.' },
    { q: 'Can this integrate with my existing CRM?', a: 'Yes. We integrate with ServiceTitan, Jobber, HouseCall Pro, FieldEdge, Salesforce, HubSpot, and most other major contractor CRMs via API or Zapier. Lead status changes in your CRM automatically trigger or pause reactivation sequences. No double data entry, no manual list exports.' },
    { q: 'Will automated follow-up feel spammy to my leads?', a: 'Not if done correctly. Our sequences are written to feel like a helpful person reaching out, not a mass blast. Messages reference the original inquiry type, use the prospect\'s name, and provide a genuine reason to respond. We include clear unsubscribe options and immediately suppress contacts who opt out. The goal is to be the most helpful business in their inbox.' },
    { q: 'How is lead reactivation different from email marketing?', a: 'Email marketing broadcasts the same message to everyone on a list. Lead reactivation is triggered automation: each message is based on that specific lead\'s history, inquiry type, quote amount, and time elapsed. It is contextual and individual rather than broadcast. The response rates are 4 to 8 times higher than generic email campaigns because the messages are relevant to what the prospect actually asked about.' },
  ],
  ctaHeadline: 'Find out how many jobs are sitting dormant in your database.',
  ctaBody: 'Tell us how many cold leads you have and we will map out the reactivation sequence for your trade, market, and job type.',
  ctaButtonText: 'Calculate my reactivation opportunity',
  serviceSchema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Lead Reactivation and Follow-Up Automation for Contractors',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description: 'Automated lead reactivation and follow-up systems for contractors. Recover cold leads with multi-channel SMS and email sequences.',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: 'Marketing Automation',
  },
  pricingSection: (
    <ServicePlans
      title="Start with a blast or automate permanently."
      subtitle="One-time campaign or ongoing automation. No percentage of revenue. Annual partnership. 90-day results guarantee."
      tiers={servicePricing.leadReactivation.tiers}
    />
  ),
  seoExtension: <LeadReactivationSeo />,
};

export default function LeadReactivationPage() {
  return <ServiceTemplate data={data} />;
}
