import { useState } from 'react';
import { profile } from '../data/resumeData';
import { Section, Ext } from './ui';
const KEY = import.meta.env.VITE_WEB3FORMS_KEY;
export default function Contact() {
  const [copied, setCopied] = useState('Copy email');
  const [copied1, setCopied1] = useState('Copy mobile');
  const [status, setStatus] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied('Copied'); }
    catch { setCopied('Select the address to copy'); }
  };
  const copy1 = async () => {
      try { await navigator.clipboard.writeText(profile.mobile); setCopied1('Copied'); }
      catch { setCopied('Select the address to copy'); }
    };
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!KEY) return setStatus('The form is not set up yet. Please email me instead.');
    setStatus('Sending…');
    try {
      const body = new FormData(form);
      body.append('access_key', KEY);
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body });
      if (!(await res.json()).success) throw new Error();
      form.reset(); setStatus('Message sent.');
    } catch { setStatus('Message not sent. Please try again or email me.'); }
  };
  return (
    <Section id="contact" title="Get in touch">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <p className="break-all font-mono">{profile.email}</p>
          <p className="break-all font-mono">{profile.mobile}</p>
          <div className="flex flex-wrap gap-3"><button className="btn primary" onClick={copy}>{copied}</button>
          <div className="flex flex-wrap gap-3"><button className="btn primary" onClick={copy1}>{copied1}</button></div>
          <Ext href={profile.linkedin}>LinkedIn</Ext></div>
          <p className="text-muted">{profile.location}</p>
        </div>
        <form onSubmit={send} className="card space-y-3">
          <label className="block">Name<input className="field" name="name" autoComplete="name" required /></label>
          <label className="block">Email<input className="field" name="email" type="email" autoComplete="email" required /></label>
          <label className="block">Message<textarea className="field" name="message" rows="4" required /></label>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" />
          <button className="btn primary">Send message</button>
          <p role="status" className="text-sm text-muted">{status}</p>
        </form>
      </div>
    </Section>
  );
}
