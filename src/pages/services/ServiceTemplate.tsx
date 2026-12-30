import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, ChevronRight, Plus, Minus } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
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

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="border-b border-zinc-100 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
        aria-expanded={open}
      >
        <h3 className="text-base sm:text-lg font-semibold text-zinc-900 leading-snug group-hover:text-primary-600 transition-colors pr-4">{q}</h3>
        <span className="w-6 h-6 rounded-full border border-zinc-200 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:border-primary-400 transition-colors">
          {open ? <Minus className="w-3 h-3 text-zinc-500" /> : <Plus className="w-3 h-3 text-zinc-500" />}
        </span>
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="pb-6"
        >
          <p className="text-base text-zinc-500 leading-relaxed">{a}</p>
        </motion.div>
      )}
    </div>
  );
}

const benefitIcons = [
  // Map pin / location
  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>,
  // Globe
  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>,
  // Bolt / lightning
  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"/></svg>,
  // Shield
  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>,
];

function BenefitsCarousel({ benefits }: { benefits: { title: string; desc: string }[] }) {
  return (
    <div className="sticky top-20 sm:top-28 grid grid-cols-2 divide-x divide-y divide-zinc-100 rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-100">
      {benefits.map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="group relative p-5 sm:p-8 hover:bg-white transition-colors duration-300 cursor-default"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary-500/10 text-primary-600 flex items-center justify-center mb-6 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
            {benefitIcons[i % benefitIcons.length]}
          </div>
          <h3 className="text-base font-bold text-zinc-950 mb-3 leading-snug">{b.title}</h3>
          <p className="text-sm text-zinc-500 leading-relaxed">{b.desc}</p>
          <div className="absolute bottom-0 left-8 h-0.5 w-0 bg-primary-400 group-hover:w-12 transition-all duration-300" />
        </motion.div>
      ))}
    </div>
  );
}

function FAQItemMinimalist({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="border-b border-[#EAEAEA] last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
        aria-expanded={open}
      >
        <h3 className="text-base sm:text-lg font-semibold text-[#111111] leading-snug group-hover:text-[#787774] transition-colors pr-4">{q}</h3>
        <span className="w-6 h-6 border border-[#EAEAEA] rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5 text-[#787774] text-base leading-none font-light select-none">
          {open ? '−' : '+'}
        </span>
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="pb-6"
        >
          <p className="text-base text-[#787774] leading-relaxed">{a}</p>
        </motion.div>
      )}
    </div>
  );
}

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

      {/* ── STATS ── */}
      {data.variant === 'minimalist' ? (
        <section className="relative z-10 bg-[#FBFBFA] border-b border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 md:grid-cols-${data.stats.length} divide-y md:divide-y-0 md:divide-x divide-[#EAEAEA]`}>
              {data.stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="px-10 py-12 flex flex-col"
                >
                  <span className="text-5xl font-bold text-[#111111] tracking-tight mb-2 leading-none">{s.value}</span>
                  <span className="text-sm font-semibold text-[#2F3437] mb-1">{s.label}</span>
                  <span className="text-xs text-[#787774] leading-relaxed">{s.sub}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="relative z-10 bg-zinc-950 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 md:grid-cols-${data.stats.length}`}>
              {data.stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative px-5 sm:px-8 py-6 sm:py-8 flex flex-col border-r border-white/[0.07] last:border-r-0 group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-primary-500/0 group-hover:bg-primary-500/[0.04] transition-all duration-500" />
                  <div className="absolute bottom-0 left-10 right-10 h-px bg-primary-500/0 group-hover:bg-primary-500/50 transition-all duration-500" />
                  <span className="text-4xl sm:text-6xl font-black text-primary-400 tracking-tight mb-3 leading-none">{s.value}</span>
                  <span className="text-sm font-bold text-white mb-1.5">{s.label}</span>
                  <span className="text-xs text-zinc-500 leading-relaxed">{s.sub}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── WHY IT MATTERS ── */}
      {data.variant === 'minimalist' ? (
        <section className="relative z-10 bg-white py-24 sm:py-32 border-t border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-[#787774] mb-6 border border-[#EAEAEA] px-2.5 py-1" style={{ borderRadius: '4px' }}>Why it matters</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight leading-[1.1] mb-8">{hl(data.whyHeadline)}</h2>
                <div className="space-y-5 text-base text-[#787774] leading-[1.8]">
                  {data.whyBody}
                </div>
              </motion.div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.benefits.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="border border-[#EAEAEA] p-6 bg-[#FBFBFA] hover:bg-white hover:border-[#C0C0C0] transition-all duration-200"
                    style={{ borderRadius: '10px', boxShadow: '0 0 0 rgba(0,0,0,0)' }}
                  >
                    <div className="w-6 h-5 border border-[#EAEAEA] flex items-center justify-center mb-4" style={{ borderRadius: '3px' }}>
                      <span className="text-[9px] font-bold text-[#787774]">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#111111] mb-2">{b.title}</h3>
                    <p className="text-xs text-[#787774] leading-relaxed">{b.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative z-10 bg-white py-14 sm:py-20 overflow-hidden">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary-50 rounded-full blur-[140px] opacity-50 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-700 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4">
                  Why it matters
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-6">{hl(data.whyHeadline)}</h2>
                <div className="space-y-5 text-base text-zinc-500 leading-[1.8]">
                  {data.whyBody}
                </div>
              </motion.div>
              <BenefitsCarousel benefits={data.benefits} />
            </div>
          </div>
        </section>
      )}

      {/* ── HOW WE DO IT ── */}
      {data.variant === 'minimalist' ? (
        <section className="relative z-10 bg-[#FBFBFA] py-24 sm:py-32 border-t border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-14"
            >
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-[#787774] mb-6 border border-[#EAEAEA] px-2.5 py-1" style={{ borderRadius: '4px' }}>Our approach</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight leading-[1.1] max-w-2xl">{hl(data.componentsHeadline)}</h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {data.components.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="border border-[#EAEAEA] p-7 bg-white hover:border-[#C0C0C0] transition-all duration-200"
                  style={{ borderRadius: '10px' }}
                >
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#787774] font-mono block mb-5">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-sm font-bold text-[#111111] mb-3">{c.title}</h3>
                  <p className="text-sm text-[#787774] leading-relaxed">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="relative z-10 bg-zinc-950 py-14 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/6 rounded-full blur-[100px]" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="mb-10">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary-400 mb-4">Our approach</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] max-w-2xl">{hl(data.componentsHeadline)}</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.components.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/[0.08] group-hover:border-primary-500/30 transition-all duration-300" />
                  <div className="relative p-7">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-primary-500/60 font-mono block mb-5">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-base font-bold text-white mb-3 group-hover:text-primary-300 transition-colors">{c.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{c.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RESULTS ── */}
      {data.results.length > 0 && data.variant === 'minimalist' && (
        <section className="relative z-10 bg-white py-24 sm:py-32 border-t border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-14"
            >
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-[#787774] mb-6 border border-[#EAEAEA] px-2.5 py-1" style={{ borderRadius: '4px' }}>Proof it works</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight leading-[1.1]">Real results from real contractors.</h2>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-4">
              {data.results.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="border border-[#EAEAEA] p-8 bg-[#FBFBFA] hover:border-[#C0C0C0] transition-all duration-200"
                  style={{ borderRadius: '10px' }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#787774] mb-4">{r.client}</p>
                  <p className="text-xl sm:text-2xl font-bold text-[#111111] leading-snug mb-8">{r.headline}</p>
                  <ul className="space-y-2.5">
                    {r.metrics.map((m, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-[#787774]">
                        <span className="mt-0.5 flex-shrink-0 text-[#C0C0C0]">•</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
      {data.results.length > 0 && data.variant !== 'minimalist' && (
        <section className="relative z-10 bg-zinc-950 py-14 sm:py-20 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-primary-500/8 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 text-primary-400 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
                Proof it works
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.1]">Real results from real contractors.</h2>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-5">
              {data.results.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/[0.08] group-hover:border-primary-500/30 transition-all duration-300" />
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary-500/[0.07] to-transparent" />
                  <div className="relative p-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">{r.client}</p>
                    <p className="text-xl sm:text-2xl font-bold text-white leading-snug mb-5">{r.headline}</p>
                    <ul className="space-y-3">
                      {r.metrics.map((m, j) => (
                        <motion.li
                          key={j}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.12 + j * 0.08 + 0.2 }}
                          className="flex items-center gap-3 text-sm text-zinc-300"
                        >
                          <span className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-3 h-3 text-green-400" />
                          </span>
                          {m}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TIMELINE ── */}
      {data.timelineSection && data.timelineSection}

      {/* ── FAQ ── */}
      {data.variant === 'minimalist' ? (
        <section className="relative z-10 bg-[#FBFBFA] py-24 sm:py-32 border-t border-[#EAEAEA]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-[#787774] mb-6 border border-[#EAEAEA] px-2.5 py-1" style={{ borderRadius: '4px' }}>FAQ</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight leading-[1.1]">Common questions, straight answers.</h2>
            </div>
            <div>
              {data.faqs.map((faq, i) => (
                <FAQItemMinimalist key={i} q={faq.q} a={faq.a} index={i} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="relative z-10 bg-white py-14 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">FAQ</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1]">Common questions, straight answers.</h2>
            </div>
            <div>
              {data.faqs.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── PRICING ── */}
      {data.pricingSection && data.pricingSection}

      {/* ── INDUSTRIES WE SERVE ── */}
      {data.variant === 'minimalist' ? (
        <section className="relative z-10 bg-white py-12 border-t border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#787774] mb-5">Industries we serve</p>
            <div className="flex flex-wrap gap-2">
              {industries.map(ind => (
                <Link
                  key={ind.href}
                  to={ind.href}
                  className="text-xs font-semibold text-[#2F3437] border border-[#EAEAEA] hover:border-[#111111] hover:text-[#111111] px-3 py-1.5 transition-all duration-200"
                  style={{ borderRadius: '4px' }}
                >
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="relative z-10 bg-zinc-50 py-10 border-t border-zinc-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-6">Industries we serve</p>
            <div className="flex flex-wrap gap-3">
              {industries.map(ind => (
                <Link
                  key={ind.href}
                  to={ind.href}
                  className="text-sm font-semibold text-zinc-700 bg-white border border-zinc-200 hover:border-primary-400 hover:text-primary-700 px-4 py-2 rounded-full transition-all duration-200"
                >
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── OTHER SERVICES ── */}
      {data.variant === 'minimalist' ? (
        <section className="relative z-10 bg-white py-12 border-t border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#787774] mb-8">Other services</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {activeServices.map(s => (
                <Link
                  key={s.href}
                  to={s.href}
                  className="group flex items-center justify-between gap-4 border border-[#EAEAEA] px-5 py-4 hover:border-[#111111] hover:bg-[#FBFBFA] transition-all duration-200"
                  style={{ borderRadius: '8px' }}
                >
                  <div>
                    <p className="text-sm font-bold text-[#111111]">{hl(s.name)}</p>
                    <p className="text-xs text-[#787774] mt-0.5">{s.desc}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C0C0C0] group-hover:text-[#111111] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="relative z-10 bg-white py-10 border-t border-zinc-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-8">Other services</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeServices.map(s => (
                <Link
                  key={s.href}
                  to={s.href}
                  className="group flex items-center justify-between gap-4 ring-1 ring-black/[0.06] rounded-xl px-5 py-4 hover:ring-primary-400/40 hover:bg-zinc-50 transition-all duration-200"
                >
                  <div>
                    <p className="text-sm font-bold text-zinc-900 group-hover:text-primary-700 transition-colors">{hl(s.name)}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{s.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FROM THE BLOG ── */}
      {(() => {
        const serviceKey = data.slug.replace('/services/', '');
        const posts = blogPostsByService[serviceKey];
        if (!posts) return null;
        return (
          <section className="relative z-10 bg-white py-10 border-t border-zinc-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-6">From the blog</p>
              <div className="grid sm:grid-cols-3 gap-4">
                {posts.map((post, i) => (
                  <Link
                    key={i}
                    to={`/blog/${post.slug}`}
                    className="group flex flex-col gap-3 rounded-xl ring-1 ring-black/[0.06] hover:ring-primary-400/40 hover:bg-zinc-50 p-5 transition-all duration-200"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary-600 bg-primary-500/10 px-2.5 py-1 rounded-lg self-start">{post.category}</span>
                    <p className="text-sm font-bold text-zinc-900 group-hover:text-primary-600 transition-colors leading-snug">{post.title}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 mt-auto group-hover:text-primary-500 transition-colors">
                      Read article <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* ── CTA ── */}
      {data.variant === 'minimalist' ? (
        <section id="contact" className="relative z-10 bg-[#FBFBFA] py-24 sm:py-32 border-t border-[#EAEAEA]">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-[#787774] mb-6 border border-[#EAEAEA] px-2.5 py-1" style={{ borderRadius: '4px' }}>Get started</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight leading-[1.1] mb-6">{data.ctaHeadline}</h2>
            <p className="text-base text-[#787774] leading-relaxed mb-10 max-w-xl mx-auto">{data.ctaBody}</p>
            <Link
              to="/contact#contact-form"
              className="inline-flex items-center justify-center gap-3 bg-[#111111] hover:bg-[#333333] text-white px-7 py-3.5 font-bold text-sm transition-all duration-200 active:scale-[0.98]"
              style={{ borderRadius: '6px' }}
            >
              {data.ctaButtonText}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      ) : (
        <section id="contact" className="relative z-10 bg-zinc-950 py-14 sm:py-20 overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-500/8 rounded-full blur-[80px] pointer-events-none" />
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary-400 mb-5">Get started</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-6">{data.ctaHeadline}</h2>
            <p className="text-base text-zinc-400 leading-relaxed mb-10 max-w-xl mx-auto">{data.ctaBody}</p>
            <Link
              to="/contact#contact-form"
              className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2.5 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group"
            >
              {data.ctaButtonText}
              <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </section>
      )}

      {data.seoExtension && data.seoExtension}
    </>
  );
}
