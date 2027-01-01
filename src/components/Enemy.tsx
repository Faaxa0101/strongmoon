import installation from '../trades/windows.webp';

const pitfalls = [
  { tag: 'The generalist', body: 'They build sites for dentists, restaurants, and law firms. They do not understand seasonality, ticket size, or how a real contractor pipeline works.' },
  { tag: 'The middleman', body: 'You pay them. They pay an offshore team. The people who sold you are not the people doing the work. The result shows.' },
  { tag: 'The kickback', body: 'They take ten to fifteen percent of your ad budget on top of a fee. The more you spend, the more they make. So they will tell you to spend more, whether the leads are converting or not.' },
];

export default function Enemy() {
  return (
    <section className="faaxa-section faaxa-shell difference">
      <div>
        <p className="home-kicker">Why this is different</p>
        <h2>You hired an agency that promised leads.<br /><span>All they delivered was excuses.</span></h2>
        <dl>
          {pitfalls.map(({ tag, body }) => (
            <div key={tag}>
              <dt>{tag}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </div>
      <aside>
        <img src={installation} width="1060" height="596" loading="lazy" decoding="async" alt="A contractor fitting a window" />
        <div>
          <p>FAAXA is the opposite of all that.</p>
          <p>Built only for contractors. The people who sell are the people who deliver. Flat fee, never a percent of ad spend. Full asset ownership. 90-day results guarantee.</p>
        </div>
      </aside>
    </section>
  );
}
