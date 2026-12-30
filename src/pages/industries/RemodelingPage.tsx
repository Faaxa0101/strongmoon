import React from 'react';
import IndustryPage, { IndustryData } from './IndustryTemplate';
import remodelingVideo from '../../faaxa_remodeling.webm';

const data: IndustryData = {
  slug: 'remodeling',
  trade: 'Remodeling',
  tradePlural: 'remodeling contractors',
  metaTitle: 'Digital Marketing for Remodeling Contractors',
  metaDescription: 'Attract high-ticket kitchen, bath, and whole-home renovation clients. FAAXA brings qualified homeowners to remodeling contractors. Less tire-kickers, more booked jobs.',
  heroEyebrow: 'Remodeling contractor marketing',
  heroHeadline: <>Attract the <span className="text-blue-700">high-ticket</span> remodeling jobs. Lose the tire-kickers.</>,
  heroSub: 'FAAXA builds a marketing system that pre-qualifies your leads, attracts renovation budgets worth having, and keeps your crews busy with projects you actually want to do.',
  problemHeadline: 'Remodeling leads are everywhere. Quality remodeling leads are rare.',
  problemBody: `The challenge in remodeling isn't generating inquiries. It's generating qualified ones. Homeowners who are serious about a $60K kitchen renovation behave differently online than those fishing for a ballpark estimate. FAAXA builds targeting and messaging that attracts the right budget, the right scope, and the right timeline.`,
  outcomes: [
    { title: 'Higher project quality', desc: 'Target homeowners with renovation budgets of $25K+ and filter out time-wasting inquiries.' },
    { title: 'Shorter sales cycle', desc: 'Content and positioning that educates buyers before they contact you, so the first call closes faster.' },
    { title: 'Consistent project pipeline', desc: 'No more gaps between project completions. Maintain 2 to 3 months of booked work ahead.' },
    { title: 'Portfolio amplification', desc: 'Showcase your best work to the exact buyers looking for that style and scope.' },
  ],
  services: [
    { title: 'Remodeling SEO', desc: `Rank for "kitchen remodel [city]", "bathroom renovation contractor", "home addition near me", the terms your best customers type when they're ready to commit.` },
    { title: 'Google Ads for Remodelers', desc: 'High-intent campaigns targeting renovation project searches with lead qualification built into the ad creative and landing pages.' },
    { title: 'Portfolio Website Design', desc: 'A visually stunning site that showcases your projects and converts design-minded homeowners into qualified consultations.' },
    { title: 'AI Search Visibility', desc: 'When homeowners ask AI for remodeling contractor recommendations in your area, your company gets cited. We engineer that systematically.' },
    { title: 'Review Building', desc: 'A consistent stream of 5-star reviews from completed projects that build the credibility required for high-ticket decision-making.' },
    { title: 'Lead Nurture Sequences', desc: 'Long-cycle email sequences for homeowners who are 3 to 6 months away from starting, the most valuable segment most remodelers ignore.' },
  ],
  results: [
    { client: 'Kitchen & Bath Remodeler · Seattle, WA', headline: 'Average project size up 68% in 8 months', metrics: ['Qualified leads: +280%', 'Avg project value: $38K → $64K', 'Booked pipeline: 14 weeks ahead'] },
    { client: 'Full-Service Remodeler · Denver, CO', headline: 'Booked jobs from digital increased dramatically in 12 months', metrics: ['Google Ads ROAS: 7.2×', 'Organic traffic: +520%', 'Consultation-to-close rate: up 34%'] },
  ],
  testimonials: [
    { quote: `The quality of leads completely changed. We used to get 50 inquiries a month and close 3. Now we get 20 and close 9. FAAXA filtered out the noise and found us buyers who were ready.`, name: 'Ryan Hofmann', role: 'Owner, Hofmann Home Renovation · Portland, OR' },
    { quote: `We're showing up in AI search now. Clients come in having already researched us through ChatGPT. The close rate on those leads is incredible.`, name: 'Michelle Santos', role: 'Co-owner, Santos Design Build · Austin, TX' },
    { quote: `The portfolio site FAAXA built changed how customers perceive us. We used to compete on price. Now we compete on quality and win on it.`, name: 'Peter Gallagher', role: 'Owner, Gallagher Remodeling · Boston, MA' },
  ],
  faqs: [
    { q: 'How do remodeling contractors get higher-quality leads?', a: 'Quality remodeling leads come from intent-based SEO targeting project-specific terms, Google Ads with tightly controlled budgets and negative keywords, and landing pages designed to pre-qualify by budget and timeline. FAAXA builds all three and connects them to a CRM so you can see lead quality by source.' },
    { q: 'How long does it take to generate remodeling leads from digital marketing?', a: 'Paid search produces leads within 2 weeks. SEO builds over 6 to 12 months but compounds significantly. For remodeling, the 90-day mark is typically when clients report a noticeable shift in both volume and quality.' },
    { q: 'Should a remodeling contractor use Google Ads or SEO?', a: 'Both, but they serve different purposes. Google Ads captures active, ready-to-buy intent right now. SEO builds authority that produces organic leads at no incremental cost over time. The combination outperforms either alone by a significant margin.' },
    { q: 'Can FAAXA help with commercial remodeling leads?', a: 'Yes. Commercial remodeling requires different targeting, messaging, and trust signals than residential. We build commercial-specific campaigns alongside residential and track them separately so you can see ROI by project type.' },
  ],
  schema: { '@context': 'https://schema.org', '@type': 'Service', name: 'Remodeling Contractor Digital Marketing', provider: { '@type': 'Organization', name: 'FAAXA Digital Marketing', url: 'https://faaxa.com' }, description: 'Digital marketing for remodeling contractors.', areaServed: { '@type': 'Country', name: 'United States' } },
  heroBgVideo: remodelingVideo,
};

export default function RemodelingPage() { return <IndustryPage data={data} />; }
