import '../../styles/reading.css';
import { Helmet } from 'react-helmet-async';
import { Link, NavLink } from 'react-router-dom';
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

        <div className="faaxa-body faaxa-section faaxa-shell legal-layout">
          <nav aria-label="Legal policies">
            {[
              { label: 'Privacy Policy', href: '/legal/privacy-policy' },
              { label: 'Terms of Service', href: '/legal/terms-of-service' },
              { label: 'Cookie Policy', href: '/legal/cookie-policy' },
              { label: 'Disclaimer', href: '/legal/disclaimer' },
              { label: 'Do Not Sell or Share', href: '/legal/do-not-sell' },
            ].map(l => (
              <NavLink key={l.href} to={l.href}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div>
            <article className="reading-copy">
              {children}
            </article>

            <div className="legal-company">
              <p>
                <strong>Neurosia Limited</strong> · A limited liability company incorporated in Hong Kong · Business Registration No. 78674598 ·
                Unit B, 11/F, Yam Tze Commercial Building, 23 Thomson Road, Wan Chai, Hong Kong ·
                Trading as <strong>FAAXA Digital Marketing</strong> ·{' '}
                <a href="mailto:hello@faaxa.com">hello@faaxa.com</a> ·{' '}
                <a href="tel:+15165503139">(516) 550-3139</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
