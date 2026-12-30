// ─────────────────────────────────────────────────────────────────────────────
// FAAXA Pricing — Single Source of Truth
//
// Pricing is currently HIDDEN sitewide while the pricing model is being
// reworked. Raw values are preserved below in `_rawBundledPlans`,
// `_rawServicePricing`, `_rawBundleSavings`, `_rawComparisonHints`, and
// `_rawNavPricing`. To restore visible prices, set `HIDE_PRICES = false`.
// ─────────────────────────────────────────────────────────────────────────────

export const HIDE_PRICES = true;
export const HIDDEN_PRICE_LABEL = 'Contact us for pricing';

export type TierType = 'monthly' | 'one-time' | 'custom';

export interface PricingTier {
  name: string;
  price: number | null;
  priceLabel: string;
  type: TierType;
  badge?: string;
  setupFee?: number;
  features: string[];
  bestFor: string;
}

export interface ServicePricing {
  name: string;
  setupFee?: number;
  tiers: PricingTier[];
}

export interface BundledPlan {
  name: string;
  price: number | null;
  priceLabel: string;
  desc: string;
  badge?: string;
  features: string[];
  popular: boolean;
}

export interface ComparisonRow {
  label: string;
  foundation: boolean | string;
  growth: boolean | string;
  dominance: boolean | string;
}

export interface Guarantee {
  icon: string;
  title: string;
  description: string;
}

// ─── BUNDLED PLANS (raw, preserved for future restoration) ───────────────────

const _rawBundledPlans: BundledPlan[] = [
  {
    name: 'Foundation',
    price: null,
    priceLabel: "Tailored",
    desc: 'Within 90 days: you show up in Google Maps when a homeowner searches your trade. Your phone rings. You pick the jobs you want.',
    features: [
      'Google Business Profile optimization',
      'Local SEO and Map Pack strategy',
      'Review generation system (Google)',
      'Website audit and conversion fixes',
      'Monthly performance report',
      'Dedicated account manager',
      'Monthly strategy call',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    price: null,
    priceLabel: "Tailored",
    desc: 'Everything in Foundation, plus paid ads, AI search, and lead reactivation. A complete growth system delivered as one bundle.',
    badge: 'Most Popular',
    features: [
      'Everything in Foundation',
      'AI search visibility (GEO Starter)',
      'Google Ads management (LSA + Search)',
      'Multi-platform reputation management',
      'Lead reactivation sequences (Lite)',
      'Competitor rank tracking',
      'Live performance dashboard',
      'Bi-weekly strategy calls with a Senior Account Manager',
    ],
    popular: true,
  },
  {
    name: 'Dominance',
    price: null,
    priceLabel: "Tailored",
    desc: 'The full system for multi-truck operations. Most Dominance clients report 4 to 12 additional booked jobs by month two.',
    features: [
      'Everything in Growth',
      'AI search visibility (GEO Market Leader)',
      'Custom website design and refinement',
      'Omnichannel ads (Google + Meta + Reddit + LinkedIn)',
      'Advanced content marketing and blog',
      'Lead reactivation sequences (Pro)',
      'Multi-location SEO strategy',
      'Dedicated senior strategist',
      'Weekly strategy calls',
    ],
    popular: false,
  },
];

// ─── INDIVIDUAL SERVICE PRICING (raw, preserved) ─────────────────────────────

const _rawServicePricing: Record<string, ServicePricing> = {
  localSeo: {
    name: 'Local SEO',
    tiers: [
      {
        name: 'Foundation',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 500,
        features: [
          'Google Business Profile full optimization',
          'Local citation building and cleanup',
          'GBP posts (2 to 3 per month)',
          'Monthly keyword and ranking report',
          'Discovery and onboarding included',
        ],
        bestFor: 'Contractors in standard-competition markets starting to build local visibility',
      },
      {
        name: 'Growth',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        badge: 'Most Popular',
        setupFee: 750,
        features: [
          'Everything in Foundation',
          'Bing and Apple Maps optimization',
          'GBP posts (4 to 6 per month)',
          'Reputation management included',
          'Localized content pages (up to 4/month)',
          'Competitor gap analysis (quarterly)',
        ],
        bestFor: 'Contractors wanting faster Map Pack results with review velocity included',
      },
      {
        name: 'Dominant',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 1000,
        features: [
          'Everything in Growth',
          'Unlimited localized content pages',
          'Weekly GBP post cadence',
          'AI-assisted content strategy',
          'Full competitive domination strategy',
          'Multi-location support available',
        ],
        bestFor: 'High-competition markets and contractors who want to own every search result in their area',
      },
    ],
  },

  aiSearch: {
    name: 'AI Search Visibility',
    tiers: [
      {
        name: 'Starter',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 600,
        features: [
          'AI-first content restructuring (up to 10 pages)',
          'Schema markup implementation',
          'GPTBot and PerplexityBot technical access',
          'Monthly AI citation monitoring report',
          'Google AI Overview tracking (5 queries)',
        ],
        bestFor: 'Contractors with 90+ days of Local SEO results who are ready to get named by ChatGPT and Google AI before competitors do',
      },
      {
        name: 'Growth',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        badge: 'Most Popular',
        setupFee: 600,
        features: [
          'Everything in Starter',
          'AI-first content restructuring (up to 30 pages)',
          'Third-party authority placement (2 per month)',
          'Entity relationship optimization',
          'AI citation monitoring (20 queries)',
          'Bi-monthly AI performance report',
        ],
        bestFor: 'Contractors in competitive markets building AI authority alongside traditional SEO',
      },
      {
        name: 'Market Leader',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 600,
        features: [
          'Everything in Growth',
          'Full site AI content architecture overhaul',
          'Third-party authority placement (5 per month)',
          'Dedicated AI entity knowledge graph build',
          'AI citation monitoring (50 queries)',
          'Competitor AI visibility tracking',
          'Weekly AI performance report',
        ],
        bestFor: 'Contractors who want to become the default AI recommendation in their market before competitors figure out GEO exists',
      },
    ],
  },

  paidAds: {
    name: 'Paid Advertising',
    tiers: [
      {
        name: 'Launch',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 750,
        features: [
          'Google Search Ads management',
          'Local Services Ads (LSA) setup and management',
          'Full conversion tracking setup',
          'Up to 3 landing page builds',
          'Weekly bid management',
          'Monthly performance report',
        ],
        bestFor: 'Contractors starting paid search with Google and LSA as the foundation',
      },
      {
        name: 'Growth',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        badge: 'Most Popular',
        setupFee: 1200,
        features: [
          'Everything in Launch',
          'Meta Ads (Facebook and Instagram)',
          'Retargeting campaigns',
          'Advanced audience research',
          'Ad creative production (4 per month)',
          'Full CRM integration',
          'Advanced reporting dashboard',
        ],
        bestFor: 'Contractors ready to close the full funnel across Google and social platforms',
      },
      {
        name: 'Full Stack',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 1800,
        features: [
          'Everything in Growth',
          'Reddit Ads management',
          'LinkedIn Ads management',
          'Ad creative production (8 per month)',
          'Cross-channel attribution model',
          'Custom performance dashboard',
          'Dedicated account manager',
        ],
        bestFor: 'Multi-channel operators wanting every platform running at full capacity',
      },
    ],
  },

  webDesign: {
    name: 'Web Design',
    tiers: [
      {
        name: 'Launch',
        price: null,
        priceLabel: "Tailored",
        type: 'one-time',
        features: [
          'Up to 6 pages, built to rank from day one',
          'Full SEO foundation: schema, title tags, meta descriptions, H1 to H3',
          'Mobile-first design with sticky click-to-call bar',
          'Core Web Vitals optimized, sub-2s mobile load target',
          'GA4 and Search Console installed, configured, and verified',
          'CMS so you never wait on a developer again',
        ],
        bestFor: 'Solo operators who need a ranking site that generates calls, not a template Google ignores',
      },
      {
        name: 'Starter',
        price: null,
        priceLabel: "Tailored",
        type: 'one-time',
        badge: 'Most Popular',
        features: [
          '8 pages including dedicated service and trade pages',
          'Up to 3 city and neighborhood landing pages',
          'Before and after photo gallery system',
          'Live Google review widget embedded site-wide',
          'Competitive keyword mapping for your service area',
          '60 days post-launch support',
        ],
        bestFor: 'Established contractors ready to capture more keywords and expand their local reach',
      },
      {
        name: 'Authority',
        price: null,
        priceLabel: "Tailored",
        type: 'one-time',
        features: [
          'Up to 20 pages including a full city landing page network',
          'Trust signal architecture: license badges, guarantees, certifications',
          'Dynamic call tracking, know exactly which page drove each call',
          'Full schema markup: LocalBusiness, Service, FAQ, and Breadcrumb',
          'Competitor traffic analysis and positioning strategy',
          'Dedicated design review calls throughout the build',
          '90 days post-launch support',
        ],
        bestFor: 'Growing contractors who want a site that ranks for dozens of keywords and converts cold visitors into booked jobs',
      },
      {
        name: 'Custom',
        price: null,
        priceLabel: "Tailored",
        type: 'one-time',
        features: [
          'Unlimited pages, service areas, and locations',
          'Online booking and scheduling integrations (ServiceTitan, Jobber, HCP)',
          'Custom CRM integration and intelligent lead routing',
          'Multi-location SEO architecture with location-level landing pages',
          'Advanced analytics: call tracking, heatmaps, and conversion attribution',
          'Dedicated project manager from kickoff to launch',
          '120 days post-launch support',
        ],
        bestFor: 'Multi-location operations that need a site built for scale, not retrofitted for it',
      },
    ],
  },

  reputation: {
    name: 'Reputation Management',
    tiers: [
      {
        name: 'Essentials',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 300,
        features: [
          'Automated post-job SMS review requests',
          'Google review focus',
          'Real-time review monitoring',
          'Negative review response (within 48 hrs)',
          'Monthly review performance report',
        ],
        bestFor: 'Contractors building their Google review base from scratch',
      },
      {
        name: 'Growth',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        badge: 'Most Popular',
        setupFee: 300,
        features: [
          'Everything in Essentials',
          'Multi-platform distribution (Google, Yelp, Houzz, Angi)',
          'SMS and email review request sequences',
          'CRM integration for automatic triggers',
          'Negative review response (within 24 hrs)',
          'Competitor review benchmarking',
          'AI review pattern analysis',
        ],
        bestFor: 'Contractors who need review velocity across multiple platforms with automation',
      },
      {
        name: 'Dominance',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 300,
        features: [
          'Everything in Growth',
          'All platforms including trade-specific directories',
          'Proactive reputation repair strategy',
          'Social proof integration into website and ads',
          'Bi-weekly sentiment analysis report',
          'Dedicated reputation specialist',
        ],
        bestFor: 'High-ticket contractors where reputation is the primary sales tool',
      },
    ],
  },

  leadReactivation: {
    name: 'Lead Reactivation',
    tiers: [
      {
        name: 'Database Blast',
        price: null,
        priceLabel: "Tailored",
        type: 'one-time',
        features: [
          'Single reactivation campaign to your existing lead list',
          '30-day multi-touch sequence (SMS and email)',
          'Up to 500 contacts',
          'Message templates written for your trade',
          'Full setup and integration included',
          'Performance report at end of campaign',
        ],
        bestFor: 'Contractors who want to see what reactivation can recover from their database before committing to a monthly system',
      },
      {
        name: 'Automation Lite',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 400,
        features: [
          'Ongoing cold lead auto-enrollment',
          'Up to 500 active contacts per month',
          'SMS-only sequences (day 3, 7, 14, 30)',
          '2-touch message sequence per lead',
          'CRM integration (ServiceTitan, Jobber, HouseCall Pro, HubSpot)',
          'Monthly performance report',
        ],
        bestFor: 'Contractors with steady lead volume who want basic automated follow-up',
      },
      {
        name: 'Automation Pro',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        badge: 'Most Popular',
        setupFee: 400,
        features: [
          'Everything in Automation Lite',
          'Unlimited contacts per month',
          'SMS and email multi-channel sequences',
          '8 to 12 touch sequence over 90 days',
          'Quote expiry reminders (day 7, 14, 30 post-quote)',
          'Seasonal re-engagement campaigns',
          'Messages personalized by job type and time elapsed',
          'Bi-weekly performance report',
        ],
        bestFor: 'Contractors running consistent marketing with a growing cold lead database',
      },
      {
        name: 'Enterprise',
        price: null,
        priceLabel: "Tailored",
        type: 'monthly',
        setupFee: 400,
        features: [
          'Everything in Automation Pro',
          'Multiple pipelines (segmented by trade, location, or job type)',
          'Custom CRM build or advanced integration',
          'Advanced segmentation and behavioral triggers',
          'A/B testing of message sequences',
          'Dedicated automation specialist',
        ],
        bestFor: 'Multi-location operations and contractors with complex CRM setups',
      },
    ],
  },
};

// ─── BUNDLE SAVINGS (raw, preserved) ──────────────────────────────────────────

const _rawBundleSavings = {
  growth: {
    individualTotal: 5200,
    bundlePrice: 4500,
    savings: 700,
    savingsAnnual: 8400,
    breakdown: {
      'Local SEO Growth': 1800,
      'AI Search Starter': 800,
      'Paid Ads Launch': 1500,
      'Reputation Growth': 700,
      'Lead Reactivation Lite': 400,
    },
  },
  dominance: {
    individualTotal: 9450,
    bundlePrice: 8000,
    savings: 1450,
    breakdown: {
      'Local SEO Dominant': 2500,
      'AI Search Market Leader': 2200,
      'Paid Ads Growth': 2800,
      'Reputation Dominance': 1000,
      'Lead Reactivation Pro': 700,
      'Web Design (monthly equiv.)': 250,
    },
  },
};

// ─── HIDE TRANSFORMS ──────────────────────────────────────────────────────────

function hideBundled(p: BundledPlan): BundledPlan {
  return HIDE_PRICES
    ? { ...p, price: null, priceLabel: HIDDEN_PRICE_LABEL }
    : p;
}

function hideTier(t: PricingTier): PricingTier {
  return HIDE_PRICES
    ? { ...t, price: null, priceLabel: HIDDEN_PRICE_LABEL, setupFee: undefined }
    : t;
}

function hideService(s: ServicePricing): ServicePricing {
  return { ...s, setupFee: HIDE_PRICES ? undefined : s.setupFee, tiers: s.tiers.map(hideTier) };
}

// ─── EXPORTED (masked when HIDE_PRICES is true) ───────────────────────────────

export const bundledPlans: BundledPlan[] = _rawBundledPlans.map(hideBundled);

export const servicePricing: Record<string, ServicePricing> = Object.fromEntries(
  Object.entries(_rawServicePricing).map(([k, v]) => [k, hideService(v)]),
);

export const bundleSavings = HIDE_PRICES
  ? {
      growth: { individualTotal: null, bundlePrice: null, savings: null, savingsAnnual: null, breakdown: {} },
      dominance: { individualTotal: null, bundlePrice: null, savings: null, breakdown: {} },
    }
  : _rawBundleSavings;

// ─── COMPARISON TABLE ─────────────────────────────────────────────────────────

export const comparisonTable: ComparisonRow[] = [
  { label: 'Review Generation System', foundation: 'Google only', growth: 'Multi-platform', dominance: 'All platforms' },
  { label: 'Website Optimization', foundation: 'Audit + fixes', growth: 'Deep audit + CRO', dominance: 'Custom redesign' },
  { label: 'Live Dashboard Access', foundation: false, growth: true, dominance: true },
  { label: 'AI Search Visibility (GEO)', foundation: false, growth: 'Starter', dominance: 'Market Leader' },
  { label: 'Paid Advertising', foundation: false, growth: 'Google (LSA + Search)', dominance: 'Google + Meta + Reddit + LinkedIn' },
  { label: 'Lead Reactivation Sequences', foundation: false, growth: 'Lite', dominance: 'Pro' },
  { label: 'Content Marketing and Blog', foundation: false, growth: false, dominance: true },
  { label: 'Multi-Location Strategy', foundation: false, growth: false, dominance: true },
  { label: 'Strategy Calls', foundation: 'Monthly', growth: 'Bi-weekly', dominance: 'Weekly' },
  { label: 'Dedicated Strategist', foundation: 'Account Manager', growth: 'Senior Account Manager', dominance: 'Senior Strategist' },
];

// ─── ANNUAL DISCOUNT ──────────────────────────────────────────────────────────

export const annualDiscount = {
  description: '2 months free when paid annually',
  discountPercent: 16.7,
  multiplier: 10, // pay 10 months, get 12
};

// ─── GUARANTEES ───────────────────────────────────────────────────────────────

export const guarantees: Guarantee[] = [
  {
    icon: 'shield',
    title: '90-Day Results Guarantee',
    description: 'Measurable improvement in lead flow within 90 days or we work free until you see it.',
  },
  {
    icon: 'key',
    title: 'Full Asset Ownership',
    description: 'Your website, ad accounts, content, and data. Always. You own everything from day one of the partnership.',
  },
  {
    icon: 'calendar',
    title: 'Annual Partnership',
    description: 'A 12-month engagement. We earn the renewal through results, not contractual lock-in. The first 90 days are backed by our results guarantee.',
  },
  {
    icon: 'clock',
    title: 'Live in 14 Days',
    description: 'Most clients are fully onboarded and generating leads within 14 days of signing up.',
  },
  {
    icon: 'eye',
    title: 'Full Transparency',
    description: 'Real-time dashboard access from day one. You see the same data we see, always.',
  },
  {
    icon: 'flat-fee',
    title: 'Flat Fee, Not % of Spend',
    description: 'We charge a flat management fee. We have zero incentive to inflate your ad budget.',
  },
];
