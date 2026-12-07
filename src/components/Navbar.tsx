import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { CtaLink } from './CtaLink';

const NAV_LINKS = [
  { href: '#mind', label: 'አዕምሮ', icon: '🧠' },
  { href: '#gain', label: 'ጥቅሞች', icon: '✨' },
  { href: '#chapters', label: 'ምዕራፎች', icon: '📚' },
  { href: '#vehicles', label: '50 መንገዶች', icon: '💎' },
  { href: '#math', label: 'ሒሳብ', icon: '🧮' },
  { href: '#who', label: 'ለማን', icon: '👥' },
  { href: '#faq', label: 'ጥያቄዎች', icon: '❓' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [indicatorStyle, setIndicatorStyle] = useState<{ width: number; x: number }>({
    width: 0,
    x: 0,
  });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const moveIndicator = (id: string) => {
    const navEl = navRef.current;
    const linkEl = linkRefs.current[id];
    if (!navEl || !linkEl || window.innerWidth <= 900) return;
    setIndicatorStyle({
      width: linkEl.offsetWidth,
      x: linkEl.offsetLeft,
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            setActiveId(id);
            moveIndicator(id);
          }
        }
      },
      { rootMargin: '-38% 0px -55% 0px' },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    const onResize = () => {
      if (activeId) moveIndicator(activeId);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      io.disconnect();
    };
  }, [activeId]);

  return (
    <header className={scrolled ? 'sc' : ''}>
      <div className="w">
        <a className="logo" href="#top" aria-label={`${SITE_CONFIG.brandName} Home`}>
          <i aria-hidden="true" />
          {SITE_CONFIG.brandName}
        </a>

        <nav
          className={`nav${menuOpen ? ' open' : ''}`}
          ref={navRef}
          aria-label="ዋና ማውጫ"
          onMouseLeave={() => {
            if (activeId) moveIndicator(activeId);
            else setIndicatorStyle({ width: 0, x: 0 });
          }}
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              data-i={item.icon}
              style={{ '--n': idx } as React.CSSProperties}
              className={activeId === item.href ? 'act' : ''}
              ref={(el) => {
                linkRefs.current[item.href] = el;
              }}
              onMouseEnter={() => moveIndicator(item.href)}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <span
            className="nind"
            aria-hidden="true"
            style={{
              width: `${indicatorStyle.width}px`,
              transform: `translateX(${indicatorStyle.x}px)`,
            }}
          />
        </nav>

        <CtaLink className="pill">
          ይግዙ · {SITE_CONFIG.priceAmount} {SITE_CONFIG.currency}
        </CtaLink>

        <button
          className="bg"
          type="button"
          aria-label="ምናሌ"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};
