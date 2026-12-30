import { Link } from 'react-router-dom';
import BlogTemplate from './BlogTemplate';
import type { BlogPostData } from './BlogTemplate';

const data: BlogPostData = {
  slug: 'google-ads-home-services',
  title: 'Google Ads for Home Service Contractors: The 2026 Playbook',
  metaTitle: 'Google Ads for Contractors: 2026 Playbook',
  metaDescription: 'LSA vs Search Ads, keyword strategy by trade, and conversion tracking. The Google Ads playbook for contractors who want to track every dollar to a booked job.',
  publishDate: '2026-03-05',
  readTime: '16 min read',
  category: 'Paid Ads',
  relatedPosts: [
    { title: 'The Complete Guide to Google Business Profile for Contractors', slug: 'google-business-profile-contractors', category: 'Local SEO' },
    { title: '15 Proven Lead Generation Strategies for Contractors', slug: 'contractor-lead-generation-strategies', category: 'Lead Generation' },
    { title: 'How AI Search Is Changing How Homeowners Find Contractors', slug: 'ai-search-contractors-2026', category: 'AI Search' },
  ],
  content: (
    <>
      <p>
        Google Ads remains the fastest way for contractors to generate leads on demand. Unlike SEO, which compounds over months, a well-built Google Ads campaign can produce qualified phone calls within 48 hours of launch. But "fast" does not mean "easy." Most contractors waste 30 to 50 percent of their ad spend on poorly structured campaigns, wrong keyword targeting, and missing conversion tracking.
      </p>
      <p>
        This playbook covers everything a home service business needs to know about Google Ads in 2026: the three ad types that matter, how to structure campaigns by trade, budget allocation formulas, keyword strategy, conversion tracking, and the benchmarks you should be measuring against.
      </p>

      <h2>The Three Google Ad Types That Matter for Contractors</h2>

      <h3>1. Google Local Services Ads (LSA)</h3>
      <p>
        Local Services Ads appear at the very top of Google search results, above traditional search ads and above the Map Pack. They show your business name, star rating, years in business, and a "Google Guaranteed" or "Google Screened" badge. You pay per lead, not per click, which means you only pay when a homeowner actually calls or messages you through the ad.
      </p>
      <p>
        For most contractors, LSAs should be your first investment. They have the lowest cost per lead in most markets ($15 to $45 per lead depending on trade and location), the highest trust signal (the Google badge), and the simplest management requirements. To run LSAs, you need to pass Google's background check and verification process, which typically takes 2 to 4 weeks.
      </p>
      <p>
        LSA cost per lead by trade (2026 averages): Plumbing $18 to $35, HVAC $22 to $45, Roofing $25 to $50, Electrical $15 to $30, Landscaping $12 to $25, Remodeling $30 to $55. These vary significantly by market. Los Angeles and New York will be on the high end; smaller metros will be lower.
      </p>

      <h3>2. Google Search Ads (PPC)</h3>
      <p>
        Traditional pay-per-click search ads appear below LSAs but above organic results. You bid on specific keywords ("AC repair Phoenix," "emergency plumber near me") and pay each time someone clicks your ad. Search ads give you more control over messaging, landing pages, and targeting than LSAs.
      </p>
      <p>
        Search ads are ideal for targeting specific services, running seasonal campaigns, and capturing high-intent emergency searches. They are also essential for contractors in competitive markets where LSA slots are saturated. <Link to="/services/paid-ads">Our paid advertising service</Link> combines LSA and Search Ads into an integrated system that maximizes lead volume while minimizing cost per acquisition.
      </p>

      <h3>3. Performance Max (PMax) Campaigns</h3>
      <p>
        Performance Max is Google's AI-driven campaign type that runs ads across Search, Display, YouTube, Gmail, Maps, and Discovery simultaneously. For contractors, PMax campaigns are best used as a supplement to LSA and Search campaigns, not a replacement. PMax excels at remarketing (showing ads to people who already visited your website) and expanding reach into new audiences.
      </p>

      <h2>Campaign Structure by Trade</h2>
      <p>
        The biggest mistake contractors make with Google Ads is running a single campaign with all their keywords lumped together. Effective campaigns are organized by service type, with tight keyword groups and dedicated landing pages.
      </p>

      <h3>Campaign structure for a <Link to="/industries/roofing">roofing contractor</Link></h3>
      <ul>
        <li><strong>Campaign 1: Roof Replacement</strong> - Keywords: roof replacement [city], new roof cost, reroof, shingle replacement. Landing page: dedicated roof replacement page.</li>
        <li><strong>Campaign 2: Roof Repair</strong> - Keywords: roof repair [city], roof leak repair, emergency roof repair, storm damage roof. Landing page: dedicated repair page.</li>
        <li><strong>Campaign 3: Commercial Roofing</strong> - Keywords: commercial roofing [city], flat roof repair, commercial roof replacement. Landing page: commercial services page.</li>
        <li><strong>Campaign 4: Brand Defense</strong> - Keywords: your company name, misspellings, reviews. Prevents competitors from bidding on your brand.</li>
      </ul>

      <h3>Campaign structure for an <Link to="/industries/hvac">HVAC contractor</Link></h3>
      <ul>
        <li><strong>Campaign 1: AC Repair/Service</strong> - Keywords: AC repair [city], AC not working, air conditioner repair near me. Seasonal: heavy in summer.</li>
        <li><strong>Campaign 2: AC Installation</strong> - Keywords: AC installation [city], new AC unit cost, AC replacement. Higher ticket, year-round.</li>
        <li><strong>Campaign 3: Heating</strong> - Keywords: furnace repair [city], heater not working, heating service. Seasonal: heavy in winter.</li>
        <li><strong>Campaign 4: Emergency HVAC</strong> - Keywords: emergency AC repair, 24 hour HVAC, HVAC emergency. High intent, high CPC, high conversion.</li>
      </ul>

      <h3>Campaign structure for a <Link to="/industries/plumbing">plumbing company</Link></h3>
      <ul>
        <li><strong>Campaign 1: Emergency Plumbing</strong> - Keywords: emergency plumber [city], plumber near me now, burst pipe, water leak. Highest urgency category.</li>
        <li><strong>Campaign 2: Drain Services</strong> - Keywords: drain cleaning [city], clogged drain, sewer line repair. Medium urgency.</li>
        <li><strong>Campaign 3: Water Heater</strong> - Keywords: water heater installation [city], water heater replacement, tankless water heater. Higher ticket.</li>
        <li><strong>Campaign 4: General Plumbing</strong> - Keywords: plumber [city], plumbing services, faucet repair, toilet repair. Broad coverage.</li>
      </ul>

      <h2>Budget Allocation: How Much to Spend and Where</h2>
      <p>
        The right budget depends on your market size, competition level, and growth goals. Here are general guidelines for contractors at different stages:
      </p>

      <h3>Starting out ($1,500 to $3,000 per month)</h3>
      <p>
        Allocate 70% to LSAs and 30% to a single high-intent Search campaign. Focus on your most profitable service in your primary city. Do not spread thin. Dominate one niche before expanding.
      </p>

      <h3>Growing ($3,000 to $7,000 per month)</h3>
      <p>
        Split 50% LSA, 40% Search (2 to 3 campaigns), and 10% remarketing. Expand into secondary services and neighboring cities. Start testing different ad copy and landing pages.
      </p>

      <h3>Scaling ($7,000 to $15,000+ per month)</h3>
      <p>
        Split 40% LSA, 45% Search (4 to 6 campaigns), and 15% PMax/remarketing. Full service-area coverage, all major services, competitive bidding on high-value keywords. At this level, you should be tracking ROI per campaign and per keyword.
      </p>

      <h2>Keyword Strategy: What to Bid On and What to Avoid</h2>
      <p>
        Not all keywords are created equal. The goal is to bid on keywords with high commercial intent (the person is ready to hire) and avoid keywords with informational intent (the person is just researching).
      </p>

      <h3>High-intent keywords (bid aggressively)</h3>
      <ul>
        <li>"[service] + [city]" - e.g., "roof replacement Dallas," "plumber Chicago"</li>
        <li>"[service] + near me" - e.g., "HVAC repair near me," "electrician near me"</li>
        <li>"[service] + emergency" - e.g., "emergency plumber," "24 hour AC repair"</li>
        <li>"[service] + cost/price" - e.g., "roof replacement cost," "AC installation price"</li>
        <li>"best + [service] + [city]" - e.g., "best roofer in Phoenix"</li>
      </ul>

      <h3>Low-intent keywords (avoid or bid low)</h3>
      <ul>
        <li>"how to" queries - "how to fix a leaky faucet" (DIY intent)</li>
        <li>"jobs" or "careers" - "plumbing jobs Dallas" (job seekers, not customers)</li>
        <li>Broad informational - "types of roofing materials" (research phase)</li>
        <li>Competitor names - Unless running a specific competitor conquest campaign</li>
      </ul>

      <h3>Negative keywords are critical</h3>
      <p>
        Add negative keywords to prevent your ads from showing for irrelevant searches. Common negative keywords for contractors: "DIY," "jobs," "salary," "training," "school," "free," "cheap," "used." Review your search terms report weekly and add new negatives as they appear.
      </p>

      <h2>Conversion Tracking: The Non-Negotiable</h2>
      <p>
        If you are not tracking conversions, you are flying blind. Conversion tracking tells you which keywords, ads, and campaigns produce actual leads, not just clicks. For contractors, the primary conversions to track are:
      </p>
      <ul>
        <li><strong>Phone calls:</strong> Track calls from ads using Google's call forwarding numbers. Set a minimum call duration threshold (usually 60 seconds) to filter out accidental calls.</li>
        <li><strong>Form submissions:</strong> Track every contact form submission on your website as a conversion.</li>
        <li><strong>Click-to-call:</strong> Track when someone clicks your phone number on your website after arriving via an ad.</li>
        <li><strong>Chat interactions:</strong> If you use live chat or a chatbot, track initiated conversations as conversions.</li>
      </ul>
      <p>
        Without conversion tracking, you are optimizing for clicks, not leads. A keyword might generate 100 clicks and zero calls. Another might generate 10 clicks and 8 calls. Without tracking, you would never know the difference and would keep spending on the wrong keywords.
      </p>

      <h2>Landing Pages: Where Most Contractors Lose Money</h2>
      <p>
        Sending ad traffic to your homepage is one of the most expensive mistakes in contractor marketing. Your homepage is designed for general visitors. Your ad traffic needs a page specifically designed to convert that specific search intent into a phone call or form submission.
      </p>
      <p>
        A high-converting contractor landing page includes: a headline that matches the search query, your phone number prominently displayed, a short form (name, phone, zip code, service needed), trust signals (reviews, badges, years in business), before/after photos, a clear call to action, and fast load speed (under 3 seconds). <Link to="/services/web-design">Our web design service</Link> builds conversion-engineered landing pages for every campaign.
      </p>

      <h2>ROI Benchmarks for Contractor Google Ads</h2>
      <p>
        Here are the benchmarks FAAXA targets for contractor Google Ads campaigns. These represent "good" performance in competitive markets across the United States.
      </p>

      <h3>Cost per lead (CPL) targets by trade</h3>
      <ul>
        <li>Roofing: $25 to $75 (replacement leads higher, repair leads lower)</li>
        <li>HVAC: $20 to $60 (emergency and installation leads higher)</li>
        <li>Plumbing: $15 to $45 (emergency leads often convert at lower CPL)</li>
        <li>Electrical: $15 to $40</li>
        <li>Landscaping: $10 to $30</li>
        <li>Remodeling: $35 to $90 (higher ticket, higher CPL acceptable)</li>
      </ul>

      <h3>Return on ad spend (ROAS) targets</h3>
      <p>
        For most contractor businesses, a well-optimized Google Ads campaign should deliver 5x to 12x ROAS. That means for every $1,000 spent on ads, you should generate $5,000 to $12,000 in revenue from those leads. ROAS varies by trade, average ticket size, and close rate.
      </p>

      <h2>Common Google Ads Mistakes Contractors Make</h2>

      <h3>1. No conversion tracking</h3>
      <p>We see this in over 60% of contractor accounts we audit. Without conversion tracking, you cannot optimize. You are guessing.</p>

      <h3>2. Sending all traffic to the homepage</h3>
      <p>Each campaign needs a dedicated landing page. Homepage bounce rates from ad traffic typically exceed 70%. Dedicated landing pages convert at 15 to 25%.</p>

      <h3>3. Ignoring negative keywords</h3>
      <p>Without negative keywords, your ads show for irrelevant searches. We have seen contractors pay for clicks on "plumbing school near me" and "how to install a toilet yourself."</p>

      <h3>4. Setting it and forgetting it</h3>
      <p>Google Ads requires weekly management. Bid adjustments, negative keyword additions, ad copy testing, and budget reallocation based on performance data. Automated bidding helps, but human oversight is still essential.</p>

      <h3>5. Not tracking offline conversions</h3>
      <p>Many contractor leads convert over the phone, not online. If you are not feeding phone call data back into Google Ads, the algorithm cannot optimize for your actual best leads.</p>

      <h2>Getting Started with Google Ads</h2>
      <p>
        If you are a contractor who has not yet invested in Google Ads, or if you are running ads but not seeing the returns you expected, here is the recommended starting sequence:
      </p>
      <ol>
        <li>Set up Google Ads conversion tracking (phone calls and form submissions)</li>
        <li>Launch Local Services Ads and get Google Guaranteed</li>
        <li>Build one Search campaign for your highest-value service</li>
        <li>Create a dedicated landing page for that campaign</li>
        <li>Run for 30 days, analyze performance, and iterate</li>
        <li>Expand to additional campaigns as budget and data allow</li>
      </ol>
      <p>
        At FAAXA, <Link to="/services/paid-ads">our paid advertising service</Link> handles all of this: campaign setup, keyword research, landing page creation, conversion tracking, and ongoing optimization. We manage Google Ads for contractors across the United States in markets from New York to Los Angeles, Dallas to Seattle, and everywhere in between. <Link to="/contact">Book a free strategy call</Link> and we will audit your current ad performance (or build a plan from scratch if you are just starting out).
      </p>
    </>
  ),
};

export default function BlogPost3() {
  return <BlogTemplate data={data} />;
}
