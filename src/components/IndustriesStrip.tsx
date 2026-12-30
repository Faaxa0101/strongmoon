import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import roofing from '../trades/roofing.webp';
import hvac from '../trades/hvac.webp';
import plumbing from '../trades/plumbing.webp';
import electrician from '../trades/electrician.webp';
import landscaping from '../trades/landscaping.webp';
import remodeling from '../trades/remodeling.webp';
import flooring from '../trades/flooring.webp';
import builders from '../trades/builders.webp';
import contractors from '../trades/contractors.webp';
import windows from '../trades/windows.webp';

const trades = [
  { name: 'Roofing', slug: 'roofing', photo: roofing },
  { name: 'HVAC', slug: 'hvac', photo: hvac },
  { name: 'Plumbing', slug: 'plumbing', photo: plumbing },
  { name: 'Electrical', slug: 'electrical', photo: electrician },
  { name: 'Landscaping', slug: 'landscaping', photo: landscaping },
  { name: 'Remodeling', slug: 'remodeling', photo: remodeling },
  { name: 'Flooring', slug: 'flooring', photo: flooring },
  { name: 'Home Builders', slug: 'home-builders', photo: builders },
  { name: 'General Contractors', slug: 'general-contractors', photo: contractors },
  { name: 'Windows & Siding', slug: 'windows-siding', photo: windows },
];

export default function IndustriesStrip() {
  const [active, setActive] = useState(trades[0]);
  return (
    <section className="faaxa-section faaxa-shell trade-directory">
      <div>
        <p className="home-kicker">Built exclusively for</p>
        <p className="trades-title">10 trades. Zero generalists.</p>
        <img loading="lazy" decoding="async" src={active.photo} alt="" width="1060" height="596" />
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
            <img src={trade.photo} loading="lazy" decoding="async" width="64" height="44" alt="" />
            {trade.name}
            <ArrowUpRight size={21} strokeWidth={2} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
