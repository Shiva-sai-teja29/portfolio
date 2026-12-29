import { experience } from '../data/resumeData';
import { Section } from './ui';
export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="border-l border-line">
        {experience.map((e) => (
          <li key={e.company} className="relative pl-6 before:absolute before:-left-[6px] before:top-2 before:h-3 before:w-3 before:rounded-full before:bg-accent">
            <p className="font-mono text-sm text-cy">{e.dates}</p>
            <h3 className="text-xl font-extrabold">{e.role}</h3>
            <p className="text-muted">{e.company}, {e.location}. {e.domain}.</p>
            <dl className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {e.stats.map(([n, l]) => <div key={l} className="card !p-4"><dt className="text-sm text-muted">{l}</dt><dd className="font-mono text-2xl font-semibold">{n}</dd></div>)}
            </dl>
            <ul className="max-w-3xl list-disc space-y-2 pl-5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
