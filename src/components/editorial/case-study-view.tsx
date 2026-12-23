import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { serviceLinks } from "@/content/registry";
import type { CaseStudy } from "@/types/content";

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="max-w-3xl space-y-3">
      <h2 className="text-h2">{title}</h2>
      {items.length === 1 ? <p className="leading-relaxed">{items[0]}</p> : (
        <ul className="list-disc space-y-2 pl-5">{items.map((item) => <li key={item}>{item}</li>)}</ul>
      )}
    </section>
  );
}

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const facts: [string, string | undefined][] = [
    ["Client", study.clientName], ["Industry", study.industry], ["Website", study.clientWebsite],
    ["Measurement period", study.measurementPeriod],
  ];
  return (
    <PageView page={{ ...study, relatedServices: [] }}>
      <dl className="grid max-w-3xl gap-4 sm:grid-cols-2">
        {facts.map(([label, value]) => value && (
          <div key={label} className="rounded-lg border border-border p-4">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="font-semibold break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <Block title="Business challenge" items={[study.challenge]} />
      <Block title="Starting situation" items={[study.startingPoint]} />
      <Block title="SEO strategy" items={study.strategy} />
      <Block title="Work performed" items={study.workPerformed} />
      <section className="max-w-3xl space-y-3">
        <h2 className="text-h2">Results and evidence</h2>
        <ul className="space-y-3">
          {study.results.map((result) => (
            <li key={result.label} className="rounded-lg border border-border p-4">
              <p className="font-semibold">{result.label}: {result.value}</p>
              <p className="text-sm text-muted-foreground">Evidence: {result.evidence}</p>
            </li>
          ))}
        </ul>
      </section>
      <Block title="Limitations" items={study.limitations} />
      <Block title="Lessons learned" items={study.lessons} />
      <section className="space-y-5">
        <h2 className="text-h2">Services involved</h2>
        <LinkGrid pages={serviceLinks(study.relatedServices)} />
      </section>
    </PageView>
  );
}
