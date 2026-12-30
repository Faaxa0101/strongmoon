import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RiskReversal() {
  return (
    <section className="faaxa-section guarantee">
      <div className="faaxa-shell">
        <div>
          <p className="home-kicker">We eat the risk. You do not.</p>
          <h2>No measurable lead growth in 90 days?<br /><span>You owe us nothing.</span></h2>
          <p>You keep the website we built. You keep the content. You keep the GBP optimization. You keep every automation. Fully owned, fully transferable. We walk. You stay.</p>
          <ul>
            {['Live in 14 days', 'Flat fee, not % of ad spend', 'Full asset ownership', 'Built only for trades'].map(item => (
              <li key={item}><Check size={18} aria-hidden="true" /> {item}</li>
            ))}
          </ul>
          <Link to="/contact#contact-form" className="home-button">
            Start with the free audit <ArrowRight size={19} />
          </Link>
        </div>
        <div className="guarantee-seal" aria-hidden="true">
          <strong>90</strong>
          <span>days</span>
          <span>guarantee</span>
        </div>
      </div>
    </section>
  );
}
