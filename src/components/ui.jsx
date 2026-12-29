import { motion } from 'framer-motion';
export const Section = ({ id, title, children }) => (
  <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
    <motion.h2 id={`${id}-h`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 text-3xl font-extrabold">{title}</motion.h2>
    {children}
  </section>
);
export const Tags = ({ items }) => <ul className="flex flex-wrap gap-2">{items.map((t) => <li key={t} className="tag">{t}</li>)}</ul>;
export const Ext = ({ href, className = 'btn', children }) => <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
