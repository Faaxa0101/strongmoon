import React from 'react';

/**
 * Shared layout primitives for the long-form industry body content.
 *
 * These render inside IndustryTemplate after the FAQ block, so they use the
 * site's existing Tailwind tokens and never introduce new colours or spacing
 * scales. Kept deliberately small: a section wrapper, a heading pair, and a
 * paragraph, so trade pages stay consistent without duplicating markup.
 */

export function Section({
  children,
  tone = 'white',
}: {
  children: React.ReactNode;
  tone?: 'white' | 'zinc';
}) {
  return (
    <section
      className={`relative z-10 ${tone === 'zinc' ? 'bg-zinc-50' : 'bg-white'} py-12 sm:py-20 border-t border-zinc-100`}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">
      {children}
    </p>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight leading-[1.15] mb-5">
      {children}
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold text-zinc-950 mt-8 mb-3">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-zinc-600 leading-relaxed mb-4">{children}</p>;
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
