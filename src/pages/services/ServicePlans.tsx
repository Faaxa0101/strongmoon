import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import type { PricingTier } from '../../data/pricing';

interface ServicePlansProps {
  title: string;
  subtitle: string;
  tiers: PricingTier[];
  project?: boolean;
}

export default function ServicePlans({ title, subtitle, tiers, project = false }: ServicePlansProps) {
  return (
    <section>
      <div className="faaxa-shell">
        <header>
          <p className="offer-label">Pricing</p>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </header>
        <div className="offer-plans">
          {tiers.map((tier, i) => {
            const previous = tiers[i - 1];
            const cumulative = previous && (project || (previous.type !== 'one-time' && tier.type !== 'one-time'));
            return (
              <article key={tier.name} className={tier.badge ? 'offer-featured' : undefined}>
                <div>
                  {tier.badge && <span className="offer-badge">{tier.badge}</span>}
                  <h3>{tier.name}</h3>
                  <p>{tier.bestFor}</p>
                </div>
                <div>
                  <strong>{tier.priceLabel}</strong>
                  {project ? <p>All-in project price, no hidden fees</p> : tier.type === 'one-time'
                    ? <p>One campaign, no recurring charge</p>
                    : tier.setupFee && <p>+ ${tier.setupFee} one-time setup</p>}
                </div>
                <p>{cumulative ? <>Everything in {previous.name}, plus:</> : 'Package Details'}</p>
                <ul>
                  {tier.features.map(feature => (
                    <li key={feature}>
                      <Check size={16} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact#contact-form">
                  {project && tier.price === null ? 'Get a custom quote' : 'Get started'}
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
