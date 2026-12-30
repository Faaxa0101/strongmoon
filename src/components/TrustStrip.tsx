import { motion } from 'motion/react';

export default function TrustStrip() {
  const badges = [
    { label: 'Top Contractor Agency', sub: 'Clutch · 2025' },
    { label: 'Premier Google Partner', sub: 'Google Certified' },
    { label: 'Best Local SEO', sub: 'Search Engine Land' },
    { label: 'AI Marketing Excellence', sub: 'MarTech Alliance' },
    { label: '4.9 · 214 Reviews', sub: 'G2 Crowd Verified' },
  ];
  return (
    <section className="relative z-10 bg-white border-b border-zinc-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-zinc-200 bg-zinc-50 hover:border-primary-400/60 hover:bg-primary-50/50 transition-all duration-300 cursor-default"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
              <span className="text-xs font-bold text-zinc-800 whitespace-nowrap">{b.label}</span>
              <span className="text-xs text-zinc-400 whitespace-nowrap">{b.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
