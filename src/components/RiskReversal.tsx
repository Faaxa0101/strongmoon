import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function RiskReversal() {
  return (
    <section className="relative z-10 bg-zinc-950 py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[500px] bg-primary-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center">
          {/* Left: the promise */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/25 rounded-full px-3 py-1 mb-6">
              <svg className="w-3 h-3 text-primary-500" viewBox="0 0 12 12" fill="none">
                <path d="M6 1l1.5 3L11 4.5 8.5 7 9 10.5 6 9l-3 1.5L3.5 7 1 4.5 4.5 4 6 1z" fill="currentColor"/>
              </svg>
              <span className="text-[10px] font-black uppercase tracking-[0.18em] text-primary-400">
                We eat the risk. You do not.
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-[-0.02em] leading-[1.0] mb-6">
              No measurable lead growth in 90 days?<br />
              <span className="text-primary-500">You owe us nothing.</span>
            </h2>

            <p className="text-lg text-zinc-400 leading-relaxed mb-8 max-w-xl">
              You keep the website we built. You keep the content. You keep the GBP optimization. You keep every automation. Fully owned, fully transferable. We walk. You stay.
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {[
                'Live in 14 days',
                'Flat fee, not % of ad spend',
                'Full asset ownership',
                'Built only for trades',
              ].map((chip, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-200 bg-white/5 border border-white/10 rounded-full px-3 py-1.5"
                >
                  <svg className="w-3 h-3 text-primary-500" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {chip}
                </span>
              ))}
            </div>

            <Link
              to="/contact#contact-form"
              className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3 rounded-full font-black text-base transition-all duration-300 active:scale-[0.98] group"
            >
              Start with the free audit
              <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>

          {/* Right: big "90" stamp */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex flex-shrink-0 w-56 h-56 rounded-full border-[3px] border-primary-500/40 bg-primary-500/5 flex-col items-center justify-center text-center"
          >
            <p className="text-7xl font-black text-primary-500 leading-none tracking-tight">90</p>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-primary-400 mt-2">days</p>
            <p className="text-xs font-bold text-zinc-400 mt-1">guarantee</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
