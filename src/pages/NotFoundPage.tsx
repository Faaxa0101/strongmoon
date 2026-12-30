import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Home, Phone, BookOpen } from 'lucide-react';

const quickLinks = [
  { label: 'Growth Plans', desc: 'See what we offer and what it costs', href: '/growth-plans', icon: ArrowRight },
  { label: 'Contact Us', desc: 'Book a free strategy call', href: '/contact#contact-form', icon: Phone },
  { label: 'Blog', desc: '19 contractor marketing guides', href: '/blog', icon: BookOpen },
];

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | FAAXA</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-4 py-24 text-center">
        {/* Big 404 */}
        <div className="relative mb-8 select-none">
          <p className="text-[120px] sm:text-[180px] lg:text-[220px] font-black text-zinc-900 leading-none tracking-tighter">
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-xl sm:text-2xl font-black text-primary-500 uppercase tracking-[0.3em]">
              Wrong turn
            </p>
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
          This page doesn't exist.
        </h1>
        <p className="text-base text-zinc-400 max-w-md leading-relaxed mb-12">
          But your next booked job does. Head back and find what you were looking for.
        </p>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mb-12">
          {quickLinks.map((link, i) => (
            <Link
              key={i}
              to={link.href}
              className="group bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-primary-500/40 rounded-2xl p-5 text-left transition-all duration-300"
            >
              <link.icon className="w-5 h-5 text-primary-500 mb-3" />
              <p className="text-sm font-bold text-white mb-1">{link.label}</p>
              <p className="text-xs text-zinc-500">{link.desc}</p>
            </Link>
          ))}
        </div>

        {/* Home button */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-zinc-900 pl-6 pr-3 py-2.5 rounded-full font-bold text-sm transition-all group"
        >
          <Home className="w-4 h-4" />
          Back to homepage
          <span className="w-8 h-8 rounded-full bg-zinc-900/10 flex items-center justify-center group-hover:bg-zinc-900/20 transition-all">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </>
  );
}
