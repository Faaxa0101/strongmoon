import { motion } from 'motion/react';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroVideo from '../vatta_faaxa.webm';

export default function Hero() {
  return (
    <section className="relative bg-zinc-950 text-white pt-[110px] pb-12 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/webm" />
        </video>
        <div className="absolute inset-0 bg-zinc-950/70" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-500 text-sm font-medium mb-6 sm:mb-8 border border-primary-500/20">
            <Star className="w-4 h-4 fill-current" />
            <span>Contractor-Focused Digital Marketing Agency</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-5 sm:mb-6">
            More Calls.<br />
            <span className="text-primary-500">Bigger Jobs.</span><br />
            Full Calendar.
          </h1>
          <p className="text-base sm:text-xl text-white mb-8 sm:mb-10 max-w-2xl leading-relaxed">
            You're ready to grow, but your marketing isn't. We build the Growth Engine for contractors and home service businesses to guarantee results.
          </p>
          <div className="flex">
            <Link to="/contact#contact-form" className="bg-primary-500 hover:bg-primary-600 text-zinc-900 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-colors inline-flex items-center gap-2">
              Book My Free Strategy Call <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-primary-500/20 flex flex-row items-center justify-center gap-x-6 sm:gap-x-12">
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl sm:text-3xl font-bold text-white mb-1">100+</span>
              <span className="text-xs sm:text-sm text-zinc-400 whitespace-nowrap">Contractors Served</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl sm:text-3xl font-bold text-white mb-1">10+</span>
              <span className="text-xs sm:text-sm text-zinc-400 whitespace-nowrap">Trades We Know Cold</span>
            </div>
            <div className="flex flex-col items-center text-center px-4 py-2 rounded-xl bg-primary-500/10 border border-primary-500/20">
              <span className="text-2xl sm:text-3xl font-bold text-primary-400 mb-1">90-Day</span>
              <span className="text-xs sm:text-sm text-primary-300/70 whitespace-nowrap">Results Guarantee</span>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] bg-primary-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[300px] sm:w-[450px] lg:w-[600px] h-[300px] sm:h-[450px] lg:h-[600px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}
