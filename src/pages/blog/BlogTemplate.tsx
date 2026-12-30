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

      {/* Body: article + sidebar */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-16">

            {/* Article */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="min-w-0 flex-1
                prose prose-zinc prose-lg max-w-none
                prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-zinc-950 prose-headings:scroll-mt-24
                prose-h2:text-2xl prose-h2:sm:text-3xl prose-h2:mt-12 prose-h2:mb-5 prose-h2:pb-3 prose-h2:border-b prose-h2:border-zinc-100
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-h4:text-base prose-h4:font-semibold prose-h4:mt-6 prose-h4:mb-2
                prose-p:text-zinc-600 prose-p:leading-[1.85] prose-p:mb-5 prose-p:text-base
                prose-li:text-zinc-600 prose-li:leading-[1.75] prose-li:text-base
                prose-ul:my-5 prose-ol:my-5
                prose-strong:text-zinc-900 prose-strong:font-semibold
                prose-a:text-primary-600 prose-a:font-semibold prose-a:no-underline hover:prose-a:underline prose-a:decoration-primary-400
                prose-blockquote:border-l-4 prose-blockquote:border-primary-400 prose-blockquote:bg-zinc-50 prose-blockquote:rounded-r-xl prose-blockquote:py-3 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:text-zinc-600
                prose-code:text-primary-700 prose-code:bg-zinc-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
                prose-img:rounded-2xl"
            >
              {data.content}
            </motion.article>

            {/* Sidebar */}
            <aside className="w-full lg:w-[280px] xl:w-[300px] flex-shrink-0 space-y-6">

              {/* CTA card */}
              <div className="bg-zinc-950 rounded-2xl p-6 text-white sticky top-28">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary-400 mb-3">Free audit</p>
                <h3 className="text-lg font-bold leading-snug mb-3">Get a free contractor marketing strategy</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-5">See exactly what's holding your business back from ranking and converting online.</p>
                <Link
                  to="/contact#contact-form"
                  className="flex items-center justify-between gap-2 bg-primary-500 hover:bg-primary-400 text-zinc-900 px-4 py-3 rounded-xl font-bold text-sm transition-all group"
                >
                  Book a free call
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              {/* Services */}
              <div className="bg-zinc-50 rounded-2xl p-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Our Services</h3>
                <ul className="space-y-2.5">
                  {services.map(s => (
                    <li key={s.href}>
                      <Link to={s.href} className="flex items-center gap-2 text-sm text-zinc-700 hover:text-primary-600 font-medium transition-colors group">
                        <span className="w-1 h-1 rounded-full bg-primary-400 group-hover:bg-primary-500 flex-shrink-0" />
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Industries */}
              <div className="bg-zinc-50 rounded-2xl p-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Industries We Serve</h3>
                <ul className="space-y-2.5">
                  {industries.map(ind => (
                    <li key={ind.href}>
                      <Link to={ind.href} className="flex items-center gap-2 text-sm text-zinc-700 hover:text-primary-600 font-medium transition-colors group">
                        <span className="w-1 h-1 rounded-full bg-zinc-300 group-hover:bg-primary-400 flex-shrink-0" />
                        {ind.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

            </aside>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {data.relatedPosts.length > 0 && (
        <section className="bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight mb-10">Continue reading</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.relatedPosts.map((post, i) => (
                <Link
                  key={i}
                  to={`/blog/${post.slug}`}
                  className="group block bg-white rounded-2xl ring-1 ring-black/[0.06] hover:ring-primary-400/40 hover:shadow-lg transition-all duration-300 p-6"
                >
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.15em] text-primary-600 bg-primary-500/10 px-2.5 py-1 rounded-lg mb-4">{post.category}</span>
                  <h3 className="text-base font-bold text-zinc-950 leading-snug group-hover:text-primary-600 transition-colors">{post.title}</h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 mt-4 group-hover:text-primary-500 transition-colors">
                    Read article <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="bg-zinc-950 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-primary-400 mb-4">Ready to grow?</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">Stop losing jobs to contractors who rank higher than you.</h2>
          <p className="text-zinc-400 mb-9 max-w-2xl mx-auto leading-relaxed">FAAXA builds complete marketing systems for contractors and home service businesses. Local SEO, Google Ads, web design, AI search, reviews, and lead reactivation, all working together.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact#contact-form" className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-2.5 py-2.5 rounded-full font-bold text-base transition-all group">
              Book a free strategy call
              <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
