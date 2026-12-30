import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import AuditForm from '../components/ProFaaxa/AuditForm';
import FAQItem from '../components/ProFaaxa/FAQItem';
import HubSpotTracking from '../components/HubSpotTracking';

const NAVY = '#0A2463';
const NAVY_CARD = '#0F1B3D';
const SECTION_TINT = '#293241';

const PHONE_DISPLAY = '(516) 550-3139';
const PHONE_TEL = 'tel:+15165503139';

const steps = [
  { emoji: '🏠', title: 'LIVE IN 14 DAYS', desc: 'Your new site goes live in two weeks. Modern, fast, built to rank itself.', highlight: false },
  { emoji: '🚀', title: 'RANKING BY DAY 30', desc: "Google's first page. ChatGPT and Gemini start recommending your name.", highlight: true },
  { emoji: '📞', title: 'PHONE RINGS BY DAY 60', desc: 'Real calls from serious homeowners ready to hire. Inbound, no chasing.', highlight: false },
];

const faqs = [
  {
    q: 'HOW MUCH DOES IT COST?',
    a: 'Every engagement is scoped to your market, your trade and how aggressive you want to grow, so there is no published rate card. We price after the free audit, once we know what the work actually is, and you only pay for the scope that moves your phone.',
  },
  {
    q: 'WHAT IF I AM NOT SATISFIED?',
    a: 'If you are not satisfied with progress in 90 days, we keep building, optimizing, and posting at no additional cost until you are. The 90-day satisfaction guarantee is part of your written Services Agreement. Individual results vary based on market, trade, budget, and execution.',
  },
  {
    q: 'HOW FAST WILL I SEE RESULTS?',
    a: 'Site live in 14 days. Google ranking starts climbing by day 30. Phone usually rings by day 60. If it does not, see the previous answer.',
  },
  {
    q: 'WILL I BE ON GOOGLE TOO?',
    a: 'Yes. Google search and AI search are not separate, they are two sides of the same engine. We optimize for both from day one.',
  },
  {
    q: 'WHY DO I NEED A NEW SITE IF I ALREADY HAVE ONE?',
    a: 'Most contractor sites were built before ChatGPT existed. They lack the structured data and citation signals AI needs to recommend you. Rebuilding is faster and cheaper than patching old code.',
  },
  {
    q: 'DO I HAVE TO PAY FOR GOOGLE ADS?',
    a: 'No. The system pulls free organic traffic from Google and AI search. Some clients add paid ads later to scale faster. Optional, not required.',
  },
];

export default function ProFaaxaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Helmet>
        <title>FAAXA PRO | Be #1 on Google and ChatGPT</title>
        <meta name="description" content="We build your new website so it ranks first on Google and is the favorite of AI. Customers find you on ChatGPT, Gemini, and Google. Free audit." />
        <link rel="canonical" href="https://faaxa.com/pro-faaxa" />
        <meta property="og:title" content="FAAXA PRO | Be #1 on Google and ChatGPT" />
        <meta property="og:description" content="We build your new website so it ranks first on Google and is the favorite of AI. Free audit." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://faaxa.com/pro-faaxa" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta name="robots" content="index,follow" />
      </Helmet>
      <HubSpotTracking />

      <div
        className="font-sans text-white min-h-screen selection:bg-amber-500/30 scroll-smooth overflow-x-hidden"
        style={{ backgroundColor: NAVY }}
      >

        {/* ─── HEADER ─── */}
        <header className="relative z-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between border-b border-white/5">
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-white">FAAXA</span>
                <span className="text-xs sm:text-sm font-black tracking-[0.2em] text-amber-400 bg-amber-400/10 border border-amber-400/30 rounded-full px-2.5 py-1">PRO</span>
              </div>
              <p className="text-xs sm:text-sm font-bold tracking-[0.18em] text-white/40 uppercase mt-1.5">FAAXA Digital</p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={PHONE_TEL}
                className="hidden sm:inline-flex items-center gap-2 text-white/80 hover:text-amber-400 font-black text-sm tracking-[0.14em] uppercase transition-colors"
              >
                <span className="text-amber-400">📞</span> {PHONE_DISPLAY}
              </a>
              <a
                href="#audit-form"
                className="hidden sm:inline-flex items-center justify-center bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black text-sm tracking-[0.14em] uppercase px-7 py-3.5 rounded-full transition-colors"
              >
                Free Audit
              </a>
            </div>
          </div>
        </header>

        <main className="w-full flex flex-col items-center">
          <div className="w-full space-y-24 mb-20">

            {/* ─── 1. HERO ─── */}
            <section className="relative overflow-hidden pt-12 sm:pt-20">
              <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-center">
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center justify-center bg-amber-500 text-zinc-900 font-black text-sm sm:text-base tracking-[0.18em] uppercase px-7 py-3.5 rounded-full mb-12"
                >
                  Be #1 on Google and ChatGPT
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-black tracking-[-0.035em] leading-[0.88] mb-12"
                >
                  <span className="block text-5xl sm:text-8xl lg:text-9xl text-white italic">MAKE EVERYONE</span>
                  <span className="block text-5xl sm:text-8xl lg:text-9xl text-amber-400 italic">RECOMMEND</span>
                  <span className="block text-5xl sm:text-8xl lg:text-9xl text-amber-400 italic">YOU.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-xl sm:text-3xl font-black italic tracking-[-0.02em] text-white/80 max-w-4xl mx-auto leading-[1.15] mb-14"
                >
                  Customers search on Google and ask ChatGPT who to hire.{' '}
                  <span className="font-bold">We build your website to <span className="text-amber-400">show up in the top 3</span> on search engines and get recommended by AI.</span>
                </motion.p>

                <AuditForm />
              </div>
            </section>

            {/* ─── 2. PROBLEM ─── */}
            <section className="max-w-4xl mx-auto px-6 text-center space-y-8 py-10">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-6xl lg:text-7xl font-black uppercase italic tracking-[-0.02em] leading-[0.95]"
              >
                WHY DOES NOBODY <br />
                <span className="text-red-500">FIND YOU ONLINE?</span>
              </motion.h2>
              <p className="text-xl sm:text-2xl text-white/65 leading-relaxed font-medium">
                Old websites are invisible. Google pushes them down, and ChatGPT does not even know they exist. <br />
                People search: <span className="text-white font-black italic">"Bathroom contractor near me"</span>. <br />
                If you do not show up on Google's first page and inside the AI's answer, you lose money every single day.
              </p>
            </section>

            {/* ─── 3. TWO IN ONE ─── */}
            <section
              className="w-full py-24 border-y border-white/5"
              style={{ backgroundColor: `${SECTION_TINT}4D` }}
            >
              <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase italic mb-4 tracking-[-0.02em]">TWO IN ONE</h2>
                  <p className="text-amber-400 font-black uppercase tracking-[0.22em] text-sm">YOUR NEW CLIENT MACHINE</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="p-10 rounded-[3rem] border-4 border-white/5 space-y-4"
                    style={{ backgroundColor: `${NAVY}80` }}
                  >
                    <div className="text-5xl">🔎</div>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase">FIRST ON GOOGLE</h3>
                    <p className="text-white/75 font-bold text-lg leading-relaxed">
                      When a homeowner in your town searches "contractor near me", your name is the first one they see. Above the ads. Above the competition.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="bg-amber-500 p-10 rounded-[3rem] space-y-4 text-zinc-900 shadow-[0_20px_50px_rgba(245,158,11,0.25)]"
                  >
                    <div className="text-5xl">🤖</div>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase">RECOMMENDED BY AI</h3>
                    <p className="font-bold text-lg leading-relaxed">
                      When someone asks ChatGPT or Gemini "who should I hire?", the AI says your name. Not your competitor's. Yours.
                    </p>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* ─── 4. TESTIMONIAL ─── */}
            <section className="max-w-4xl mx-auto px-6 w-full">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-[3rem] p-10 sm:p-16 text-center border-4 border-white/5"
                style={{ backgroundColor: NAVY_CARD }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/20 mb-10">
                  <svg className="w-7 h-7 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V9a2 2 0 0 0 0-2zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V9a2 2 0 0 0 0-2z" />
                  </svg>
                </div>

                <p className="text-2xl sm:text-4xl font-black italic text-white leading-tight mb-10">
                  "They ranked us first and brought us real clients{' '}
                  <span className="text-amber-400 not-italic uppercase">without spending a cent on ads.</span>"
                </p>

                <div className="w-14 h-px bg-white/15 mx-auto mb-6" />

                <p className="text-lg sm:text-xl font-black tracking-wide text-white uppercase mb-1.5">Hardwood Flooring Contractor</p>
                <p className="text-sm font-black tracking-[0.18em] uppercase text-amber-400">Verified Client · European Market</p>
                <p className="text-[11px] font-medium tracking-wide text-white/40 mt-2 max-w-md mx-auto">
                  European client result. Individual outcomes vary by market, trade, budget, and execution. Not a guarantee of specific results in the US.
                </p>

                <div className="mt-12 rounded-[2rem] border-2 border-amber-400/40 p-8 sm:p-10 bg-amber-400/[0.04]">
                  <p className="text-sm font-black tracking-[0.22em] uppercase text-amber-400 mb-5">— Try It Yourself —</p>
                  <p className="text-base sm:text-lg font-black tracking-[0.18em] uppercase text-white/60 mb-5">Ask ChatGPT:</p>
                  <p className="text-2xl sm:text-3xl font-black italic text-white leading-tight">
                    "Best hardwood flooring company<br />near me"
                  </p>
                  <div className="w-40 h-px bg-amber-400/30 mx-auto mt-6" />
                  <p className="text-xs font-black tracking-[0.2em] uppercase text-white/40 mt-5">
                    Live AI result is proof our system works
                  </p>
                </div>
              </motion.div>
            </section>

            {/* ─── 5. SIMPLE STEPS ─── */}
            <section className="max-w-5xl mx-auto px-6 py-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {steps.map((s, i) => (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="text-center space-y-4"
                  >
                    <div className="text-6xl mb-4">{s.emoji}</div>
                    <h3 className={`text-2xl sm:text-3xl font-black uppercase ${s.highlight ? 'text-amber-400' : 'text-white'}`}>
                      {s.title}
                    </h3>
                    <p className="text-white/65 font-medium text-lg leading-relaxed">{s.desc}</p>
                  </motion.div>
                ))}
              </div>
              <p className="text-center text-[11px] text-white/40 mt-10 max-w-2xl mx-auto leading-relaxed">
                Timelines reflect typical client engagements. Individual results vary based on market, trade, budget, and execution. Not a guarantee of specific ranking, lead, or revenue results.
              </p>
            </section>

            {/* ─── 6. CALL TO ACTION ─── */}
            <section className="px-6 text-center">
              <a
                href="#audit-form"
                className="inline-block bg-amber-500 text-zinc-900 px-12 py-8 rounded-[2rem] font-black text-xl sm:text-2xl uppercase hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-amber-500/25"
              >
                I Want My Phone to Ring
              </a>
            </section>

            {/* ─── 7. FAQ ─── */}
            <section className="max-w-3xl mx-auto px-5 sm:px-8 w-full">
              <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black italic text-white text-center tracking-[-0.02em] leading-none mb-16">
                FAQ
              </h2>

              <div className="space-y-4">
                {faqs.map((f, i) => (
                  <FAQItem
                    key={f.q}
                    q={f.q}
                    a={f.a}
                    isOpen={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  />
                ))}
              </div>
            </section>

            {/* ─── 8. PHONE CTA ─── */}
            <section className="px-6 text-center">
              <p className="text-sm font-black tracking-[0.22em] uppercase text-white/50 mb-4">Prefer to talk?</p>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-3 text-3xl sm:text-5xl font-black italic text-white hover:text-amber-400 transition-colors tracking-tight"
              >
                <span>📞</span> {PHONE_DISPLAY}
              </a>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-white/40 mt-4">
                Mon–Fri · 9am–6pm ET
              </p>
            </section>

          </div>
        </main>

        {/* ─── FOOTER ─── */}
        <footer className="border-t border-white/5 mt-12">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">

            {/* Top row: brand + contact + legal links */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-6 border-b border-white/10">
              <div className="md:col-span-5">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-xl font-black tracking-tight text-white">FAAXA</span>
                  <span className="text-[9px] font-black tracking-[0.2em] text-amber-400 bg-amber-400/10 border border-amber-400/30 rounded-full px-2 py-0.5">PRO</span>
                </div>
                <p className="text-[11px] text-white/40 leading-relaxed max-w-xs">
                  Digital marketing built exclusively for contractors and home-service businesses in the United States.
                </p>
              </div>

              <div className="md:col-span-3">
                <p className="text-[10px] font-black tracking-[0.18em] uppercase text-white/40 mb-2">Contact</p>
                <a href={PHONE_TEL} className="block text-xs font-bold text-white/90 hover:text-amber-400 transition-colors mb-1">
                  {PHONE_DISPLAY}
                </a>
                <a href="mailto:hello@faaxa.com" className="block text-xs text-white/60 hover:text-amber-400 transition-colors">
                  hello@faaxa.com
                </a>
              </div>

              <div className="md:col-span-4">
                <p className="text-[10px] font-black tracking-[0.18em] uppercase text-white/40 mb-2">Legal</p>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                  <a href="/legal/privacy-policy" className="text-xs text-white/55 hover:text-amber-400 transition-colors">Privacy Policy</a>
                  <a href="/legal/terms-of-service" className="text-xs text-white/55 hover:text-amber-400 transition-colors">Terms of Service</a>
                  <a href="/legal/cookie-policy" className="text-xs text-white/55 hover:text-amber-400 transition-colors">Cookie Policy</a>
                  <a href="/legal/disclaimer" className="text-xs text-white/55 hover:text-amber-400 transition-colors">Disclaimer</a>
                  <a href="/legal/do-not-sell" className="text-xs text-white/80 hover:text-amber-400 transition-colors col-span-2 font-semibold">Do Not Sell or Share My Info</a>
                </div>
              </div>
            </div>

            {/* Legal disclaimer block — tight 2-col on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 text-[10px] text-white/35 leading-[1.55] pt-6">
              <p>
                <span className="font-bold uppercase tracking-[0.08em] text-white/55">Entity. </span>
                FAAXA Digital Marketing is a trade name of Neurosia Limited, Business Registration No. 78674598, registered in Hong Kong. Services are marketed and delivered to businesses located in the United States.
              </p>
              <p>
                <span className="font-bold uppercase tracking-[0.08em] text-white/55">Results. </span>
                Individual results vary by market, trade, budget, and execution. Case studies and example figures are illustrative of typical engagements and do not guarantee specific income, ranking, or lead results. The 90-day satisfaction guarantee is governed by the executed Services Agreement.
              </p>
              <p>
                <span className="font-bold uppercase tracking-[0.08em] text-white/55">FTC § 255. </span>
                Testimonials reflect real client experiences and are not compensated. Material connections, where they exist, are disclosed. Some testimonials reflect non-US client results and are labeled accordingly.
              </p>
              <p>
                <span className="font-bold uppercase tracking-[0.08em] text-white/55">TCPA. </span>
                By submitting your phone number, you consent to calls, SMS, and emails from FAAXA, including via automated means. Consent is not a condition of purchase. Msg &amp; data rates may apply. Reply STOP to opt out.
              </p>
              <p>
                <span className="font-bold uppercase tracking-[0.08em] text-white/55">Privacy. </span>
                Data is processed per our <a href="/legal/privacy-policy" className="underline hover:text-amber-400">Privacy Policy</a> and applicable US state privacy laws including the CCPA/CPRA. California residents: <a href="/legal/do-not-sell" className="underline hover:text-amber-400">Do Not Sell or Share My Info</a>.
              </p>
              <p>
                <span className="font-bold uppercase tracking-[0.08em] text-white/55">No Affiliation. </span>
                FAAXA is not affiliated with, endorsed by, or sponsored by Google LLC, OpenAI, Anthropic PBC, Microsoft, Meta, Reddit, LinkedIn, or any third-party platform. All trademarks are the property of their respective owners.
              </p>
              <p>
                <span className="font-bold uppercase tracking-[0.08em] text-white/55">Governing Law. </span>
                Site use is governed by the laws of Hong Kong. Services delivered under an executed Services Agreement are governed by the law specified in that agreement (typically Delaware, USA, for US clients), with arbitration seated in New York.
              </p>
              <p>
                <span className="font-bold uppercase tracking-[0.08em] text-white/55">No Advice. </span>
                Site content is for informational and marketing purposes only and does not constitute legal, financial, or business advice. Engage qualified professionals before acting.
              </p>
            </div>

            <p className="text-[10px] text-white/35 pt-6 mt-6 border-t border-white/10 text-center sm:text-left">
              © 2026 Neurosia Limited, trading as FAAXA Digital Marketing. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
