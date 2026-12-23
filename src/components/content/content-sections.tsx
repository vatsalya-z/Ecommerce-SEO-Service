import type { ContentSection } from "@/types/content";

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="max-w-3xl space-y-12">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="space-y-4">
          <h2 className="text-h2">{section.heading}</h2>
          {section.paragraphs.map((text) => <p key={text} className="leading-relaxed">{text}</p>)}
          {section.bullets && (
            <ul className="list-disc space-y-2 pl-5 leading-relaxed">
              {section.bullets.map((text) => <li key={text}>{text}</li>)}
            </ul>
          )}
          {section.table && (
            <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label={section.heading}>
              <table className="w-full min-w-112 text-left text-sm">
                <thead className="bg-surface">
                  <tr>{section.table.head.map((cell) => <th key={cell} scope="col" className="p-3 font-semibold">{cell}</th>)}</tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-border">
                      {row.map((cell, i) => <td key={i} className="p-3 align-top">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
