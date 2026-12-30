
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
    <section className="bg-zinc-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-zinc-900 mb-8">{heading}</h2>

        <div className="space-y-4 mb-10">
          {intro.map((paragraph, i) => (
            <p key={i} className="text-zinc-600 text-base leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {subsections.map((section, i) => (
          <div key={i}>
            <h3 className="text-xl font-semibold text-zinc-900 mt-10 mb-4">{section.h3}</h3>
            <div className="space-y-4">
              {section.paragraphs.map((paragraph, j) => (
                <p key={j} className="text-zinc-600 text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}

        <div>
          <h3 className="text-xl font-semibold text-zinc-900 mt-10 mb-4">Service Areas</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {cities.map((city, i) => (
              <span
                key={i}
                className="text-xs bg-white border border-zinc-200 rounded-lg px-3 py-1.5 text-zinc-600"
              >
                {city}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-semibold text-zinc-900 mb-4">Related Services</h3>
          <div className="flex flex-wrap gap-2">
            {relatedKeywords.map((keyword, i) => (
              <span
                key={i}
                className="text-xs bg-zinc-200 rounded-full px-3 py-1 text-zinc-700"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
