import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    n: '01',
    title: 'We audit your market',
    body: 'Free competitive teardown of your service area. We map who is winning, where you are losing leads, and the exact wins available in 90 days. You keep the audit even if you do not hire us.',
    tag: 'Week 1',
  },
  {
    n: '02',
    title: 'We build the system',
    body: 'Local SEO, AI search visibility, paid ads, conversion-engineered website, automated reviews, and lead reactivation. Installed and live in 14 days. You own every asset.',
    tag: 'Day 14',
  },
  {
    n: '03',
    title: 'You get the leads',
    body: 'Phone rings. Calendar fills. Dashboard shows you exactly what every dollar produced. No black box. No agency speak. Just booked jobs and a number you can hire crew off of.',
    tag: 'Day 60+',
  },
];

export default function Mechanism() {
  return (
    <section className="relative z-10 bg-white py-20 sm:py-28 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-16 max-w-3xl"
        >
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4">
            How it works
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 tracking-[-0.02em] leading-[1.0]">
            Three steps. Live in 14 days.<br />
            <span className="text-zinc-400">No fluff in between.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-zinc-50 hover:bg-zinc-950 border border-zinc-100 rounded-3xl p-7 sm:p-8 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-5xl sm:text-6xl font-black text-zinc-200 group-hover:text-primary-500/40 tracking-tight leading-none transition-colors">
                    {step.n}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-[0.18em] bg-zinc-900 group-hover:bg-primary-500 text-white group-hover:text-zinc-950 px-2.5 py-1 rounded-full transition-colors">
                    {step.tag}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-zinc-950 group-hover:text-white tracking-tight mb-3 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 group-hover:text-zinc-300 leading-relaxed transition-colors">
                  {step.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
        >
          <Link
            to="/contact#contact-form"
            className="inline-flex items-center gap-3 bg-zinc-950 hover:bg-zinc-800 text-white pl-6 pr-3 py-2.5 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group"
          >
            Get my free market audit
            <span className="w-9 h-9 rounded-full bg-primary-500 flex items-center justify-center group-hover:bg-primary-400 transition-colors">
              <ArrowRight className="w-4 h-4 text-zinc-900" />
            </span>
          </Link>
          <p className="text-sm text-zinc-500">Free. Yours to keep. No pitch deck.</p>
        </motion.div>
      </div>
    </section>
  );
}
