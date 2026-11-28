import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react';
import { products } from '../../data/products';
import { industries } from '../../data/industries';
import { caseStudies } from '../../data/work';
import { customSolutions } from '../../data/solutions';
import { whatsappLink } from '../../data/site';

type DropItem = { name: string; route: string; line: string; badge?: string };
type NavItem = { name: string; path: string; items?: DropItem[]; footer?: { label: string; route: string } };

/**
 * Header per the website plan: Apps ▾ · Custom ▾ · Growth · Industries ▾ · Pricing · Work · About · Book a free demo.
 * Growth, Industries and Work are added as their pages ship (Phase 2/3), so the menu never links to a missing page.
 */
const navItems: NavItem[] = [
  {
    name: 'Apps',
    path: '/apps',
    items: products.filter((p) => p.route).map((p) => ({ name: p.name, route: p.route!, line: `${p.category} · ${p.benefit}`, badge: p.status !== 'Live' ? p.status : undefined })),
    footer: { label: 'All apps', route: '/apps' },
  },
  {
    name: 'Custom',
    path: '/custom',
    items: customSolutions.map((s) => ({ name: s.name, route: s.route, line: s.card })),
    footer: { label: 'How custom software works', route: '/custom' },
  },
  { name: 'Growth', path: '/growth' },
  {
    name: 'Industries',
    path: '/industries',
    items: industries.map((i) => ({ name: i.name, route: i.route, line: i.sub.split(' — ')[0] })),
    footer: { label: 'All industries', route: '/industries' },
  },
  { name: 'Pricing', path: '/pricing' },
  // Work joins the menu once the first approved case study is added (src/data/work.ts).
  ...(caseStudies.length ? [{ name: 'Work', path: '/work' }] : []),
  { name: 'About', path: '/about' },
  { name: 'Careers', path: '/careers' },
];

const Navbar1 = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDropdown(null);
  }, [pathname]);

  const enter = (name: string) => {
    if (timer.current) clearTimeout(timer.current);
    setDropdown(name);
  };
  const leave = () => {
    timer.current = setTimeout(() => setDropdown(null), 140);
  };
  const isActive = (path: string) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-5 md:pt-7 pointer-events-none">
      <div
        className={`pointer-events-auto relative w-full max-w-full lg:w-auto flex items-center justify-between gap-4 lg:gap-5 xl:gap-7 rounded-full pl-5 pr-2 py-2 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl border border-dark/[0.06] shadow-[0_12px_32px_-12px_rgba(14,14,14,0.18)]'
            : 'bg-white/60 backdrop-blur-md border border-white/70'
        }`}
      >
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="4ARKS home">
          <img src="/logo-dark.png" alt="4ARKS logo" width={95} height={24} className="h-6 w-auto" />
          <span className="hidden xl:block border-l border-dark/10 pl-3 text-[10px] leading-[1.25] tracking-[0.08em] uppercase text-dark/50">
            Creative. Technology.
            <br />
            Growth.
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 whitespace-nowrap" aria-label="Main">
          {navItems.map((item) =>
            item.items ? (
              <div key={item.name} className="relative" onMouseEnter={() => enter(item.name)} onMouseLeave={leave}>
                <NavLink
                  to={item.path}
                  aria-haspopup="true"
                  aria-expanded={dropdown === item.name}
                  onFocus={() => enter(item.name)}
                  className={`flex items-center gap-1 px-3 py-2 text-[13px] rounded-full transition-colors ${isActive(item.path) ? 'text-accent' : 'text-dark/70 hover:text-dark'}`}
                >
                  {item.name}
                  <ChevronDown size={12} className={`transition-transform ${dropdown === item.name ? 'rotate-180' : ''}`} />
                </NavLink>
                <AnimatePresence>
                  {dropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[440px]"
                    >
                      <div className="fa-card p-2">
                        {item.items.map((d) => (
                          <Link key={d.route} to={d.route} className="flex items-start gap-3 rounded-2xl p-3 hover:bg-[#F4F4F2] transition-colors">
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-2 text-[13px] font-medium text-dark">
                                {d.name}
                                {d.badge && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/10 text-accent font-normal">{d.badge}</span>}
                              </span>
                              <span className="block text-[12px] text-dark/50 leading-snug mt-0.5">{d.line}</span>
                            </span>
                          </Link>
                        ))}
                        {item.footer && (
                          <Link to={item.footer.route} className="flex items-center justify-between rounded-2xl px-3 py-2.5 mt-1 bg-[#F4F4F2] text-[12px] text-dark/70 hover:text-accent">
                            {item.footer.label} <ArrowUpRight size={13} />
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={item.name}
                to={item.path}
                className={`px-3 py-2 text-[13px] rounded-full transition-colors ${isActive(item.path) ? 'text-accent' : 'text-dark/70 hover:text-dark'}`}
              >
                {item.name}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* visibility on a wrapper: .fa-btn sets display itself and would override `hidden` */}
          <span className="hidden sm:inline-flex">
            <Link to="/demo" className="fa-btn fa-btn-dark fa-btn-sm">Book a free demo</Link>
          </span>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with 4ARKS on WhatsApp"
            className="lg:hidden w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center"
          >
            <MessageCircle size={16} />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-9 h-9 rounded-full bg-dark text-white flex items-center justify-center cursor-pointer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden absolute left-0 right-0 top-full mt-3 fa-card p-3 max-h-[75vh] overflow-y-auto"
            >
              {navItems.map((item) => (
                <div key={item.name}>
                  <Link to={item.path} className={`block rounded-2xl px-4 py-3 text-[15px] ${isActive(item.path) ? 'text-accent bg-accent/5' : 'text-dark'}`}>
                    {item.name}
                  </Link>
                  {item.items && (
                    <div className="pl-4 pb-1">
                      {item.items.map((d) => (
                        <Link key={d.route} to={d.route} className="block rounded-xl px-4 py-2 text-[13px] text-dark/60">
                          {d.name}
                          {d.badge && <span className="ml-2 text-[10px] text-accent">{d.badge}</span>}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/demo" className="fa-btn fa-btn-dark w-full mt-3">Book a free demo</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar1;
