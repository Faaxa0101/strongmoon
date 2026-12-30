import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FinalAsk() {
  return (
    <section className="relative z-10 bg-white py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-primary-500/8 blur-[120px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Pilot status — closed */}
          <Link
            to="/pilot"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white border border-primary-500/40 hover:border-primary-500 rounded-full pl-3 pr-4 py-1.5 mb-7 transition-all group"
          >
            <span className="inline-flex items-center gap-1.5 bg-zinc-800 text-primary-400 border border-primary-500/40 text-[10px] font-black uppercase tracking-[0.14em] px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
              Pilot full
            </span>
            <span className="text-xs font-bold">
              All 3 spots claimed · waitlist open
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-primary-500 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 tracking-[-0.02em] leading-[1.0] mb-6">
            Stop chasing jobs.<br />
            <span className="text-blue-700">Start choosing them.</span>
          </h2>
          <p className="text-lg text-zinc-600 leading-relaxed mb-10 max-w-xl mx-auto">
            Free audit of your market. Custom growth plan. Yours to keep, even if you never hire us.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
            <Link
              to="/contact#contact-form"
              className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3.5 rounded-full font-black text-base transition-all duration-300 active:scale-[0.98] group w-full sm:w-auto justify-center"
            >
              Book my free strategy call
              <span className="w-10 h-10 rounded-full bg-zinc-900/15 flex items-center justify-center group-hover:bg-zinc-900/25 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link
              to="/pilot"
              className="inline-flex items-center gap-2 text-sm font-bold text-zinc-600 hover:text-zinc-950 px-5 py-3 transition-colors"
            >
              Join the pilot waitlist
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p className="mt-6 text-xs text-zinc-500">
            No payment for the audit. Built for US contractors only.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
