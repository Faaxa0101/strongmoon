import { Approach, Benefits, Questions, Results } from '../services/OfferingSections';
import type { IndustryData } from './IndustryTemplate';

export default function IndustrySections({ data, commercial = false }: {
  data: IndustryData; commercial?: boolean;
}) {
  return (
    <>
      <section className="faaxa-section offer-challenge">
        <div className="faaxa-shell offer-split">
          <header>
            <p className="offer-label">{commercial ? <><span>01</span>The Challenge</> : 'The challenge'}</p>
            <h2>{data.problemHeadline}</h2>
            <p>{data.problemBody}</p>
          </header>
          <Benefits items={data.outcomes} numbered={commercial} />
        </div>
      </section>
      <Approach items={data.services} industry>
        {commercial ? (
          <>
            <p className="offer-label"><span>02</span>Services</p>
            <h2>A full digital system built for commercial work.</h2>
            <p>Every service connects. No channel runs in isolation.</p>
          </>
        ) : (
          <>
            <p className="offer-label">Our services for {data.tradePlural}</p>
            <h2>A complete digital growth system built for your trade.</h2>
          </>
        )}
      </Approach>
      <Results items={data.results} industry>
        <p className="offer-label">{commercial ? <><span>03</span>Results</> : 'Real results'}</p>
        <h2>What FAAXA delivers for {data.tradePlural}.</h2>
      </Results>
      <section className="faaxa-section offer-quotes">
        <div className="faaxa-shell">
          <p className="offer-label">{commercial ? <><span>04</span>What clients say</> : <>{data.trade} owners speak</>}</p>
          {!commercial && <h2>Straight from the field.</h2>}
          <div>
            {data.testimonials.map(t => (
              <figure key={t.name}>
                {!commercial && <span aria-label="5 stars">★★★★★</span>}
                <blockquote>
                  {commercial ? <><span aria-hidden="true">"</span>{t.quote}</> : <>"{t.quote}"</>}
                </blockquote>
                <figcaption>
                  <strong>{t.name}</strong>{t.role}
                  {commercial && <span aria-label="5 stars">★★★★★</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Questions variant={commercial ? 'commercial' : 'industry'} items={data.faqs}>
        <p className="offer-label">{commercial ? <><span>05</span>FAQ</> : 'FAQ'}</p>
        <h2>Common questions from {data.tradePlural}.</h2>
      </Questions>
    </>
  );
}
