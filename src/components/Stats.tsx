import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { hl } from '../utils/highlightSEO';

const stats = [
  { value: '10+',  label: 'Trades we know cold',      sub: 'Roofing, HVAC, Plumbing, Flooring and more' },
  { value: '6',    label: 'Systems working together', sub: 'SEO, AI, Ads, Web, Reviews, Automation'     },
  { value: '90',   label: 'Days to first results',    sub: 'Or we give your money back.'                },
  { value: '100%', label: 'Contractor-focused',       sub: 'One niche. Obsessively.'                    },
];

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section
      ref={ref}
      className="relative z-10 py-12 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #f8f8f8 0%, #ffffff 50%, #f3f4f6 100%)' }}
    >
      {/* soft background blobs for depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 right-1/4 w-72 h-72 bg-blue-100/60 rounded-full blur-[80px]" />
        <div className="absolute -bottom-10 left-1/3 w-64 h-64 bg-zinc-200/70 rounded-full blur-[70px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col justify-between p-4 sm:p-6 rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.9)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)',
              }}
            >
              {/* inner shine */}
              <div
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, transparent 60%)',
                }}
              />

              <p className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none text-zinc-950 mb-3 sm:mb-4 relative">
                {s.value}
              </p>
              <div className="relative">
                <p className="text-sm font-bold text-zinc-800 mb-1">{s.label}</p>
                <p className="text-xs text-zinc-400 leading-relaxed">{hl(s.sub)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
