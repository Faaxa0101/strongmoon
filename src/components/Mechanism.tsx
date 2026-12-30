import { ArrowRight, ChartNoAxesCombined, ScanSearch, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  {
    n: '01', icon: ScanSearch,
    title: 'We audit your market',
    body: 'Free competitive teardown of your service area. We map who is winning, where you are losing leads, and the exact wins available in 90 days. You keep the audit even if you do not hire us.',
    tag: 'Week 1',
  },
  {
    n: '02', icon: Workflow,
    title: 'We build the system',
    body: 'Local SEO, AI search visibility, paid ads, conversion-engineered website, automated reviews, and lead reactivation. Installed and live in 14 days. You own every asset.',
    tag: 'Day 14',
  },
  {
    n: '03', icon: ChartNoAxesCombined,
    title: 'You get the leads',
    body: 'Phone rings. Calendar fills. Dashboard shows you exactly what every dollar produced. No black box. No agency speak. Just booked jobs and a number you can hire crew off of.',
    tag: 'Day 60+',
  },
];

export default function Mechanism() {
  return (
    <section className="faaxa-section process">
      <div className="faaxa-shell">
        <div className="process-heading">
          <p className="home-kicker">How it works</p>
          <h2>Three steps. Live in 14 days.<br /><span>No fluff in between.</span></h2>
        </div>
        <ol>
          {steps.map(({ n, title, body, tag, icon: Icon }) => (
            <li key={n}>
              <div className="step-marker">
                <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                <span>{n}</span>
                <span>{tag}</span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <div className="audit">
          <Link to="/contact#contact-form" className="home-button">
            Get my free market audit <ArrowRight size={19} />
          </Link>
          <p>Free. Yours to keep. No pitch deck.</p>
        </div>
      </div>
    </section>
  );
}
