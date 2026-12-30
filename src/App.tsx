import { Routes, Route, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useEffect, lazy, Suspense } from 'react';

// Edit system
import { EditProvider } from './context/EditContext';
import { EditPanel } from './components/admin/EditPanel';

// Components — eagerly loaded (they form the homepage shell)
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import './styles/home.css';
import PilotStrip from './components/PilotStrip';
import Enemy from './components/Enemy';
import Mechanism from './components/Mechanism';
import IndustriesStrip from './components/IndustriesStrip';
import Testimonials from './components/Testimonials';
import RiskReversal from './components/RiskReversal';
import FinalAsk from './components/FinalAsk';

// ── Lazy-loaded routes ────────────────────────────────────────────────────
// Industry pages
const RoofingPage             = lazy(() => import('./pages/industries/RoofingPage'));
const HVACPage                = lazy(() => import('./pages/industries/HVACPage'));
const PlumbingPage            = lazy(() => import('./pages/industries/PlumbingPage'));
const LandscapingPage         = lazy(() => import('./pages/industries/LandscapingPage'));
const RemodelingPage          = lazy(() => import('./pages/industries/RemodelingPage'));
const ElectricalPage          = lazy(() => import('./pages/industries/ElectricalPage'));
const HomeBuildersPage        = lazy(() => import('./pages/industries/HomeBuildersPage'));
const GeneralContractorsPage  = lazy(() => import('./pages/industries/GeneralContractorsPage'));
const FlooringPage            = lazy(() => import('./pages/industries/FlooringPage'));
const WindowsSidingPage       = lazy(() => import('./pages/industries/WindowsSidingPage'));

// Service pages
const LocalSEOPage         = lazy(() => import('./pages/services/LocalSEOPage'));
const AISearchPage         = lazy(() => import('./pages/services/AISearchPage'));
const PaidAdsPage          = lazy(() => import('./pages/services/PaidAdsPage'));
const WebDesignPage        = lazy(() => import('./pages/services/WebDesignPage'));
const ReputationPage       = lazy(() => import('./pages/services/ReputationPage'));
const LeadReactivationPage = lazy(() => import('./pages/services/LeadReactivationPage'));
const LeadGenerationPage   = lazy(() => import('./pages/services/LeadGenerationPage'));

// Top-level pages
const PlansPage       = lazy(() => import('./pages/PlansPage'));
const GrowthPlansPage = lazy(() => import('./pages/GrowthPlansPage'));
const CompanyPage     = lazy(() => import('./pages/CompanyPage'));
const ContactPage     = lazy(() => import('./pages/ContactPage'));
const PilotPage          = lazy(() => import('./pages/PilotPage'));
const NyNjVisibilityPage = lazy(() => import('./pages/NyNjVisibilityPage'));
const ProFaaxaPage = lazy(() => import('./pages/ProFaaxaPage'));
const LocationsIndex     = lazy(() => import('./pages/locations/LocationsIndex'));
const StatePage          = lazy(() => import('./pages/locations/StatePage'));
const CityPage           = lazy(() => import('./pages/locations/CityPage'));

// Legal pages
const PrivacyPolicyPage = lazy(() => import('./pages/legal/PrivacyPolicyPage'));
const TermsPage         = lazy(() => import('./pages/legal/TermsPage'));
const CookiePolicyPage  = lazy(() => import('./pages/legal/CookiePolicyPage'));
const DisclaimerPage    = lazy(() => import('./pages/legal/DisclaimerPage'));
const DoNotSellPage     = lazy(() => import('./pages/legal/DoNotSellPage'));

// Blog pages
const BlogIndex = lazy(() => import('./pages/blog/BlogIndex'));
const BlogPost1 = lazy(() => import('./pages/blog/BlogPost1'));
const BlogPost2 = lazy(() => import('./pages/blog/BlogPost2'));
const BlogPost3 = lazy(() => import('./pages/blog/BlogPost3'));
const BlogPost4 = lazy(() => import('./pages/blog/BlogPost4'));
const BlogPost5 = lazy(() => import('./pages/blog/BlogPost5'));
const BlogPost6  = lazy(() => import('./pages/blog/BlogPost6'));
const BlogPost7  = lazy(() => import('./pages/blog/BlogPost7'));
const BlogPost8  = lazy(() => import('./pages/blog/BlogPost8'));
const BlogPost9  = lazy(() => import('./pages/blog/BlogPost9'));
const BlogPost10 = lazy(() => import('./pages/blog/BlogPost10'));
const BlogPost11 = lazy(() => import('./pages/blog/BlogPost11'));
const BlogPost12 = lazy(() => import('./pages/blog/BlogPost12'));
const BlogPost13 = lazy(() => import('./pages/blog/BlogPost13'));
const BlogPost14 = lazy(() => import('./pages/blog/BlogPost14'));
const BlogPost15 = lazy(() => import('./pages/blog/BlogPost15'));
const BlogPost16 = lazy(() => import('./pages/blog/BlogPost16'));
const BlogPost17 = lazy(() => import('./pages/blog/BlogPost17'));
const BlogPost18 = lazy(() => import('./pages/blog/BlogPost18'));
const BlogPost19 = lazy(() => import('./pages/blog/BlogPost19'));
const BlogPost20 = lazy(() => import('./pages/blog/BlogPost20'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Minimal fallback — dark bg matches the site shell, avoids white flash
function PageFallback() {
  return <div className="min-h-screen bg-zinc-950" aria-hidden="true" />;
}

function HomePage() {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://faaxa.com/#organization',
    name: 'FAAXA Digital Marketing',
    legalName: 'Neurosia Limited',
    url: 'https://faaxa.com',
    description: 'Full-service digital marketing agency built exclusively for contractors and home service businesses across the United States. Local SEO, Google Ads, web design, reputation management, and AI search visibility.',
    email: 'hello@faaxa.com',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: 'Digital Marketing for Contractors',
    hasMap: 'https://maps.app.goo.gl/pB6ung1uKEiMqUEx5',
    sameAs: [
      'https://www.linkedin.com/company/faaxa',
      'https://www.facebook.com/profile.php?id=61588101222685',
      'https://x.com/faaxa_digital',
      'https://www.instagram.com/faaxa_digital',
      'https://www.threads.com/@faaxa_digital',
      'https://maps.app.goo.gl/pB6ung1uKEiMqUEx5',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@faaxa.com',
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: 'English',
    },
  };
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://faaxa.com/#website',
    name: 'FAAXA Digital Marketing',
    url: 'https://faaxa.com',
  };
  return (
    <>
      <Helmet>
        <title>Contractor Marketing Agency & Contractor SEO | FAAXA</title>
        <meta name="description" content="Contractor marketing agency for home service businesses. Contractor SEO, Google Ads and web design built to produce booked jobs. 90-day results guarantee." />
        <link rel="canonical" href="https://faaxa.com/" />
        <meta property="og:title" content="Contractor Marketing Agency & Contractor SEO | FAAXA" />
        <meta property="og:description" content="Contractor marketing agency for home service businesses. Contractor SEO, Google Ads and web design built to produce booked jobs. 90-day results guarantee." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FAAXA Digital Marketing" />
        <meta property="og:url" content="https://faaxa.com/" />
        <meta property="og:image" content="https://faaxa.com/og-image.png?v=3" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://faaxa.com/og-image.png?v=3" />
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>
      <main>
        <Hero />
        <div className="faaxa-body faaxa-home">
          <PilotStrip />
          <Enemy />
          <Mechanism />
          <IndustriesStrip />
          <Testimonials />
          <RiskReversal />
          <FinalAsk />
        </div>
      </main>
    </>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return (
    <EditProvider>
    <div className="min-h-screen bg-white font-sans selection:bg-primary-500/30">
      {pathname !== '/ai-visibility' && pathname !== '/NY-NJ-visibility' && pathname !== '/pro-faaxa' && <Navbar />}
      <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        {/* Industry pages */}
        <Route path="/industries/roofing" element={<RoofingPage />} />
        <Route path="/industries/hvac" element={<HVACPage />} />
        <Route path="/industries/plumbing" element={<PlumbingPage />} />
        <Route path="/industries/landscaping" element={<LandscapingPage />} />
        <Route path="/industries/remodeling" element={<RemodelingPage />} />
        <Route path="/industries/electrical" element={<ElectricalPage />} />
        <Route path="/industries/home-builders" element={<HomeBuildersPage />} />
        <Route path="/industries/general-contractors" element={<GeneralContractorsPage />} />
        <Route path="/industries/flooring" element={<FlooringPage />} />
        <Route path="/industries/windows-siding" element={<WindowsSidingPage />} />
        
        {/* Service pages */}
        <Route path="/services/local-seo" element={<LocalSEOPage />} />
        <Route path="/services/ai-search" element={<AISearchPage />} />
        <Route path="/services/paid-ads" element={<PaidAdsPage />} />
        <Route path="/services/web-design" element={<WebDesignPage />} />
        <Route path="/services/reputation" element={<ReputationPage />} />
        <Route path="/services/lead-reactivation" element={<LeadReactivationPage />} />
        <Route path="/services/lead-generation" element={<LeadGenerationPage />} />

        {/* New pages */}
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/growth-plans" element={<GrowthPlansPage />} />
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/pilot" element={<PilotPage />} />
        <Route path="/ai-visibility" element={<NyNjVisibilityPage />} />
        <Route path="/NY-NJ-visibility" element={<NyNjVisibilityPage />} />
        <Route path="/pro-faaxa" element={<ProFaaxaPage />} />
        <Route path="/locations" element={<LocationsIndex />} />
        <Route path="/locations/:stateSlug" element={<StatePage />} />
        <Route path="/locations/:stateSlug/:citySlug" element={<CityPage />} />

        {/* Legal */}
        <Route path="/legal/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/legal/terms-of-service" element={<TermsPage />} />
        <Route path="/legal/cookie-policy" element={<CookiePolicyPage />} />
        <Route path="/legal/disclaimer" element={<DisclaimerPage />} />
        <Route path="/legal/do-not-sell" element={<DoNotSellPage />} />

        {/* Blog */}
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/google-business-profile-contractors" element={<BlogPost1 />} />
        <Route path="/blog/ai-search-contractors-2026" element={<BlogPost2 />} />
        <Route path="/blog/google-ads-home-services" element={<BlogPost3 />} />
        <Route path="/blog/contractor-website-design-converts" element={<BlogPost4 />} />
        <Route path="/blog/contractor-lead-generation-strategies" element={<BlogPost5 />} />
        <Route path="/blog/hvac-marketing-complete-guide" element={<BlogPost6 />} />
        <Route path="/blog/how-to-get-customers-roofing-business" element={<BlogPost7 />} />
        <Route path="/blog/how-to-get-customers-flooring-tile-business" element={<BlogPost8 />} />
        <Route path="/blog/how-to-get-customers-construction-business" element={<BlogPost9 />} />
        <Route path="/blog/how-to-get-customers-plumbing-business" element={<BlogPost10 />} />
        <Route path="/blog/how-to-get-customers-hvac-business" element={<BlogPost11 />} />
        <Route path="/blog/how-to-get-customers-electrical-business" element={<BlogPost12 />} />
        <Route path="/blog/how-to-get-customers-landscaping-business" element={<BlogPost13 />} />
        <Route path="/blog/how-to-get-customers-remodeling-business" element={<BlogPost14 />} />
        <Route path="/blog/how-to-get-customers-window-siding-business" element={<BlogPost15 />} />
        <Route path="/blog/how-to-get-customers-general-contractor" element={<BlogPost16 />} />
        <Route path="/blog/roofing-seo-guide-rank-google" element={<BlogPost17 />} />
        <Route path="/blog/local-seo-contractors-complete-guide" element={<BlogPost18 />} />
        <Route path="/blog/lead-reactivation-for-builders" element={<BlogPost20 />} />
        <Route path="/blog/home-service-business-marketing-guide" element={<BlogPost19 />} />
        {/* 404 catch-all */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </Suspense>
      {pathname !== '/ai-visibility' && pathname !== '/NY-NJ-visibility' && pathname !== '/pro-faaxa' && <Footer />}
      {import.meta.env.DEV && <EditPanel />}
    </div>
    </EditProvider>
  );
}
