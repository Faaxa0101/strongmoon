import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="relative z-10 bg-white py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="ring-1 ring-black/[0.06] rounded-[2rem] sm:rounded-[2.5rem] p-1.5 sm:p-2">
          <div className="rounded-[calc(2rem-0.375rem)] sm:rounded-[calc(2.5rem-0.5rem)] bg-white px-6 sm:px-10 lg:px-12 py-12 sm:py-16 lg:py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 sm:gap-10 lg:gap-12">
            <div className="max-w-2xl w-full">
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-4 sm:mb-5">Free strategy session</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-5 sm:mb-6">
                Stop chasing jobs. Start <span className="text-blue-600">choosing</span> them.
              </h2>
              <p className="text-base text-zinc-600 leading-relaxed mb-0 max-w-lg">
                We'll audit your current marketing, map the competitive landscape in your area, identify quick wins, and build a custom growth plan. Yours to keep, whether you sign with us or not.
              </p>
            </div>
            <div className="flex flex-col items-start lg:items-center gap-4 flex-shrink-0 w-full lg:w-auto">
              <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group whitespace-nowrap">
                Book my free strategy call
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <p className="text-xs text-zinc-600 text-left lg:text-center">No commitment. No pitch deck. Just a real plan.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-primary-500/5 blur-[120px] pointer-events-none" />
    </section>
  );
}
