import React from 'react';

export function Section({
  children,
  tone = 'white',
}: {
  children: React.ReactNode;
  tone?: 'white' | 'zinc';
}) {
  return (
    <section className={`faaxa-section offer-reading offer-reading--${tone}`}>
      <div className="faaxa-shell">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="offer-label">{children}</p>;
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2>{children}</h2>;
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3>{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p>{children}</p>;
}

/** Dash-prefixed list used for the "what this includes" blocks. */
export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3 text-zinc-600 leading-relaxed mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="text-primary-600 font-bold flex-shrink-0">&mdash;</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
