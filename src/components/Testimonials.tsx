import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "We went from scrambling for jobs in January to turning work away by March. The system FAAXA built didn't just get us leads. It got us the right kind of leads. Our average ticket is up 40% because we're not chasing small jobs anymore.",
      name: 'Derek Salinas',
      role: 'Owner, Salinas Roofing Co.',
      location: 'San Antonio, TX',
    },
    {
      quote: "I've worked with three agencies before FAAXA. The difference is that these guys actually understand how a contractor business works. They know our seasonality, our margins, what a real job looks like. That context changes everything.",
      name: 'Marcus Webb',
      role: 'Operations Director, Webb HVAC',
      location: 'Columbus, OH',
    },
    {
      quote: "The dashboard alone is worth it. I can log in at 7am and know exactly where my money went, what it produced, and what we're doing next. No more guessing. No more 'trust us' from the agency side.",
      name: 'Kristen Okafor',
      role: 'Co-owner, Okafor Plumbing & Drains',
      location: 'Atlanta, GA',
    },
    {
      quote: "Six months in, we're showing up in AI search recommendations, we're ranking for 40+ map pack keywords, and our review count went from 11 to 180. The compounding effect of all six channels working together is real.",
      name: 'Tom Reznick',
      role: 'Founder, Reznick Landscaping',
      location: 'Denver, CO',
    },
  ];

  return (
    <section className="relative z-10 bg-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-16">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />)}
            <span className="text-sm font-semibold text-zinc-700 ml-1">4.9 average rating from verified clients</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
            Contractors who stopped guessing and started growing.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-500 group"
            >
              <div className="rounded-[calc(2rem-0.5rem)] bg-zinc-50 group-hover:bg-white p-6 sm:p-8 h-full transition-colors duration-300">
                <div className="flex gap-0.5 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-primary-500 text-primary-500" />)}
                </div>
                <p className="text-zinc-700 leading-relaxed text-sm mb-8">"{r.quote}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-9 h-9 rounded-full bg-zinc-200 flex items-center justify-center flex-shrink-0 text-xs font-bold text-zinc-600">
                    {r.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-950">{r.name}</p>
                    <p className="text-xs text-zinc-400">{r.role} · {r.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
