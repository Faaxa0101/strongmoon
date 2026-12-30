import ServiceTemplate, { ServiceData } from './ServiceTemplate';
import LeadReactivationSeo from './seo/LeadReactivationContent';
import LeadGrowthChart from '../../components/LeadGrowthChart';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { servicePricing } from '../../data/pricing';

function LeadReactivationPricing() {
  const check = (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="8" fill="#2563EB" fillOpacity="0.12" />
      <path d="M4.5 8l2.5 2.5 4.5-4.5" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const icons = [
    <svg key="b" className="w-5 h-5 text-blue-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 5h14M3 10h14M3 15h8" strokeLinecap="round"/></svg>,
    <svg key="l" className="w-5 h-5 text-blue-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    <svg key="p" className="w-5 h-5 text-blue-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 2v16M2 10h16M5.5 5.5l9 9M14.5 5.5l-9 9" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    <svg key="e" className="w-5 h-5 text-blue-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="7" height="7" rx="1.5"/><rect x="11" y="2" width="7" height="7" rx="1.5"/><rect x="2" y="11" width="7" height="7" rx="1.5"/><rect x="11" y="11" width="7" height="7" rx="1.5"/></svg>,
  ];

  const tiers = servicePricing.leadReactivation.tiers;

  return (
    <section className="relative z-10 bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1]">Start with a blast or automate permanently.</h2>
          <p className="text-zinc-500 mt-3 text-base max-w-xl">One-time campaign or ongoing automation. No percentage of revenue. Annual partnership. 90-day results guarantee.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {tiers.map((tier, i) => {
            const featured = !!tier.badge;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-2xl p-7 flex flex-col ${featured ? 'bg-zinc-950 text-white shadow-2xl' : 'bg-white border border-zinc-200'}`}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 bg-primary-500 text-zinc-900 text-[10px] font-black uppercase tracking-[0.15em] px-3.5 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor"><path d="M6 1l1.2 3.6H11L8.4 6.8l.9 3.6L6 8.6l-3.3 1.8.9-3.6L1 4.6h3.8z"/></svg>
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between mb-5">
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-lg font-bold tracking-tight ${featured ? 'text-white' : 'text-zinc-950'}`}>{tier.name}</h3>
                    <p className={`text-xs mt-1.5 leading-snug ${featured ? 'text-zinc-400' : 'text-zinc-500'}`}>{tier.bestFor}</p>
                  </div>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ml-3 ${featured ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
                    {icons[i]}
                  </div>
                </div>

                <div className="mb-6">
                  <span className={`text-2xl font-black tracking-tight ${featured ? 'text-white' : 'text-zinc-950'}`}>{tier.priceLabel}</span>
                  {tier.setupFee && tier.type !== 'one-time' && (
                    <p className={`text-xs mt-1 ${featured ? 'text-zinc-500' : 'text-zinc-400'}`}>+ ${tier.setupFee} one-time setup</p>
                  )}
                  {tier.type === 'one-time' && (
                    <p className={`text-xs mt-1 ${featured ? 'text-zinc-500' : 'text-zinc-400'}`}>One campaign, no recurring charge</p>
                  )}
                </div>

                {i === 1 || i === 2 || i === 3 ? (
                  i > 0 && tier.type !== 'one-time' && tiers[i - 1].type !== 'one-time' ? (
                    <p className={`text-xs font-semibold mb-4 flex items-center gap-1.5 ${featured ? 'text-blue-400' : 'text-blue-600'}`}>
                      <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5"/><path d="M5 7l2 2 2-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      Everything in {tiers[i - 1].name}, plus:
                    </p>
                  ) : (
                    <p className={`text-[10px] font-bold uppercase tracking-wider mb-4 ${featured ? 'text-zinc-500' : 'text-zinc-400'}`}>Package Details</p>
                  )
                ) : (
                  <p className={`text-[10px] font-bold uppercase tracking-wider mb-4 ${featured ? 'text-zinc-500' : 'text-zinc-400'}`}>Package Details</p>
                )}

                <ul className="space-y-2.5 flex-1 mb-7">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2">
                      {check}
                      <span className={`text-xs ${featured ? 'text-zinc-300' : 'text-zinc-700'}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact#contact-form"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                    featured
                      ? 'bg-primary-500 text-zinc-900 hover:bg-primary-400'
                      : 'bg-zinc-950 text-white hover:bg-zinc-800'
                  }`}
                >
                  Get started
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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
  pricingSection: <LeadReactivationPricing />,
  seoExtension: <LeadReactivationSeo />,
};

export default function LeadReactivationPage() {
  return <ServiceTemplate data={data} />;
}
