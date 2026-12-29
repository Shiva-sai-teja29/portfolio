import { useEffect, useRef, useState } from 'react';
import { projects, profile } from '../data/resumeData';
import { Section, Tags, Ext } from './ui';
const ExtIcon = () => <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 4h6v6M20 4l-9 9M19 14v6H4V5h6" /></svg>;
function DeepDive({ p, onClose }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="dd" className="w-[min(92vw,36rem)] rounded-2xl border border-line bg-card p-6 text-fg backdrop:bg-black/70">
      <h3 id="dd" className="text-2xl font-extrabold">{p.title} architecture</h3>
      <ol className="my-5 space-y-2" aria-label="Data flow">
        {p.flow.map((n, i) => <li key={n}>{i > 0 && <span aria-hidden className="block text-center text-cy">↓</span>}<div className="tag text-center !text-fg">{n}</div></li>)}
      </ol>
      <ul className="list-disc space-y-2 pl-5 text-muted">{p.deep.map((d) => <li key={d}>{d}</li>)}</ul>
      <button className="btn mt-6" onClick={() => ref.current.close()}>Close</button>
    </dialog>
  );
}
export default function Projects() {
  const [open, setOpen] = useState(null);
  return (
    <Section id="projects" title="Featured projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <article key={p.title} className={`card flex flex-col gap-4 ${i === 0 ? 'md:col-span-2' : ''}`}>
            <h3 className="text-xl font-extrabold">{p.title}</h3>
            <p className="text-muted">{p.context}</p>
            <Tags items={p.tags} />
            <ul className="list-disc space-y-1 pl-5 text-sm">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="mt-auto flex flex-wrap items-center gap-3">
              {p.live
                ? <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Live application: ${p.title} (opens in a new tab)`}>Live Application<ExtIcon /></a>
                : <span className="tag">Source only</span>}
              <Ext href={p.repo || profile.github}>GitHub repo</Ext>
              {p.details && <Ext href={p.details}>More details</Ext>}
              <button className="btn" onClick={() => setOpen(p)}>Deep dive</button>
            </div>
          </article>
        ))}
      </div>
      {open && <DeepDive p={open} onClose={() => setOpen(null)} />}
    </Section>
  );
}
