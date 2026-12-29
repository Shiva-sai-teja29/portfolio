import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile, stack } from '../data/resumeData';
import { Ext } from './ui';
export default function Hero() {
  const [key, setKey] = useState('backend');
  return (
    <section id="about" className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-10 px-5 py-16 lg:grid-cols-2">
      <div>
        <p className="tag mb-5 inline-block !text-cy">{profile.availability}</p>
        <p className="mb-2 font-semibold">{profile.name}</p>
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">{profile.headline}</h1>
        <p className="mt-5 max-w-xl text-muted">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn primary" href="#projects">View Featured Work</a>
          <a className="btn" href="#contact">Get in Touch</a>
          <Ext href={profile.github}>GitHub</Ext><Ext href={profile.linkedin}>LinkedIn</Ext>
        </div>
      </div>
      <div className="card font-mono text-sm">
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Explore my stack">
          {Object.keys(stack).map((k) => <button key={k} aria-pressed={k === key} onClick={() => setKey(k)} className={`tag ${k === key ? '!border-accent !text-fg' : ''}`}>{k}</button>)}
        </div>
        <p className="text-muted">$ stack --layer {key}</p>
        <ul className="mt-3 min-h-[9rem] space-y-1" aria-live="polite">
          {stack[key].map((s, i) => <motion.li key={key + s} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}><span className="text-cy">✓</span> {s}</motion.li>)}
        </ul>
      </div>
    </section>
  );
}
