import '../../styles/reading.css';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useFormSubmission } from '../../lib/useFormSubmission';
import HubSpotTracking from '../../components/HubSpotTracking';
import { motion } from 'motion/react';
import { ArrowRight, Clock, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import faaxaService from '../../faaxa_service.svg';

const posts = [
  {
    slug: 'lead-reactivation-for-builders',
    title: 'Lead Reactivation for Builders: How to Turn Dead Leads Into Signed Contracts',
    excerpt: 'Why construction leads go cold, the sequence that brings them back, and what response rates to expect from a dormant database.',
    category: 'Lead Generation',
    readTime: '11 min read',
    date: '2026-12-04',
  },
  {
    slug: 'google-business-profile-contractors',
    title: 'The Complete Guide to Google Business Profile for Contractors in 2026',
    excerpt: 'Your Google Business Profile is the single most valuable piece of digital real estate you own as a contractor. This guide covers every optimization step, from categories and photos to reviews and weekly posts.',
    category: 'Local SEO',
    readTime: '14 min read',
    date: '2026-03-15',
  },
  {
    slug: 'ai-search-contractors-2026',
    title: 'How AI Search Is Changing How Homeowners Find Contractors (And What to Do About It)',
    excerpt: 'ChatGPT, Gemini, Perplexity, and Claude are reshaping how homeowners discover and choose contractors. Learn what signals AI models use and how to position your business for AI recommendations.',
    category: 'AI Search',
    readTime: '12 min read',
    date: '2026-03-10',
  },
  {
    slug: 'google-ads-home-services',
    title: 'Google Ads for Home Service Contractors: The 2026 Playbook',
    excerpt: 'A comprehensive breakdown of Google Ads for contractors: LSA vs Search Ads, campaign structure, budget allocation, keyword strategy by trade, and ROI benchmarks from real campaigns.',
    category: 'Paid Ads',
    readTime: '16 min read',
    date: '2026-03-05',
  },
  {
    slug: 'contractor-website-design-converts',
    title: 'Why Most Contractor Websites Lose Jobs (And How to Build One That Converts)',
    excerpt: 'Mobile visitors decide in under five seconds whether to call or bounce. Learn the exact elements your contractor website needs to convert visitors into booked jobs.',
    category: 'Web Design',
    readTime: '11 min read',
    date: '2026-02-28',
  },
  {
    slug: 'contractor-lead-generation-strategies',
    title: '15 Proven Lead Generation Strategies for Contractors in 2026',
    excerpt: 'From Local SEO and Google Ads to AI search optimization and lead reactivation, here are 15 strategies that actually work for home service businesses right now.',
    category: 'Lead Generation',
    readTime: '18 min read',
    date: '2026-02-20',
  },
  {
    slug: 'hvac-marketing-complete-guide',
    title: 'HVAC Marketing: The Complete Guide to Growing Your HVAC Business in 2026',
    excerpt: 'A complete HVAC marketing playbook covering seasonal strategy, emergency vs. maintenance campaigns, commercial vs. residential targeting, and digital channel allocation.',
    category: 'Contractor Growth',
    readTime: '15 min read',
    date: '2026-02-15',
  },
  {
    slug: 'how-to-get-customers-roofing-business',
    title: 'How to Get Customers for Your Roofing Business: 12 Proven Strategies for 2026',
    excerpt: 'The 12 most effective strategies for getting roofing customers: Google Map Pack, LSAs, storm marketing, neighborhood canvassing, referral programs, and lead reactivation.',
    category: 'Contractor Growth',
    readTime: '13 min read',
    date: '2026-02-16',
  },
  {
    slug: 'how-to-get-customers-flooring-tile-business',
    title: 'How to Get Customers for Your Flooring and Tile Business in 2026',
    excerpt: 'How to win more flooring and tile customers with Local SEO, Houzz marketing, a portfolio that sells, referral networks, and systematic review generation.',
    category: 'Contractor Growth',
    readTime: '11 min read',
    date: '2026-02-20',
  },
  {
    slug: 'how-to-get-customers-construction-business',
    title: 'How to Get Customers for Your Construction Business: A 2026 Growth Guide',
    excerpt: 'Building a consistent construction customer pipeline with project portfolio marketing, bid platforms, LinkedIn, referral networks, and Google Ads for high-value project keywords.',
    category: 'Contractor Growth',
    readTime: '12 min read',
    date: '2026-02-25',
  },
  {
    slug: 'how-to-get-customers-plumbing-business',
    title: 'How to Get Customers for Your Plumbing Business: The 2026 Playbook',
    excerpt: 'Plumbing customer acquisition strategies that work: emergency SEO, Google LSAs, maintenance contracts, water heater replacement campaigns, and five-minute lead response.',
    category: 'Contractor Growth',
    readTime: '11 min read',
    date: '2026-03-02',
  },
  {
    slug: 'how-to-get-customers-hvac-business',
    title: 'How to Get Customers for Your HVAC Business: Proven Strategies for 2026',
    excerpt: 'Get more HVAC customers year-round: emergency search SEO, LSAs, seasonal campaigns, maintenance agreements, AI search visibility, and the year-round HVAC marketing calendar.',
    category: 'Contractor Growth',
    readTime: '12 min read',
    date: '2026-03-06',
  },
  {
    slug: 'how-to-get-customers-electrical-business',
    title: 'How to Get Customers for Your Electrical Business in 2026',
    excerpt: 'Grow your electrical business with emergency search ownership, EV charger marketing, panel upgrade SEO, Google LSAs, and partnerships with GCs and remodelers.',
    category: 'Contractor Growth',
    readTime: '10 min read',
    date: '2026-03-11',
  },
  {
    slug: 'how-to-get-customers-landscaping-business',
    title: 'How to Get Customers for Your Landscaping Business: The 2026 Guide',
    excerpt: 'Landscaping customer acquisition: neighborhood-level SEO, before-and-after photo marketing, Nextdoor strategies, maintenance contracts, and seasonal Google Ads campaigns.',
    category: 'Contractor Growth',
    readTime: '10 min read',
    date: '2026-03-16',
  },
  {
    slug: 'how-to-get-customers-remodeling-business',
    title: 'How to Get Customers for Your Remodeling Business in 2026',
    excerpt: 'How remodeling contractors win more customers: Houzz marketing, portfolio website, kitchen and bath SEO, Instagram, designer partnerships, and estimate follow-up systems.',
    category: 'Contractor Growth',
    readTime: '11 min read',
    date: '2026-03-19',
  },
  {
    slug: 'how-to-get-customers-window-siding-business',
    title: 'How to Get Customers for Your Window and Siding Business in 2026',
    excerpt: 'Window and siding customer acquisition: energy efficiency marketing, storm response campaigns, Google Ads for replacement keywords, neighborhood canvassing, and financing positioning.',
    category: 'Contractor Growth',
    readTime: '10 min read',
    date: '2026-03-24',
  },
  {
    slug: 'how-to-get-customers-general-contractor',
    title: 'How to Get Customers for Your General Contracting Business in 2026',
    excerpt: 'GC customer acquisition across residential and commercial markets: project portfolio, bid platforms, LinkedIn for commercial clients, architect relationships, and proposal follow-up.',
    category: 'Contractor Growth',
    readTime: '11 min read',
    date: '2026-03-27',
  },
  {
    slug: 'roofing-seo-guide-rank-google',
    title: 'Roofing SEO: How to Rank Your Roofing Company on Google in 2026',
    excerpt: 'Complete roofing SEO playbook: GBP optimization, keyword strategy, on-page SEO, citation building, review generation, content marketing, and backlink strategy for roofers.',
    category: 'Local SEO',
    readTime: '14 min read',
    date: '2026-04-01',
  },
  {
    slug: 'local-seo-contractors-complete-guide',
    title: 'Local SEO for Contractors: The Complete 2026 Guide to Ranking on Google',
    excerpt: 'Everything contractors need to know about local SEO: Google Business Profile, keyword research, on-page optimization, citations, reviews, backlinks, and service area pages.',
    category: 'Local SEO',
    readTime: '16 min read',
    date: '2026-04-04',
  },
  {
    slug: 'home-service-business-marketing-guide',
    title: 'Home Service Business Marketing: The Complete Guide for 2026',
    excerpt: 'The complete digital marketing guide for home service businesses: Local SEO, Google Ads, AI search, website design, reputation management, and lead reactivation all covered.',
    category: 'Lead Generation',
    readTime: '15 min read',
    date: '2026-04-07',
  },
];

const categories = ['All', 'Local SEO', 'AI Search', 'Paid Ads', 'Web Design', 'Lead Generation', 'Contractor Growth'];

export default function BlogIndex() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? posts : posts.filter(p => p.category === active);

  const { submitting, submitted, submitError, submit } = useFormSubmission();

  async function subscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    await submit({
      email: String(fields.get('email') ?? '').trim(),
      source: 'Blog newsletter',
      message: 'Weekly newsletter subscription request',
    });
  }

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'FAAXA Contractor Marketing Blog',
    description: 'Marketing intelligence, strategies, and guides for contractors and home service businesses.',
    url: 'https://faaxa.com/blog',
    publisher: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://faaxa.com/blog' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Contractor Marketing Blog | 20 In-Depth Guides | FAAXA</title>
        <meta name="description" content="19 in-depth guides on Local SEO, Google Ads, and lead generation for contractors. Practical strategies from the team that runs these campaigns every day." />
        <link rel="canonical" href="https://faaxa.com/blog" />
        <meta property="og:title" content="Contractor Marketing Blog | 20 In-Depth Guides | FAAXA" />
        <meta property="og:description" content="19 in-depth guides on Local SEO, Google Ads, and lead generation for contractors. Practical strategies from the team that runs these campaigns every day." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:url" content="https://faaxa.com/blog" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <HubSpotTracking />

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-32 pb-20 overflow-hidden">
        <img src={faaxaService} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-zinc-950/40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-400">Blog</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">Contractor Resources</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-6">Marketing Intelligence for Contractors</h1>
            <p className="text-lg text-zinc-400 leading-relaxed">Actionable guides, proven strategies, and industry insights built specifically for home service businesses. No fluff, no theory. Just tactics that generate leads.</p>
          </motion.div>
        </div>
      </section>

      <div className="faaxa-body journal">
        <section className="journal-filters" aria-label="Article categories">
          <div className="faaxa-shell">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                aria-pressed={active === cat}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section aria-label="Articles" className="faaxa-shell journal-list">
          {filtered.map((post, i) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="journal-entry">
              <div className="journal-meta">
                <span className="journal-label">{post.category}</span>
                <span><Clock size={15} />{post.readTime}</span>
              </div>
              <div className="journal-summary">
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
              </div>
              <div className="journal-more">
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                <span>Read article <ArrowRight size={17} /></span>
              </div>
              {i === 0 && <FeatureArt />}
            </Link>
          ))}
        </section>

        {/* Newsletter CTA */}
        <section className="faaxa-section journal-subscribe">
          <div className="faaxa-shell">
            <h2>Get contractor marketing insights delivered weekly</h2>
            <p>Get practical contractor marketing insights every week. No spam, unsubscribe anytime.</p>
            <div className="journal-signup">
              {submitted ? (
                <p role="status">Request received.</p>
              ) : (
                <form onSubmit={subscribe} aria-busy={submitting}>
                  <input required name="email" type="email" aria-label="Email" placeholder="your@email.com" />
                  <button type="submit" disabled={submitting} className="disabled:opacity-60">
                    {submitting ? 'Sending...' : 'Subscribe'}
                  </button>
                </form>
              )}
              {submitError && <p role="alert" className="mt-3">{submitError}</p>}
            </div>
          </div>
        </section>

        {/* Internal Links */}
        <section className="faaxa-section journal-explore">
          <div className="faaxa-shell">
            <h2>Explore FAAXA</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h3>Services</h3>
                <ul>
                  <li><Link to="/services/local-seo">Local SEO</Link></li>
                  <li><Link to="/services/ai-search">AI Search Visibility</Link></li>
                  <li><Link to="/services/paid-ads">Paid Advertising</Link></li>
                  <li><Link to="/services/web-design">Web Design</Link></li>
                  <li><Link to="/services/reputation">Reputation Management</Link></li>
                  <li><Link to="/services/lead-reactivation">Lead Reactivation</Link></li>
                </ul>
              </div>
              <div>
                <h3>Industries</h3>
                <ul>
                  <li><Link to="/industries/roofing">Roofing</Link></li>
                  <li><Link to="/industries/hvac">HVAC</Link></li>
                  <li><Link to="/industries/plumbing">Plumbing</Link></li>
                  <li><Link to="/industries/electrical">Electrical</Link></li>
                  <li><Link to="/industries/landscaping">Landscaping</Link></li>
                </ul>
              </div>
              <div>
                <h3>Company</h3>
                <ul>
                  <li><Link to="/company">About FAAXA</Link></li>
                  <li><Link to="/plans">Plans & Pricing</Link></li>
                  <li><Link to="/contact#contact-form">Contact Us</Link></li>
                </ul>
              </div>
              <div>
                <h3>More Industries</h3>
                <ul>
                  <li><Link to="/industries/remodeling">Remodeling</Link></li>
                  <li><Link to="/industries/home-builders">Home Builders</Link></li>
                  <li><Link to="/industries/general-contractors">General Contractors</Link></li>
                  <li><Link to="/industries/flooring">Flooring</Link></li>
                  <li><Link to="/industries/windows-siding">Windows & Siding</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

// Editorial illustration for the lead article in each category.
function FeatureArt() {
  return (
    <svg aria-hidden="true" className="journal-art" viewBox="0 0 400 320" fill="none">
      <defs>
        <pattern id="journal-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#151619" />
        </pattern>
      </defs>
      <circle cx="220" cy="150" r="143" fill="#fddd6c" />
      <circle cx="195" cy="167" r="144" stroke="#151619" strokeDasharray="3 5" />
      <path d="M37 213h72v-43h72v-43h72V84h72v191H37z" fill="#151619" />
      <g fill="#fff" stroke="#151619" strokeWidth="2" strokeLinejoin="round">
        {[0, 1, 2, 3].map(i => (
          <g key={i} transform={`translate(${i * 72} ${-i * 43})`}>
            <path d="M37 213l38-20h72l-38 20z" />
            <path d="M109 213l38-20v42l-38 22z" fill="#151619" />
          </g>
        ))}
        <path d="M325 84l38-20v190l-38 21z" />
        <path d="M325 84l38-20v190l-38 21z" fill="url(#journal-dots)" />
      </g>
      <path d="M37 275h344" stroke="#151619" strokeWidth="2" />
      <path d="M75 150L126 92l47 10 69-63m-42-2 45-1-5 45" stroke="#151619" strokeWidth="10" />
      <path d="M37 67v32M21 83h32M342 22v20M332 32h20" stroke="#151619" strokeWidth="3" />
    </svg>
  );
}
