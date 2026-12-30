import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);
  const reviews = [
    {
      quote: "We went from scrambling for jobs in January to turning work away by March. The system FAAXA built didn't just get us leads. It got us the right kind of leads. Our average ticket is up 40% because we're not chasing small jobs anymore.",
      name: 'Derek Salinas',
      role: 'Owner, Salinas Roofing Co.',
      location: 'San Antonio, TX',
    },
    {
      quote: "I've worked with three agencies before FAAXA. The difference is that these guys actually understand how a contractor business works. They know our seasonality, our margins, what a real job looks like. That context changes everything.",
      name: 'Marcus Webb',
      role: 'Operations Director, Webb HVAC',
      location: 'Columbus, OH',
    },
    {
      quote: "The dashboard alone is worth it. I can log in at 7am and know exactly where my money went, what it produced, and what we're doing next. No more guessing. No more 'trust us' from the agency side.",
      name: 'Kristen Okafor',
      role: 'Co-owner, Okafor Plumbing & Drains',
      location: 'Atlanta, GA',
    },
    {
      quote: "Six months in, we're showing up in AI search recommendations, we're ranking for 40+ map pack keywords, and our review count went from 11 to 180. The compounding effect of all six channels working together is real.",
      name: 'Tom Reznick',
      role: 'Founder, Reznick Landscaping',
      location: 'Denver, CO',
    },
  ];

  function advance(direction: number) {
    const row = track.current!;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    row.scrollBy({ left: direction * step });
  }

  return (
    <section aria-label="Client testimonials" className="faaxa-section home-reviews">
      <div className="faaxa-shell">
        <div className="review-score">
          <div aria-hidden="true">
            {[0, 1, 2, 3, 4].map(i => <Star key={i} size={19} fill="currentColor" />)}
          </div>
          <span>4.9 average rating from verified clients</span>
        </div>
        <h2>Contractors who stopped guessing and started growing.</h2>
        <div
          className="quotes"
          tabIndex={0}
          role="group"
          aria-label="Client reviews"
          ref={track}
          onScroll={({ currentTarget: row }) => {
            setStart(row.scrollLeft <= 1);
            setEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 1);
          }}
        >
          {reviews.map(review => (
            <figure key={review.name}>
              <blockquote>"{review.quote}"</blockquote>
              <figcaption>
                <span aria-hidden="true">{review.name.split(' ').map(n => n[0]).join('')}</span>
                <div>
                  <strong>{review.name}</strong>
                  <p>{review.role} · {review.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="review-controls">
          <button type="button" onClick={() => advance(-1)} disabled={start} aria-label="Previous review">
            <ArrowLeft size={22} />
          </button>
          <button type="button" onClick={() => advance(1)} disabled={end} aria-label="Next review">
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
