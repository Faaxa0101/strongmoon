import { LinkedinLogoIcon } from '@phosphor-icons/react/dist/csr/LinkedinLogo';
import { FacebookLogoIcon } from '@phosphor-icons/react/dist/csr/FacebookLogo';
import { XLogoIcon } from '@phosphor-icons/react/dist/csr/XLogo';
import { InstagramLogoIcon } from '@phosphor-icons/react/dist/csr/InstagramLogo';
import { ThreadsLogoIcon } from '@phosphor-icons/react/dist/csr/ThreadsLogo';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hl } from '../utils/highlightSEO';
import logoLight from '../faaxa-light.svg';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="faaxa-shell">
        <div className="footer-groups">
          <div className="footer-brand">
            <Link to="/">
              <img src={logoLight} alt="FAAXA Logo" width="142" height="55" />
            </Link>
            <p>The only full-service growth system built exclusively for contractors and home service businesses.</p>
            <div className="footer-social">
              {([
                [LinkedinLogoIcon, 'LinkedIn', 'https://www.linkedin.com/company/faaxa'],
                [FacebookLogoIcon, 'Facebook', 'https://www.facebook.com/profile.php?id=61588101222685'],
                [XLogoIcon, 'X / Twitter', 'https://x.com/faaxa_digital'],
                [InstagramLogoIcon, 'Instagram', 'https://www.instagram.com/faaxa_digital'],
                [ThreadsLogoIcon, 'Threads', 'https://www.threads.com/@faaxa_digital'],
              ] as const).map(([Icon, name, href]) => (
                <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer"><Icon size={20} aria-hidden="true" /></a>
              ))}
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {[
                { name: 'Local SEO', href: '/services/local-seo' },
                { name: 'AI Search', href: '/services/ai-search' },
                { name: 'Paid Ads', href: '/services/paid-ads' },
                { name: 'Web Design', href: '/services/web-design' },
                { name: 'Reputation', href: '/services/reputation' },
                { name: 'Lead Generation', href: '/services/lead-generation' },
                { name: 'Lead Reactivation', href: '/services/lead-reactivation' },
              ].map(item => (
                <li key={item.name}><Link to={item.href}>{hl(item.name)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Industries</h4>
            <ul>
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
                <li key={item.name}><Link to={item.href}>{hl(item.name)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              {[
                { name: 'About FAAXA', href: '/company' },
                { name: 'Plans', href: '/plans' },
                { name: 'Blog', href: '/blog' },
                { name: 'Contact', href: '/contact' },
                { name: 'Service Areas', href: '/locations' },
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.href}>{hl(item.name)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li className="flex items-center gap-2.5">
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:hello@faaxa.com">hello@faaxa.com</a>
              </li>
            </ul>
            <div className="footer-rating">
              <a
                href="https://www.trustpilot.com/review/faaxa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-trust"
              >
                {/* Trustpilot star icon */}
                <svg width="22" height="22" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="4" fill="#00B67A"/>
                  <path d="M20 6l3.708 11.41H36L26.146 24.59l3.708 11.41L20 29.18l-9.854 6.82 3.708-11.41L4 17.41h12.292L20 6z" fill="white"/>
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[11px]">Review us on</span>
                  <span className="text-[14px] font-black">Trustpilot</span>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-fineprint">
          <p>The best contractors in every city deserve to be the most visible ones online.</p>
          <div className="flex flex-col gap-2 items-start md:items-end">
            <div className="flex flex-wrap gap-4 sm:gap-6">
              <Link to="/legal/privacy-policy">Privacy policy</Link>
              <Link to="/legal/terms-of-service">Terms of service</Link>
              <Link to="/legal/cookie-policy">Cookie policy</Link>
              <Link to="/legal/disclaimer">Disclaimer</Link>
              <Link to="/legal/do-not-sell">Do Not Sell or Share My Personal Information</Link>
            </div>
            <span>&copy; {new Date().getFullYear()} FAAXA Digital Marketing</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
