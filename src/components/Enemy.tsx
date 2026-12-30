import { motion } from 'motion/react';

export default function Enemy() {
  return (
    <section className="relative z-10 bg-zinc-950 text-white py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-primary-500/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">
            Why this is different
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-[-0.02em] leading-[1.0] mb-10">
            You hired an agency that promised leads.<br />
            <span className="text-white/50">All they delivered was excuses.</span>
          </h2>

          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { tag: 'The generalist', body: 'They build sites for dentists, restaurants, and law firms. They do not understand seasonality, ticket size, or how a real contractor pipeline works.' },
              { tag: 'The middleman', body: 'You pay them. They pay an offshore team. The people who sold you are not the people doing the work. The result shows.' },
              { tag: 'The kickback', body: 'They take ten to fifteen percent of your ad budget on top of a fee. The more you spend, the more they make. So they will tell you to spend more, whether the leads are converting or not.' },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.07 }}
                className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 sm:p-6"
              >
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-red-400/80 mb-2">
                  {card.tag}
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {card.body}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="border-l-[3px] border-primary-500 pl-5 sm:pl-6 max-w-3xl"
          >
            <p className="text-xl sm:text-2xl text-white font-bold leading-snug mb-2">
              FAAXA is the opposite of all that.
            </p>
            <p className="text-base text-zinc-400 leading-relaxed">
              Built only for contractors. The people who sell are the people who deliver. Flat fee, never a percent of ad spend. Full asset ownership. 90-day results guarantee.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
