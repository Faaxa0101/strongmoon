import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import contactBg from '../faaxa_contact.svg';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import HubSpotTracking from '../components/HubSpotTracking';
import { ArrowRight, Mail, Phone, MapPin, Clock, CheckCircle, MessageSquare, Users, Rocket, FileText } from 'lucide-react';

const trades = [
  'Roofing',
  'HVAC',
  'Plumbing',
  'Landscaping',
  'Remodeling',
  'Electrical',
  'Home Builders',
  'General Contractors',
  'Flooring',
  'Windows & Siding',
  'Other',
];

const serviceOptions = [
  'Local SEO & Google Maps',
  'Paid Ads (Google / Meta)',
  'Website Design & Development',
  'AI Search Optimization',
  'Reputation & Review Management',
  'Lead Reactivation',
];

const budgetRanges = [
  'Under $2,000/month',
  '$2,000 - $5,000/month',
  '$5,000 - $10,000/month',
  '$10,000+/month',
  'Not sure yet',
];

const faqs = [
  {
    q: 'How much does it cost to work with FAAXA?',
    a: 'Our plans are custom-built for each contractor based on trade, market size, competition level, and growth goals. Every engagement starts with a free strategy call so we can scope the right plan for your business before any commitment. Contact us for pricing.',
  },
  {
    q: 'What is your commitment period?',
    a: 'Paid plans are an annual partnership. SEO needs 60-90 days, paid ads need 4-6 weeks to optimize, reputation and AI search compound over 3-6 months. 12 months gives us the runway to do real work and prove it. The first 90 days are backed by our results guarantee. Most clients renew because the numbers keep compounding. You own every asset from day one. Our free 90-day pilot is currently full (all 3 spots claimed), but you can join the waitlist for the next round.',
  },
  {
    q: 'How quickly will I start seeing results?',
    a: 'Paid advertising campaigns typically generate leads within the first two weeks of launch. Local SEO improvements usually become visible within 60 to 90 days as your Map Pack rankings climb. Full organic SEO compounds over 6 to 12 months. We design your strategy to balance quick wins with long-term growth so you never feel like you are waiting without progress.',
  },
  {
    q: 'What trades and industries does FAAXA work with?',
    a: 'We work exclusively with contractors and home service businesses. That includes roofing, HVAC, plumbing, electrical, landscaping, remodeling, flooring, windows and siding, home builders, and general contractors. This specialization means every strategy, ad copy template, and landing page we build is already optimized for the trades.',
  },
  {
    q: 'What happens during the free strategy call?',
    a: 'During your strategy call, we audit your current online presence, analyze your top local competitors, and identify three to five quick wins specific to your trade and market. You will walk away with a custom 90-day growth plan that you can keep regardless of whether you decide to work with us. The call takes about 30 minutes.',
  },
  {
    q: 'Can FAAXA help if I already have a marketing agency?',
    a: 'Absolutely. Many of our clients come to us after working with generalist agencies that did not understand the trades. We can audit your current setup, identify gaps, and either complement your existing provider or replace them entirely. Our onboarding process is designed to ensure zero downtime during the transition.',
  },
];

const timeline = [
  {
    step: '01',
    icon: FileText,
    title: 'Free Marketing Audit',
    desc: 'We analyze your current online presence, review your Google Business Profile, website, ad accounts, and review profiles. You receive a detailed report of what is working and what needs attention.',
  },
  {
    step: '02',
    icon: MessageSquare,
    title: '30-Minute Strategy Call',
    desc: 'We walk you through the audit findings, discuss your business goals, and outline a growth roadmap tailored to your trade and service area. No sales pressure, just actionable insights.',
  },
  {
    step: '03',
    icon: Users,
    title: 'Custom Proposal',
    desc: 'Based on the call, we build a detailed proposal with clear deliverables, timelines, and projected outcomes. You will know exactly what we will do, when we will do it, and what results to expect.',
  },
  {
    step: '04',
    icon: Rocket,
    title: 'Launch in 14 Days',
    desc: 'Once approved, your dedicated team begins executing immediately. Most clients are fully live within 14 days, with paid ad campaigns generating leads even sooner. You get a real-time dashboard from day one.',
  },
];

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact FAAXA Digital Marketing',
  description: 'Get a free marketing strategy session for your contracting business. Contact FAAXA for local SEO, paid ads, web design, and lead generation and automation.',
  url: 'https://faaxa.com/contact',
  mainEntity: {
    '@type': 'LocalBusiness',
    name: 'FAAXA Digital Marketing',
    url: 'https://faaxa.com',
    email: 'hello@faaxa.com',
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    openingHours: 'Mo-Fr 08:00-18:00',
    priceRange: '$$',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.a,
    },
  })),
};

export default function ContactPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#contact-form') {
      setTimeout(() => {
        document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [hash]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    trade: '',
    services: [] as string[],
    message: '',
    budget: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzr4zJaYT2rfpFWygJ_vo6TBDSN_HHFd7nWGHgaKIWeLsVJmNfDpLw6XXOqPMizg9rGMA/exec';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(form),
      }).catch(() => {});
      setSubmitted(true);
      setTimeout(() => {
        document.getElementById('contact-success')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    } catch {
      setSubmitError('Something went wrong. Please email us directly at hello@faaxa.com');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  return (
    <>
      <Helmet>
        <title>Book a Free Strategy Call | FAAXA Contractor Marketing</title>
        <meta
          name="description"
          content="Get a free growth strategy for your contracting business. No pitch, just a real look at what is working in your market. We respond within one business day."
        />
        <link rel="canonical" href="https://faaxa.com/contact" />
        <meta property="og:title" content="Book a Free Strategy Call | FAAXA Contractor Marketing" />
        <meta
          property="og:description"
          content="Get a free growth strategy for your contracting business. We respond within one business day and schedule at a time that works for you."
        />
        <meta property="og:url" content="https://faaxa.com/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />

        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta name="twitter:title" content="Contact FAAXA | Free Marketing Strategy for Contractors" />
        <meta
          name="twitter:description"
          content="Book a free strategy call with FAAXA. Digital marketing built exclusively for contractors."
        />
        <script type="application/ld+json">{JSON.stringify(contactSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://faaxa.com' },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://faaxa.com/contact' },
          ],
        })}</script>
      </Helmet>
      <HubSpotTracking />

      {/* Hero */}
      <section className="relative bg-zinc-950 text-white pt-24 sm:pt-40 pb-14 sm:pb-28 overflow-hidden">
        <img src={contactBg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.65] pointer-events-none select-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/40 to-zinc-950" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-6">Contact FAAXA</p>

            {/* Pilot status — closed, waitlist link */}
            <Link to="/pilot" className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-primary-500/30 hover:border-primary-500/60 rounded-full pl-2.5 pr-4 py-1 mb-6 transition-all group">
              <span className="inline-flex items-center gap-1.5 bg-zinc-800 text-primary-400 border border-primary-500/40 text-[10px] font-black uppercase tracking-[0.14em] px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                Pilot full
              </span>
              <span className="text-xs font-bold text-white">Free 90-day pilot is closed. Join the waitlist.</span>
              <span className="text-primary-400 group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>

            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5 sm:mb-8">
              Stop chasing jobs.<br />Start <span className="text-blue-700">choosing</span> them.
            </h1>
            <p className="text-base sm:text-xl text-zinc-400 mb-8 sm:mb-12 max-w-2xl leading-relaxed">
              Book a free strategy call with our contractor marketing specialists. We will audit your current online
              presence, analyze your competition, and build a custom 90-day growth plan for your business. No
              commitment required, just results-driven insights you can act on immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-2 py-2 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group"
              >
                Fill out the form below
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href="mailto:hello@faaxa.com"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all"
              >
                <Mail className="w-4 h-4" /> Email us directly
              </a>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/3" />
      </section>

      {/* Contact Info Strip */}
      <section className="relative z-10 bg-white py-16 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-950 mb-1">Email Us</h3>
                <a href="mailto:hello@faaxa.com" className="text-sm text-zinc-500 hover:text-primary-600 transition-colors">
                  hello@faaxa.com
                </a>
                <p className="text-xs text-zinc-400 mt-1">We respond within one business day</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-950 mb-1">Call Us</h3>
                <a href="tel:+16266574512" className="text-sm text-zinc-600 hover:text-primary-600 transition-colors font-semibold">+1 (626) 657-4512</a>
                <p className="text-xs text-zinc-400 mt-1">Mon to Fri, 9am to 6pm EST</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-950 mb-1">Based In</h3>
                <p className="text-sm text-zinc-500">Europe-based, serving all 50 states</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="relative z-10 bg-zinc-50 py-16 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-600 mb-5">Free strategy session</p>
              <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-6">
                Tell us about your business.
              </h2>
              <p className="text-base text-zinc-500 leading-relaxed mb-8">
                Fill out the form and one of our contractor marketing specialists will reach out within one business
                day. Whether you are a solo operator in a small market or a multi-truck operation covering an entire
                metro area, we have a growth system designed for your situation.
              </p>
              <p className="text-base text-zinc-500 leading-relaxed mb-10">
                We work with contractors across the United States, from major metros like Los Angeles, Houston, Miami,
                and New York to growing markets like Nashville, Boise, Raleigh, and Tampa. No matter where you
                operate, our strategies are tailored to your local competition and search landscape.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  'No credit card required',
                  'No obligation or commitment',
                  'Custom plan you can keep regardless',
                  'Results typically visible within 90 days',
                  'Serving contractors in all 50 states',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-zinc-600">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="ring-1 ring-black/[0.06] rounded-2xl p-6 bg-white">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-5 h-5 text-primary-500" />
                  <span className="text-sm font-bold text-zinc-950">Average response time: under 4 hours</span>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  Our team monitors submissions during business hours. Most contractors hear back the same day. If
                  you submit after hours, expect a reply first thing the next morning.
                </p>
              </div>

              <div className="mt-5 p-5 rounded-2xl bg-primary-500/10 border border-primary-500/20">
                <p className="text-xs font-bold uppercase tracking-widest text-primary-600 mb-2">Pilot program update</p>
                <p className="text-sm font-bold text-zinc-900 mb-1">All 3 pilot spots are claimed</p>
                <p className="text-sm text-zinc-500 leading-relaxed">Our free 90-day pilot is fully booked with US anchor clients. Mention "waitlist" in your message and we will add you to the list for the next round. Paid plans are open and backed by our 90-day results guarantee.</p>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="ring-1 ring-black/[0.06] rounded-[2rem] p-2">
                <div className="rounded-[calc(2rem-0.5rem)] bg-white p-8">
                  {submitted ? (
                    <div id="contact-success" className="flex flex-col items-center justify-center py-12 text-center gap-6">
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center animate-pulse">
                          <div className="w-14 h-14 rounded-full bg-green-500/25 flex items-center justify-center">
                            <CheckCircle className="w-8 h-8 text-green-500" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-500 mb-2">Message received</p>
                        <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-3">You're on our radar.</h3>
                        <p className="text-zinc-500 max-w-xs mx-auto leading-relaxed">Our team will review your details and reach out within <span className="font-semibold text-zinc-700">1 business day</span> with a custom growth plan.</p>
                      </div>
                      <div className="w-full border-t border-zinc-100 pt-6 flex flex-col gap-2">
                        <div className="flex items-center gap-3 bg-zinc-50 rounded-xl px-4 py-3 text-sm text-zinc-600">
                          <span className="text-lg">📬</span> Check your inbox. We will email you first.
                        </div>
                        <div className="flex items-center gap-3 bg-zinc-50 rounded-xl px-4 py-3 text-sm text-zinc-600">
                          <span className="text-lg">📞</span> Expect a call within 24 hours during business hours.
                        </div>
                      </div>
                    </div>
                  ) : (
                  <form className="space-y-5" onSubmit={handleSubmit}>
                    {/* Name */}
                    <div>
                      <label className="text-sm font-bold text-zinc-700 block mb-1.5">Full name</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                        placeholder="Marcus Webb"
                      />
                    </div>

                    {/* Email + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-bold text-zinc-700 block mb-1.5">Email address</label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                          placeholder="marcus@company.com"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-bold text-zinc-700 block mb-1.5">Phone number</label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label className="text-sm font-bold text-zinc-700 block mb-1.5">Company name</label>
                      <input
                        required
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                        placeholder="Webb HVAC Services"
                      />
                    </div>

                    {/* Trade dropdown */}
                    <div>
                      <label className="text-sm font-bold text-zinc-700 block mb-1.5">Your trade</label>
                      <select
                        required
                        value={form.trade}
                        onChange={(e) => setForm({ ...form, trade: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                      >
                        <option value="">Select your trade...</option>
                        {trades.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Service interest checkboxes */}
                    <div>
                      <label className="text-sm font-bold text-zinc-700 block mb-3">Services you are interested in</label>
                      <div className="grid grid-cols-2 gap-2">
                        {serviceOptions.map((service) => (
                          <label
                            key={service}
                            className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm cursor-pointer transition-all ${
                              form.services.includes(service)
                                ? 'border-primary-400 bg-primary-500/5 text-zinc-900'
                                : 'border-zinc-200 text-zinc-600 hover:border-zinc-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={form.services.includes(service)}
                              onChange={() => toggleService(service)}
                              className="sr-only"
                            />
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-all ${
                                form.services.includes(service)
                                  ? 'bg-primary-500 border-primary-500'
                                  : 'border-zinc-300 bg-white'
                              }`}
                            >
                              {form.services.includes(service) && (
                                <CheckCircle className="w-3 h-3 text-white" />
                              )}
                            </div>
                            <span className="text-xs leading-tight">{service}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Budget range */}
                    <div>
                      <label className="text-sm font-bold text-zinc-700 block mb-1.5">Monthly marketing budget</label>
                      <select
                        required
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
                      >
                        <option value="">Select a range...</option>
                        {budgetRanges.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="text-sm font-bold text-zinc-700 block mb-1.5">Tell us about your goals</label>
                      <textarea
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all resize-none"
                        placeholder="What are your biggest marketing challenges? What does success look like for your business this year?"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 disabled:opacity-60 disabled:cursor-not-allowed text-zinc-900 pl-7 pr-2 py-2 rounded-full font-bold text-sm transition-all duration-300 active:scale-[0.98] group mt-2"
                    >
                      {submitting ? 'Sending...' : 'Get my free strategy session'}
                      <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all ml-auto">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                    {submitError && <p className="text-xs text-red-500 text-center mt-2">{submitError}</p>}
                    <p className="text-[10px] text-zinc-400 text-center mt-2">
                      We never share your information. You will hear from us within 1 business day.
                    </p>
                  </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="relative z-10 bg-white py-16 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Your journey starts here</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
              What to Expect After You Reach Out
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-300 group"
              >
                <div className="rounded-[calc(2rem-0.5rem)] bg-zinc-50 group-hover:bg-white p-7 h-full transition-colors duration-300">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary-600" />
                    </div>
                    <span className="text-xs font-bold text-zinc-300 font-mono">{item.step}</span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-950 mb-2 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-8 bg-zinc-950 rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          >
            <div>
              <p className="text-base font-bold text-white mb-0.5">Most contractors are fully live within 14 days.</p>
              <p className="text-sm text-white/40">
                From first call to lead generation, we move fast. No months of setup with nothing to show for it.
              </p>
            </div>
            <a
              href="#contact-form"
              className="flex-shrink-0 inline-flex items-center gap-3 bg-white hover:bg-zinc-100 text-zinc-950 pl-6 pr-2 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 group"
            >
              Start now
              <span className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center group-hover:bg-primary-500 transition-all duration-300">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Why Contractors Choose FAAXA */}
      <section className="relative z-10 bg-zinc-50 py-16 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">Why FAAXA</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl">
              Why Contractors Across the USA Choose FAAXA
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: 'Trades-Only Specialization',
                desc: 'We do not work with dentists, lawyers, or restaurants. Every strategy, template, and playbook in our system was built specifically for contractors. That means faster results and fewer wasted dollars.',
              },
              {
                title: 'Transparent ROI Reporting',
                desc: 'You get a real-time dashboard that tracks every lead, every call, and every dollar spent. No vanity metrics. You will always know your exact cost per lead and return on investment.',
              },
              {
                title: 'Annual Partnership',
                desc: 'Paid plans are an annual partnership backed by the 90-day results guarantee. SEO, ads, and reputation compound over months, so 12 months is what it takes to do real work and prove it. You own every asset from day one.',
              },
              {
                title: 'Dedicated Account Strategist',
                desc: 'You work with a single point of contact who knows your business, your market, and your goals. No rotating account managers or support tickets that go nowhere.',
              },
              {
                title: '90-Day Results Guarantee',
                desc: 'If you do not see measurable improvement in your lead flow within 90 days, we will work for free until you do. We stand behind our system because it works.',
              },
              {
                title: 'Nationwide Coverage',
                desc: 'From New York to Los Angeles, Seattle to Miami, and every market in between. We have delivered results in over 200 cities across all 50 states. Your local market is not too small or too competitive for our system.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="ring-1 ring-black/[0.06] rounded-[2rem] p-2 hover:ring-primary-400/30 transition-all duration-300 group"
              >
                <div className="rounded-[calc(2rem-0.5rem)] bg-white p-7 h-full">
                  <h3 className="text-base font-bold text-zinc-950 mb-2 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 bg-white py-16 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-5">FAQ</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1]">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="divide-y divide-zinc-100">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="py-8"
              >
                <h3 className="text-lg font-bold text-zinc-950 mb-3">{faq.q}</h3>
                <p className="text-base text-zinc-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links: Services + Industries */}
      <section className="relative z-10 bg-zinc-950 py-16 sm:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary-500 mb-5">Explore FAAXA</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] max-w-2xl">
              Learn More About Our Services and Industries
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Services */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Our Services</h3>
              <div className="space-y-3">
                {[
                  { name: 'Local SEO & Google Maps', href: '/services/local-seo' },
                  { name: 'AI Search Optimization', href: '/services/ai-search' },
                  { name: 'Paid Ads (Google & Meta)', href: '/services/paid-ads' },
                  { name: 'Web Design & Development', href: '/services/web-design' },
                  { name: 'Reputation Management', href: '/services/reputation' },
                  { name: 'Lead Reactivation', href: '/services/lead-reactivation' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <Link
                      to={item.href}
                      className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:border-primary-500/40 hover:bg-white/5 transition-all group"
                    >
                      <span className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                      <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Industries */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Industries We Serve</h3>
              <div className="space-y-3">
                {[
                  { name: 'Roofing Contractors', href: '/industries/roofing' },
                  { name: 'HVAC Companies', href: '/industries/hvac' },
                  { name: 'Plumbing Businesses', href: '/industries/plumbing' },
                  { name: 'Landscaping Companies', href: '/industries/landscaping' },
                  { name: 'Remodeling Contractors', href: '/industries/remodeling' },
                  { name: 'Electricians', href: '/industries/electrical' },
                  { name: 'Home Builders', href: '/industries/home-builders' },
                  { name: 'General Contractors', href: '/industries/general-contractors' },
                  { name: 'Flooring Installers', href: '/industries/flooring' },
                  { name: 'Windows & Siding', href: '/industries/windows-siding' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <Link
                      to={item.href}
                      className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:border-primary-500/40 hover:bg-white/5 transition-all group"
                    >
                      <span className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                      <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 bg-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1] mb-6">
              Ready to Grow Your Contracting Business?
            </h2>
            <p className="text-lg text-zinc-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join 100+ contractors who trust FAAXA to deliver consistent, high-quality
              leads every month. Your free strategy session is waiting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-7 pr-2 py-2 rounded-full font-bold text-base transition-all duration-300 active:scale-[0.98] group"
              >
                Get my free growth plan
                <span className="w-10 h-10 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
              <Link
                to="/plans"
                className="inline-flex items-center justify-center gap-2 border border-zinc-200 hover:border-zinc-300 text-zinc-700 px-7 py-3.5 rounded-full font-semibold text-base transition-all"
              >
                View pricing plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
