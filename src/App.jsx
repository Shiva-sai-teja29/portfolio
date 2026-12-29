import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { profile } from './data/resumeData';
export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main><Hero /><Projects /><Experience /><Skills /><Contact /></main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} {profile.name}</footer>
    </div>
  );
}
