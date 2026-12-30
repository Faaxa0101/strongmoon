import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface LegalLayoutProps {
  title: string;
  metaTitle: string;
  metaDescription: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalLayout({ title, metaTitle, metaDescription, lastUpdated, children }: LegalLayoutProps) {
  return (
    <>
      <Helmet>
        <title>{`${metaTitle} | FAAXA`}</title>
        <meta name="description" content={metaDescription} />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <div className="bg-white min-h-screen">
        {/* Header */}
        <div className="bg-zinc-950 pt-28 pb-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-[11px] text-zinc-500 mb-5">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-zinc-400">Legal</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-zinc-400">{title}</span>
            </nav>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-[1.1]">{title}</h1>
            <p className="text-zinc-500 mt-3 text-xs">Last updated: {lastUpdated}</p>
          </div>
        </div>

        {/* Navigation pills */}
        <div className="border-b border-zinc-100 bg-white sticky top-0 z-40">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex gap-2 overflow-x-auto">
            {[
              { label: 'Privacy Policy', href: '/legal/privacy-policy' },
              { label: 'Terms of Service', href: '/legal/terms-of-service' },
              { label: 'Cookie Policy', href: '/legal/cookie-policy' },
              { label: 'Disclaimer', href: '/legal/disclaimer' },
              { label: 'Do Not Sell or Share', href: '/legal/do-not-sell' },
            ].map(l => (
              <Link
                key={l.href}
                to={l.href}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full border border-zinc-200 text-zinc-500 hover:border-zinc-950 hover:text-zinc-950 transition-all whitespace-nowrap"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="prose prose-sm prose-zinc max-w-none
            prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-zinc-900
            prose-h2:text-base prose-h2:mt-10 prose-h2:mb-2 prose-h2:uppercase prose-h2:tracking-[0.06em] prose-h2:text-zinc-900
            prose-h3:text-sm prose-h3:mt-6 prose-h3:mb-2 prose-h3:text-zinc-800
            prose-p:text-[13px] prose-p:text-zinc-600 prose-p:leading-relaxed prose-p:my-3
            prose-li:text-[13px] prose-li:text-zinc-600 prose-li:my-1 prose-li:leading-relaxed
            prose-ul:my-3 prose-ul:pl-5
            prose-strong:text-zinc-800 prose-strong:font-semibold
            prose-a:text-blue-600 prose-a:font-medium prose-a:no-underline hover:prose-a:underline">
            {children}
          </div>

          {/* Company info footer */}
          <div className="mt-12 pt-6 border-t border-zinc-100">
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              <strong className="text-zinc-600">Neurosia Limited</strong> · A limited liability company incorporated in Hong Kong · Business Registration No. 78674598 ·
              Unit B, 11/F, Yam Tze Commercial Building, 23 Thomson Road, Wan Chai, Hong Kong ·
              Trading as <strong className="text-zinc-600">FAAXA Digital Marketing</strong> ·{' '}
              <a href="mailto:hello@faaxa.com" className="text-blue-600 hover:underline">hello@faaxa.com</a> ·{' '}
              <a href="tel:+15165503139" className="text-blue-600 hover:underline">(516) 550-3139</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
