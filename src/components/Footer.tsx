import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hl } from '../utils/highlightSEO';
import logoLight from '../faaxa-light.svg';

export default function Footer() {
  return (
    <footer className="bg-zinc-100 text-zinc-600 pt-14 sm:pt-20 pb-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 mb-12 sm:mb-16">
          <div className="col-span-2 sm:col-span-2 lg:col-span-4">
            <Link to="/">
              <img src={logoLight} alt="FAAXA Logo" className="h-[56px] w-auto mb-5" />
            </Link>
            <p className="text-sm leading-relaxed mb-7 max-w-[260px]">The only full-service growth system built exclusively for contractors and home service businesses.</p>
            <div className="flex gap-2">
              {([
                ['in', 'LinkedIn', 'https://www.linkedin.com/company/faaxa'],
                ['f', 'Facebook', 'https://www.facebook.com/profile.php?id=61588101222685'],
                ['X', 'X / Twitter', 'https://x.com/faaxa_digital'],
                ['ig', 'Instagram', 'https://www.instagram.com/faaxa_digital'],
                ['th', 'Threads', 'https://www.threads.com/@faaxa_digital'],
              ] as [string, string, string][]).map(([label, name, href]) => (
                <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-zinc-200 hover:bg-primary-500/20 hover:text-primary-600 flex items-center justify-center text-zinc-500 text-xs font-bold transition-all active:scale-95">{label}</a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-zinc-900 text-xs font-bold uppercase tracking-widest mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Local SEO', href: '/services/local-seo' },
                { name: 'AI Search', href: '/services/ai-search' },
                { name: 'Paid Ads', href: '/services/paid-ads' },
                { name: 'Web Design', href: '/services/web-design' },
                { name: 'Reputation', href: '/services/reputation' },
                { name: 'Lead Generation', href: '/services/lead-generation' },
                { name: 'Lead Reactivation', href: '/services/lead-reactivation' },
              ].map(item => (
                <li key={item.name}><Link to={item.href} className="hover:text-zinc-900 transition-colors">{hl(item.name)}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-zinc-900 text-xs font-bold uppercase tracking-widest mb-6">Industries</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Roofing', href: '/industries/roofing' },
                { name: 'HVAC', href: '/industries/hvac' },
                { name: 'Plumbing', href: '/industries/plumbing' },
                { name: 'Landscaping', href: '/industries/landscaping' },
                { name: 'Remodeling', href: '/industries/remodeling' },
                { name: 'Electrical', href: '/industries/electrical' },
                { name: 'Home Builders', href: '/industries/home-builders' },
                { name: 'General Contractors', href: '/industries/general-contractors' },
                { name: 'Flooring', href: '/industries/flooring' },
                { name: 'Windows & Siding', href: '/industries/windows-siding' },
              ].map(item => (
                <li key={item.name}><Link to={item.href} className="hover:text-zinc-900 transition-colors">{hl(item.name)}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-zinc-900 text-xs font-bold uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'About FAAXA', href: '/company' },
                { name: 'Plans', href: '/plans' },
                { name: 'Blog', href: '/blog' },
                { name: 'Contact', href: '/contact' },
                { name: 'Service Areas', href: '/locations' },
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.href} className="hover:text-zinc-900 transition-colors">{hl(item.name)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-zinc-900 text-xs font-bold uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-zinc-900 flex-shrink-0" />
                <a href="mailto:hello@faaxa.com" className="text-zinc-600 hover:text-zinc-900 transition-colors">hello@faaxa.com</a>
              </li>
            </ul>
            <div className="mt-8 pt-6 border-t border-zinc-200">
              <a
                href="https://www.trustpilot.com/review/faaxa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 rounded-xl px-4 py-3 transition-all group w-full justify-center"
              >
                {/* Trustpilot star icon */}
                <svg width="22" height="22" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="4" fill="#00B67A"/>
                  <path d="M20 6l3.708 11.41H36L26.146 24.59l3.708 11.41L20 29.18l-9.854 6.82 3.708-11.41L4 17.41h12.292L20 6z" fill="white"/>
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[11px] font-bold text-zinc-700 group-hover:text-zinc-900 transition-colors">Review us on</span>
                  <span className="text-sm font-black text-zinc-900">Trustpilot</span>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-zinc-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-zinc-600">
          <p>The best contractors in every city deserve to be the most visible ones online.</p>
          <div className="flex flex-col gap-2 items-start md:items-end">
            <div className="flex flex-wrap gap-4 sm:gap-6">
              <Link to="/legal/privacy-policy" className="hover:text-zinc-700 transition-colors">Privacy policy</Link>
              <Link to="/legal/terms-of-service" className="hover:text-zinc-700 transition-colors">Terms of service</Link>
              <Link to="/legal/cookie-policy" className="hover:text-zinc-700 transition-colors">Cookie policy</Link>
              <Link to="/legal/disclaimer" className="hover:text-zinc-700 transition-colors">Disclaimer</Link>
              <Link to="/legal/do-not-sell" className="hover:text-zinc-700 transition-colors font-semibold">Do Not Sell or Share My Personal Information</Link>
            </div>
            <span className="text-zinc-500">&copy; {new Date().getFullYear()} FAAXA Digital Marketing</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
