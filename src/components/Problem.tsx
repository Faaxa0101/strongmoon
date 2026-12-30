import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import faaxaMobile from '../faaxa_mobile.svg';

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', '0.85 end'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-25, -70]);

  return (
    <section ref={sectionRef} className="relative z-10 bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-0 lg:gap-20 items-start">

          {/* Left: text content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="pb-6 lg:pb-0"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4">
              The real problem
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-zinc-950 tracking-tight leading-[1.04] mb-8 lg:mb-10">
              Your <span className="text-blue-700">work</span> is great. Your presence isn't.
            </h2>

            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-zinc-700 leading-relaxed text-base"
              >
                Homeowners now search Gemini, ChatGPT, Claude, Perplexity, and review sites. Simultaneously. If you're not everywhere, you don't exist.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex flex-wrap gap-2"
              >
                {['Gemini', 'ChatGPT', 'Claude', 'Perplexity'].map((name) => (
                  <span key={name} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-zinc-100 text-zinc-500 border border-zinc-200">
                    {name}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="border-l-[3px] border-primary-500 pl-4"
              >
                <p className="text-zinc-950 font-bold text-base">
                  Your competitors show up. Do you?
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-zinc-700 leading-relaxed text-base"
              >
                It's not your work. It's your system. That's what we fix.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-sm font-semibold text-primary-600"
              >
                Here are the six systems we built for it.
              </motion.p>
            </div>
          </motion.div>

          {/* Desktop only: parallax column — hidden on mobile */}
          <div className="hidden lg:flex items-center justify-center self-end">
            <motion.img
              src={faaxaMobile}
              alt="FAAXA dashboard on mobile"
              style={{ y: imageY }}
              className="w-full lg:scale-[2.2] xl:scale-[2.6] 2xl:scale-[2.9]"
            />
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary-500/5 blur-[100px] pointer-events-none" />
    </section>
  );
}
