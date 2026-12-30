import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const trades = [
  { name: 'Roofing', slug: 'roofing' },
  { name: 'HVAC', slug: 'hvac' },
  { name: 'Plumbing', slug: 'plumbing' },
  { name: 'Electrical', slug: 'electrical' },
  { name: 'Landscaping', slug: 'landscaping' },
  { name: 'Remodeling', slug: 'remodeling' },
  { name: 'Flooring', slug: 'flooring' },
  { name: 'Home Builders', slug: 'home-builders' },
  { name: 'General Contractors', slug: 'general-contractors' },
  { name: 'Windows & Siding', slug: 'windows-siding' },
];

export default function IndustriesStrip() {
  return (
    <section className="relative z-10 bg-zinc-50 py-14 sm:py-20 border-y border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-zinc-500 mb-2">
            Built exclusively for
          </p>
          <p className="text-lg sm:text-xl font-bold text-zinc-950">
            10 trades. Zero generalists.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {trades.map((t, i) => (
            <motion.div
              key={t.slug}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
            >
              <Link
                to={`/industries/${t.slug}`}
                className="inline-flex items-center gap-2 bg-white hover:bg-zinc-950 hover:text-white text-zinc-700 text-sm font-bold px-4 py-2.5 rounded-full ring-1 ring-zinc-200 hover:ring-zinc-950 transition-all"
              >
                {t.name}
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
