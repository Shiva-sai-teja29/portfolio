import { useState } from 'react';
import { profile } from '../data/resumeData';
export default function Navbar() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    document.documentElement.classList.toggle('dark', !dark);
    try { localStorage.theme = dark ? 'light' : 'dark'; } catch {}
    setDark(!dark);
  };
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/70 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3">
        <a href="#top" className="mr-auto font-mono font-semibold" aria-label={profile.name}>{profile.mono}</a>
        <ul className="order-last flex w-full justify-between text-sm text-muted md:order-none md:w-auto md:gap-6">
          {['About','Experience','Projects','Skills','Contact'].map((l) => <li key={l}><a className="hover:text-fg" href={`#${l.toLowerCase()}`}>{l}</a></li>)}
        </ul>
        <button className="btn" onClick={toggle}>{dark ? 'Light' : 'Dark'} mode</button>
        <a className="btn primary" href="./resume.pdf" download="Shiva_Paripelli_Resume.pdf">Download Resume</a>
      </nav>
    </header>
  );
}
