import { motion } from 'motion/react';
import { ArrowRight, Home, Zap, Droplets, Leaf, PaintRoller, HardHat, Hammer, Eye, Layers } from 'lucide-react';

const industries = [
  { name: 'Roofing',             desc: 'Dominate storm season and year-round replacement queries.',              icon: Home,        href: '/industries/roofing' },
  { name: 'HVAC',                desc: 'Fill service calls 12 months a year, not just summer peaks.',            icon: Zap,         href: '/industries/hvac' },
  { name: 'Plumbing',            desc: 'Own emergency search and convert fast, before they call someone else.',  icon: Droplets,    href: '/industries/plumbing' },
  { name: 'Landscaping',         desc: 'Build a recurring client base that books before the season starts.',     icon: Leaf,        href: '/industries/landscaping' },
  { name: 'Remodeling',          desc: 'Attract higher-ticket projects and cut time-wasters from your pipeline.',icon: PaintRoller, href: '/industries/remodeling' },
  { name: 'Electrical',          desc: 'Rank for panel upgrades, EV chargers, and residential rewires.',         icon: Zap,         href: '/industries/electrical' },
  { name: 'Home Builders',       desc: 'Generate qualified leads before breaking ground, not after.',            icon: HardHat,     href: '/industries/home-builders' },
  { name: 'General Contractors', desc: 'Position your company as the most credible option in your market.',     icon: Hammer,      href: '/industries/general-contractors' },
  { name: 'Flooring',            desc: 'Win local searches for installs, repairs, and commercial bids.',         icon: Layers,      href: '/industries/flooring' },
  { name: 'Windows & Siding',    desc: 'Capture high-value replacement demand with precision targeting.',        icon: Eye,         href: '/industries/windows-siding' },
];

export default function IndustriesGrid() {
  return (
    <section id="industries" className="relative z-10 bg-white py-16 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-4">Built for contractors only</p>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-zinc-950 tracking-tight leading-[1.05] max-w-xl">
              We work exclusively<br className="hidden lg:block" /> in home services.
            </h2>
          </div>
          <p className="text-sm text-zinc-500 max-w-xs leading-relaxed">
            Every playbook and tactic we use was built for the trades and refined over hundreds of campaigns.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {industries.map((ind, i) => {
            const dark = [1, 3, 5, 7].includes(i);
            return (
              <motion.a
                key={i}
                href={ind.href}
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className={`group relative flex flex-col justify-between p-6 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden ${
                  dark
                    ? 'bg-zinc-950 hover:shadow-zinc-900/40 hover:shadow-xl'
                    : 'bg-zinc-100 hover:bg-zinc-50 ring-1 ring-zinc-200 hover:ring-zinc-300 hover:shadow-md'
                }`}
              >
                <div className="relative">
                  {/* Icon + arrow row */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      dark ? 'bg-white/10 group-hover:bg-primary-500/20' : 'bg-white group-hover:bg-primary-500/10'
                    }`}>
                      <ind.icon className={`w-5 h-5 transition-colors duration-300 ${
                        dark ? 'text-white/50 group-hover:text-primary-400' : 'text-zinc-500 group-hover:text-primary-600'
                      }`} />
                    </div>
                    <span className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      dark ? 'border-white/10 group-hover:border-primary-500/50 group-hover:bg-primary-500/10' : 'border-zinc-300 group-hover:border-primary-500/40 group-hover:bg-primary-500/8'
                    }`}>
                      <ArrowRight className={`w-3.5 h-3.5 group-hover:translate-x-0.5 transition-all duration-300 ${
                        dark ? 'text-white/25 group-hover:text-primary-400' : 'text-zinc-400 group-hover:text-primary-500'
                      }`} />
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className={`text-base font-bold mb-2 ${dark ? 'text-white' : 'text-zinc-950'}`}>
                    {ind.name}
                  </h3>

                  {/* Desc */}
                  <p className={`text-sm leading-relaxed ${dark ? 'text-white/45' : 'text-zinc-500'}`}>
                    {ind.desc}
                  </p>
                </div>

                {/* Bottom tag */}
                <div className={`relative mt-5 pt-4 border-t transition-colors ${dark ? 'border-white/8' : 'border-zinc-200'}`}>
                  <span className={`text-[10px] font-bold tracking-widest uppercase transition-colors duration-300 ${
                    dark ? 'text-white/20 group-hover:text-primary-400' : 'text-zinc-300 group-hover:text-primary-500'
                  }`}>
                    View playbook
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-center text-sm text-zinc-400"
        >
          Don't see your trade?{' '}
          <a href="#contact" className="text-zinc-900 font-semibold underline underline-offset-2 hover:text-primary-600 transition-colors">
            Talk to us anyway
          </a>
        </motion.p>

      </div>
    </section>
  );
}
