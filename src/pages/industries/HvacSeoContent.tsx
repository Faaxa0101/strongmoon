import React from 'react';
import { Link } from 'react-router-dom';
import { Section, Eyebrow, H2, H3, P, List } from './seoContentKit';

/**
 * Long-form body for /industries/hvac.
 *
 * Cluster this page is built to cover (US monthly volume / KD):
 *   hvac lead generation 880 / 0     hvac marketing agency 880 / 11
 *   hvac seo             480 / 18    hvac marketing        (broad head term)
 *   marketing for hvac companies     hvac website design
 *   local services ads for hvac      hvac google ads
 *
 * One page for the whole cluster. Splitting these into separate thin pages
 * makes them compete with each other, which is the failure mode this site
 * already has on its 602 location pages.
 */
export default function HvacSeoContent() {
  return (
    <>
      <Section tone="zinc">
        <Eyebrow>HVAC SEO</Eyebrow>
        <H2>HVAC SEO that survives the shoulder months</H2>
        <P>
          HVAC SEO is the work of being found at the two moments that matter:
          when equipment fails and the homeowner calls whoever appears first, and
          when a system is old enough that replacement is being researched
          rather than avoided. Those are different searches, on different days,
          with different levels of patience, and a page built for one of them
          will not win the other.
        </P>
        <P>
          Most HVAC marketing fails for a structural reason rather than a
          technical one. The company invested in visibility for cooling season,
          had a good summer, and then watched the phone go quiet in October.
          Nothing broke. The system was simply built for one of the two
          businesses the company actually runs.
        </P>
        <P>
          The version that works treats heating and cooling as two campaigns
          sharing one brand, and adds a third track that most contractors ignore:
          the maintenance and efficiency conversation that produces work in the
          months when nothing is broken.
        </P>
      </Section>

      <Section>
        <Eyebrow>The structural problem</Eyebrow>
        <H2>HVAC is two businesses wearing one logo</H2>
        <P>
          A heating company and a cooling company have different peak months,
          different failure modes, different emergency language, and different
          equipment cycles. Running one campaign for both guarantees that half
          the year is under-served.
        </P>

        <H3>Cooling season: fast, reactive, price-sensitive</H3>
        <P>
          When the air conditioning stops in July, the homeowner is not
          researching. They are calling. The decision window is minutes, the
          winning factor is who appears at the top of the map and answers the
          phone, and the losing factor is a contact form that replies in the
          morning.
        </P>

        <H3>Heating season: slower, larger, more considered</H3>
        <P>
          A failed furnace in January is equally urgent, but heating season also
          carries a larger share of planned replacement work because homeowners
          think about efficiency and safety before winter rather than in the
          middle of summer. That produces a longer research window, more
          comparison, and more sensitivity to financing and rebates.
        </P>

        <H3>The third track nobody markets</H3>
        <P>
          Between the two peaks sit the months that decide whether an HVAC
          company has a stable year: maintenance agreements, tune-ups, efficiency
          upgrades, and the slow-burn replacement research that happens when
          someone reads their utility bill in April. Contractors who only run
          emergency campaigns have no answer for those months, and the crew goes
          quiet on schedule.
        </P>
        <P>
          This is the single most useful thing to understand about marketing for
          HVAC companies: the money is not only in the emergency. It is in owning
          the maintenance conversation that produces the emergency call next
          year, from a customer who already trusts you.
        </P>
      </Section>

      <Section tone="zinc">
        <Eyebrow>What we run</Eyebrow>
        <H2>What an HVAC marketing agency actually does</H2>
        <P>
          When contractors compare HVAC marketing agencies, the difference is
          almost never the channel list. Everyone offers SEO, ads, and a website.
          The difference is whether the work is sequenced around seasonality and
          whether anyone is accountable for booked calls rather than impressions.
        </P>

        <H3>1. Seasonal campaign architecture</H3>
        <P>
          Two calendar tracks, planned before the season rather than during it.
          Cooling campaigns staged for the first heat event, heating campaigns
          staged for the first cold snap, and shoulder campaigns running
          maintenance and efficiency offers in between. A campaign that starts
          when the heat wave starts has already missed the demand.
        </P>

        <H3>2. Google Business Profile and the Map Pack</H3>
        <P>
          For emergency HVAC searches the profile usually outranks the website.
          Correct primary category, genuine service areas, seasonal photos,
          review velocity, and a questions section that answers what homeowners
          actually ask. This is the highest-leverage surface in the trade and the
          one most often left half-finished.
        </P>

        <H3>3. Service and equipment pages that match intent</H3>
        <P>
          AC repair, furnace repair, heat pump installation, ductwork, indoor air
          quality, and commercial service are separate pages with separate proof.
          A single &ldquo;services&rdquo; page cannot rank for all of them, and a
          generic replacement page converts poorly against a homeowner comparing
          three quotes.
        </P>

        <H3>4. Paid search and Local Services Ads</H3>
        <P>
          Google Local Services Ads carry the Google Guaranteed badge and sit
          above the Map Pack for many emergency queries. They require licence and
          insurance verification, which is a barrier most competitors will not
          clear. We run LSA where it is available and Search Ads for the terms it
          does not cover, with call tracking wired to both.
        </P>

        <H3>5. Speed to lead and after-hours handling</H3>
        <P>
          An HVAC enquiry that is not answered within minutes is usually a lost
          job, not a delayed one. Routing, after-hours coverage, and missed-call
          text-back are part of the build, not an afterthought.
        </P>

        <H3>6. Technical health and page speed</H3>
        <P>
          HVAC sites carry equipment galleries, rebate tables, and financing
          widgets, which makes them slow by default. We keep mobile load fast
          because the emergency search happens on a phone, often on a weak
          connection, always in a hurry.
        </P>

        <H3>7. Reporting on booked calls</H3>
        <P>
          Calls, forms, booked service visits, and replaced equipment — not
          sessions. If an HVAC marketing agency cannot separate an emergency
          repair call from a maintenance enquiry, they cannot tell you what your
          money bought.
        </P>
      </Section>

      <Section>
        <Eyebrow>Search demand</Eyebrow>
        <H2>HVAC SEO: the searches that precede a service call</H2>
        <P>
          HVAC search demand splits cleanly by urgency, and the split determines
          what the page has to do. Getting this wrong is why HVAC SEO sometimes
          produces traffic that never becomes work.
        </P>

        <div className="overflow-x-auto -mx-4 sm:mx-0 mb-6">
          <table className="w-full text-sm border-collapse min-w-[520px]">
            <thead>
              <tr className="text-left border-b border-zinc-200">
                <th className="py-3 pr-4 font-bold text-zinc-950">Intent</th>
                <th className="py-3 pr-4 font-bold text-zinc-950">Typical searches</th>
                <th className="py-3 font-bold text-zinc-950">What has to be true</th>
              </tr>
            </thead>
            <tbody className="text-zinc-600">
              <tr className="border-b border-zinc-100 align-top">
                <td className="py-3 pr-4 font-semibold text-zinc-900">Emergency</td>
                <td className="py-3 pr-4">ac not cooling, furnace not igniting, emergency hvac</td>
                <td className="py-3">Visible phone number, service area, and evidence you answer at night.</td>
              </tr>
              <tr className="border-b border-zinc-100 align-top">
                <td className="py-3 pr-4 font-semibold text-zinc-900">Replacement</td>
                <td className="py-3 pr-4">heat pump installation, new ac unit, furnace replacement</td>
                <td className="py-3">Financing, rebates, manufacturer certification, completed installs.</td>
              </tr>
              <tr className="border-b border-zinc-100 align-top">
                <td className="py-3 pr-4 font-semibold text-zinc-900">Maintenance</td>
                <td className="py-3 pr-4">ac tune up, furnace service, hvac maintenance plan</td>
                <td className="py-3">A clear recurring offer and a reason to book before the season starts.</td>
              </tr>
              <tr className="border-b border-zinc-100 align-top">
                <td className="py-3 pr-4 font-semibold text-zinc-900">Efficiency</td>
                <td className="py-3 pr-4">seer2 explained, heat pump rebate, tax credit hvac</td>
                <td className="py-3">Answer the regulation and rebate question properly, then link to replacement.</td>
              </tr>
              <tr className="align-top">
                <td className="py-3 pr-4 font-semibold text-zinc-900">Commercial</td>
                <td className="py-3 pr-4">commercial hvac contractor, rooftop unit service</td>
                <td className="py-3">Separate page entirely: different buyer, contract terms, and proof.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <P>
          The efficiency tier is worth more than it looks. Refrigerant transitions
          and efficiency standards have turned a technical subject into a consumer
          search, and homeowners researching rebates are already close to a
          replacement decision. Contractors who explain it clearly capture
          demand that competitors reduce to a slogan.
        </P>
      </Section>

      <Section tone="zinc">
        <Eyebrow>The off-season</Eyebrow>
        <H2>Shoulder months are a list problem before they are an SEO problem</H2>
        <P>
          Every HVAC company already owns the cheapest lead source available: the
          customers it has served. Marketing to that list in the shoulder months
          produces work without competing for a single new click, and it is
          routinely left unused.
        </P>
        <P>
          What we build into the system: maintenance agreement campaigns timed to
          the change of season, reminder sequences for equipment approaching its
          service window, and reactivation of quotes that were never closed
          because the homeowner was not ready at the time.
        </P>
        <P>
          <Link to="/services/lead-reactivation" className="text-primary-600 font-semibold hover:underline">
            Lead reactivation
          </Link>{' '}
          covers the mechanics. In HVAC it is usually the fastest return in the
          whole programme, because the demand already exists in your database and
          nobody is competing for it.
        </P>
      </Section>

      <Section>
        <Eyebrow>The second half</Eyebrow>
        <H2>HVAC lead generation: the four-minute window</H2>
        <P>
          HVAC lead generation is the discipline of converting an enquiry into a
          dispatched call. The physics are simple and unforgiving: in an emergency,
          the first company to respond wins most of the work, and everything after
          that is a smaller share of a shrinking pool.
        </P>
        <List
          items={[
            <><strong className="text-zinc-950">Answer or lose.</strong> Missed calls during peak hours are the largest single leak in most HVAC businesses, and they are invisible because the caller never leaves a trace.</>,
            <><strong className="text-zinc-950">After-hours is not optional.</strong> Equipment fails at night and on weekends. If nobody answers, the homeowner calls the next result and does not come back.</>,
            <><strong className="text-zinc-950">Book the visit, not the enquiry.</strong> A form fill is not a lead. The measure is a scheduled service window with a name attached.</>,
            <><strong className="text-zinc-950">Follow up the unsold quotes.</strong> Replacement decisions stall for weeks. Without a sequence, most of those jobs go to whoever called back in week three.</>,
          ]}
        />
        <P>
          <Link to="/services/lead-generation" className="text-primary-600 font-semibold hover:underline">
            Contractor lead generation
          </Link>{' '}
          goes through the full build: routing, speed-to-lead measurement,
          estimate follow-up, and reporting on cost per booked job rather than
          cost per enquiry.
        </P>
      </Section>

      <Section tone="zinc">
        <Eyebrow>Local search</Eyebrow>
        <H2>Map Pack and Local Services Ads for HVAC</H2>
        <P>
          For local HVAC searches, the three Map Pack results sit above the
          organic listings on a phone, and Local Services Ads sit above those
          where they are available. Being fourth is functionally the same as
          being invisible for an emergency query.
        </P>
        <P>
          Getting into the pack is a relevance and prominence problem, and both
          are workable: correct categories and service areas, review volume
          concentrated in recent months, genuine job photography, and consistent
          business data wherever it appears. LSA adds a verification barrier —
          licence and insurance — which is precisely why it converts so well for
          contractors who clear it.
        </P>
        <P>
          <Link to="/services/local-seo" className="text-primary-600 font-semibold hover:underline">
            Local SEO for contractors
          </Link>{' '}
          covers the profile work, citations, and review systems in detail.
        </P>
      </Section>

      <Section>
        <Eyebrow>Website</Eyebrow>
        <H2>HVAC website design that converts at eleven at night</H2>
        <P>
          The typical HVAC website is designed for a boardroom presentation and
          used by someone standing in a hot hallway. That mismatch costs jobs.
        </P>
        <List
          items={[
            <><strong className="text-zinc-950">A call button that does not scroll away.</strong> On mobile, always reachable in one tap.</>,
            <><strong className="text-zinc-950">Service pages, not a service list.</strong> One page per major service, each with its own proof and its own call to action.</>,
            <><strong className="text-zinc-950">Financing and rebates above the fold on replacement pages.</strong> The homeowner is comparing cost, and hiding the answer sends them elsewhere.</>,
            <><strong className="text-zinc-950">Manufacturer certification visible.</strong> Factory authorisation is a trust signal and it is also a source of referral links.</>,
            <><strong className="text-zinc-950">Load speed measured on mobile data.</strong> Not on office wifi, where every HVAC site looks fast.</>,
          ]}
        />
        <P>
          <Link to="/services/web-design" className="text-primary-600 font-semibold hover:underline">
            Contractor website design
          </Link>{' '}
          covers the build standard we hold these pages to.
        </P>
      </Section>

      <Section tone="zinc">
        <Eyebrow>Timeline</Eyebrow>
        <H2>What the first 90 days look like</H2>
        <H3>Days 1&ndash;30</H3>
        <P>
          Profile corrections, call tracking, and after-hours routing installing.
          Service pages rebuilt for the highest-intent terms. Paid search can
          produce calls inside the first fortnight.
        </P>
        <H3>Days 31&ndash;60</H3>
        <P>
          Equipment and efficiency content published, review velocity running,
          internal links connecting service pages to the trade page. Map Pack
          movement usually appears here in less competitive suburbs.
        </P>
        <H3>Days 61&ndash;90</H3>
        <P>
          Second round of on-page work informed by which pages started moving,
          maintenance campaigns live ahead of the next season change, and link
          acquisition from manufacturer programmes and suppliers. Organic calls
          start reading as a trend rather than noise.
        </P>
        <P>
          Beyond ninety days the curve depends on how many established
          competitors sit in your metro. The sequence does not change. Only the
          pace does.
        </P>
      </Section>

      <Section>
        <Eyebrow>Next step</Eyebrow>
        <H2>HVAC marketing scoped to your market</H2>
        <P>
          We start by mapping what the HVAC companies you actually lose jobs to
          rank for in your service area. That tells us within a week whether your
          opportunity is the Map Pack, organic service pages, or paid search, and
          in what order to work them.
        </P>
        <p className="text-sm text-zinc-500">
          Related reading:{' '}
          <Link to="/blog/hvac-marketing-complete-guide" className="text-primary-600 font-semibold hover:underline">
            the HVAC marketing guide
          </Link>
          ,{' '}
          <Link to="/services/paid-ads" className="text-primary-600 font-semibold hover:underline">
            Google Ads for contractors
          </Link>
          , and{' '}
          <Link to="/services/reputation" className="text-primary-600 font-semibold hover:underline">
            reputation management
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
