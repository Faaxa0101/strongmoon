import { useId, useState, type ReactNode } from 'react';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import '../../styles/offerings.css';

type Feature = { title: string; desc: string };
type Result = { client: string; headline: string; metrics: string[] };
type Question = { q: string; a: string };

export function Benefits({ items, numbered = false }: { items: Feature[]; numbered?: boolean }) {
  return (
    <ul className="offer-benefits">
      {items.map(({ title, desc }, i) => (
        <li key={title}>
          <span aria-hidden="true">{numbered ? String(i + 1).padStart(2, '0') : <Check size={16} strokeWidth={2} />}</span>
          <div><h3>{title}</h3><p>{desc}</p></div>
        </li>
      ))}
    </ul>
  );
}

export function Approach({ children, items, industry = false }: {
  children: ReactNode; items: Feature[]; industry?: boolean;
}) {
  return (
    <section className="faaxa-section offer-approach" id={industry ? 'services' : undefined}>
      <div className="faaxa-shell">
        <header>
          <div>{children}</div>
          {industry && <a className="offer-button" href="#contact">Talk to a specialist <ArrowRight size={19} /></a>}
        </header>
        <ol>
          {items.map(({ title, desc }, i) => (
            <li key={title}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Results({ children, items, industry = false }: {
  children: ReactNode; items: Result[]; industry?: boolean;
}) {
  const Headline = industry ? 'h3' : 'p';
  return (
    <section className="faaxa-section offer-results">
      <div className="faaxa-shell">
        {children}
        <div className="offer-cases">
          {items.map(({ client, headline, metrics }) => (
            <article key={client}>
              <p className="offer-client">{client}</p>
              <Headline className="offer-headline">{headline}</Headline>
              <ul>
                {metrics.map(m => <li key={m}><Check aria-hidden="true" size={18} />{m}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuestionRow({ question, index, numbered }: {
  question: Question; index: number; numbered: boolean;
}) {
  const [open, setOpen] = useState(index === 0);
  const id = useId();
  const Icon = open ? Minus : Plus;
  const button = (
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
      {numbered && <span>{String(index + 1).padStart(2, '0')}</span>}
      {question.q}
      {numbered
        ? <span className="offer-toggle" aria-hidden="true">{open ? '−' : '+'}</span>
        : <Icon size={20} aria-hidden="true" />}
    </button>
  );
  return (
    <div>
      {numbered ? button : <h3>{button}</h3>}
      <p id={id} hidden={!open}>{question.a}</p>
    </div>
  );
}

export function Questions({ children, items, variant = 'service' }: {
  children: ReactNode; items: Question[]; variant?: 'service' | 'industry' | 'commercial';
}) {
  return (
    <section className="faaxa-section offer-questions">
      <div className="faaxa-shell offer-split">
        <header>{children}</header>
        <div className="offer-answers">
          {items.map((question, i) => variant === 'industry'
            ? <div key={question.q}><h3>{question.q}</h3><p>{question.a}</p></div>
            : <QuestionRow key={question.q} question={question} index={i} numbered={variant === 'commercial'} />
          )}
        </div>
      </div>
    </section>
  );
}
