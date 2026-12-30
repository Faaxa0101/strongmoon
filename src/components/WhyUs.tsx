import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { hl } from '../utils/highlightSEO';
import { Target, Cpu, ShieldCheck, Zap } from 'lucide-react';

const reasons = [
  {
    icon: Target,
    title: 'Contractor-only focus',
    desc: 'We turned down every client outside home services — so that every playbook we run is tested in your exact market, not borrowed from a dentist or a restaurant.',
    tag: 'Niche',
  },
  {
    icon: Cpu,
    title: 'AI-native infrastructure',
    desc: 'Built for how people search in 2026: Google Maps, AI assistants, voice, and review platforms — so that your name shows up wherever a homeowner looks, not just on one channel.',
    tag: 'Modern',
  },
  {
    icon: ShieldCheck,
    title: 'Full transparency, full ownership',
    desc: 'You own the website, ad accounts, and all content from day one — so that if you ever leave, you keep everything we built. No black boxes, no hostage situations.',
    tag: 'Ownership',
  },
  {
    icon: Zap,
    title: 'Proactive, not reactive',
    desc: 'We monitor algorithm updates, AI platform changes, and competitor moves — so that your pipeline is protected before problems hit, not patched after the damage is done.',
    tag: 'Always on',
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="why-us" className="relative z-10 bg-zinc-950 py-16 sm:py-24 lg:py-28 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-primary-500/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">Why FAAXA</p>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06] mb-5">
            100+ contractors.<br /><span className="bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent font-normal">Here's exactly what we do.</span>
          </h2>
          <p className="text-white/50 text-base leading-relaxed">
            We built our playbook one contractor at a time across roofing, HVAC, plumbing, and every major trade. Every system we run is proven, not guessed.
          </p>
        </motion.div>

        {/* 4 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
              animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative p-6 sm:p-8 rounded-2xl cursor-default overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {/* hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-2xl" />

              <div className="flex items-start gap-5 relative">
                {/* Icon */}
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/6 border border-white/8 flex items-center justify-center group-hover:bg-primary-500/15 group-hover:border-primary-500/30 transition-all duration-300">
                  <r.icon className="w-5 h-5 text-white/40 group-hover:text-primary-400 transition-colors duration-300" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-base font-bold text-white">{r.title}</h3>
                    <span className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-md bg-white/8 text-white/30">
                      {r.tag}
                    </span>
                  </div>
                  <p className="text-sm text-white/50 leading-relaxed">{hl(r.desc)}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
