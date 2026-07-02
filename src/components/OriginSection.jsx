import { useRef, useEffect, useState } from 'react';
import './OriginSection.css';

/* ── Ícones SVG inline ── */
function IconLeaf() {
  return (
    <svg className="seal-icon-svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22C6 22 2 16.6 2 11c0-5 4-9 10-9s10 4 10 9c-4 0-7 2-10 2" />
      <path d="M12 22V13" />
    </svg>
  );
}
function IconCup() {
  return (
    <svg className="seal-icon-svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <line x1="6" y1="2" x2="6" y2="4" />
      <line x1="10" y1="2" x2="10" y2="4" />
      <line x1="14" y1="2" x2="14" y2="4" />
    </svg>
  );
}
function IconFlame() {
  return (
    <svg className="seal-icon-svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

const SEALS = [
  { id: 'origem',    Icon: IconLeaf,  label: 'Origem Familiar'  },
  { id: 'tradicao', Icon: IconCup,   label: 'Tradição no Café' },
  { id: 'torra',    Icon: IconFlame, label: 'Torra Artesanal'  },
];

/* ── Placeholder elegante para quando a imagem não existe ── */
function Placeholder() {
  return (
    <div className="img-placeholder">
      <div className="img-placeholder__ring" />
      <div className="img-placeholder__inner">
        <span className="img-placeholder__icon">☕</span>
      </div>
      <p className="img-placeholder__name">Vespasiano</p>
      <p className="img-placeholder__sub">Cafés Especiais</p>
    </div>
  );
}

/* ── Componente principal ── */
function OriginSection() {
  const ref     = useRef(null);
  const [on,    setOn]    = useState(false); // controla animação de entrada
  const [noImg, setNoImg] = useState(false); // controla placeholder

  /* IntersectionObserver — dispara animação ao rolar */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setOn(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`origin-sec${on ? ' origin-sec--on' : ''}`}>
      {/* Ornamento circular de fundo */}
      <div className="origin-sec__orb" />

      <div className="origin-sec__grid">

        {/* ── Coluna esquerda: texto ── */}
        <div className="origin-sec__left">
          <span className="origin-sec__eyebrow">Nossa Origem</span>
          <h2 className="origin-sec__title">
            Uma história cultivada<br />de geração em geração
          </h2>
          <div className="origin-sec__rule">
            <span /><span /><span />
          </div>
          <div className="origin-sec__body">
            <p>
              Mais do que café, a Vespasiano carrega uma tradição familiar
              construída com tempo, cuidado e respeito pela terra.
            </p>
            <p>
              Cada grão nasce de uma relação próxima com a origem, passa por
              uma seleção criteriosa e chega à xícara com o propósito de
              entregar uma experiência especial.
            </p>
          </div>
          <p className="origin-sec__closing">Da nossa família para a sua.</p>
          <p className="origin-sec__sig">Família Vespasiano</p>

          {/* Selos */}
          <ul className="origin-sec__seals">
            {SEALS.map(({ id, Icon, label }) => (
              <li key={id} className="origin-sec__seal">
                <div className="origin-sec__seal-icon"><Icon /></div>
                <span className="origin-sec__seal-label">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Coluna direita: imagem ── */}
        <div className="origin-sec__right">
          <div className="origin-sec__card">
            <div className="origin-sec__card-bg" />
            {noImg ? (
              <Placeholder />
            ) : (
              <img
                src="/images/origem-vespasiano.png"
                alt="Família Vespasiano"
                className="origin-sec__img"
                onError={() => setNoImg(true)}
              />
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

export default OriginSection;
