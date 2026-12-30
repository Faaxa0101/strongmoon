import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { useRef } from 'react';
import { BarChart3, Eye, Zap, TrendingUp, MapPin } from 'lucide-react';
import faaxaPad from '../faaxa_pad.webm';

const features = [
  { icon: BarChart3,  title: 'Channel-by-channel ROI',          desc: 'See exactly which source is driving each job.' },
  { icon: Eye,        title: 'Every lead logged and classified', desc: 'Calls, forms, and messages tracked and attributed automatically.' },
  { icon: Zap,        title: 'AI call transcription',           desc: 'Recordings analysed for quality, intent, and missed opportunities.' },
  { icon: TrendingUp, title: 'Monthly smart reports',           desc: 'Prioritized recommendations based on what your data actually says.' },
  { icon: MapPin,     title: 'Competitive rank tracking',       desc: 'Live keyword and Map Pack positions updated daily.' },
];

export default function Dashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const videoY     = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const videoScale = useTransform(scrollYProgress, [0, 0.4, 1], [0.92, 1, 1.03]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0.6]);
  const videoRotate = useTransform(scrollYProgress, [0, 0.4, 1], [3, 0, -1]);

  return (
    <section ref={sectionRef} className="relative z-10 bg-white py-32 overflow-hidden">

      {/* Subtle background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-zinc-100/80 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-blue-50/60 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left: copy */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5"
            >
              Live performance portal
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.65, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl font-bold text-zinc-950 tracking-tight leading-[1.08] mb-7"
            >
              Full visibility into every dollar, every lead, every result.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm text-zinc-500 leading-relaxed mb-10 max-w-md"
            >
              No more waiting for monthly reports. The FAAXA client portal gives you a live view of your entire marketing operation, from rank positions to call recordings to attributed revenue.
            </motion.p>

            {/* Feature list */}
            <div className="space-y-4">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                  animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-4 group cursor-default"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center group-hover:bg-primary-500/10 group-hover:border-primary-500/20 transition-all duration-300">
                    <f.icon className="w-4 h-4 text-zinc-400 group-hover:text-primary-500 transition-colors duration-300" />
                  </div>
                  <div className="pt-0.5">
                    <h4 className="text-sm font-bold text-zinc-950 mb-0.5">{f.title}</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: scroll-driven video */}
          <div className="relative flex items-center justify-center" style={{ overflow: 'visible' }}>
            {/* glow behind video */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="absolute inset-[-10%] bg-gradient-to-br from-primary-500/10 via-blue-500/8 to-transparent rounded-full blur-[60px] pointer-events-none"
            />

            <motion.div
              style={{ y: videoY, scale: videoScale, opacity: videoOpacity, rotateZ: videoRotate }}
              className="relative w-[175%] -ml-[37%]"
              initial={{ opacity: 0, y: 50, scale: 0.9, filter: 'blur(12px)' }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <video
                src={faaxaPad}
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
