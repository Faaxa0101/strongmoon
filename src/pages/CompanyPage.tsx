import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, ChevronRight, Target, Shield, Eye, TrendingUp, Handshake } from 'lucide-react';
import aboutBg from '../About_Us_FAAXA.svg';

const values = [
  { icon: Target, title: 'Trade-First Thinking', desc: 'We turned down every non-contractor client to stay obsessively focused. Our playbooks, benchmarks, and language are built for the trades.' },
  { icon: TrendingUp, title: 'Results Over Promises', desc: 'We do not sell hope. We engineer outcomes. Every strategy is backed by data, tested in real markets, and measured against real ROI targets.' },
  { icon: Eye, title: 'Full Transparency', desc: 'You see everything we see. Live dashboards, real-time reporting, and complete access to every asset, account, and metric from day one.' },
  { icon: Shield, title: 'Relentless Improvement', desc: 'Algorithms change. Platforms evolve. Competitors adapt. We adjust your strategy proactively so your results keep compounding.' },
  { icon: Handshake, title: 'Partnership, Not Vendor', desc: 'We succeed when you succeed. Annual partnership backed by the 90-day results guarantee. We earn every renewal through results.' },
];

const stats = [
  { value: '100+', label: 'Contractors made happy', sub: 'Built our playbook in Europe' },
  { value: '10+', label: 'Trades we specialize in', sub: 'Roofing, HVAC, Plumbing, and more' },
  { value: '90', label: 'Days to first results', sub: 'Guaranteed or your money back' },
  { value: '2×', label: 'Less than US agency pricing', sub: 'Same work. Less overhead. Better value.' },
];

const steps = [
  { num: '01', title: 'Audit', desc: 'We analyze your current marketing, competitive landscape, review profile, and local visibility. No cost, no commitment.' },
  { num: '02', title: 'Strategy', desc: 'We build a custom 90-day growth plan based on your trade, market, budget, and goals. You approve every detail before we start.' },
  { num: '03', title: 'Build', desc: 'Our team builds your marketing infrastructure: website, SEO foundation, ad accounts, review systems, and automation sequences.' },
  { num: '04', title: 'Launch', desc: 'Everything goes live. Ads start running, SEO begins compounding, reviews start flowing, and leads start coming in.' },
  { num: '05', title: 'Optimize', desc: 'We monitor, test, and optimize every channel weekly. Monthly strategy calls keep you informed and in control.' },
];

const faqs = [
  { q: 'Where is FAAXA based?', a: 'We are a small, tight-knit team based in Europe. We built our playbook helping contractors in our home market, and now we are bringing that same focus and energy to the United States. We work remotely across all time zones.' },
  { q: 'You are based in Europe: can you really help US contractors?', a: 'Yes, and this is actually one of our strengths. We are not tied to a single local market. We study the US contractor landscape intensely, invest in the right tools, and bring the same obsessive focus we used to help 100+ contractors in Europe. Digital marketing for contractors follows the same principles whether you are in Phoenix or a small European city: visibility, trust, and leads.' },
  { q: 'What makes FAAXA different from other marketing agencies?', a: 'We are a small team that genuinely cares about results. We do not have a sales floor full of account managers handing you off after the close. The people who sell you are the people who do the work. We work exclusively with contractors: no restaurants, no dentists, no e-commerce.' },
  { q: 'What is your commitment period?', a: 'Paid plans are an annual partnership. The first 90 days are backed by our results guarantee: if we have not produced measurable results by day 90, we keep working at no cost until we do. You own your website, ad accounts, and all content from day one. Our free 90-day pilot is currently full (all 3 spots claimed), but you can join the waitlist for the next round.' },
  { q: 'How do I know you will deliver results for my business?', a: 'We back every engagement with a 90-day guarantee. If you do not see measurable improvement in your lead flow within 90 days, we refund your investment. We define success together before we start so there is no ambiguity.' },
];

export default function CompanyPage() {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'FAAXA Digital Marketing',
    url: 'https://faaxa.com',
    description: 'Full-service digital marketing agency built exclusively for contractors and home service businesses across the United States.',
    areaServed: { '@type': 'Country', name: 'United States' },
    email: 'hello@faaxa.com',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
      { '@type': 'ListItem', position: 2, name: 'About FAAXA', item: 'https://faaxa.com/company' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>About FAAXA | Built Exclusively for Contractors</title>
        <meta name="description" content="FAAXA has served 100+ contractors in Europe. Now expanding to the US with the same obsessive focus on trades: roofing, HVAC, plumbing, electrical, and more. No generalists." />
        <link rel="canonical" href="https://faaxa.com/company" />
        <meta property="og:title" content="About FAAXA | Built Exclusively for Contractors" />
        <meta property="og:description" content="100+ contractors served. FAAXA only works with trades. No restaurants, no dentists, no diluted focus. Just contractor marketing that fills calendars." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:url" content="https://faaxa.com/company" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-24 sm:pt-32 pb-14 sm:pb-24 overflow-hidden">
        <img src={aboutBg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none" style={{ opacity: 0.75 }} />
        <div className="absolute inset-0 bg-zinc-950/80 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/50 mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/70">About</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-6">Our story</p>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5 sm:mb-8">Small team. Big <span className="text-blue-700">results</span>. Built for contractors.</h1>
            <p className="text-base sm:text-xl text-white/80 leading-relaxed max-w-2xl">We are a small, focused team from Europe that spent years making contractors impossible to miss online. Now we are bringing that same energy to every contractor across the United States.</p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary-500/8 rounded-full blur-[120px] pointer-events-none" />
      </section>

      {/* Our Story */}
      <section className="relative z-10 bg-white py-14 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            {/* Left: story text */}
            <div className="lg:col-span-3">
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Where we come from</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-8">We started small. We stayed focused. Now we are coming for the US market.</h2>
              <div className="space-y-5 text-base text-zinc-600 leading-relaxed">
                <p>We are a small team based in Europe. Not a big agency with a corner office and a sales floor. Just a tight group of people who got obsessed with one problem: why are the best contractors in any city almost never the most visible ones online?</p>
                <p>We started solving that problem at home. We built campaigns, tested systems, and ran the playbook with over 100 contractors across multiple trades and markets in Europe. Roofers who went from invisible to booked six weeks out. Plumbers who stopped depending on word-of-mouth referrals and started owning their city on Google. HVAC companies who retained more than 80% of their clients year over year because they stayed top of mind. We did not just manage accounts. We learned the trades from the inside.</p>
                <p>That experience is the foundation of everything we do now. The US market has millions of hardworking contractors losing jobs every day to competitors who are not better at the work, just better at being found. That gap is fixable. We know exactly how to fix it. And we have no interest in doing anything else.</p>
                <p>We work exclusively with contractors and home service businesses. No restaurants, no dentists, no e-commerce. Just trades. That focus is our edge. If you only want to hire locally, that is fine. Our clients care about results, not zip codes.</p>
              </div>
            </div>

            {/* Right: origin card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 bg-zinc-950 rounded-3xl p-8 sm:p-10 flex flex-col gap-8"
            >
              <p className="text-base font-bold text-white leading-snug">
                "The best contractor in any city is rarely the most visible one online. We fix that."
              </p>
              <div className="w-10 h-px bg-primary-500" />
              <div className="flex flex-col gap-6">
                {[
                  { label: 'Origin', value: 'Europe', detail: 'Where we built our playbook' },
                  { label: 'Contractors served', value: '100+', detail: 'Across multiple trades and markets' },
                  { label: 'Focus', value: 'Trades only', detail: 'No restaurants. No dentists. Just contractors.' },
                  { label: 'Now', value: 'US expansion', detail: 'Bringing the same system to all 50 states' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-0.5">{item.label}</p>
                      <p className="text-base font-bold text-white">{item.value}</p>
                      <p className="text-sm text-zinc-400 leading-snug mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why European = Advantage */}
      <section className="relative z-10 bg-zinc-950 text-white py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-primary-500/8 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">The honest answer</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-5">Why a lean European team is better for your business than a big US agency.</h2>
            <p className="text-base text-zinc-400 max-w-2xl mx-auto">We are based in Europe. We are not hiding it. We are proud of it. Here is what it actually means for you.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: '01', title: 'No NYC overhead passed to you', desc: 'Big US agencies charge $8,000–$15,000/mo to cover their rent, their sales team, and their account managers. We are lean. You pay for work, not overhead.' },
              { num: '02', title: 'No account manager middlemen', desc: 'When you email us, the person who replies is the person doing the work. No handoffs, no miscommunication, no dilution between what was sold and what gets delivered.' },
              { num: '03', title: 'Eastern Europe builds the internet', desc: 'The technical talent powering Stripe, Cloudflare, Wix, and many of the world\'s largest SaaS companies is largely Eastern European. We come from that tradition: rigorous, data-driven, and obsessed with measurable outcomes.' },
              { num: '04', title: 'We have to earn every client', desc: 'We cannot rely on a local reputation or warm referrals in the US market. Every client we win is earned purely on results. That pressure makes us better than agencies who coast on brand name.' },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span className="text-xs font-bold text-primary-500 font-mono block mb-4">{item.num}</span>
                <h3 className="text-base font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative z-10 bg-zinc-50 py-14 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">Our mission</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-8">Every contractor deserves to be found by the customers who need them.</h2>
          <p className="text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            Good contractors lose jobs every day to worse ones, simply because they are invisible online. We exist to fix that. Not with promises, but with real systems that capture leads, build local awareness, and keep job calendars full.
          </p>
        </div>
      </section>

      {/* By the Numbers */}
      <section className="relative z-10 bg-white py-14 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">By the numbers</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1]">Small team. Proven results.</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="ring-1 ring-black/[0.06] rounded-2xl p-6 sm:p-8 text-center">
                <p className="text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight mb-2">{s.value}</p>
                <p className="text-sm font-bold text-zinc-800 mb-1">{s.label}</p>
                <p className="text-xs text-zinc-400">{s.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative z-10 bg-zinc-950 py-14 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-blue-600/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">Our values</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-5">What guides every decision we make.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {values.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
                className="p-6 sm:p-8 rounded-2xl group" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="w-11 h-11 rounded-xl bg-white/6 border border-white/8 flex items-center justify-center mb-5">
                  <v.icon className="w-5 h-5 text-white/40" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{v.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="relative z-10 bg-white py-14 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">How we work</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-5">From first call to first results in 90 days or less.</h2>
            <p className="text-base text-zinc-500 max-w-2xl mx-auto">Every engagement follows the same process. No shortcuts, no guesswork. The same systematic approach we used to help 100+ contractors at home, now built for the US market.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
                className="ring-1 ring-black/[0.06] rounded-2xl p-6 hover:ring-primary-400/30 transition-all">
                <span className="text-xs font-bold text-primary-500 font-mono block mb-3">{s.num}</span>
                <h3 className="text-base font-bold text-zinc-950 mb-2">{s.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="relative z-10 bg-zinc-50 py-14 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Our commitment</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-8">You own everything. We earn the renewal.</h2>
              <div className="space-y-5 text-base text-zinc-600 leading-relaxed">
                <p>When you work with FAAXA, you own every asset we create: your website, your content, your ad accounts, your data. If you ever decide to leave, everything goes with you. No hostage situations, no proprietary platforms you cannot access, no surprises.</p>
                <p>Paid plans are an annual partnership. SEO, ads, and reputation compound over months, so 12 months is what it takes to do the real work and prove it. The first 90 days are backed by our results guarantee. You own every asset from day one, and you stay because the numbers make sense.</p>
                <p>Every client gets live dashboard access from day one. You see the same data we see: keyword rankings, ad performance, lead volume, cost per lead, and ROI by channel. Transparency is not a feature we sell. It is how we operate.</p>
              </div>
            </div>
            <div className="space-y-4">
              {['You own your website and all content', 'You own your ad accounts and data', 'Live dashboard access from day one', 'Annual partnership', '90-day results guarantee', 'Dedicated account strategist', 'Monthly strategy calls', 'Proactive algorithm and platform updates'].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-center gap-3 bg-white p-4 rounded-xl ring-1 ring-black/[0.04]">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm font-medium text-zinc-800">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 bg-white py-14 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">FAQ</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1]">Frequently asked questions about FAAXA.</h2>
          </div>
          <div className="divide-y divide-zinc-100">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }} className="py-5 sm:py-8">
                <h3 className="text-lg font-bold text-zinc-950 mb-3">{faq.q}</h3>
                <p className="text-base text-zinc-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links + CTA */}
      <section className="relative z-10 bg-zinc-50 py-14 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight mb-4">Ready to work with us?</h2>
            <p className="text-base text-zinc-500 mb-8 max-w-xl mx-auto">Book a free strategy call. We will audit your current marketing, map your local competitors, and build a custom growth plan for your business.</p>
            <Link to="/contact#contact-form" className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2.5 rounded-full font-bold text-base transition-all group">
              Book a free strategy call
              <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all"><ArrowRight className="w-4 h-4" /></span>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 pt-14 border-t border-zinc-200">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Our Services</h3>
              <ul className="space-y-2">
                {[
                  { name: 'Local SEO', href: '/services/local-seo' },
                  { name: 'AI Search Visibility', href: '/services/ai-search' },
                  { name: 'Paid Advertising', href: '/services/paid-ads' },
                  { name: 'Web Design', href: '/services/web-design' },
                  { name: 'Reputation Management', href: '/services/reputation' },
                  { name: 'Lead Reactivation', href: '/services/lead-reactivation' },
                ].map(s => (
                  <li key={s.href}><Link to={s.href} className="text-sm text-zinc-600 hover:text-primary-600 transition-colors">{s.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Industries We Serve</h3>
              <ul className="space-y-2">
                {[
                  { name: 'Roofing', href: '/industries/roofing' },
                  { name: 'HVAC', href: '/industries/hvac' },
                  { name: 'Plumbing', href: '/industries/plumbing' },
                  { name: 'Electrical', href: '/industries/electrical' },
                  { name: 'Landscaping', href: '/industries/landscaping' },
                  { name: 'Remodeling', href: '/industries/remodeling' },
                ].map(ind => (
                  <li key={ind.href}><Link to={ind.href} className="text-sm text-zinc-600 hover:text-primary-600 transition-colors">{ind.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link to="/blog" className="text-sm text-zinc-600 hover:text-primary-600 transition-colors">Blog</Link></li>
                <li><Link to="/plans" className="text-sm text-zinc-600 hover:text-primary-600 transition-colors">Plans & Pricing</Link></li>
                <li><Link to="/contact#contact-form" className="text-sm text-zinc-600 hover:text-primary-600 transition-colors">Contact Us</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
