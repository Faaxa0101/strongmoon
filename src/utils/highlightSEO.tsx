import React from 'react';

/** Renders a string with every occurrence of "SEO" wrapped in a deep-blue span. */
export function hl(text: string): React.ReactNode {
  const parts = text.split('SEO');
  if (parts.length === 1) return text;
  return (
    <>
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          {part}
          {i < parts.length - 1 && <span className="text-blue-700">SEO</span>}
        </React.Fragment>
      ))}
    </>
  );
}
