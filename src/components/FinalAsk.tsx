import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FinalAsk() {
  return (
    <section className="faaxa-section invitation">
      <div className="faaxa-shell">
        <div>
          <Link to="/pilot" className="invite-pilot">
            <span className="pilot-status">Pilot full</span>
            All 3 spots claimed · waitlist open <ArrowUpRight size={17} />
          </Link>
          <h2>Stop chasing jobs.<br />Start choosing them.</h2>
          <p>Free audit of your market. Custom growth plan. Yours to keep, even if you never hire us.</p>
        </div>
        <div className="invitation-actions">
          <Link to="/contact#contact-form" className="home-button">
            Book my free strategy call <ArrowRight size={19} />
          </Link>
          <Link to="/pilot" className="invite-secondary">
            Join the pilot waitlist <ArrowRight size={17} />
          </Link>
          <p>No payment for the audit. Built for US contractors only.</p>
        </div>
      </div>
    </section>
  );
}
