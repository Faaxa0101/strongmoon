import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react'; // Phone used in mobile menu
import { useState, useEffect, useRef } from 'react';
import '../styles/navigation.css';
import { Link, useLocation } from 'react-router-dom';
import { hl } from '../utils/highlightSEO';
import logoDark from '../faaxa-dark.svg';
import logoLight from '../faaxa-light.svg';

const whoWeServeItems = [
  { label: 'Roofing', href: '/industries/roofing' },
  { label: 'HVAC', href: '/industries/hvac' },
  { label: 'Plumbing', href: '/industries/plumbing' },
  { label: 'Landscaping', href: '/industries/landscaping' },
  { label: 'Remodeling', href: '/industries/remodeling' },
  { label: 'Electricians', href: '/industries/electrical' },
  { label: 'Home Builders', href: '/industries/home-builders' },
  { label: 'General Contractors', href: '/industries/general-contractors' },
  { label: 'Flooring', href: '/industries/flooring' },
  { label: 'Windows & Siding', href: '/industries/windows-siding' },
];

const pricingItems = [
  { label: 'Growth Plans', href: '/growth-plans', desc: 'All-inclusive contractor marketing packages' },
  { label: 'Individual Services', href: '/plans', desc: 'A la carte services for every channel' },
  { label: 'Free 90-Day Pilot', href: '/pilot', desc: 'Pilot full · all 3 spots claimed. Join the waitlist for the next round.' },
];

const solutionsItems = [
  { label: 'Local SEO', href: '/services/local-seo' },
  { label: 'AI Search Visibility', href: '/services/ai-search' },
  { label: 'Paid Advertising', href: '/services/paid-ads' },
  { label: 'Web Design', href: '/services/web-design' },
  { label: 'Reputation Management', href: '/services/reputation' },
  { label: 'Lead Reactivation', href: '/services/lead-reactivation' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname, key } = useLocation();
  const menuButton = useRef<HTMLButtonElement | null>(null);
  const isLightHeroPage = pathname === '/services/local-seo' || pathname === '/services/local-seo/';
  const isBlackNavPage = pathname === '/services/ai-search' || pathname === '/services/ai-search/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function closeMenus() {
    setActiveDropdown(null);
    setIsOpen(false);
  }

  useEffect(() => {
    closeMenus();
    const desktop = window.matchMedia('(min-width: 64rem)');
    desktop.addEventListener('change', closeMenus);
    return () => desktop.removeEventListener('change', closeMenus);
  }, [key]);

  const menuOpen = isOpen || activeDropdown !== null;
  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeMenus();
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  function dropdownProps(name: string) {
    return {
      'aria-expanded': activeDropdown === name,
      'aria-controls': activeDropdown === name ? name : undefined,
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        menuButton.current = e.currentTarget;
        setActiveDropdown(prev => prev === name ? null : name);
      },
    };
  }

  const scrolled = isScrolled || isOpen;
  const navBg = isBlackNavPage ? 'bg-zinc-950' : scrolled ? 'bg-white shadow-md' : 'bg-transparent';
  const textColor = isBlackNavPage ? 'text-zinc-300 hover:text-white' : scrolled ? 'text-zinc-600 hover:text-zinc-900' : isLightHeroPage ? 'text-zinc-700 hover:text-zinc-950' : 'text-zinc-300 hover:text-white';
  const activeText = isBlackNavPage ? 'text-white' : scrolled ? 'text-zinc-900' : isLightHeroPage ? 'text-zinc-950' : 'text-white';
  const currentLogo = isBlackNavPage ? logoDark : scrolled ? logoLight : isLightHeroPage ? logoLight : logoDark;
  const mobileIconColor = isBlackNavPage ? 'text-zinc-300' : scrolled ? 'text-zinc-900' : isLightHeroPage ? 'text-zinc-900' : 'text-zinc-300';

  // Mobile-only override for /services/local-seo and /services/ai-search:
  // hero has a dim overlay on small screens, so the dark logo + dark hamburger
  // become unreadable. When unscrolled, force the white logo + light hamburger.
  const useWhiteOnMobileHero = (isLightHeroPage || isBlackNavPage) && !scrolled;
  const mobileLogo = useWhiteOnMobileHero ? logoDark : currentLogo;
  const mobileIconColorFinal = useWhiteOnMobileHero ? 'text-zinc-100' : mobileIconColor;

  return (
    <>
      {menuOpen && <div className="fixed inset-0 z-40" onClick={closeMenus} />}
      <nav
        className={`site-nav fixed top-0 left-0 right-0 z-50 ${navBg}`}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus();
        }}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-[74px] sm:h-20 lg:h-[88px] pt-[7px] sm:pt-0">
            {/* Centered nav group: logo + links + CTA */}
            <div className="hidden lg:inline-flex items-center gap-1 mx-auto">
              <div className={`inline-flex items-center gap-1 h-14 sm:h-20 lg:h-[88px]`}>
                <Link to="/" className="mr-4 flex-shrink-0">
                  <img src={currentLogo} alt="FAAXA Logo" className="h-[39px] md:h-[53px] w-auto transition-all duration-300" />
                </Link>
                <div className="relative">
                  <button {...dropdownProps('who-we-serve')} className={`flex items-center gap-1 px-8 py-2 text-xl font-normal whitespace-nowrap transition-colors ${activeDropdown === 'who-we-serve' ? activeText : textColor}`}>
                    Who We Serve <ChevronDown className="w-4 h-4" />
                  </button>
                  {activeDropdown === 'who-we-serve' && (
                    <div id="who-we-serve" className="nav-dropdown absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-2xl p-6 z-50 w-[440px]">
                      <div className="grid grid-cols-2 gap-x-10 gap-y-4 mb-5">
                        {whoWeServeItems.map(item => (
                          <Link key={item.href} to={item.href} onClick={() => setActiveDropdown(null)} className="text-zinc-900 font-semibold text-sm hover:text-primary-600 transition-colors">{hl(item.label)}</Link>
                        ))}
                      </div>
                      <Link to="/industries/roofing" onClick={() => setActiveDropdown(null)} className="text-primary-600 font-semibold text-sm flex items-center gap-1">View All <ArrowRight className="w-4 h-4" /></Link>
                    </div>
                  )}
                </div>
                <div className="relative">
                  <button {...dropdownProps('solutions')} className={`flex items-center gap-1 px-8 py-2 text-xl font-normal whitespace-nowrap transition-colors ${activeDropdown === 'solutions' ? activeText : textColor}`}>
                    Solutions <ChevronDown className="w-4 h-4" />
                  </button>
                  {activeDropdown === 'solutions' && (
                    <div id="solutions" className="nav-dropdown absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-2xl p-6 z-50 w-[400px]">
                      <div className="grid grid-cols-2 gap-x-10 gap-y-4 mb-5">
                        {solutionsItems.map(item => (
                          <Link key={item.href} to={item.href} onClick={() => setActiveDropdown(null)} className="text-zinc-900 font-semibold text-sm hover:text-primary-600 transition-colors">{hl(item.label)}</Link>
                        ))}
                      </div>
                      <Link to="/services/local-seo" onClick={() => setActiveDropdown(null)} className="text-primary-600 font-semibold text-sm flex items-center gap-1">View All <ArrowRight className="w-4 h-4" /></Link>
                    </div>
                  )}
                </div>
                <div className="relative">
                  <button {...dropdownProps('pricing')} className={`flex items-center gap-1 px-8 py-2 text-xl font-normal whitespace-nowrap transition-colors ${activeDropdown === 'pricing' ? activeText : textColor}`}>
                    Growth Plans <ChevronDown className="w-4 h-4" />
                  </button>
                  {activeDropdown === 'pricing' && (
                    <div id="pricing" className="nav-dropdown absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-2xl p-5 z-50 w-[320px]">
                      <div className="space-y-2">
                        {pricingItems.map(item => (
                          <Link key={item.href} to={item.href} onClick={() => setActiveDropdown(null)} className="block p-3 rounded-xl hover:bg-zinc-50 transition-colors group">
                            <p className="text-zinc-900 font-semibold text-sm group-hover:text-primary-600 transition-colors">{item.label}</p>
                            <p className="text-xs text-zinc-400 mt-0.5">{item.desc}</p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <Link to="/company" className={`flex items-center gap-1 px-8 py-2 text-xl font-normal whitespace-nowrap transition-colors ${textColor}`}>About Us</Link>
                <Link to="/contact#contact-form" className="ml-4 bg-primary-500 hover:bg-primary-400 text-zinc-900 px-5 py-2.5 rounded-xl text-base font-bold whitespace-nowrap transition-colors">Book a Free Call</Link>
              </div>
            </div>
            {/* Mobile: logo left, hamburger right */}
            <div className="flex lg:hidden flex-col w-full">
              <div className="flex items-center justify-between w-full">
                <Link to="/">
                  <img src={mobileLogo} alt="FAAXA Logo" className="h-[57px] w-auto transition-all duration-300" />
                </Link>
                <button
                  type="button"
                  aria-label={isOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? 'mobile-navigation' : undefined}
                  onClick={event => {
                    menuButton.current = event.currentTarget;
                    setIsOpen(prev => !prev);
                  }}
                  className={`grid size-[44px] -mr-2 place-items-center transition-colors ${mobileIconColorFinal}`}
                >
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
              <span className="block w-full h-px bg-yellow-400/40 mt-[5px]" />
            </div>
          </div>
          {!scrolled && <div className="hidden lg:block max-w-7xl mx-auto h-px bg-primary-500/30" />}
        </div>
        {isOpen && (
          <div id="mobile-navigation" className="lg:hidden bg-white border-t border-zinc-100 shadow-xl overflow-y-auto">
            <div className="px-4 pt-3 pb-6">
              {/* Who We Serve */}
              <div className="mb-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-600 px-3 py-2">Who We Serve</p>
                <div className="grid grid-cols-2 gap-1">
                  {whoWeServeItems.map(item => (
                    <Link key={item.href} to={item.href} onClick={() => setIsOpen(false)}
                      className="px-3 py-3 text-sm font-semibold text-zinc-700 hover:text-primary-600 hover:bg-zinc-50 rounded-lg transition-colors">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="border-t border-zinc-100 mb-4" />
              {/* Solutions */}
              <div className="mb-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-600 px-3 py-2">Solutions</p>
                <div className="grid grid-cols-2 gap-1">
                  {solutionsItems.map(item => (
                    <Link key={item.href} to={item.href} onClick={() => setIsOpen(false)}
                      className="px-3 py-3 text-sm font-semibold text-zinc-700 hover:text-primary-600 hover:bg-zinc-50 rounded-lg transition-colors">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="border-t border-zinc-100 mb-4" />
              {/* Pricing + About */}
              <div className="mb-4 grid grid-cols-2 gap-1">
                <Link to="/growth-plans" onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-sm font-semibold text-zinc-700 hover:text-primary-600 hover:bg-zinc-50 rounded-lg transition-colors">
                  Growth Plans
                </Link>
                <Link to="/plans" onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-sm font-semibold text-zinc-700 hover:text-primary-600 hover:bg-zinc-50 rounded-lg transition-colors">
                  Individual Services
                </Link>
                <Link to="/company" onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-sm font-semibold text-zinc-700 hover:text-primary-600 hover:bg-zinc-50 rounded-lg transition-colors">
                  About Us
                </Link>
              </div>
              <div className="pt-2 px-1 space-y-2">
                <a href="tel:+16266574512"
                  className="w-full flex items-center justify-center gap-2 border border-zinc-200 text-zinc-700 px-5 py-3 rounded-xl text-sm font-semibold transition-colors block text-center hover:bg-zinc-50">
                  <Phone className="w-4 h-4" />
                  +1 (626) 657-4512
                </a>
                <Link to="/contact#contact-form" onClick={() => setIsOpen(false)}
                  className="w-full bg-primary-500 hover:bg-primary-400 text-zinc-900 px-5 py-3.5 rounded-xl text-sm font-bold transition-colors block text-center">
                  Book a Free Call
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
