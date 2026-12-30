import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PilotStrip() {
  return (
    <section className="relative z-10 bg-zinc-950 border-y border-primary-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
        <Link
          to="/pilot"
          className="group flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center sm:text-left"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 bg-zinc-800 text-primary-400 border border-primary-500/40 text-[10px] font-black uppercase tracking-[0.16em] px-2.5 py-1 rounded-full whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Pilot full
          </motion.span>
          <span className="text-sm sm:text-base text-white">
            <span className="font-black">All 3 pilot spots claimed.</span>
            <span className="text-zinc-400"> Join the waitlist for the next round.</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.16em] text-primary-400 group-hover:text-primary-300 transition-colors whitespace-nowrap">
            Waitlist
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </Link>
      </div>
    </section>
  );
}
