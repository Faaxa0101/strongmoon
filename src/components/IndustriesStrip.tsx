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
  { name: 'Roofing', slug: 'roofing', photo: 'roofing', alt: 'Aerial view of a gray shingle roof' },
  { name: 'HVAC', slug: 'hvac', photo: 'hvac', alt: 'Wall thermostat displaying 22°C' },
  { name: 'Plumbing', slug: 'plumbing', photo: 'plumbing', alt: 'Plumber fitting a water supply line at a sink' },
  { name: 'Electrical', slug: 'electrical', photo: 'electrician', alt: 'Electrician testing wiring in an open control panel' },
  { name: 'Landscaping', slug: 'landscaping', photo: 'landscaping', alt: 'Garden path between tall, trimmed hedges' },
  { name: 'Remodeling', slug: 'remodeling', photo: 'remodeling', alt: 'Bathroom with a freestanding tub and wood vanity' },
  { name: 'Flooring', slug: 'flooring', photo: 'flooring', alt: 'Worker applying a floor coating along a wall' },
  { name: 'Home Builders', slug: 'home-builders', photo: 'builders', alt: 'Two-story home with an attached garage and front lawn' },
  { name: 'General Contractors', slug: 'general-contractors', photo: 'contractors', alt: 'Industrial piping with blue valves' },
  { name: 'Windows & Siding', slug: 'windows-siding', photo: 'windows', alt: 'Installer using a drill on a white window frame' },
];

export default function IndustriesStrip() {
  const [active, setActive] = useState(trades[0]);
  return (
    <section className="faaxa-section faaxa-shell trade-directory">
      <div>
        <p className="home-kicker">Built exclusively for</p>
        <p className="trades-title">10 trades. Zero generalists.</p>
        <img loading="lazy" decoding="async" src={photos[`../trades/${active.photo}.webp`]} alt={active.alt} width="1060" height="596" />
      </div>
      <nav aria-label="Contractor industries">
        {trades.map(trade => (
          <Link
            key={trade.slug}
            to={`/industries/${trade.slug}`}
            aria-label={trade.name}
            onPointerEnter={() => setActive(trade)}
            onFocus={() => setActive(trade)}
            className={trade === active ? 'featured-trade' : undefined}
          >
            <img src={photos[`../trades/thumbs/${trade.photo}.webp`]} loading="lazy" decoding="async" width="64" height="44" alt={trade.alt} />
            {trade.name}
            <ArrowUpRight size={21} strokeWidth={2} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
