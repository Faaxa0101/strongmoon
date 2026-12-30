import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
}

export default function PageHero({ eyebrow, headline, subheadline, ctaLabel = 'Get a Free Strategy Call', ctaHref = '#contact', secondaryLabel }: PageHeroProps) {
  return (
    <section className="relative bg-zinc-950 text-white pt-24 sm:pt-40 pb-14 sm:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4 sm:mb-6">{eyebrow}</p>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5 sm:mb-8">{headline}</h1>
          <p className="text-base sm:text-xl text-zinc-400 mb-8 sm:mb-12 max-w-2xl leading-relaxed">{subheadline}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={ctaHref} className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-2 py-2 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group">
              {ctaLabel}
              <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
            {secondaryLabel && (
              <a href="#services" className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all">
                {secondaryLabel}
              </a>
            )}
          </div>
        </motion.div>
      </div>
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/3" />
    </section>
  );
}
