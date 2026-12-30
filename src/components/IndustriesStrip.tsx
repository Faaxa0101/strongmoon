import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Small mobile rows and the large desktop preview use different image sizes.
const photos = import.meta.glob<string>('../trades/**/*.webp', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
});

const trades = [
  { name: 'Roofing', slug: 'roofing', photo: 'roofing' },
  { name: 'HVAC', slug: 'hvac', photo: 'hvac' },
  { name: 'Plumbing', slug: 'plumbing', photo: 'plumbing' },
  { name: 'Electrical', slug: 'electrical', photo: 'electrician' },
  { name: 'Landscaping', slug: 'landscaping', photo: 'landscaping' },
  { name: 'Remodeling', slug: 'remodeling', photo: 'remodeling' },
  { name: 'Flooring', slug: 'flooring', photo: 'flooring' },
  { name: 'Home Builders', slug: 'home-builders', photo: 'builders' },
  { name: 'General Contractors', slug: 'general-contractors', photo: 'contractors' },
  { name: 'Windows & Siding', slug: 'windows-siding', photo: 'windows' },
];

export default function IndustriesStrip() {
  const [active, setActive] = useState(trades[0]);
  return (
    <section className="faaxa-section faaxa-shell trade-directory">
      <div>
        <p className="home-kicker">Built exclusively for</p>
        <p className="trades-title">10 trades. Zero generalists.</p>
        <img loading="lazy" decoding="async" src={photos[`../trades/${active.photo}.webp`]} alt="" width="1060" height="596" />
      </div>
      <nav aria-label="Contractor industries">
        {trades.map(trade => (
          <Link
            key={trade.slug}
            to={`/industries/${trade.slug}`}
            onPointerEnter={() => setActive(trade)}
            onFocus={() => setActive(trade)}
            className={trade === active ? 'featured-trade' : undefined}
          >
            <img src={photos[`../trades/thumbs/${trade.photo}.webp`]} loading="lazy" decoding="async" width="64" height="44" alt="" />
            {trade.name}
            <ArrowUpRight size={21} strokeWidth={2} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
