import React from 'react';
import ServiceSeoSection from '../../../components/ServiceSeoSection';

const cities = [
  'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia',
  'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville',
  'Fort Worth', 'Columbus', 'Charlotte', 'Indianapolis', 'San Francisco',
  'Seattle', 'Denver', 'Nashville', 'Oklahoma City', 'El Paso', 'Washington DC',
  'Boston', 'Las Vegas', 'Memphis', 'Louisville', 'Baltimore', 'Milwaukee',
  'Albuquerque', 'Tucson', 'Fresno', 'Sacramento', 'Mesa', 'Kansas City',
  'Atlanta', 'Omaha', 'Colorado Springs', 'Raleigh', 'Long Beach',
  'Virginia Beach', 'Minneapolis', 'Tampa', 'New Orleans', 'Arlington',
  'Bakersfield', 'Honolulu', 'Anaheim', 'Aurora', 'Santa Ana',
  'Corpus Christi', 'Riverside', 'Lexington', 'St Louis', 'Pittsburgh',
  'Anchorage', 'Stockton', 'Cincinnati', 'St Paul', 'Greensboro', 'Toledo',
  'Newark', 'Plano', 'Henderson', 'Lincoln', 'Buffalo', 'Fort Wayne',
  'Jersey City', 'Chula Vista', 'Orlando', 'St Petersburg', 'Norfolk',
  'Chandler', 'Laredo', 'Madison', 'Durham', 'Lubbock', 'Winston-Salem',
  'Garland', 'Glendale', 'Hialeah', 'Reno', 'Baton Rouge', 'Irvine',
  'Chesapeake', 'Scottsdale', 'North Las Vegas', 'Fremont', 'Gilbert',
  'San Bernardino', 'Birmingham', 'Rochester', 'Richmond', 'Spokane',
  'Des Moines', 'Montgomery', 'Modesto', 'Fayetteville', 'Tacoma',
  'Shreveport', 'Fontana', 'Moreno Valley', 'Akron', 'Yonkers',
  'Huntington Beach', 'Salt Lake City', 'Grand Rapids', 'Tallahassee',
  'Huntsville', 'Worcester', 'Providence', 'Knoxville', 'Chattanooga',
  'Fort Lauderdale', 'Miami', 'Portland', 'Detroit',
];

const relatedKeywords = [
  'contractor website design agency',
  'hvac company website design',
  'roofing contractor website builder',
  'plumbing website design and seo',
  'electrician website conversion optimization',
  'mobile first contractor website',
  'fast loading contractor website',
  'conversion optimized contractor website',
  'general contractor website design',
  'remodeling contractor website',
  'landscaping company website design',
  'local seo website for contractors',
  'contractor website with city landing pages',
  'webflow contractor website',
  'contractor website call tracking integration',
  'home services website design',
  'flooring contractor website design',
  'painting contractor website',
  'contractor website core web vitals',
  'contractor website google page speed',
  'before and after gallery website contractor',
  'contractor website schema markup',
];

export default function WebDesignContent() {
  return (
    <ServiceSeoSection
      heading="Contractor Website Design Built to Convert Visitors Into Booked Jobs"
      intro={[
        'A contractor website is not a brochure, a portfolio, or a social media profile. It is a sales machine, and it should be evaluated entirely on whether it converts visitors into phone calls and form submissions. FAAXA builds contractor websites engineered for conversion first and visual quality second, though in practice our sites achieve both. Every design decision from the layout of the hero section to the placement of the phone number to the length of the contact form is made based on its measured impact on the one metric that matters: how many visitors call you. Our contractor website portfolio averages an 11.7 percent conversion rate across all traffic, compared to a 2 to 3 percent industry average for typical contractor sites. That difference is not aesthetic. It is architectural.',
        'The reason most contractor websites fail to convert is that they were designed by people who understand visual design but not buyer psychology in the home services category. A homeowner deciding which plumber, roofer, or HVAC company to call is navigating a specific set of concerns: Is this company licensed? How long have they been in business? Are they insured? Will they show up on time? Do other homeowners recommend them? A website that does not address these concerns quickly and clearly, in the right order, loses the visitor before they ever reach a contact form. FAAXA\'s conversion architecture process maps exactly what a contractor\'s ideal customer needs to see and believe before calling, then builds the site structure to deliver that sequence efficiently and compellingly on both desktop and mobile.',
        'SEO is built into every FAAXA contractor website from day one, not added after the fact. The technical foundation includes schema markup for LocalBusiness and Service entities, optimized title tags and meta descriptions for every page, a clean heading hierarchy that Google can parse for topical relevance, image optimization with descriptive alt text, sub-2-second mobile load times through code-level performance work, and an internal linking architecture that distributes page authority across the site\'s most important service and location pages. This means a new contractor website from FAAXA does not need months of post-launch SEO remediation. It launches ranking-ready and begins accumulating organic visibility from the day it goes live.',
      ]}
      subsections={[
        {
          h3: 'Conversion Architecture for Contractor Websites',
          paragraphs: [
            'Conversion architecture is the discipline of organizing a website\'s information hierarchy to guide visitors toward a specific action as efficiently as possible. For contractor websites, that action is a phone call or a form submission. The conversion architecture principles FAAXA applies to every build start with visibility: the phone number must be visible without scrolling on any device, because a visitor who cannot immediately see how to contact you will leave. The hero section must establish credibility within three seconds through a combination of a clear service statement, a visual proof element like a project photo or a review count, and a prominent call to action.',
            'Beyond the hero, conversion architecture for contractor sites requires strategic placement of trust signals at every point in the page where a visitor might hesitate. After the initial service statement, they want to know how long you have been in business and whether you are licensed and insured. After seeing your service list, they want to know that other homeowners in their area have hired you and been satisfied. Before submitting a form, they want confirmation that you will respond quickly and that giving you their contact information will not result in a high-pressure sales experience. FAAXA places review counts, license badges, response time promises, and professional certification logos at each of these decision points, and A/B tests their placement to maximize conversion rate.',
          ],
        },
        {
          h3: 'Mobile-First Design for Roofing, HVAC, Plumbing, and Electrical Companies',
          paragraphs: [
            'More than 74 percent of contractor searches happen on mobile devices, and the majority of those searches are high-intent, meaning the homeowner is ready to call someone now. The mobile experience on a contractor website is not a secondary concern. It is the primary design surface. FAAXA designs every contractor site mobile-first, which means the mobile layout is designed and optimized before the desktop layout rather than the reverse. The result is a mobile experience where the phone number is a tap target large enough to activate accidentally on a smaller screen, where the contact form requires no zooming or horizontal scrolling, and where the page\'s most important content loads and renders completely in under two seconds.',
            'For emergency service contractors in particular, roofing after a storm, HVAC on a summer afternoon when the AC dies, plumbing when a pipe bursts, the mobile load time is not a UX metric. It is a direct conversion factor. A homeowner with a burst pipe who waits more than three seconds for your page to load has already started scrolling to the next result. FAAXA targets sub-2-second first contentful paint on mobile across all contractor builds, using image compression, CDN delivery, lazy loading, elimination of render-blocking JavaScript, and server response time optimization to achieve performance scores that translate to more calls captured from mobile traffic.',
          ],
        },
        {
          h3: 'Local SEO Architecture Built Into Every Page',
          paragraphs: [
            'Contractor websites that rank in local search share common architectural features that must be built in from the beginning rather than retrofitted. FAAXA implements the full set of these features on every build: a dedicated service page for each major trade or service offering, location-specific landing pages targeting each city and neighborhood in the service area, breadcrumb navigation that communicates site structure to search engines, internal links from city pages to service pages and from service pages to the home page, and footer elements that reinforce service area geography and contact information.',
            'Schema markup is implemented at multiple levels across every FAAXA contractor site. LocalBusiness schema on the homepage communicates the business name, address, phone, service area, hours, and category to Google. Service schema on each service page links the service offering to the geographic area where it is provided. Review schema on testimonial pages adds rich snippet eligibility. FAQ schema on service pages creates the opportunity for AI citation and Google featured snippet appearances. BreadcrumbList schema on every page communicates site hierarchy. This layered schema approach ensures that Google, and the AI search platforms that increasingly use schema as a primary entity classification signal, understands exactly what your contracting business does and where it does it.',
          ],
        },
        {
          h3: 'Before and After Galleries and Visual Social Proof',
          paragraphs: [
            'Visual proof of work quality is the most powerful trust signal available to contractors, and it is dramatically underutilized on most contractor websites. A homeowner deciding which remodeling contractor, roofing company, or landscaper to hire wants to see the actual work. Before-and-after photo galleries communicate quality, scale, and care in a way that text cannot replicate. They also generate Google Image Search visibility, which is an often-overlooked source of high-intent traffic for contractors whose work is photogenic. FAAXA builds gallery systems with structured data markup that makes project photos eligible for Google Images rich results, adding an additional visibility channel beyond traditional web search.',
            'The gallery architecture we build for contractor sites is organized by trade, service type, and location so that photos of a kitchen remodel in Chicago appear on the Chicago kitchen remodeling page, and photos of a metal roofing installation in Nashville appear on the Nashville metal roofing page. This geographic alignment between visual content and location pages reinforces the local relevance signals that Google uses to determine Map Pack and local organic rankings. It also creates a more compelling user experience for homeowners who want to see work in their specific area, not generic project photos from another state. Gallery systems are built on lazy-loading image infrastructure so they do not compromise mobile load performance despite containing dozens or hundreds of high-quality project photos.',
          ],
        },
        {
          h3: 'Analytics, Call Tracking, and Continuous Conversion Improvement',
          paragraphs: [
            'A contractor website without measurement infrastructure is not a business asset. It is a static document. Every FAAXA contractor site includes a full analytics and call tracking implementation from day one: Google Analytics 4 with event tracking for button clicks, form submissions, and phone number taps; Google Search Console setup and verification for organic performance monitoring; dynamic call tracking numbers for each traffic channel so organic, paid, and direct calls are attributed separately; and heat map and session recording setup to capture user behavior data that informs ongoing conversion optimization.',
            'Post-launch, FAAXA conducts quarterly conversion rate analysis for clients on ongoing marketing engagements, reviewing page-level conversion data, call attribution by source, user behavior recordings, and A/B test results to identify opportunities to improve conversion rate on the existing traffic base. This ongoing optimization work is where the largest gains often come after launch. A contractor site that converts at 8 percent in month one often reaches 12 to 14 percent by month six through systematic testing of headlines, social proof placement, form fields, and call-to-action language. The compounding effect of conversion rate improvement on lead volume is multiplicative when combined with growing organic traffic from the site\'s SEO architecture.',
          ],
        },
        {
          h3: 'Platform Choice and Long-Term Website Ownership',
          paragraphs: [
            'FAAXA builds most contractor websites on Webflow because it combines developer-level performance and code quality with a content management system that non-technical business owners can use confidently without a developer\'s help. Contractors can add project photos, update seasonal offers, modify service descriptions, and publish new location pages without waiting on an agency or paying per-change fees. The resulting sites score 85 to 95 on Google PageSpeed for mobile, have clean CSS and JavaScript output with no page builder bloat, and maintain sub-2-second load times even as content is added over time.',
            'For clients with existing WordPress sites that have accumulated significant SEO history, domain authority, or existing custom integrations, FAAXA builds on WordPress using a Gutenberg-based block theme rather than page builders like Elementor or Divi. These builders add technical debt, slow load times, and create long-term dependencies on third-party plugin stacks that complicate migration and updates. Our WordPress builds use clean, performance-optimized themes with minimal plugin dependencies, maintaining the flexibility clients need without sacrificing the speed and stability that conversion and SEO performance require. Regardless of platform, all FAAXA contractor sites are fully owned by the client from day one. No lock-in, no proprietary systems, no hosting dependencies.',
          ],
        },
      ]}
      cities={cities}
      relatedKeywords={relatedKeywords}
    />
  );
}
