import { skills, credentials, education } from '../data/resumeData';
import { Section, Tags } from './ui';
export default function Skills() {
  return (
    <Section id="skills" title="Skills and credentials">
      <div className="grid gap-4 md:grid-cols-3">
        {skills.map(([title, span, items]) => <div key={title} className={`card ${span}`}><h3 className="mb-3 font-semibold">{title}</h3><Tags items={items} /></div>)}
        <div className="card md:col-span-2"><h3 className="mb-3 font-semibold">Certifications and awards</h3><ul className="space-y-1 text-sm">{credentials.map((c) => <li key={c}>{c}</li>)}</ul></div>
        <div className="card"><h3 className="mb-3 font-semibold">Education</h3><p className="text-sm">{education}</p></div>
      </div>
    </Section>
  );
}
