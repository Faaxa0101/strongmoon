import '../../styles/reading.css';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Calendar, ChevronRight, BookOpen } from 'lucide-react';
import type { ReactNode } from 'react';

export interface BlogPostData {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription: string;
  publishDate: string;
  readTime: string;
  category: string;
  content: ReactNode;
  relatedPosts: { title: string; slug: string; category: string }[];
}

const services = [
  { name: 'Local SEO for Contractors', href: '/services/local-seo' },
  { name: 'AI Search Visibility (GEO)', href: '/services/ai-search' },
  { name: 'Google Ads & Paid Advertising', href: '/services/paid-ads' },
  { name: 'Contractor Web Design', href: '/services/web-design' },
  { name: 'Reputation Management', href: '/services/reputation' },
  { name: 'Lead Reactivation', href: '/services/lead-reactivation' },
];

const industries = [
  { name: 'Roofing', href: '/industries/roofing' },
  { name: 'HVAC', href: '/industries/hvac' },
  { name: 'Plumbing', href: '/industries/plumbing' },
  { name: 'Landscaping', href: '/industries/landscaping' },
  { name: 'Electrical', href: '/industries/electrical' },
  { name: 'Remodeling', href: '/industries/remodeling' },
  { name: 'Home Builders', href: '/industries/home-builders' },
  { name: 'General Contractors', href: '/industries/general-contractors' },
  { name: 'Flooring', href: '/industries/flooring' },
  { name: 'Windows & Siding', href: '/industries/windows-siding' },
];

export default function BlogTemplate({ data }: { data: BlogPostData }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.title,
    datePublished: data.publishDate,
    dateModified: data.publishDate,
    image: 'https://faaxa.com/og-image.png?v=3',
    author: {
      '@type': 'Person',
      name: 'FAAXA Editorial Team',
      url: 'https://faaxa.com/company',
      worksFor: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' },
    },
    publisher: {
      '@type': 'Organization',
      name: 'FAAXA Digital Marketing',
      url: 'https://faaxa.com',
      logo: { '@type': 'ImageObject', url: 'https://faaxa.com/logo.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://faaxa.com/blog/${data.slug}` },
    description: data.metaDescription,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://faaxa.com/blog' },
      { '@type': 'ListItem', position: 3, name: data.title, item: `https://faaxa.com/blog/${data.slug}` },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{data.metaTitle ?? data.title}</title>
        <meta name="description" content={data.metaDescription} />
        <link rel="canonical" href={`https://faaxa.com/blog/${data.slug}`} />
        <meta property="og:title" content={data.metaTitle ?? data.title} />
        <meta property="og:description" content={data.metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:url" content={`https://faaxa.com/blog/${data.slug}`} />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="article:published_time" content={data.publishDate} />
        <meta property="article:section" content={data.category} />
        <meta property="article:author" content="FAAXA Digital Marketing" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/6 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-zinc-400 truncate">{data.category}</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-primary-400 bg-primary-500/10 border border-primary-500/20 px-3 py-1.5 rounded-full mb-6">
              {data.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-7 max-w-4xl">{data.title}</h1>
            <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-500 pb-8 border-b border-white/10">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-zinc-600" />
                {new Date(data.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-zinc-600" />
                {data.readTime}
              </span>
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-zinc-600" />
                By FAAXA Marketing Team
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="faaxa-body journal">
        <section className="faaxa-section">
          <div className="faaxa-shell journal-layout">
            <article className="reading-copy">
              {data.content}
            </article>

            {/* Sidebar */}
            <aside className="journal-aside">
              {/* CTA card */}
              <div className="journal-audit">
                <p className="journal-label">Free audit</p>
                <h3>Get a free contractor marketing strategy</h3>
                <p>See exactly what's holding your business back from ranking and converting online.</p>
                <Link to="/contact#contact-form">
                  Book a free call
                  <ArrowRight />
                </Link>
              </div>

              {/* Services */}
              <div>
                <h3>Our Services</h3>
                <ul>
                  {services.map(s => (
                    <li key={s.href}>
                      <Link to={s.href}>{s.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Industries */}
              <div>
                <h3>Industries We Serve</h3>
                <ul>
                  {industries.map(ind => (
                    <li key={ind.href}>
                      <Link to={ind.href}>{ind.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Posts */}
        {data.relatedPosts.length > 0 && (
          <section className="faaxa-section journal-related">
            <div className="faaxa-shell">
              <h2>Continue reading</h2>
              <div>
                {data.relatedPosts.map((post, i) => (
                  <Link key={i} to={`/blog/${post.slug}`}>
                    <span className="journal-label">{post.category}</span>
                    <h3>{post.title}</h3>
                    <span>
                      Read article <ArrowRight />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="faaxa-section reading-call">
          <div className="faaxa-shell">
            <p className="journal-label">Ready to grow?</p>
            <h2>Stop losing jobs to contractors who rank higher than you.</h2>
            <p>FAAXA builds complete marketing systems for contractors and home service businesses. Local SEO, Google Ads, web design, AI search, reviews, and lead reactivation, all working together.</p>
            <div>
              <Link to="/contact#contact-form">
                Book a free strategy call
                <span>
                  <ArrowRight />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
