import ServiceTemplate, { ServiceData } from './ServiceTemplate';

/**
 * Long-form SEO content for the lead generation page.
 * Targets: roofing / hvac / plumbing / contractor lead generation.
 */
function LeadGenerationSeo() {
  return (
    <>
      <section className="relative z-10 bg-white py-14 sm:py-20 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-6">
              Leads are not the problem. Booked jobs are.
            </h2>
            <div className="space-y-5 text-zinc-600 leading-relaxed">
              <p>
                Every contractor we meet has already tried lead generation. Most have a folder of
                invoices from vendors who sold them &ldquo;exclusive&rdquo; leads that three
                competitors also bought, form fills with the wrong phone number, or appointments that
                never confirmed. The problem was never lead volume. It is that nobody owned the
                outcome.
              </p>
              <p>
                Contractor lead generation is the whole path from a homeowner searching for your trade
                to a booked job on your calendar. That includes ranking for the searches they make,
                catching them the moment they enquire, following up on estimates that were never
                answered, and reporting on cost per booked job rather than cost per click.
              </p>
              <h3 className="text-xl font-bold text-zinc-950 pt-4">What we actually build</h3>
              <ul className="space-y-4">
                <li>
                  <strong className="text-zinc-950">Search-led demand.</strong> Organic and paid search
                  capture people already looking for your trade in your service area. Nothing else
                  converts like a homeowner typing <em>roof repair near me</em> after a storm.
                </li>
                <li>
                  <strong className="text-zinc-950">Speed to lead.</strong> The first business to
                  respond wins the majority of these jobs. New enquiries are routed to a phone that
                  gets answered, day or night.
                </li>
                <li>
                  <strong className="text-zinc-950">Follow-up that runs without you.</strong> Most
                  contractors give up after one call. SMS and email sequences keep working on every
                  unconverted estimate for months.
                </li>
                <li>
                  <strong className="text-zinc-950">Cost per booked job, reported honestly.</strong> Not
                  impressions, not clicks, not leads. The number that decides whether the programme
                  stays.
                </li>
              </ul>
              <h3 className="text-xl font-bold text-zinc-950 pt-4">Lead generation for your trade</h3>
              <p>
                The channels are similar across the trades. The timing, the sales cycle and what counts
                as a good job are not.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const data: ServiceData = {
  slug: 'lead-generation',
  metaTitle: 'Lead Generation for Contractors',
  metaDescription:
    'Contractor lead generation that turns searches into booked jobs. Built for roofing, HVAC and plumbing companies. Pay for results, not impressions.',
  heroEyebrow: 'Contractor lead generation',
  heroHeadline: 'Contractor lead generation that turns searches into booked jobs.',
  heroSub:
    'Ranking is the easy half. We build the full path from the search that starts it to the estimate that closes it, so the enquiries your website produces actually land on your calendar.',
  heroCtaText: 'Get my free growth plan',
  heroBgColor: '#0b1a33',
  heroAccentWord: 'booked jobs',
  heroNoOverlay: true,
  stats: [
    { value: 'Owned', label: 'Leads are yours', sub: 'Built on your website and Google Business Profile' },
    { value: 'First', label: 'Response wins', sub: 'The business that answers first takes most of these jobs' },
    { value: 'Per job', label: 'How we report', sub: 'Cost per booked job rather than clicks or impressions' },
  ],
  whyHeadline: 'Ranking without follow-up fills an inbox. Follow-up without ranking has nothing to work with.',
  whyBody: (
    <>
      <p>
        Most contractors are doing one half of this and wondering why the phone is quiet. Either they
        rank reasonably well and lose the enquiries to whoever called back faster, or they have a solid
        follow-up process and almost no enquiries to run it on.
      </p>
      <p>
        We build both halves together, for your trade and your service area, and then hold ourselves to
        the only number that matters: how many of these became booked jobs.
      </p>
    </>
  ),
  benefits: [
    { title: 'Search-led demand', desc: 'Capture people already looking for your trade in your service area, where buying intent is highest.' },
    { title: 'Speed to lead', desc: 'New enquiries routed to a phone that gets answered, so you are first rather than fourth.' },
    { title: 'Follow-up that runs itself', desc: 'SMS and email sequences that keep working on every unconverted estimate for months.' },
    { title: 'Honest reporting', desc: 'Cost per booked job, not impressions or clicks. The number that decides whether this stays.' },
  ],
  componentsHeadline: 'Contractor lead generation, built around your trade.',
  components: [
    { title: 'Roofing lead generation', desc: 'Storm-response campaigns plus evergreen replacement and repair demand, with every enquiry tracked to a booked estimate.' },
    { title: 'HVAC lead generation', desc: 'Maintenance-plan campaigns that smooth the shoulder months and financing-led messaging for high-ticket replacements.' },
    { title: 'Plumbing lead generation', desc: 'Emergency-intent capture around the clock, plus planned-replacement work that fills the diary when you want it filled.' },
    { title: 'Estimates and follow-up', desc: 'Sequences that re-contact every quote that went cold. Most contractors leave a significant share of revenue in unconverted estimates.' },
  ],
  // Deliberately empty: this page has no case studies of its own yet.
  // The template skips the section entirely when the array is empty.
  results: [],
  faqs: [
    { q: 'What is contractor lead generation?', a: `Contractor lead generation is the whole path from a homeowner searching for your trade to a booked job on your calendar. That includes ranking for the searches they make, catching them the moment they enquire, following up on estimates that were never answered, and reporting on cost per booked job rather than cost per click.` },
    { q: 'How is lead generation different from SEO?', a: `SEO earns you visibility for searches people already make. Lead generation is everything that happens after that: speed to lead, estimate follow-up, and reactivation of quotes that went cold. SEO without lead generation fills an inbox. Lead generation fills the calendar.` },
    { q: 'Which trades do you do lead generation for?', a: `Roofing, HVAC and plumbing are where we work most, alongside the wider home service trades. The channels and the follow-up sequences are built around your sales cycle, not adapted from a general agency template.` },
    { q: 'How quickly does contractor lead generation produce jobs?', a: `Paid search usually produces calls in the first two weeks. Organic search takes 60 to 90 days before it moves meaningfully and then compounds. Follow-up systems start recovering dormant estimates within days, because that demand already exists in your database.` },
    { q: 'Do I have to buy leads from you?', a: `No. We do not sell leads. We build and run the system that generates them for you, on your own website and your own Google Business Profile, so the enquiries are yours and the asset keeps working.` },
  ],
  ctaHeadline: 'Find out what your market is costing you.',
  ctaBody:
    'We will audit your current visibility, map the competitors outranking you, and build a 90-day plan for your trade and service area. Free, and no commitment.',
  ctaButtonText: 'Book a 30-minute strategy call',
  serviceSchema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Contractor Lead Generation',
    provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    description:
      'Lead generation for roofing, HVAC and plumbing contractors, including search-led demand, speed to lead, estimate follow-up and cost-per-booked-job reporting.',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: 'Lead Generation for Contractors',
  },
  seoExtension: <LeadGenerationSeo />,
};

export default function LeadGenerationPage() {
  return <ServiceTemplate data={data} />;
}
