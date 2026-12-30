import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';

export interface PricingRow {
  name: string;
  priceLabel: string;
  badge?: string;
  setupFee?: number;
  features: string[];
}

interface PricingSheetProps {
  tiers: PricingRow[];
  title?: string;
  subtitle?: string;
}

export default function PricingSheet({
  tiers,
  title = 'Simple, transparent plans.',
  subtitle = 'Flat monthly fee. Annual partnership. You own every asset from day one.',
}: PricingSheetProps) {
  // Build feature matrix: each unique feature (excluding "Everything in X") gets a
  // boolean per tier — true if that feature first appears in that tier or earlier.
  const rows: { label: string; values: boolean[] }[] = [];

  tiers.forEach((tier, tierIdx) => {
    tier.features
      .filter(f => !f.toLowerCase().startsWith('everything in'))
      .forEach(f => {
        if (!rows.find(r => r.label === f)) {
          rows.push({
            label: f,
            values: tiers.map((_, ti) => ti >= tierIdx),
          });
        }
      });
  });

  // Responsive: on small screens scroll horizontally
  const headerCols = tiers.length;

  return (
    <section className="relative z-10 bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">Plans</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1]">{title}</h2>
          <p className="text-zinc-500 mt-3 text-base max-w-xl">{subtitle}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl ring-1 ring-black/[0.07] pt-5 overflow-x-auto"
        >
          {/* ── Header row: prices + CTAs ── */}
          <div
            className="grid border-b border-zinc-100 min-w-[560px]"
            style={{ gridTemplateColumns: `minmax(180px,1.4fr) repeat(${headerCols}, 1fr)` }}
          >
            {/* empty label cell */}
            <div className="p-5 bg-zinc-50/80" />

            {tiers.map((tier, i) => {
              const featured = !!tier.badge;
              return (
                <div
                  key={i}
                  className={`relative p-5 border-l border-zinc-100 flex flex-col gap-2 ${featured ? 'bg-zinc-950' : 'bg-zinc-50/80'}`}
                >
                  {tier.badge && (
                    <span className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-[0.15em] px-3 py-1 rounded-full whitespace-nowrap ${featured ? 'bg-primary-500 text-zinc-900' : 'bg-zinc-700 text-white'}`}>
                      {tier.badge}
                    </span>
                  )}
                  <p className={`text-[10px] font-bold uppercase tracking-wider mt-1 ${featured ? 'text-zinc-400' : 'text-zinc-400'}`}>{tier.name}</p>
                  <p className={`text-lg font-black leading-tight ${featured ? 'text-white' : 'text-zinc-950'}`}>{tier.priceLabel}</p>
                  {tier.setupFee ? (
                    <p className={`text-[11px] ${featured ? 'text-zinc-500' : 'text-zinc-400'}`}>+ ${tier.setupFee.toLocaleString()} setup</p>
                  ) : null}
                  <Link
                    to="/contact#contact-form"
                    className={`mt-1 w-full inline-flex items-center justify-center py-2 px-3 rounded-lg font-bold text-xs transition-all ${
                      featured
                        ? 'bg-primary-500 text-zinc-900 hover:bg-primary-400'
                        : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'
                    }`}
                  >
                    Get started
                  </Link>
                </div>
              );
            })}
          </div>

          {/* ── Feature rows ── */}
          {rows.map((row, i) => (
            <div
              key={i}
              className={`grid border-b border-zinc-50 last:border-0 min-w-[560px] ${i % 2 === 0 ? 'bg-white' : 'bg-zinc-50/40'}`}
              style={{ gridTemplateColumns: `minmax(180px,1.4fr) repeat(${headerCols}, 1fr)` }}
            >
              {/* Feature label */}
              <div className="px-5 py-3 flex items-center">
                <span className="text-[13px] text-zinc-600 leading-snug">{row.label}</span>
              </div>

              {/* Tick / X per tier */}
              {row.values.map((included, j) => {
                const featured = !!tiers[j].badge;
                return (
                  <div
                    key={j}
                    className={`px-4 py-3 flex items-center justify-center border-l border-zinc-50 ${featured ? 'bg-zinc-950/[0.015]' : ''}`}
                  >
                    {included ? (
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3.5 h-3.5 text-green-600" strokeWidth={2.5} />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0">
                        <X className="w-3.5 h-3.5 text-zinc-300" strokeWidth={2.5} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
