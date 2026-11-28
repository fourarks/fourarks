import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/site/PageHero';
import ContactBlock from '../components/site/ContactBlock';
import { Reveal, Pill } from '../components/site/primitives';
import { posts, getPost } from '../data/blog';
import { SITE } from '../data/site';
import NotFound from './NotFound';

const fmt = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

/** /blog */
export const BlogIndex: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO title="Blog – Guides for Growing Indian Businesses" description="Practical guides from 4ARKS on enquiries, follow-ups, automation, SEO and AI search for coaching institutes, real estate, rentals and more." />
    <PageHero pill="Blog" title="Guides for" fade="Growing Businesses." lead="Practical, jargon-free guides on enquiries, follow-ups, automation and getting found online." />
    <section className="fa-section !pt-14">
      <div className="fa-container grid md:grid-cols-2 gap-4">
        {[...posts].sort((a, b) => b.date.localeCompare(a.date)).map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.06}>
            <Link to={`/blog/${p.slug}`} className="fa-card p-7 md:p-8 h-full flex flex-col group">
              <div className="flex items-center gap-2 text-[12px] text-dark/50">
                <span className="fa-chip !h-7">{p.tag}</span>
                <span>{fmt(p.date)} · {p.readMinutes} min read</span>
              </div>
              <h2 className="mt-5 font-display text-[24px] leading-tight tracking-[-0.03em] text-dark group-hover:text-accent transition-colors">{p.title}</h2>
              <p className="mt-3 text-[14px] fa-muted leading-relaxed">{p.description}</p>
              <span className="mt-auto pt-6 text-[13px] text-dark/60 group-hover:text-accent flex items-center gap-1.5">Read the guide <ArrowUpRight size={13} /></span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
    <ContactBlock />
  </div>
);

/** /blog/:slug */
export const BlogPost: React.FC = () => {
  const { slug = '' } = useParams();
  const p = getPost(slug);
  if (!p) return <NotFound />;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    author: { '@type': 'Organization', name: SITE.name },
    publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo-dark.png` } },
    mainEntityOfPage: `${SITE.url}/blog/${p.slug}`,
  };
  return (
    <div className="overflow-x-hidden">
      <SEO title={p.title} description={p.description} ogType="article" jsonLd={[schema]} />
      <section className="fa-frame fa-glow-hero fa-grain">
        <div className="relative z-[2] fa-container max-w-[860px] px-5 md:px-8 pt-36 md:pt-44 pb-14">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-[13px] text-dark/55 hover:text-accent"><ArrowLeft size={13} /> All guides</Link>
          <div className="mt-6"><Pill className="bg-white/70">{p.tag}</Pill></div>
          <h1 className="fa-h1 text-dark mt-5 !text-[clamp(34px,5vw,58px)]">{p.title}</h1>
          <p className="mt-4 text-[13px] text-dark/50">{fmt(p.date)} · {p.readMinutes} min read · 4ARKS team</p>
        </div>
      </section>
      <article className="fa-section !pt-14">
        <div className="fa-container max-w-[720px]">
          {p.blocks.map((b, i) => {
            if ('h2' in b) return <h2 key={i} className="mt-12 font-display text-[26px] tracking-[-0.03em] text-dark">{b.h2}</h2>;
            if ('p' in b) return <p key={i} className="mt-4 text-[17px] leading-[1.75] text-dark/75">{b.p}</p>;
            if ('list' in b)
              return (
                <ul key={i} className="mt-5 space-y-2.5">
                  {b.list.map((li) => <li key={li} className="flex gap-3 text-[16px] leading-relaxed text-dark/75"><span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />{li}</li>)}
                </ul>
              );
            return (
              <div key={i} className="mt-12 fa-card-dark p-7 md:p-8">
                <p className="font-display text-[20px] leading-snug tracking-[-0.02em]">{b.cta.text}</p>
                <Link to={b.cta.to} className="mt-5 fa-btn fa-btn-accent fa-btn-sm">{b.cta.label} <ArrowRight size={13} /></Link>
              </div>
            );
          })}
        </div>
      </article>
    </div>
  );
};

export default BlogIndex;
