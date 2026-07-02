import { useRef, useState, useCallback } from 'react';
import './HeroReveal.css';

/**
 * HeroReveal — Efeito de revelação premium
 *
 * Estrutura:
 *  · capa-1 = fundo base fixo (sempre visível)
 *  · capa-2 = revelada suavemente na área do cursor
 *  · rastros = mini revelações da capa-2 que somem em ~650ms
 *  · overlay = brand copy (VESPASIANO + "Special Coffee" + scroll hint)
 *  · torn-paper = separador rasgado na base
 */

const MAX_TRAIL   = 10;   // máximo de rastros simultâneos
const TRAIL_TTL   = 650;  // ms até cada rastro sumir
const THROTTLE_MS = 40;   // ~25 posições/s para o rastro

let _trailId = 0; // contador global de IDs de rastro

function HeroReveal() {
  const sectionRef   = useRef(null);
  const revealRef    = useRef(null);  // camada principal (atualizada sem re-render)
  const lastThrottle = useRef(0);

  // isActive controla a opacidade da camada principal via CSS
  const [isActive, setIsActive] = useState(false);

  // array de rastros: [{ id, x, y }]
  const [trail, setTrail] = useState([]);

  // ─────────────────────────────────────────────────────────────
  // Atualiza posição da camada principal direto no DOM
  // (sem setState → sem re-render a cada mousemove)
  // ─────────────────────────────────────────────────────────────
  const setRevealPos = useCallback((x, y) => {
    const el = revealRef.current;
    if (!el) return;
    el.style.setProperty('--x', `${x}px`);
    el.style.setProperty('--y', `${y}px`);
  }, []);

  // Converte coordenadas do evento para relativas à <section>
  const getPos = useCallback((e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    return {
      x: (e.clientX ?? e.touches?.[0]?.clientX ?? 0) - rect.left,
      y: (e.clientY ?? e.touches?.[0]?.clientY ?? 0) - rect.top,
    };
  }, []);

  // ─────────────────────────────────────────────────────────────
  // Adiciona um ponto de rastro e agenda sua remoção
  // ─────────────────────────────────────────────────────────────
  const addTrail = useCallback((x, y) => {
    const id = _trailId++;
    setTrail(prev => [...prev, { id, x, y }].slice(-MAX_TRAIL));
    setTimeout(() => {
      setTrail(prev => prev.filter(p => p.id !== id));
    }, TRAIL_TTL);
  }, []);

  // ─────────────────────────────────────────────────────────────
  // Handlers de pointer (unificam mouse + touch + stylus)
  // ─────────────────────────────────────────────────────────────

  const handlePointerEnter = useCallback((e) => {
    const { x, y } = getPos(e);
    setRevealPos(x, y);
    setIsActive(true);
  }, [getPos, setRevealPos]);

  const handlePointerMove = useCallback((e) => {
    const { x, y } = getPos(e);

    // Atualiza posição principal (sempre, sem throttle → fluidez máxima)
    setRevealPos(x, y);

    // Adiciona rastro com throttle para não criar divs demais
    const now = Date.now();
    if (now - lastThrottle.current >= THROTTLE_MS) {
      lastThrottle.current = now;
      addTrail(x, y);
    }
  }, [getPos, setRevealPos, addTrail]);

  const handlePointerLeave = useCallback(() => {
    setIsActive(false);
    // Os rastros existentes continuam sumindo sozinhos pelo TRAIL_TTL
  }, []);

  return (
    <section
      className="hero-reveal"
      ref={sectionRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerEnter}
      onPointerCancel={handlePointerLeave}
      style={{ touchAction: 'none' }}
    >
      {/* ── Fundo base: capa-1 sempre visível ── */}
      <div className="hero-bg" />

      {/* ── Rastros: revelações antigas da capa-2 que somem ── */}
      {trail.map(({ id, x, y }) => (
        <div
          key={id}
          className="hero-trail"
          style={{ '--x': `${x}px`, '--y': `${y}px` }}
        />
      ))}

      {/* ── Camada principal: capa-2 revelada no cursor ── */}
      <div
        ref={revealRef}
        className={`hero-reveal-layer${isActive ? ' is-active' : ''}`}
      />

      {/* ── Overlay: grain + scroll hint only ── */}
      <div className="hero-overlay">
        {/* Noise grain */}
        <div className="grain-overlay" />

        {/* Scroll indicator */}
        <div className="hero-scroll-hint">
          <span className="hero-scroll-label">Role para descobrir</span>
          <div className="hero-scroll-line" />
        </div>
      </div>

      {/* ── Torn-paper bottom separator ── */}
      <div className="hero-torn">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="hero-torn-svg"
        >
          <path
            d="M0,80 L0,32 C60,20 100,48 160,36 C220,24 260,8 320,18 C380,28 420,52 480,44 C540,36 580,12 640,20 C700,28 740,54 800,46 C860,38 900,14 960,22 C1020,30 1060,52 1120,42 C1180,32 1220,10 1280,22 C1340,34 1380,58 1440,48 L1440,80 Z"
            fill="#F3EADC"
          />
        </svg>
      </div>
    </section>
  );
}

export default HeroReveal;
