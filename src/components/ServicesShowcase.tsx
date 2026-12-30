import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hl } from '../utils/highlightSEO';

const pillars = [
  { tag: 'SEO',     title: 'Your Name. Top of Google.',           desc: 'Someone near you just searched for your trade. Did your name come up?',                               stat: '58',    statLabel: 'map pack keywords ranked, one client',  dark: false, href: '/services/local-seo' },
  { tag: 'AI',      title: 'Be the Name AI Says',                  desc: 'ChatGPT, Gemini, Perplexity. They ask AI first now. We make sure AI says your name.',                 stat: '3×',    statLabel: 'more estimate requests after GEO',      dark: true,  href: '/services/ai-search' },
  { tag: 'Ads',     title: 'Turn Ads Into Booked Jobs',            desc: 'Ads that only reach people ready to hire. Right now. Not maybe.',                                     stat: '7.1×',  statLabel: 'return on ad spend, plumbing client',   dark: true,  href: '/services/paid-ads' },
  { tag: 'Web',     title: 'A Website That Works While You Sleep', desc: 'Most visitors decide in under 5 seconds. Your site needs to win that moment every time.',             stat: '+312%', statLabel: 'organic leads after new site launch',   dark: false, href: '/services/web-design' },
  { tag: 'Reviews', title: 'Reviews That Close Jobs for You',      desc: '9 in 10 homeowners trust reviews like a friend. Yours should be impossible to ignore.',             stat: '147',   statLabel: 'new 5-star reviews in 5 months',        dark: false, href: '/services/reputation' },
  { tag: 'Auto',    title: 'Chase Every Lead. Automatically.',     desc: 'Most jobs are lost in the follow-up. We automate the sequence so no lead goes cold silently.',        stat: '224%',  statLabel: 'more inbound calls after reactivation', dark: true,  href: '/services/lead-reactivation' },
];

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.92 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function ServicesShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="services" className="relative z-10 bg-white pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pb-28">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-blue-500/4 rounded-full blur-[130px]"
        />
      </div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Centered heading */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-zinc-950 tracking-tight leading-[1.04] mb-5 sm:mb-6">
            Six systems.<br />
            <span className="font-normal bg-gradient-to-r from-blue-500 to-blue-300 bg-clip-text text-transparent">One goal: your phone rings.</span>
          </h2>
          <p className="text-zinc-500 text-base leading-relaxed max-w-xl mx-auto">
            Most agencies pick one channel and hope. We run all six at once, each one feeding the next, so your name shows up wherever a homeowner looks.
          </p>
        </motion.div>

        {/* 6 cards, 3 col grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          style={{ perspective: 1000 }}
          variants={gridVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
            >
            <Link
              to={p.href}
              className="group relative flex flex-col justify-between p-8 rounded-2xl transition-all duration-300 overflow-hidden min-h-[260px] bg-slate-100 hover:bg-slate-200/70 hover:shadow-md block"
            >
              {/* Top: tag + stat */}
              <div className="flex items-start justify-between mb-6">
                <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-lg bg-white/70 text-zinc-500">
                  {hl(p.tag)}
                </span>
                <div className="text-right">
                  <p className="text-2xl font-black leading-none text-zinc-950 group-hover:text-blue-700 transition-colors duration-300">{p.stat}</p>
                  <p className="text-[10px] mt-1 max-w-[72px] leading-tight text-right text-zinc-400">{p.statLabel}</p>
                </div>
              </div>

              {/* Bottom: title + desc */}
              <div>
                <p className="text-base font-bold leading-snug mb-2 text-zinc-950">{p.title}</p>
                <p className="text-sm leading-relaxed text-zinc-500">{p.desc}</p>
              </div>
            </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-8 border-t border-zinc-100"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              {['93', '84', '71'].map((n) => (
                <div key={n} className="w-6 h-6 rounded-full bg-zinc-200 border-2 border-white flex items-center justify-center">
                  <span className="text-[7px] font-black text-zinc-600">{n}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-zinc-400">Trusted by <span className="text-zinc-700 font-semibold">100+ contractors</span> across the trades</p>
          </div>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-zinc-950 hover:bg-zinc-800 text-white pl-5 pr-2 py-2 rounded-xl font-bold text-sm transition-all duration-300 group"
          >
            Claim your spot
            <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-zinc-900 transition-all duration-300">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
