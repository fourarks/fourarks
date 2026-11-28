import React from 'react';
import { motion } from 'framer-motion';
import { Pill } from './primitives';
import { heroInitial } from '../../lib/hydration';

/**
 * Hero used on inner pages: same rounded frame and red glow as the home hero,
 * shorter, with a pill, headline, optional fading second line and actions.
 */
const PageHero: React.FC<{
  pill: string;
  title: React.ReactNode;
  fade?: React.ReactNode;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  align?: 'center' | 'left';
}> = ({ pill, title, fade, lead, actions, children, align = 'center' }) => (
  <section className="fa-frame fa-glow-hero fa-grain">
    <div
      className={`relative z-[2] fa-container px-5 md:px-8 pt-36 md:pt-44 pb-16 md:pb-24 ${
        align === 'center' ? 'text-center' : ''
      }`}
    >
      <motion.div initial={heroInitial({ opacity: 0, y: 12 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Pill className="bg-white/70 backdrop-blur">{pill}</Pill>
      </motion.div>
      <motion.h1
        initial={heroInitial({ opacity: 0, y: 24 })}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className={`fa-h1 text-dark mt-6 !text-[clamp(40px,6vw,76px)] ${align === 'center' ? 'mx-auto' : ''} max-w-[980px]`}
      >
        {title}
        {fade && (
          <>
            <br />
            <span className="fa-fade">{fade}</span>
          </>
        )}
      </motion.h1>
      {lead && (
        <motion.p
          initial={heroInitial({ opacity: 0, y: 16 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18 }}
          className={`mt-6 text-[16px] md:text-[17px] leading-relaxed text-dark/60 max-w-[620px] ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {lead}
        </motion.p>
      )}
      {actions && (
        <motion.div
          initial={heroInitial({ opacity: 0, y: 16 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.26 }}
          className={`mt-9 flex flex-wrap gap-3 ${align === 'center' ? 'justify-center' : ''}`}
        >
          {actions}
        </motion.div>
      )}
      {children}
    </div>
  </section>
);

export default PageHero;
