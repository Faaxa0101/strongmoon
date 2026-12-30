import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Approach, Benefits, Questions, Results } from './OfferingSections';
import { hl } from '../../utils/highlightSEO';
import type { ReactNode } from 'react';
import { useEdit } from '../../context/EditContext';

export interface ServiceData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSub: string;
  heroCtaText: string;
  heroBgImage?: string;
  heroBgVideo?: string;
  heroBgOpacity?: number;
  heroBgPosition?: string;
  heroBgScale?: number;
  heroNoOverlay?: boolean;
  heroVideoOverflow?: boolean;
  heroVideoOffsetY?: number;
  heroMediaRight?: boolean;
  heroRightContent?: ReactNode;
  heroDark?: boolean;
  heroWhiteBg?: boolean;
  heroBgColor?: string;
  heroMediaInsetRight?: string;
  heroBgFixed?: boolean;
  heroAccentWord?: string;
  heroBgMobileImage?: string;
  stats: { value: string; label: string; sub: string }[];
  whyHeadline: string;
  whyBody: ReactNode;
  benefits: { title: string; desc: string }[];
  componentsHeadline: string;
  components: { title: string; desc: string }[];
  results: { client: string; headline: string; metrics: string[] }[];
  faqs: { q: string; a: string }[];
  ctaHeadline: string;
  ctaBody: string;
  ctaButtonText: string;
  serviceSchema: object;
  seoExtension?: ReactNode;
  pricingSection?: ReactNode;
  timelineSection?: ReactNode;
  variant?: 'minimalist';
}

const blogPostsByService: Record<string, { title: string; slug: string; category: string }[]> = {
  'local-seo': [
    { title: 'The Complete Local SEO Guide for Contractors', slug: 'local-seo-contractors-complete-guide', category: 'Local SEO' },
    { title: 'Google Business Profile for Contractors: The Complete Guide', slug: 'google-business-profile-contractors', category: 'Local SEO' },
    { title: 'Roofing SEO: How to Rank on Google and Get More Roofing Jobs', slug: 'roofing-seo-guide-rank-google', category: 'SEO' },
  ],
  'ai-search': [
    { title: 'AI Search for Contractors in 2026: How to Get Found on ChatGPT', slug: 'ai-search-contractors-2026', category: 'AI Search' },
    { title: 'Contractor Lead Generation Strategies That Actually Work', slug: 'contractor-lead-generation-strategies', category: 'Lead Generation' },
    { title: 'Home Service Business Marketing Guide', slug: 'home-service-business-marketing-guide', category: 'Marketing' },
  ],
  'paid-ads': [
    { title: 'Google Ads for Home Services: The Contractor Playbook', slug: 'google-ads-home-services', category: 'Google Ads' },
    { title: 'Contractor Lead Generation Strategies That Actually Work', slug: 'contractor-lead-generation-strategies', category: 'Lead Generation' },
    { title: 'HVAC Marketing: The Complete Guide to Getting More Jobs', slug: 'hvac-marketing-complete-guide', category: 'HVAC' },
  ],
  'web-design': [
    { title: 'Contractor Website Design That Converts: What Actually Works', slug: 'contractor-website-design-converts', category: 'Web Design' },
    { title: 'The Complete Local SEO Guide for Contractors', slug: 'local-seo-contractors-complete-guide', category: 'Local SEO' },
    { title: 'Home Service Business Marketing Guide', slug: 'home-service-business-marketing-guide', category: 'Marketing' },
  ],
  'reputation': [
    { title: 'Google Business Profile for Contractors: The Complete Guide', slug: 'google-business-profile-contractors', category: 'Local SEO' },
    { title: 'Contractor Lead Generation Strategies That Actually Work', slug: 'contractor-lead-generation-strategies', category: 'Lead Generation' },
    { title: 'Home Service Business Marketing Guide', slug: 'home-service-business-marketing-guide', category: 'Marketing' },
  ],
  'lead-generation': [
    { title: 'Contractor Lead Generation Strategies That Actually Work', slug: 'contractor-lead-generation-strategies', category: 'Lead Generation' },
    { title: 'Google Ads for Home Services: The Contractor Playbook', slug: 'google-ads-home-services', category: 'Google Ads' },
    { title: 'The Complete Local SEO Guide for Contractors', slug: 'local-seo-contractors-complete-guide', category: 'Local SEO' },
  ],
  'lead-reactivation': [
    { title: 'Contractor Lead Generation Strategies That Actually Work', slug: 'contractor-lead-generation-strategies', category: 'Lead Generation' },
    { title: 'HVAC Marketing: The Complete Guide to Getting More Jobs', slug: 'hvac-marketing-complete-guide', category: 'HVAC' },
    { title: 'Home Service Business Marketing Guide', slug: 'home-service-business-marketing-guide', category: 'Marketing' },
  ],
};

const otherServices = [
  { name: 'Local SEO', href: '/services/local-seo', desc: 'Dominate Google Maps and local search' },
  { name: 'AI Search Visibility', href: '/services/ai-search', desc: 'Get named by ChatGPT and Gemini' },
  { name: 'Paid Advertising', href: '/services/paid-ads', desc: 'Google Ads that track to booked jobs' },
  { name: 'Web Design', href: '/services/web-design', desc: 'Contractor sites built to convert' },
  { name: 'Reputation Management', href: '/services/reputation', desc: 'Turn jobs into 5-star reviews' },
  { name: 'Lead Reactivation', href: '/services/lead-reactivation', desc: 'Recover cold leads automatically' },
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

export default function ServiceTemplate({ data: rawData }: { data: ServiceData }) {
  const { overrides, registerPageData } = useEdit();

  useEffect(() => { registerPageData(rawData); }, [rawData.slug]);

  const o = overrides[rawData.slug] ?? {};
  const data: ServiceData = { ...rawData, ...o };

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!data.heroBgVideo) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const TARGET_FPS = 20;
    const SCALE = 0.33;
    const frames: ImageBitmap[] = [];
    let rafId = 0;
    let captureInterval: ReturnType<typeof setInterval> | undefined;
    let destroyed = false;

    async function snap() {
      if (!video.videoWidth || destroyed) return;
      try {
        const bmp = await createImageBitmap(video, {
          resizeWidth: Math.round(video.videoWidth * SCALE),
          resizeHeight: Math.round(video.videoHeight * SCALE),
          resizeQuality: 'low',
        } as ImageBitmapOptions);
        if (!destroyed) frames.push(bmp);
      } catch {
        try {
          const bmp = await createImageBitmap(video);
          if (!destroyed) frames.push(bmp);
        } catch {}
      }
    }

    function startPingPong() {
      if (destroyed || frames.length < 2) return;
      canvas.width = frames[0].width;
      canvas.height = frames[0].height;

      let idx = frames.length - 1;
      let dir = -1;
      let lastTime = 0;
      const delay = 1000 / TARGET_FPS;

      const tick = (now: number) => {
        if (destroyed) return;
        if (now - lastTime >= delay) {
          ctx.drawImage(frames[idx], 0, 0);
          idx += dir;
          if (idx >= frames.length - 1) { idx = frames.length - 1; dir = -1; }
          if (idx <= 0) { idx = 0; dir = 1; }
          lastTime = now;
        }
        rafId = requestAnimationFrame(tick);
      };

      canvas.style.opacity = String((data.heroBgOpacity ?? 50) / 100);
      video.style.opacity = '0';
      rafId = requestAnimationFrame(tick);
    }

    function beginCapture() {
      let lastFrame = -1;
      captureInterval = setInterval(async () => {
        if (destroyed) { clearInterval(captureInterval); return; }
        const f = Math.floor(video.currentTime * TARGET_FPS);
        if (f !== lastFrame) { lastFrame = f; await snap(); }
        if (video.ended) { clearInterval(captureInterval); startPingPong(); }
      }, Math.floor(1000 / (TARGET_FPS * 1.5)));
      video.play().catch(() => {});
    }

    if (video.readyState >= 2) {
      beginCapture();
    } else {
      video.addEventListener('canplay', beginCapture, { once: true });
    }

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      clearInterval(captureInterval);
      frames.forEach(f => { try { f.close(); } catch {} });
    };
  }, [data.heroBgOpacity, data.heroBgVideo]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://faaxa.com/plans' },
      { '@type': 'ListItem', position: 3, name: data.heroEyebrow, item: `https://faaxa.com/services/${data.slug}` },
    ],
  };

  const posts = blogPostsByService[data.slug.replace('/services/', '')];
  const activeServices = otherServices.filter(s => !s.href.endsWith(data.slug));

  return (
    <>
      <Helmet>
        <title>{`${data.metaTitle} | FAAXA`}</title>
        <meta name="description" content={data.metaDescription} />
        <link rel="canonical" href={`https://faaxa.com/services/${data.slug}`} />
        <meta property="og:title" content={`${data.metaTitle} | FAAXA`} />
        <meta property="og:description" content={data.metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:url" content={`https://faaxa.com/services/${data.slug}`} />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <script type="application/ld+json">{JSON.stringify(data.serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* ── HERO ── */}
      <section
        style={data.heroBgColor ? { backgroundColor: data.heroBgColor } : undefined}
        className={`relative pt-24 sm:pt-36 pb-14 sm:pb-28 min-h-[480px] sm:min-h-[540px] lg:min-h-[640px] max-h-[900px] ${data.heroVideoOverflow ? 'overflow-visible z-10' : 'overflow-hidden'} ${data.heroDark ? `text-zinc-950${data.heroBgColor ? '' : ' bg-white'}` : data.heroWhiteBg ? `text-white${data.heroBgColor ? '' : ' bg-white'}` : `text-white${data.heroBgColor ? '' : ' bg-zinc-950'}`}`}
      >
        {data.heroBgVideo && (
          <>
            {/* Mobile static image fallback (shown instead of video on small screens) */}
            {data.heroBgMobileImage && (
              <img
                src={data.heroBgMobileImage}
                alt=""
                aria-hidden="true"
                style={{ opacity: (data.heroBgOpacity ?? 50) / 100, objectPosition: 'center' }}
                className="lg:hidden absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
              />
            )}
            <video
              ref={videoRef}
              src={data.heroBgVideo}
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              style={{ opacity: (data.heroBgOpacity ?? 50) / 100, transition: 'opacity 0.5s', objectPosition: data.heroMediaRight ? 'left center' : 'center center', transform: `scale(${data.heroBgScale ?? 1})`, transformOrigin: data.heroVideoOverflow ? 'top center' : 'center center', ...(data.heroVideoOverflow ? { height: '130%', bottom: 'auto', top: data.heroVideoOffsetY != null ? `${data.heroVideoOffsetY}px` : 0 } : {}), ...(data.heroMediaRight ? { right: data.heroMediaInsetRight ?? '0' } : {}) }}
              className={`${data.heroBgMobileImage ? 'hidden lg:block' : ''} ${data.heroMediaRight ? 'absolute top-0 h-full w-[58%] object-contain pointer-events-none select-none' : 'absolute inset-0 w-full object-cover pointer-events-none select-none'}`}
            />
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              style={{ opacity: 0, transition: 'opacity 0.5s', objectPosition: data.heroMediaRight ? 'left center' : 'center center', transform: `scale(${data.heroBgScale ?? 1})`, transformOrigin: data.heroVideoOverflow ? 'top center' : 'center center', ...(data.heroVideoOverflow ? { height: '130%', bottom: 'auto', top: data.heroVideoOffsetY != null ? `${data.heroVideoOffsetY}px` : 0 } : {}), ...(data.heroMediaRight ? { right: data.heroMediaInsetRight ?? '0' } : {}) }}
              className={`${data.heroBgMobileImage ? 'hidden lg:block' : ''} ${data.heroMediaRight ? 'absolute top-0 h-full w-[58%] object-contain pointer-events-none select-none' : 'absolute inset-0 w-full object-cover pointer-events-none select-none'}`}
            />
          </>
        )}
        {!data.heroBgVideo && data.heroBgImage && !data.heroBgFixed && (
          <img
            src={data.heroBgImage}
            alt=""
            aria-hidden="true"
            style={{ opacity: (data.heroBgOpacity ?? 50) / 100, objectPosition: data.heroBgPosition ?? 'center', transform: `scale(${data.heroBgScale ?? 1})` }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
        )}
        {!data.heroNoOverlay && <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-zinc-950/40 pointer-events-none" />}
        {/* Mobile-only dim overlay. Below lg the dark mobile image is showing, so dark-hero pages
             keep white text until md — see the lg: text classes below. */}
        {/* Mobile-only dim overlay — improves contrast on light heroDark pages with busy mobile bg images */}
        {data.heroDark && data.heroBgMobileImage && (
          <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/70 to-zinc-950/55 pointer-events-none" />
        )}
        <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${data.heroDark ? 'via-black/10' : 'via-white/10'} to-transparent`} />

        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${data.heroRightContent ? 'flex items-center justify-between gap-16' : ''}`}>
          <div className={data.heroRightContent ? 'flex-1 min-w-0' : ''}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-8">
            <Link to="/" className={`transition-colors ${data.heroDark ? 'hover:text-white lg:hover:text-zinc-900' : 'hover:text-white'}`}>Home</Link>
            <ChevronRight className="w-3 h-3 flex-shrink-0" />
            <Link to="/services/local-seo" className={`transition-colors ${data.heroDark ? 'hover:text-white lg:hover:text-zinc-900' : 'hover:text-white'}`}>Services</Link>
            <ChevronRight className="w-3 h-3 flex-shrink-0" />
            <span className={data.heroDark ? 'text-zinc-400 lg:text-zinc-600' : 'text-zinc-400'}>{hl(data.heroEyebrow)}</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className={`max-w-3xl ${data.heroBgVideo ? 'lg:max-w-[42%] xl:max-w-3xl' : ''}`}>
            <span className={`inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-7 ${data.heroDark ? 'text-blue-700 bg-blue-50 border border-blue-200' : 'text-primary-400 bg-primary-500/10 border border-primary-500/20'}`}>
              {hl(data.heroEyebrow)}
            </span>
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.12] mb-7 ${data.heroDark ? 'text-white lg:text-zinc-950' : ''}`}>
              {data.heroAccentWord
                ? (() => {
                    const idx = data.heroHeadline.indexOf(data.heroAccentWord);
                    if (idx === -1) return data.heroHeadline;
                    return (
                      <>
                        {data.heroHeadline.slice(0, idx)}
                        <span className="text-blue-700">{data.heroAccentWord}</span>
                        {data.heroHeadline.slice(idx + data.heroAccentWord.length)}
                      </>
                    );
                  })()
                : data.heroHeadline}
            </h1>
            <p className={`text-lg sm:text-xl mb-10 max-w-2xl leading-relaxed ${data.heroDark ? 'text-white lg:text-zinc-600' : 'text-white'}`}>{data.heroSub}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact#contact-form" className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2.5 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group">
                {data.heroCtaText}
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>
          </div>
          {data.heroRightContent && (
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="flex-shrink-0 hidden lg:block">
              {data.heroRightContent}
            </motion.div>
          )}
        </div>
        {data.heroBgFixed && data.heroBgImage && (
          <>
            {/* Mobile bg image (full cover) */}
            {data.heroBgMobileImage && (
              <img
                src={data.heroBgMobileImage}
                alt=""
                aria-hidden="true"
                style={{ opacity: (data.heroBgOpacity ?? 100) / 100 }}
                className="lg:hidden absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
              />
            )}
            {/* Desktop: pinned decorative image on the right */}
            <img
              src={data.heroBgImage}
              alt=""
              aria-hidden="true"
              style={{ opacity: data.heroBgOpacity ? data.heroBgOpacity / 100 : 1, transform: `translateY(-50%) scale(${data.heroBgScale ?? 1})`, right: data.heroMediaInsetRight ?? 0 }}
              className={`${data.heroBgMobileImage ? 'hidden lg:block' : ''} absolute top-1/2 w-auto max-h-[90%] pointer-events-none select-none`}
            />
          </>
        )}
      </section>


      <div className="faaxa-body offerings">
        <section className="offer-stats">
          <div className="faaxa-shell">
            {data.stats.map(stat => (
              <div key={stat.label}>
                <span>{stat.value}</span>
                <strong>{stat.label}</strong>
                <p>{stat.sub}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="faaxa-section offer-why">
          <div className="faaxa-shell">
            <div className="offer-split">
              <header>
                <p className="offer-label">Why it matters</p>
                <h2>{hl(data.whyHeadline)}</h2>
              </header>
              <div className="offer-copy">{data.whyBody}</div>
            </div>
            <Benefits items={data.benefits} numbered={data.variant === 'minimalist'} />
          </div>
        </section>

        <Approach items={data.components}>
          <p className="offer-label">Our approach</p>
          <h2>{hl(data.componentsHeadline)}</h2>
        </Approach>

        {data.results.length > 0 && (
          <Results items={data.results}>
            <p className="offer-label">Proof it works</p>
            <h2>Real results from real contractors.</h2>
          </Results>
        )}

        {data.timelineSection && <div className="offer-timeline">{data.timelineSection}</div>}

        <Questions items={data.faqs}>
          <p className="offer-label">FAQ</p>
          <h2>Common questions, straight answers.</h2>
        </Questions>

        {data.pricingSection && <div className="offer-pricing">{data.pricingSection}</div>}

        <div className="faaxa-shell faaxa-section offer-directory">
          <section>
            <p className="offer-label">Industries we serve</p>
            <div className="offer-trades">
              {industries.map(ind => (
                <Link key={ind.href} to={ind.href}>
                  {ind.name}<ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              ))}
            </div>
          </section>

          <section>
            <p className="offer-label">Other services</p>
            <div className="offer-more">
              {activeServices.map(s => (
                <Link key={s.href} to={s.href}>
                  <div><strong>{hl(s.name)}</strong><p>{s.desc}</p></div>
                  <ArrowRight aria-hidden="true" size={20} />
                </Link>
              ))}
            </div>
          </section>

          {posts && (
            <section>
              <p className="offer-label">From the blog</p>
              <div className="offer-articles">
                {posts.map(post => (
                  <Link key={post.slug} to={`/blog/${post.slug}`}>
                    <span>{post.category}</span>
                    <p>{post.title}</p>
                    <span>Read article <ArrowRight aria-hidden="true" size={18} /></span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <section id="contact" className="faaxa-section offer-cta">
          <div className="faaxa-shell offer-split">
            <header>
              <p className="offer-label">Get started</p>
              <h2>{data.ctaHeadline}</h2>
            </header>
            <div>
              <p>{data.ctaBody}</p>
              <Link to="/contact#contact-form" className="offer-button">
                {data.ctaButtonText}<ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {data.seoExtension}
      </div>
    </>
  );
}
