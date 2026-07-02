import { useRef, useEffect, useCallback } from 'react';
import './HeroSection.css';

/**
 * HeroSection — Cinematic Interactive Hero
 *
 * Mouse effects:
 *  · Custom cursor dot that follows instantly
 *  · Radial glow orb that lerps smoothly behind the cursor
 *  · Multi-layer parallax: title, script, rings, dots move at different depths
 *  · Metallic shimmer on "VESPASIANO" title — tracks mouse X
 *  · Magnetic CTA button — pulled toward cursor on hover
 */
function HeroSection() {
  const sectionRef   = useRef(null);
  const cursorDotRef = useRef(null);
  const glowRef      = useRef(null);
  const titleRef     = useRef(null);
  const scriptWrapRef = useRef(null);
  const ring1Ref     = useRef(null);
  const ring2Ref     = useRef(null);
  const ring3Ref     = useRef(null);
  const dotsRef      = useRef(null);
  const btnRef       = useRef(null);

  // Raw and lerped mouse position (normalized 0-1 within section)
  const mouse  = useRef({ x: 0.5, y: 0.5 });
  const lerped = useRef({ x: 0.5, y: 0.5 });
  const rafId  = useRef(null);

  // Whether cursor is inside the hero
  const inside = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    /* ── Update raw mouse on move ── */
    const onMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      mouse.current.x = (e.clientX - rect.left) / rect.width;
      mouse.current.y = (e.clientY - rect.top)  / rect.height;

      // Move cursor dot instantly (no lerp for the dot — direct feel)
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${e.clientX}px`;
        cursorDotRef.current.style.top  = `${e.clientY}px`;
      }
    };

    const onMouseEnter = () => {
      inside.current = true;
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = '1';
    };
    const onMouseLeave = () => {
      inside.current = false;
      // Hide dot immediately — prevents it from getting stuck on screen when scrolling
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = '0';
      // Drift back to center
      mouse.current.x = 0.5;
      mouse.current.y = 0.5;
    };

    /* ── rAF tick — smooth lerped updates ── */
    const tick = () => {
      const LERP = 0.072;
      lerped.current.x += (mouse.current.x - lerped.current.x) * LERP;
      lerped.current.y += (mouse.current.y - lerped.current.y) * LERP;

      const lx = lerped.current.x; // 0 → 1
      const ly = lerped.current.y;
      const dx = lx - 0.5;         // -0.5 → 0.5 (from center)
      const dy = ly - 0.5;

      /* Cursor glow radial gradient position */
      if (glowRef.current) {
        glowRef.current.style.setProperty('--gx', `${lx * 100}%`);
        glowRef.current.style.setProperty('--gy', `${ly * 100}%`);
      }

      /* Title — parallax + shimmer along X */
      if (titleRef.current) {
        titleRef.current.style.transform = `translate(${dx * 28}px, ${dy * 18}px)`;
        // Shimmer: light moves from left to right as mouse moves right
        titleRef.current.style.setProperty('--shimmer-x', `${20 + lx * 60}%`);
      }

      /* Script (moves opposite direction — different depth) */
      if (scriptWrapRef.current) {
        scriptWrapRef.current.style.transform = `translate(${-dx * 38}px, ${-dy * 24}px)`;
      }

      /* Rings — subtle, different speeds */
      if (ring1Ref.current) {
        ring1Ref.current.style.transform =
          `translate(calc(-50% + ${dx * 14}px), calc(-50% + ${dy * 10}px))`;
      }
      if (ring2Ref.current) {
        ring2Ref.current.style.transform =
          `translate(calc(-50% + ${-dx * 22}px), calc(-50% + ${-dy * 14}px))`;
      }
      if (ring3Ref.current) {
        ring3Ref.current.style.transform =
          `translate(calc(-50% + ${dx * 32}px), calc(-50% + ${dy * 20}px))`;
      }

      /* Dots — fastest layer */
      if (dotsRef.current) {
        dotsRef.current.style.transform = `translate(${dx * 55}px, ${dy * 38}px)`;
      }

      rafId.current = requestAnimationFrame(tick);
    };

    section.addEventListener('mousemove',  onMouseMove,  { passive: true });
    section.addEventListener('mouseenter', onMouseEnter);
    section.addEventListener('mouseleave', onMouseLeave);
    rafId.current = requestAnimationFrame(tick);

    return () => {
      section.removeEventListener('mousemove',  onMouseMove);
      section.removeEventListener('mouseenter', onMouseEnter);
      section.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  /* ── Magnetic button ── */
  const onBtnMouseMove = useCallback((e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    btn.style.transform = `translate(${(e.clientX - cx) * 0.38}px, ${(e.clientY - cy) * 0.38}px)`;
  }, []);

  const onBtnMouseLeave = useCallback(() => {
    if (btnRef.current) btnRef.current.style.transform = 'translate(0, 0)';
  }, []);

  const handleNavClick = (e) => {
    e.preventDefault();
    document.querySelector('#cafes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="home" className="hero-section">

      {/* Custom cursor dot */}
      <div ref={cursorDotRef} className="hero-cursor-dot" />

      {/* Lerped glow orb */}
      <div ref={glowRef} className="hero-cursor-glow" />

      {/* Background base */}
      <div className="hero-bg-base" />

      {/* Grain overlay */}
      <div className="hero-grain" />

      {/* Decorative rings */}
      <div ref={ring1Ref} className="hero-ring hero-ring--1" />
      <div ref={ring2Ref} className="hero-ring hero-ring--2" />
      <div ref={ring3Ref} className="hero-ring hero-ring--3" />

      {/* Horizontal editorial lines */}
      <div className="hero-line hero-line--left" />
      <div className="hero-line hero-line--right" />

      {/* Floating dots */}
      <div ref={dotsRef} className="hero-dots" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <span key={n} className={`hero-dot hero-dot--${n}`} />
        ))}
      </div>

      {/* Side vertical labels */}
      <span className="hero-side-label hero-side-label--left">Sul de Minas · Brasil</span>
      <span className="hero-side-label hero-side-label--right">Cafés Especiais</span>

      {/* Main content */}
      <div className="hero-content">
        <span className="hero-eyebrow">Cafés Especiais · Origem Vulcânica</span>

        <div className="hero-title-wrap">
          {/* Script — floating at different parallax depth */}
          <div ref={scriptWrapRef} className="hero-script-wrap" aria-hidden="true">
            <span className="hero-script">Special Coffee</span>
          </div>

          {/* Main shimmering title */}
          <h1 ref={titleRef} className="hero-title">VESPASIANO</h1>
        </div>

        <p className="hero-tagline">Origem vulcânica · Torra artesanal · Experiência única</p>

        {/* CTA */}
        <div className="hero-cta-wrap">
          <a
            ref={btnRef}
            href="#cafes"
            id="hero-cta"
            className="hero-cta-btn"
            onMouseMove={onBtnMouseMove}
            onMouseLeave={onBtnMouseLeave}
            onClick={handleNavClick}
          >
            Descobrir os Cafés
            <span className="hero-cta-arrow" aria-hidden="true">↓</span>
          </a>
          <span className="hero-cta-hint">Role para explorar</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-hint">
        <span className="hero-scroll-label">Role para descobrir</span>
        <div className="hero-scroll-line" />
      </div>

      {/* Torn-paper separator */}
      <div className="hero-torn">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="hero-torn-svg"
          aria-hidden="true"
        >
          <path
            d="M0,80 L0,32 C60,20 100,48 160,36 C220,24 260,8 320,18 C380,28 420,52 480,44
               C540,36 580,12 640,20 C700,28 740,54 800,46 C860,38 900,14 960,22
               C1020,30 1060,52 1120,42 C1180,32 1220,10 1280,22
               C1340,34 1380,58 1440,48 L1440,80 Z"
            fill="#F3EADC"
          />
        </svg>
      </div>
    </section>
  );
}

export default HeroSection;
