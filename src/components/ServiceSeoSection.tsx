
export interface ServiceSeoSectionProps {
  heading: string;
  intro: string[];
  subsections: { h3: string; paragraphs: string[] }[];
  cities: string[];
  relatedKeywords: string[];
}

export default function ServiceSeoSection({
  heading,
  intro,
  subsections,
  cities,
  relatedKeywords,
}: ServiceSeoSectionProps) {
  return (
    <section className="faaxa-section offer-guide">
      <div className="faaxa-shell">
        <h2>{heading}</h2>
        <div className="offer-copy">
          {intro.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        </div>

        {subsections.map(({ h3, paragraphs }) => (
          <div className="offer-chapter" key={h3}>
            <h3>{h3}</h3>
            <div className="offer-copy">
              {paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </div>
          </div>
        ))}

        <div className="offer-chapter">
          <h3>Service Areas</h3>
          <ul className="offer-areas">
            {cities.map(city => <li key={city}>{city}</li>)}
          </ul>
        </div>
        <div className="offer-chapter">
          <h3>Related Services</h3>
          <ul className="offer-related">
            {relatedKeywords.map(keyword => <li key={keyword}>{keyword}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
