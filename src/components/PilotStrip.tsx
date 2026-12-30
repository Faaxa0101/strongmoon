import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function PilotStrip() {
  return (
    <section className="pilot-band">
      <Link to="/pilot" className="faaxa-shell">
        <span className="pilot-status">Pilot full</span>
        <span><strong>All 3 pilot spots claimed.</strong> Join the waitlist for the next round.</span>
        <span className="pilot-link">Waitlist <ArrowUpRight size={18} /></span>
      </Link>
    </section>
  );
}
