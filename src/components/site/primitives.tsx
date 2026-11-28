import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

/** Fade-and-rise on scroll. */
export const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number; y?: number }> = ({
  children,
  className = '',
  delay = 0,
  y = 24,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const Pill: React.FC<{ children: React.ReactNode; dark?: boolean; className?: string }> = ({ children, dark, className = '' }) => (
  <span className={`fa-pill ${dark ? 'fa-pill-dark' : ''} ${className}`}>{children}</span>
);

/**
 * Section header: red pill label + heading. `fade` is an optional second line
 * rendered with the reference's fading gradient.
 */
export const SectionHeader: React.FC<{
  pill: string;
  title: React.ReactNode;
  fade?: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}> = ({ pill, title, fade, lead, align = 'left', dark, className = '' }) => (
  <Reveal className={`${align === 'center' ? 'text-center mx-auto' : ''} ${className}`}>
    <Pill dark={dark}>{pill}</Pill>
    <h2 className={`fa-h2 mt-5 ${dark ? 'text-white' : 'text-dark'}`}>
      {title}
      {fade && (
        <>
          <br />
          <span className={dark ? 'fa-fade-dark' : 'fa-fade'}>{fade}</span>
        </>
      )}
    </h2>
    {lead && (
      <p className={`mt-5 text-[16px] leading-relaxed max-w-[560px] ${align === 'center' ? 'mx-auto' : ''} ${dark ? 'text-white/55' : 'fa-muted'}`}>
        {lead}
      </p>
    )}
  </Reveal>
);

/** Narrow, centred FAQ accordion in the reference style. */
export const FAQList: React.FC<{ items: { q: string; a: string }[]; className?: string }> = ({ items, className = '' }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={f.q} delay={i * 0.04}>
            <div className={`fa-card overflow-hidden transition-shadow ${isOpen ? '' : 'shadow-none'}`}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left cursor-pointer"
              >
                <span className="text-[15px] font-medium text-dark tracking-[-0.01em]">{f.q}</span>
                <span
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isOpen ? 'bg-accent text-white rotate-45' : 'bg-dark text-white'
                  }`}
                >
                  <Plus size={14} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="px-6 pb-6 -mt-1 text-[14px] leading-relaxed fa-muted max-w-[620px]">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
};

/** FAQ section wrapper used on most pages. */
export const FAQSection: React.FC<{ items: { q: string; a: string }[]; title?: React.ReactNode; pill?: string }> = ({
  items,
  title = (
    <>
      Frequently Asked
      <br />
      Questions
    </>
  ),
  pill = 'FAQ',
}) => (
  <section className="fa-section">
    <div className="fa-container max-w-[760px]">
      <SectionHeader pill={pill} title={title} align="center" className="mb-12" />
      <FAQList items={items} />
    </div>
  </section>
);
