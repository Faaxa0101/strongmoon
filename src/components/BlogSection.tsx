import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hl } from '../utils/highlightSEO';

export default function BlogSection() {
  const posts = [
    { tag: 'Local SEO', title: 'The complete guide to Google Business Profile for contractors in 2026', excerpt: 'Your GBP is the single most valuable piece of digital real estate you own. Here is how to optimize every section.', href: '/blog/google-business-profile-contractors' },
    { tag: 'Lead Generation', title: '15 proven lead generation strategies for contractors in 2026', excerpt: 'From Local SEO and Google Ads to AI search and lead reactivation. 15 strategies that actually work right now.', href: '/blog/contractor-lead-generation-strategies' },
    { tag: 'AI Search', title: 'How AI search is changing how homeowners find contractors', excerpt: 'ChatGPT, Gemini, and Perplexity are reshaping contractor discovery. Here is what to do about it.', href: '/blog/ai-search-contractors-2026' },
    { tag: 'Paid Ads', title: 'Google Ads for home service contractors: the 2026 playbook', excerpt: 'LSA vs Search Ads, campaign structure, budget allocation, and ROI benchmarks from real campaigns.', href: '/blog/google-ads-home-services' },
    { tag: 'Web Design', title: 'Why most contractor websites lose jobs (and how to fix it)', excerpt: 'Mobile visitors decide in under five seconds. Here is what they need to see.', href: '/blog/contractor-website-design-converts' },
    { tag: 'Contractor Growth', title: 'HVAC marketing: the complete guide to growing your HVAC business', excerpt: 'Seasonal strategy, digital channels, budget allocation, and everything HVAC companies need to scale.', href: '/blog/hvac-marketing-complete-guide' },
  ];
  return (
    <section className="relative z-10 bg-zinc-50 py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Contractor resources</p>
            <h2 className="text-5xl font-bold text-zinc-950 tracking-tight max-w-xl">Practical marketing knowledge for serious operators.</h2>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 text-white pl-5 pr-3 py-2 rounded-full font-bold text-sm transition-all group whitespace-nowrap">
            Read all 19 guides
            <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Link
                to={p.href}
                className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-500 group block h-full"
              >
                <div className="rounded-[calc(2rem-0.5rem)] bg-white p-7 h-full flex flex-col">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.15em] text-primary-600 bg-primary-500/10 px-3 py-1 rounded-lg mb-5 w-fit">{hl(p.tag)}</span>
                  <h3 className="text-base font-bold text-zinc-950 leading-snug mb-3 group-hover:text-primary-600 transition-colors">{p.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed mt-auto">{p.excerpt}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
