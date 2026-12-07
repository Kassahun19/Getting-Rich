import { useEffect, useRef } from 'react';
import { AudienceSection } from './components/AudienceSection';
import { ChaptersAndPillarsSection } from './components/ChaptersAndPillarsSection';
import { ComparisonSection } from './components/ComparisonSection';
import { FaqAndFooterSection } from './components/FaqAndFooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OutcomesSection } from './components/OutcomesSection';
import { OverviewAndMindSection } from './components/OverviewAndMindSection';
import { PricingAndHowToSection } from './components/PricingAndHowToSection';
import { RoadmapSection } from './components/RoadmapSection';
import { TrackersSection } from './components/TrackersSection';
import { TrapsAndVehiclesSection } from './components/TrapsAndVehiclesSection';
import { WealthCalculatorSection } from './components/WealthCalculatorSection';

export default function App() {
  const progRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover)').matches;

    const tweenCounter = (el: HTMLElement, to: number, duration: number, suffix: string) => {
      if (reduced) {
        el.textContent = `${Math.round(to).toLocaleString('en-US')}${suffix}`;
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 4);
        el.textContent = `${Math.round(to * ease).toLocaleString('en-US')}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const revealSelectors =
      '.eyebrow,section h2,.sub,.card:not(.panel),.f,.who button,details,.fin,.bars,.cmp li,.ban,.fcta,.mini,.hs>div';
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(revealSelectors));
    const countEls = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          if (el.dataset.count) {
            const target = Number(el.dataset.count);
            const suf = el.dataset.suf ?? '';
            tweenCounter(el, target, 1600, suf);
          } else {
            el.classList.add('in');
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    );

    revealEls.forEach((el) => {
      const idx = el.parentElement
        ? Array.prototype.indexOf.call(el.parentElement.children, el)
        : 0;
      el.style.setProperty('--d', `${(idx % 6) * 0.08}s`);
      el.classList.add('rv');
      io.observe(el);
    });

    countEls.forEach((el) => {
      const suf = el.dataset.suf ?? '';
      if (!reduced) {
        el.textContent = `0${suf}`;
      }
      io.observe(el);
    });

    // Global scroll progress bar
    let scrollTicking = false;
    const updateProgress = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progRef.current) {
        progRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
      scrollTicking = false;
    };
    const onScroll = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateProgress);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();

    // Pointer-move spotlight and 3D tilt for cards
    const cleanups: Array<() => void> = [];
    if (fine && !reduced) {
      document.querySelectorAll<HTMLElement>('.card,.f,.mini').forEach((card) => {
        const onMove = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', `${px * 100}%`);
          card.style.setProperty('--my', `${py * 100}%`);
          if (card.classList.contains('tilt')) {
            card.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`);
            card.style.setProperty('--rx', `${((0.5 - py) * 9).toFixed(2)}deg`);
          }
        };
        const onLeave = () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        };
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        });
      });

      document.querySelectorAll<HTMLElement>('.cta').forEach((btn) => {
        const onMove = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          const tx = (e.clientX - r.left - r.width / 2) * 0.12;
          const ty = (e.clientY - r.top - r.height / 2) * 0.25;
          btn.style.translate = `${tx}px ${ty}px`;
        };
        const onLeave = () => {
          btn.style.translate = '';
        };
        btn.addEventListener('pointermove', onMove);
        btn.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          btn.removeEventListener('pointermove', onMove);
          btn.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div className="prog" id="prog" ref={progRef} aria-hidden="true" />
      <i className="orb o1" aria-hidden="true" />
      <i className="orb o2" aria-hidden="true" />
      <i className="orb o3" aria-hidden="true" />

      <Navbar />

      <main>
        <HeroSection />
        <OverviewAndMindSection />
        <ComparisonSection />
        <OutcomesSection />
        <ChaptersAndPillarsSection />
        <RoadmapSection />
        <TrapsAndVehiclesSection />
        <TrackersSection />
        <WealthCalculatorSection />
        <AudienceSection />
        <PricingAndHowToSection />
      </main>

      <FaqAndFooterSection />
    </>
  );
}
