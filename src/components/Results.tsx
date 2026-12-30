import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const cases = [
  {
    trade: 'Roofing',
    location: 'Dallas, TX',
    heroStat: '3.8×',
    heroLabel: 'more inbound calls in 5 months',
    metrics: ['Organic leads up 312%', 'Cost per lead: $87 down to $23', 'Top 3 on Google Maps for 14 keywords'],
  },
  {
    trade: 'HVAC',
    location: 'Phoenix, AZ',
    heroStat: '188%',
    heroLabel: 'more booked jobs from digital channels',
    metrics: ['Google Ads ROAS: 9.4×', 'Booked jobs from ads up 188%', 'Average ticket size up 34%'],
  },
  {
    trade: 'Plumbing',
    location: 'Chicago, IL',
    heroStat: '61',
    heroLabel: 'leads per month, up from 18',
    metrics: ['Local SEO traffic up 440%', 'Reviews grew from 14 to 203 in 8 months', 'Conversion rate: 4.1% to 11.7%'],
  },
  {
    trade: 'Landscaping',
    location: 'Austin, TX',
    heroStat: '7×',
    heroLabel: 'ROI on a $4,200/mo budget',
    metrics: ['22 new recurring contracts in Q1', 'Named in local AI search results', 'Average project value doubled'],
  },
];

const CARD_HEIGHT = 360;

function GlassCard({ c, delay }: { c: typeof cases[0]; delay: number }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const ro = new ResizeObserver((entries) => {
      setWidth(entries[0].contentRect.width);
    });
    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div
      ref={wrapperRef}
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
      style={{ height: CARD_HEIGHT }}
    >
      {width > 0 && (
        <div className="backdrop-blur-xl border border-white/15 shadow-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)',
          width,
          height: CARD_HEIGHT,
          boxSizing: 'border-box',
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '24px',
        }}>
          {/* Trade badge */}
          <div className="flex items-center gap-2.5 mb-auto">
            <span className="text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-lg bg-white/15 text-white/80">
              {c.trade}
            </span>
            <span className="text-xs text-white">{c.location}</span>
          </div>

          {/* Hero stat */}
          <div className="mt-6">
            <p className="text-6xl font-black leading-none tracking-tight mb-2 text-white">
              {c.heroStat}
            </p>
            <p className="text-sm font-medium text-white">{c.heroLabel}</p>
          </div>

          {/* Divider + Metrics, pinned to bottom */}
          <div className="mt-auto pt-6">
            <div className="h-px mb-5 bg-white/20" />
            <ul className="space-y-2.5">
              {c.metrics.map((m, j) => (
                <li key={j} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-primary-400" />
                  <span className="text-sm text-white">{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function Results() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} className="relative z-10 py-20 sm:py-28 lg:py-32 overflow-hidden bg-zinc-950" id="results">

      {/* Background, rich so glass has something to distort through */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[500px] lg:w-[700px] h-[300px] sm:h-[500px] lg:h-[700px] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[250px] sm:w-[400px] lg:w-[600px] h-[250px] sm:h-[400px] lg:h-[600px] bg-indigo-500/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[380px] lg:w-[500px] h-[250px] sm:h-[380px] lg:h-[500px] bg-primary-500/10 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 right-1/4 w-[150px] sm:w-[220px] lg:w-[300px] h-[150px] sm:h-[220px] lg:h-[300px] bg-cyan-500/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4">
              Results in the real world
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05] max-w-xl">
              Numbers that get you <span className="text-primary-500">hired.</span>
            </h2>
          </div>
          <a
            href="/results"
            className="hidden lg:inline-flex items-center gap-3 text-sm font-bold text-white/40 hover:text-white transition-colors group whitespace-nowrap"
          >
            View all case studies
            <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-all">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </motion.div>

        {/* Glass cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
          {cases.map((c, i) => (
            <GlassCard key={i} c={c} delay={i * 0.09} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6 bg-white/5 ring-1 ring-white/10 rounded-2xl px-5 sm:px-8 py-5 sm:py-6"
        >
          <div>
            <p className="text-base font-bold text-white mb-0.5">Your trade. Your city. Your turn.</p>
            <p className="text-sm text-white/40">100+ contractors trust FAAXA. Results typically visible within 90 days.</p>
          </div>
          <a
            href="/contact#contact-form"
            className="flex-shrink-0 inline-flex items-center gap-3 bg-white hover:bg-zinc-100 text-zinc-950 pl-6 pr-2 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 group"
          >
            Book a free strategy call
            <span className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center group-hover:bg-primary-500 transition-all duration-300">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
