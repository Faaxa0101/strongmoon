import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import HubSpotTracking from '../components/HubSpotTracking';

// Cubic ease-out: snappy start, soft landing. Shorter than quintic = feels responsive on mobile.
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// Cancellable smooth scroll. If a new scroll fires mid-animation, kills the old one.
// Listens for user touchstart/wheel to bail out — never fights native momentum.
let activeScrollFrame: number | null = null;
function smoothScrollTo(targetY: number, duration = 650) {
  if (activeScrollFrame !== null) cancelAnimationFrame(activeScrollFrame);

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 4) return;
  const startTime = performance.now();

  const cancel = () => {
    if (activeScrollFrame !== null) cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = null;
    window.removeEventListener('touchstart', cancel);
    window.removeEventListener('wheel', cancel);
  };
  window.addEventListener('touchstart', cancel, { passive: true });
  window.addEventListener('wheel', cancel, { passive: true });

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, Math.round(startY + distance * easeOutCubic(progress)));
    if (progress < 1) {
      activeScrollFrame = requestAnimationFrame(step);
    } else {
      cancel();
    }
  };
  activeScrollFrame = requestAnimationFrame(step);
}

const PILOT_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwVhTK6EBTC0xbeTuyvpZfRZqDMA-_pHDDyaZEvCdFcWUrhgZCLVrsI_4vmI8L5d0d0fA/exec';

const ServiceIcons = {
  map: <path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="currentColor"/>,
  sparkles: <path d="M12 2l1.8 5.3L19 9l-5.2 1.8L12 16l-1.8-5.3L5 9l5.2-1.8L12 2zM19 14l.9 2.6L22 17.5l-2.1.9L19 21l-.9-2.6-2.1-.9 2.1-.9.9-2.6zM5 14l.6 1.8L7 16.5l-1.4.6L5 19l-.6-1.9L3 16.5l1.4-.7L5 14z" fill="currentColor"/>,
  code: <><path d="M3 5h18v14H3z" stroke="currentColor" strokeWidth="1.6" fill="none"/><path d="M3 9h18" stroke="currentColor" strokeWidth="1.6"/><circle cx="6" cy="7" r="0.5" fill="currentColor"/><circle cx="8" cy="7" r="0.5" fill="currentColor"/><path d="M8 13l-2 2 2 2M16 13l2 2-2 2M13 12l-2 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none"/></>,
  star: <path d="M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1L12 2z" fill="currentColor"/>,
  doc: <><path d="M6 2h9l5 5v15H6z" stroke="currentColor" strokeWidth="1.6" fill="none"/><path d="M15 2v5h5" stroke="currentColor" strokeWidth="1.6" fill="none"/><path d="M9 12h8M9 16h8M9 8h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></>,
  bolt: <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" fill="currentColor"/>,
};

const included = [
  { label: 'Local SEO (Dominant tier)', desc: 'Map Pack domination, GBP optimization, citation cleanup, neighborhood content.', icon: 'map' as const },
  { label: 'AI Search Visibility (Market Leader)', desc: 'Cited by ChatGPT, Gemini, and Perplexity when homeowners search for contractors.', icon: 'sparkles' as const },
  { label: 'Custom Website Design', desc: 'Conversion-engineered contractor site, built from the ground up. You own it.', icon: 'code' as const },
  { label: 'Reputation Management (Dominance)', desc: 'Automated multi-platform review generation, response sequences, monitoring.', icon: 'star' as const },
  { label: 'Advanced Content and Blog', desc: 'Monthly SEO-optimized content, city landing pages, service page expansion.', icon: 'doc' as const },
  { label: 'Lead Reactivation', desc: 'SMS and email sequences that turn cold CRM leads into booked jobs.', icon: 'bolt' as const },
];

const qualifications = [
  'A licensed, operating contractor in the United States',
  'Generating at least $300K/year (we need a real pipeline to reactivate)',
  'Willing to share real numbers (leads, calls, revenue) for the study',
  'Committed to the full 90 days, no dropping out halfway',
  'Able to respond within 24 hours during onboarding',
  'Open to letting FAAXA publish the results publicly',
];

const SPOTS_TOTAL = 3;
const SPOTS_REMAINING = 0;
const SPOTS_CLAIMED = SPOTS_TOTAL - SPOTS_REMAINING;
const PILOT_CLOSED = SPOTS_REMAINING === 0;

const inputClass = 'w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-400 transition-all';
const labelClass = 'block text-xs font-bold text-zinc-700 uppercase tracking-wide mb-1.5';

export default function PilotPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', industry: '', state: '', revenue: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  // Scroll progress: tight spring + small restDelta = no end-jitter
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 36,
    mass: 0.3,
    restDelta: 0.0008,
  });

  // Anchor click handler — cinematic scroll instead of native scrollIntoView
  const scrollToApply = useCallback((e?: React.MouseEvent) => {
    e?.preventDefault();
    const el = document.getElementById('apply');
    if (!el) return;
    const targetY = el.getBoundingClientRect().top + window.scrollY - 24;
    smoothScrollTo(targetY, reducedMotion ? 1 : 700);
  }, [reducedMotion]);

  // Throttled sticky CTA visibility — single rAF per scroll burst, not per scroll event
  useEffect(() => {
    let frame: number | null = null;
    const onScroll = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        const applyEl = document.getElementById('apply');
        if (applyEl) {
          const applyTop = applyEl.getBoundingClientRect().top;
          setShowStickyCta(window.scrollY > 600 && applyTop > window.innerHeight * 0.6);
        }
        frame = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = { ...form, source: 'Dominance Pilot Application', trade: 'Pilot Program' };
      fetch(PILOT_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload),
      }).catch(() => {});
      setSubmitted(true);
      setTimeout(() => {
        if (successRef.current) {
          const rect = successRef.current.getBoundingClientRect();
          const targetY = rect.top + window.scrollY - (window.innerHeight - rect.height) / 2;
          smoothScrollTo(targetY, 900);
        }
      }, 100);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Free 90-Day Dominance Plan for 3 Contractors | FAAXA</title>
        <meta name="description" content="Get FAAXA's Dominance plan free for 90 days. Only 3 US contractor spots. We build the system. You get the leads. We get the case study." />
        <link rel="canonical" href="https://faaxa.com/pilot" />
        <meta property="og:title" content="Free 90-Day Dominance Plan | FAAXA Pilot Program" />
        <meta property="og:description" content="Three months of contractor marketing. Free. Only 3 US spots. We build the system, you get the leads, we get the case study." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://faaxa.com/pilot" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta name="robots" content="noindex" />
      </Helmet>
      <HubSpotTracking />

      {/* Spring-smoothed scroll progress bar — GPU layer, no subpixel jitter */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 inset-x-0 h-[3px] bg-gradient-to-r from-primary-500 via-primary-400 to-primary-500 z-50 pointer-events-none shadow-[0_0_12px_rgba(245,197,24,0.55)] [transform:translateZ(0)]"
        aria-hidden="true"
      />

      {/* Hero — static glows (parallax on a 140px-blurred 900x500 layer was the flicker source on mobile) */}
      <section className="relative bg-zinc-950 text-white overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          {/* Spots counter badge */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 bg-white/8 border border-white/12 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span className="text-xs font-bold text-white/80 tracking-wide">Pilot full. All {SPOTS_TOTAL} spots claimed. United States.</span>
          </motion.div>

          {/* Headline — outcome first */}
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.02] mb-6">
            More booked jobs.<br />
            <span className="text-primary-500" style={{ fontSize: '1.15em' }}>Zero cost.</span><br />
            <span className="text-white/70 text-3xl sm:text-4xl lg:text-5xl font-black">Our full Dominance plan. Free for 90 days.</span>
          </motion.h1>

          {/* Enemy framing + honest pitch */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-2xl mx-auto mb-4">
            You have probably hired an agency that promised results and delivered excuses. We are not asking you to trust us yet. We are asking you to let us prove it at our expense. We build the full system. You get the leads. We get the case study.
          </motion.p>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.35 }}
            className="text-sm text-white/35 mb-10">
            Three months of our full contractor marketing system. Completely free. No catch beyond letting us publish the results.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#apply"
              onClick={scrollToApply}
              className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3.5 rounded-full font-black text-base transition-all group cursor-pointer">
              {PILOT_CLOSED ? 'Join the waitlist' : 'Apply for a free spot'}
              <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
            </a>
            <span className="text-xs text-white/30">{PILOT_CLOSED ? 'Pilot is closed. We will notify the waitlist when it re-opens.' : 'Takes 2 minutes. No payment required.'}</span>
          </motion.div>
        </div>
      </section>

      {/* Value card */}
      <section className="bg-zinc-50 py-14 sm:py-20 border-t border-zinc-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="bg-zinc-950 rounded-3xl p-8 sm:p-14 text-center mb-12 relative overflow-hidden ring-1 ring-white/5">
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary-500/12 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[300px] h-[200px] bg-blue-500/8 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative">
              {/* Verified tag */}
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/25 rounded-full px-3 py-1 mb-6">
                <svg className="w-3 h-3 text-primary-500" viewBox="0 0 12 12" fill="none"><path d="M6 1l1.5 3L11 4.5 8.5 7 9 10.5 6 9l-3 1.5L3.5 7 1 4.5 4.5 4 6 1z" fill="currentColor"/></svg>
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-primary-400">Pilot offer · United States</span>
              </div>

              <p className="text-5xl sm:text-7xl lg:text-8xl font-black text-primary-500 tracking-[-0.04em] mb-3 leading-none">Free for 90 days</p>
              <p className="text-xl sm:text-2xl font-black text-white tracking-tight mb-2">Full system. Zero cost.</p>
              <p className="text-sm text-zinc-400 mb-8">Our full Dominance plan, all six services, for 3 months</p>

              {/* Stat row — bigger numbers, labeled columns */}
              <div className="grid grid-cols-3 gap-px bg-white/8 rounded-2xl overflow-hidden max-w-xl mx-auto">
                <div className="bg-zinc-950 px-4 py-5">
                  <p className="text-3xl sm:text-4xl font-black text-white/40 leading-none mb-1 line-through decoration-red-500/60">{SPOTS_TOTAL}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">pilot full</p>
                </div>
                <div className="bg-zinc-950 px-4 py-5">
                  <p className="text-3xl sm:text-4xl font-black text-primary-500 leading-none mb-1">{SPOTS_CLAIMED}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">claimed</p>
                </div>
                <div className="bg-zinc-950 px-4 py-5">
                  <p className="text-3xl sm:text-4xl font-black text-white leading-none mb-1">90<span className="text-lg text-white/50">d</span></p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">engagement</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Deal — Hormozi emphasis hierarchy: FREE + GUARANTEE are hero, the other two are supporting */}
          <div className="rounded-3xl overflow-hidden ring-1 ring-white/5">
            <div className="bg-zinc-950 p-6 sm:p-10 relative">
              <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-primary-500/8 rounded-full blur-[120px] pointer-events-none" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px w-8 bg-primary-500" />
                  <p className="text-[11px] font-black tracking-[0.22em] uppercase text-primary-500">The deal</p>
                </div>

                {/* HERO ROW 1: You pay — FREE dominates */}
                <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                  className="relative mb-4 rounded-3xl bg-gradient-to-br from-primary-500 to-primary-400 p-6 sm:p-10 overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="relative grid sm:grid-cols-[1fr_auto] gap-6 items-center">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-900/60 mb-2">You pay</p>
                      <p className="text-6xl sm:text-8xl font-black text-zinc-950 tracking-[-0.05em] leading-[0.85] mb-3">
                        $0<span className="text-zinc-950/40">.00</span>
                      </p>
                      <p className="text-sm sm:text-base font-bold text-zinc-950/80 leading-snug max-w-md">
                        Not a deposit. Not a setup fee. Not a cent. Zero.
                      </p>
                    </div>
                    {/* Offer anchor */}
                    <div className="flex sm:flex-col items-center gap-3 sm:gap-1 sm:text-right border-t sm:border-t-0 sm:border-l border-zinc-950/15 pt-4 sm:pt-0 sm:pl-6">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-950/60">For</p>
                      <p className="text-2xl sm:text-3xl font-black text-zinc-950/60 tracking-tight">90 days</p>
                    </div>
                  </div>
                </motion.div>

                {/* SUPPORTING ROW: You get + We get — compact two-up */}
                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  {[
                    { svg: <><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none"/><path d="M8 12l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/></>, bold: 'You get', rest: 'Full Dominance: Local SEO, AI Search, Web Design, Reputation Management, Lead Reactivation, and Content.' },
                    { svg: <><rect x="5" y="4" width="14" height="17" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/><path d="M9 2h6v4H9z" stroke="currentColor" strokeWidth="1.5" fill="none"/><path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>, bold: 'We get', rest: 'Permission to document every result and publish the case study publicly.' },
                  ].map((line, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
                      className="flex items-start gap-4 bg-white/[0.03] border border-white/8 rounded-2xl p-5">
                      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/5 text-white/70 flex items-center justify-center">
                        <svg className="w-4 h-4" viewBox="0 0 24 24">{line.svg}</svg>
                      </div>
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.15em] text-primary-500 mb-1.5">{line.bold}</p>
                        <p className="text-sm text-zinc-300 leading-relaxed">{line.rest}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* HERO ROW 2: The guarantee — signed promise */}
                <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
                  className="relative rounded-3xl bg-zinc-900 border-2 border-primary-500/30 p-6 sm:p-10 overflow-hidden">
                  <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 0%, #F5C518 0%, transparent 40%)' }} />
                  {/* Corner stamp */}
                  <div className="absolute top-6 right-6 sm:top-8 sm:right-8 hidden sm:flex items-center justify-center w-20 h-20 rounded-full border-2 border-primary-500/40 text-primary-500 rotate-[8deg]">
                    <div className="text-center">
                      <p className="text-[8px] font-black uppercase tracking-[0.18em] leading-tight">Signed</p>
                      <p className="text-[10px] font-black uppercase tracking-[0.15em] leading-tight">90-day</p>
                      <p className="text-[8px] font-black uppercase tracking-[0.18em] leading-tight">promise</p>
                    </div>
                  </div>

                  <div className="relative max-w-2xl">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-primary-500/15 border border-primary-500/30 flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-primary-500" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 6v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V6l-8-4z" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-500">The guarantee</p>
                        <p className="text-xs text-zinc-500">We eat the risk. You do not.</p>
                      </div>
                    </div>

                    <p className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-[1.1] mb-5">
                      No measurable lead growth in <span className="text-primary-500">90 days</span>?<br />
                      <span className="text-white/70">You keep everything. We walk.</span>
                    </p>

                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                      You own every asset we built: the site, the content, the Google Business Profile, the automations. Fully yours, fully transferable. You do not owe us a cent. You are not locked in.
                    </p>

                    {/* Proof chips */}
                    <div className="flex flex-wrap gap-2 mt-6">
                      {['Site. Yours.', 'Content. Yours.', 'GBP. Yours.', 'Automations. Yours.'].map((chip, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 bg-primary-500/10 border border-primary-500/25 rounded-full px-3 py-1.5 text-xs font-bold text-primary-400">
                          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/80 to-zinc-900 flex items-center gap-4 px-6 sm:px-10 py-4 border-y border-white/5">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <span className="text-[11px] font-black tracking-[0.22em] uppercase text-primary-500 whitespace-nowrap">What this looks like in practice</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            </div>

            {/* Result card */}
            <div className="bg-zinc-950 p-6 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[250px] bg-primary-500/10 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[200px] h-[150px] bg-green-500/5 rounded-full blur-[80px] pointer-events-none" />

              <div className="relative">
                {/* Attribution strip */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500/20 to-primary-500/5 border border-primary-500/25 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary-500" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 7v5c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V7l-8-5z" stroke="currentColor" strokeWidth="1.5"/></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500">Case study · verified</p>
                    <p className="text-sm font-bold text-white">Roofing contractor · Texas</p>
                  </div>
                </div>

                {/* Headline */}
                <p className="text-xl sm:text-2xl font-black text-white leading-[1.2] mb-6 max-w-2xl">
                  From 3 leads a month to a phone that would not stop ringing.
                </p>

                {/* Before / After transformation row */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5 mb-6 max-w-xl">
                  <div className="bg-white/[0.04] border border-white/8 rounded-xl p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.15em] text-zinc-500 mb-1">Before</p>
                    <p className="text-2xl sm:text-3xl font-black text-white/80 leading-none mb-1">3<span className="text-sm text-white/40 font-bold">/mo</span></p>
                    <p className="text-[11px] text-zinc-500 leading-snug">inbound leads</p>
                  </div>
                  <svg className="w-6 h-6 text-primary-500 flex-shrink-0" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <div className="bg-primary-500/10 border border-primary-500/30 rounded-xl p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.15em] text-primary-400 mb-1">After 60 days</p>
                    <p className="text-2xl sm:text-3xl font-black text-primary-500 leading-none mb-1">+11<span className="text-sm text-primary-400/60 font-bold">/mo</span></p>
                    <p className="text-[11px] text-primary-400/70 leading-snug">booked jobs</p>
                  </div>
                </div>

                {/* Body */}
                <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
                  Before FAAXA: outdated site, invisible on Google Maps, 340 cold leads sitting dead in the CRM. In 60 days we rebuilt the site, took the Map Pack across 14 neighborhoods, automated the review engine, and reactivated every cold lead by SMS and email. 11 new booked jobs by the end of month two. This is the exact system we are installing for the {SPOTS_TOTAL} contractors in this pilot, at no cost.
                </p>

                {/* Proof chips */}
                <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/5">
                  {[
                    { label: 'Site rebuilt', v: '1' },
                    { label: 'Map Pack neighborhoods', v: '14' },
                    { label: 'Cold leads reactivated', v: '340' },
                    { label: 'Days to result', v: '60' },
                  ].map((chip, i) => (
                    <div key={i} className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/8 rounded-full px-3 py-1.5">
                      <span className="text-xs font-black text-primary-500">{chip.v}</span>
                      <span className="text-[11px] text-zinc-400">{chip.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who qualifies */}
      <section className="bg-zinc-950 py-16 sm:py-24 overflow-hidden">
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="absolute top-0 right-0 w-[500px] h-[350px] bg-primary-500/8 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative">
            {/* Header */}
            <div className="mb-12 max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/25 rounded-full px-3 py-1 mb-5">
                <svg className="w-3 h-3 text-primary-500" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-primary-400">Who qualifies · read this first</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-[-0.02em] leading-[1.0] mb-6">
                This is not for everyone.<br/>
                <span className="text-white/50">Here is who it is for.</span>
              </h2>
              <p className="text-lg text-white/60 leading-relaxed">
                We only pick applicants who meet every line below. Read it honestly. If you are not a fit today, do not apply. We will come back when the US expansion is open.
              </p>
            </div>

            {/* Qualification list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {qualifications.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group relative overflow-hidden flex items-start gap-5 p-6 sm:p-7 bg-gradient-to-br from-zinc-900/80 to-zinc-900/30 border border-white/8 rounded-3xl hover:border-primary-500/30 hover:from-zinc-900 transition-all">
                  <div className="absolute -top-16 -left-16 w-40 h-40 bg-primary-500/8 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Big numbered badge */}
                  <div className="relative flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-500/10 border border-primary-500/25 text-primary-500 font-black text-lg tracking-tight">
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  {/* Body — bigger, more breathing room */}
                  <div className="relative flex-1 pt-2">
                    <p className="text-base sm:text-lg text-zinc-100 leading-snug font-medium">{item}</p>
                  </div>

                  {/* Check */}
                  <svg className="relative w-5 h-5 text-primary-500/60 flex-shrink-0 mt-3 group-hover:text-primary-500 transition-colors" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/><path d="M6 10l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </motion.div>
              ))}
            </div>

            {/* Honest disqualification reminder */}
            <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.4 }}
              className="mt-8 flex items-start gap-4 p-6 bg-white/[0.03] border border-white/8 rounded-2xl">
              <svg className="w-6 h-6 text-primary-500 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/><path d="M12 8v5M12 16v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              <p className="text-base text-white/70 leading-relaxed">
                <span className="font-black text-white">All six lines must be true.</span> Not five out of six. We are picking 3 contractors out of every applicant pool. Honest self-selection saves both of us time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is included — Hormozi value stack: asymmetric bento, INCLUDED stamps, dark continuity */}
      <section className="relative bg-zinc-950 py-14 sm:py-20 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-primary-500/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[250px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/25 rounded-full px-3 py-1 mb-4">
                <svg className="w-3 h-3 text-primary-500" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-primary-400">6 services · 1 system · zero cost</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-[-0.02em] leading-[1.0]">
                Every service.<br/>
                Every channel.<br/>
                <span className="text-primary-500">Nothing held back.</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500 mb-0.5">Pilot offer</p>
                <p className="text-xl font-black text-white/70 leading-none">Full Dominance</p>
              </div>
              <svg className="w-5 h-5 text-primary-500" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-primary-500 mb-0.5">You pay</p>
                <p className="text-xl font-black text-primary-500 leading-none">$0<span className="text-sm font-bold">/mo</span></p>
              </div>
            </div>
          </div>

          {/* Uniform 2-col grid — generous padding, bigger type, stamp in its own row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {included.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-zinc-900/80 to-zinc-900/30 hover:border-primary-500/30 hover:from-zinc-900 transition-all p-7 sm:p-8">
                <div className="absolute -top-20 -right-20 w-56 h-56 bg-primary-500/8 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative">
                  {/* Top row: icon + INCLUDED pill, separated cleanly */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary-500 flex items-center justify-center text-zinc-950 shadow-lg shadow-primary-500/20">
                      <svg className="w-7 h-7" viewBox="0 0 24 24">{ServiceIcons[item.icon]}</svg>
                    </div>
                    <div className="inline-flex items-center gap-1.5 bg-primary-500/15 border border-primary-500/30 rounded-full px-3 py-1.5">
                      <svg className="w-3.5 h-3.5 text-primary-500" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      <span className="text-[10px] font-black uppercase tracking-[0.14em] text-primary-400">Included</span>
                    </div>
                  </div>

                  {/* Title — big and readable */}
                  <p className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight mb-3">{item.label}</p>

                  {/* Description — readable body size */}
                  <p className="text-base text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Knockout value anchor */}
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-500 to-primary-400 p-8 sm:p-10">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-10 w-64 h-64 bg-zinc-900/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-6 sm:gap-8 items-center">
              <div className="text-center sm:text-left">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-950/60 mb-2">Pilot offer</p>
                <p className="text-3xl sm:text-4xl font-black text-zinc-950/80 leading-tight tracking-tight">Full Dominance plan</p>
                <p className="text-xs font-bold text-zinc-950/60 mt-2">All six services, 90 days</p>
              </div>

              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-zinc-950 flex items-center justify-center mx-auto">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-primary-500" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>

              <div className="text-center sm:text-right">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-950/60 mb-2">Your cost</p>
                <p className="text-5xl sm:text-7xl font-black text-zinc-950 leading-none tracking-[-0.04em]">$0</p>
                <p className="text-xs font-bold text-zinc-950/60 mt-2">For 90 days. Nothing owed.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="relative bg-zinc-50 py-14 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 0%, rgba(245,197,24,0.06), transparent 50%), radial-gradient(circle at 80% 100%, rgba(59,130,246,0.04), transparent 50%)' }} />
        <div className="relative max-w-xl mx-auto px-4 sm:px-6">
          {PILOT_CLOSED ? (
            <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="text-center py-16 px-8 bg-zinc-950 rounded-3xl ring-1 ring-white/5">
              <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-3 py-1 mb-6">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-red-300">Pilot full · applications closed</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">All {SPOTS_TOTAL} pilot spots are claimed.</h3>
              <p className="text-base text-zinc-400 leading-relaxed max-w-md mx-auto mb-8">
                Thank you to every contractor who applied. The pilot is now closed. If you want to be first in line when we open the next round, or you would rather start on a paid plan now, get in touch.
              </p>
              <a
                href="/contact#contact-form"
                className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-3 py-3.5 rounded-full font-black text-base transition-all group">
                Talk to us about a paid plan
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </a>
            </motion.div>
          ) : submitted ? (
            <motion.div ref={successRef} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
              className="text-center py-16 px-8 bg-zinc-950 rounded-3xl">
              <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-400" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2"/><path d="M10 16l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Application received.</h3>
              <p className="text-base text-zinc-400 leading-relaxed">We read every application personally. If your business is a fit, you will hear from us within 3 business days.</p>
            </motion.div>
          ) : (
            <>
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 bg-white border border-zinc-200 rounded-full px-4 py-1.5 mb-5 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold text-zinc-700">{SPOTS_REMAINING} of {SPOTS_TOTAL} spots remaining</span>
                </div>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 mb-3">Apply now. Takes 2 minutes.</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-3">Tell us about your business.</h2>
                <p className="text-sm text-zinc-500 max-w-md mx-auto">We read every application. If you are a fit, we will reach out within 3 business days. Not every applicant is selected.</p>
              </div>

              <motion.form initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                onSubmit={handleSubmit} className="relative bg-white rounded-3xl p-6 sm:p-10 ring-1 ring-black/[0.06] shadow-xl shadow-zinc-900/[0.04]">
                {/* Top accent bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-500 via-primary-400 to-primary-500 rounded-t-3xl" />

                {/* Group 1: How we reach you */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-8 rounded-lg bg-primary-500/10 border border-primary-500/25 flex items-center justify-center text-primary-500 font-black text-xs">01</div>
                    <p className="text-xs font-black tracking-[0.18em] uppercase text-zinc-900">How we reach you</p>
                    <div className="flex-1 h-px bg-zinc-100" />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className={labelClass}>Company name</label>
                      <input type="text" name="name" required value={form.name} onChange={handleChange}
                        placeholder="Smith Roofing LLC" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Business email</label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange}
                        placeholder="you@yourcompany.com" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Phone number</label>
                      <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                        placeholder="+1 (555) 000-0000" className={inputClass} />
                    </div>
                  </div>
                </div>

                {/* Group 2: Qualification */}
                <div className="mb-8 pt-8 border-t border-zinc-100">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-8 rounded-lg bg-primary-500/10 border border-primary-500/25 flex items-center justify-center text-primary-500 font-black text-xs">02</div>
                    <p className="text-xs font-black tracking-[0.18em] uppercase text-zinc-900">Your business</p>
                    <div className="flex-1 h-px bg-zinc-100" />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className={labelClass}>Industry / Trade</label>
                      <select name="industry" required value={form.industry} onChange={handleChange}
                        className={inputClass}>
                        <option value="">Select your trade...</option>
                        <option value="Roofing">Roofing</option>
                        <option value="HVAC">HVAC</option>
                        <option value="Plumbing">Plumbing</option>
                        <option value="Electrical">Electrical</option>
                        <option value="Landscaping">Landscaping</option>
                        <option value="Remodeling">Remodeling</option>
                        <option value="Flooring">Flooring</option>
                        <option value="Home Builders">Home Builders</option>
                        <option value="General Contractors">General Contractors</option>
                        <option value="Windows &amp; Siding">Windows &amp; Siding</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Operating State</label>
                      <select name="state" required value={form.state} onChange={handleChange}
                        className={inputClass}>
                        <option value="">Select your state...</option>
                        <option value="Alabama">Alabama</option>
                        <option value="Alaska">Alaska</option>
                        <option value="Arizona">Arizona</option>
                        <option value="Arkansas">Arkansas</option>
                        <option value="California">California</option>
                        <option value="Colorado">Colorado</option>
                        <option value="Connecticut">Connecticut</option>
                        <option value="Delaware">Delaware</option>
                        <option value="Florida">Florida</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Hawaii">Hawaii</option>
                        <option value="Idaho">Idaho</option>
                        <option value="Illinois">Illinois</option>
                        <option value="Indiana">Indiana</option>
                        <option value="Iowa">Iowa</option>
                        <option value="Kansas">Kansas</option>
                        <option value="Kentucky">Kentucky</option>
                        <option value="Louisiana">Louisiana</option>
                        <option value="Maine">Maine</option>
                        <option value="Maryland">Maryland</option>
                        <option value="Massachusetts">Massachusetts</option>
                        <option value="Michigan">Michigan</option>
                        <option value="Minnesota">Minnesota</option>
                        <option value="Mississippi">Mississippi</option>
                        <option value="Missouri">Missouri</option>
                        <option value="Montana">Montana</option>
                        <option value="Nebraska">Nebraska</option>
                        <option value="Nevada">Nevada</option>
                        <option value="New Hampshire">New Hampshire</option>
                        <option value="New Jersey">New Jersey</option>
                        <option value="New Mexico">New Mexico</option>
                        <option value="New York">New York</option>
                        <option value="North Carolina">North Carolina</option>
                        <option value="North Dakota">North Dakota</option>
                        <option value="Ohio">Ohio</option>
                        <option value="Oklahoma">Oklahoma</option>
                        <option value="Oregon">Oregon</option>
                        <option value="Pennsylvania">Pennsylvania</option>
                        <option value="Rhode Island">Rhode Island</option>
                        <option value="South Carolina">South Carolina</option>
                        <option value="South Dakota">South Dakota</option>
                        <option value="Tennessee">Tennessee</option>
                        <option value="Texas">Texas</option>
                        <option value="Utah">Utah</option>
                        <option value="Vermont">Vermont</option>
                        <option value="Virginia">Virginia</option>
                        <option value="Washington">Washington</option>
                        <option value="West Virginia">West Virginia</option>
                        <option value="Wisconsin">Wisconsin</option>
                        <option value="Wyoming">Wyoming</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Annual Revenue</label>
                      <select name="revenue" required value={form.revenue} onChange={handleChange}
                        className={inputClass}>
                        <option value="">Select annual revenue...</option>
                        <option value="Under $300k">Under $300k</option>
                        <option value="$300k–$500k">$300k–$500k</option>
                        <option value="$500k–$1M">$500k–$1M</option>
                        <option value="Over $1M">Over $1M</option>
                      </select>
                      <p className="text-[11px] text-zinc-400 mt-1.5 leading-snug">We need a real pipeline to reactivate. Under $300K, we are not the right fit yet.</p>
                    </div>
                  </div>
                </div>

                <button
                  type="submit" disabled={submitting}
                  className="relative w-full bg-gradient-to-b from-primary-400 to-primary-500 hover:from-primary-300 hover:to-primary-400 disabled:opacity-60 text-zinc-900 font-black text-base py-5 rounded-2xl transition-all tracking-tight flex items-center justify-center gap-2 group shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <span className="relative flex items-center gap-2">
                    {submitting ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="12"/></svg>
                        Sending your application...
                      </>
                    ) : (
                      <>
                        Claim my spot
                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </>
                    )}
                  </span>
                </button>

                {/* Trust chips */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-5 text-xs text-zinc-500">
                  {[
                    { icon: <path d="M4 8l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>, label: 'No payment' },
                    { icon: <path d="M4 8l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>, label: 'No contract' },
                    { icon: <path d="M4 8l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>, label: 'No obligation' },
                  ].map((chip, i) => (
                    <div key={i} className="inline-flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-primary-500" viewBox="0 0 16 16" fill="none">{chip.icon}</svg>
                      <span className="font-bold text-zinc-600">{chip.label}</span>
                    </div>
                  ))}
                </div>
              </motion.form>
            </>
          )}
        </div>
      </section>

      {/* Sticky mobile CTA — spring physics for organic slide */}
      {!submitted && !PILOT_CLOSED && (
        <motion.div
          initial={false}
          animate={{ y: showStickyCta ? 0 : '110%' }}
          transition={{ type: 'spring', stiffness: 320, damping: 32, mass: 0.7 }}
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-white/10 px-4 py-3 will-change-transform"
          style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
        >
          <div className="flex items-center gap-3 max-w-md mx-auto">
            <div className="flex-shrink-0 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-bold text-white">{SPOTS_REMAINING} left</span>
            </div>
            <motion.a
              href="#apply"
              onClick={scrollToApply}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="flex-1 bg-primary-500 text-zinc-900 text-sm font-black py-3 rounded-full text-center"
            >
              Apply for a free spot
            </motion.a>
          </div>
        </motion.div>
      )}
    </>
  );
}
