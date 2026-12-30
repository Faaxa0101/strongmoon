import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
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

      {/* Category Filters */}
      <section className="relative z-10 bg-white border-b border-zinc-100 sticky top-16 sm:top-20 lg:top-[88px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-4 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                  active === cat
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="relative z-10 bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <Link to={`/blog/${post.slug}`} className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-300 group block h-full">
                  <div className="rounded-[calc(2rem-0.5rem)] bg-zinc-50 group-hover:bg-white p-7 h-full flex flex-col transition-colors">
                    <div className="flex items-center justify-between mb-5">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-[0.15em] text-primary-600 bg-primary-500/10 px-3 py-1 rounded-lg">{post.category}</span>
                      <span className="flex items-center gap-1 text-xs text-zinc-400"><Clock className="w-3 h-3" />{post.readTime}</span>
                    </div>
                    <h2 className="text-lg font-bold text-zinc-950 leading-snug mb-3 group-hover:text-primary-600 transition-colors">{post.title}</h2>
                    <p className="text-sm text-zinc-500 leading-relaxed mb-5 flex-1">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-zinc-200">
                      <span className="text-xs text-zinc-400">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span className="flex items-center gap-1 text-xs font-bold text-zinc-900 group-hover:text-primary-600 transition-colors">
                        Read article <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative z-10 bg-zinc-950 py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">Get contractor marketing insights delivered weekly</h2>
          <p className="text-zinc-400 mb-8">Get practical contractor marketing insights every week. No spam, unsubscribe anytime.</p>
          <form onSubmit={e => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input required type="email" placeholder="your@email.com" className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40" />
            <button type="submit" className="bg-primary-500 hover:bg-primary-400 text-zinc-900 px-6 py-3.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Internal Links */}
      <section className="relative z-10 bg-zinc-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-zinc-950 tracking-tight mb-8">Explore FAAXA</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Services</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/services/local-seo" className="text-zinc-600 hover:text-primary-600 transition-colors">Local SEO</Link></li>
                <li><Link to="/services/ai-search" className="text-zinc-600 hover:text-primary-600 transition-colors">AI Search Visibility</Link></li>
                <li><Link to="/services/paid-ads" className="text-zinc-600 hover:text-primary-600 transition-colors">Paid Advertising</Link></li>
                <li><Link to="/services/web-design" className="text-zinc-600 hover:text-primary-600 transition-colors">Web Design</Link></li>
                <li><Link to="/services/reputation" className="text-zinc-600 hover:text-primary-600 transition-colors">Reputation Management</Link></li>
                <li><Link to="/services/lead-reactivation" className="text-zinc-600 hover:text-primary-600 transition-colors">Lead Reactivation</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Industries</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/industries/roofing" className="text-zinc-600 hover:text-primary-600 transition-colors">Roofing</Link></li>
                <li><Link to="/industries/hvac" className="text-zinc-600 hover:text-primary-600 transition-colors">HVAC</Link></li>
                <li><Link to="/industries/plumbing" className="text-zinc-600 hover:text-primary-600 transition-colors">Plumbing</Link></li>
                <li><Link to="/industries/electrical" className="text-zinc-600 hover:text-primary-600 transition-colors">Electrical</Link></li>
                <li><Link to="/industries/landscaping" className="text-zinc-600 hover:text-primary-600 transition-colors">Landscaping</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/company" className="text-zinc-600 hover:text-primary-600 transition-colors">About FAAXA</Link></li>
                <li><Link to="/plans" className="text-zinc-600 hover:text-primary-600 transition-colors">Plans & Pricing</Link></li>
                <li><Link to="/contact#contact-form" className="text-zinc-600 hover:text-primary-600 transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">More Industries</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/industries/remodeling" className="text-zinc-600 hover:text-primary-600 transition-colors">Remodeling</Link></li>
                <li><Link to="/industries/home-builders" className="text-zinc-600 hover:text-primary-600 transition-colors">Home Builders</Link></li>
                <li><Link to="/industries/general-contractors" className="text-zinc-600 hover:text-primary-600 transition-colors">General Contractors</Link></li>
                <li><Link to="/industries/flooring" className="text-zinc-600 hover:text-primary-600 transition-colors">Flooring</Link></li>
                <li><Link to="/industries/windows-siding" className="text-zinc-600 hover:text-primary-600 transition-colors">Windows & Siding</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
