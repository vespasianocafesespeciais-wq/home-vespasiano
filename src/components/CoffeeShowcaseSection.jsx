import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CoffeeShowcaseSection.css';

gsap.registerPlugin(ScrollTrigger);

/* ── Product data ── */
const COFFEES = [
  {
    id: 'paraiso-2',
    theme: 'navy',
    eyebrow: 'Café Especial',
    name: 'Paraíso 2 Natural',
    notesLabel: 'Notas',
    notes: 'Baunilha, Mel e Caramelo',
    description:
      'Um café equilibrado e envolvente, com camadas de doçura e acidez cítrica que se destacam em perfeita harmonia. Corpo sedoso e final prolongado, com doçura marcante.',
    tags: ['Baunilha', 'Mel', 'Caramelo'],
    img: '/images/cafes/paraiso-2.png',
    link: 'https://www.cafevespasiano.com.br/cafe-torrado-em-graos/cafe-especial-vespasiano-em-graos-250-gramas-paraiso-2-amarelo',
    flavorData: [
      { label: 'Doçura', value: 0.90 },
      { label: 'Corpo', value: 0.85 },
      { label: 'Acidez', value: 0.60 },
      { label: 'Aroma', value: 0.82 },
      { label: 'Final', value: 0.88 },
    ],
    panelNumber: '01',
  },
  {
    id: 'icatu-vermelho-natural',
    theme: 'terra',
    eyebrow: 'Café Especial',
    name: 'Icatu Vermelho Natural',
    notesLabel: 'Notas',
    notes: 'Chocolate, Mel & Pão Doce',
    description:
      'Doçura intensa e corpo encorpado, marcado por notas de chocolate e frutas escuras, com nuances de grãos e pão doce. Final longo e aveludado.',
    tags: ['Chocolate', 'Trufado', 'Doce', 'Grãos/Cereais', 'Mel', 'Pão Doce'],
    img: '/images/cafes/icatu-vermelho-natural.png',
    link: 'https://www.cafevespasiano.com.br/cafe-torrado-em-graos/cafe-especial-vespasiano-torrado-em-graos-250g',
    flavorData: [
      { label: 'Doçura', value: 0.92 },
      { label: 'Corpo', value: 0.88 },
      { label: 'Acidez', value: 0.55 },
      { label: 'Aroma', value: 0.85 },
      { label: 'Final', value: 0.90 },
    ],
    panelNumber: '02',
  },
  {
    id: 'icatu-vermelho-cd',
    theme: 'cream',
    eyebrow: 'Café Especial',
    name: 'Icatu Vermelho Cereja Descascado',
    notesLabel: 'Notas',
    notes: 'Caramelo, Baunilha & Torrone',
    description:
      'Doçura elegante e textura cremosa, com notas de caramelo e baunilha que se equilibram com o toque delicado de torrone. Final suave e persistente.',
    tags: ['Doce', 'Torrone', 'Caramelo', 'Baunilha'],
    img: '/images/cafes/icatu-vermelho-cd.png',
    link: 'https://www.cafevespasiano.com.br/cafe-torrado-250g/cafe-especial-vespasiano-250-gramas-caramelo',
    flavorData: [
      { label: 'Doçura', value: 0.78 },
      { label: 'Corpo', value: 0.68 },
      { label: 'Acidez', value: 0.88 },
      { label: 'Aroma', value: 0.85 },
      { label: 'Final', value: 0.72 },
    ],
    panelNumber: '03',
  },
];

/* ── Radial flavor wheel SVG ── */
function FlavorWheel({ data, theme }) {
  const cx = 45;
  const cy = 45;
  const r  = 32;

  const points = data.map((d, i) => {
    const angle = (i / data.length) * Math.PI * 2 - Math.PI / 2;
    const dist  = d.value * r;
    return {
      x: cx + dist * Math.cos(angle),
      y: cy + dist * Math.sin(angle),
      label: d.label,
      lx: cx + (r + 10) * Math.cos(angle),
      ly: cy + (r + 10) * Math.sin(angle),
    };
  });

  const polyPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + 'Z';

  return (
    <svg viewBox="0 0 90 90" className="cs-wheel" aria-hidden="true">
      {/* Guide rings */}
      {[0.33, 0.66, 1].map((scale) => (
        <circle
          key={scale}
          cx={cx} cy={cy}
          r={r * scale}
          fill="none"
          className="cs-wheel-ring"
          strokeWidth="0.5"
        />
      ))}
      {/* Axes */}
      {points.map((p, i) => (
        <line
          key={i}
          x1={cx} y1={cy}
          x2={cx + r * Math.cos((i / data.length) * Math.PI * 2 - Math.PI / 2)}
          y2={cy + r * Math.sin((i / data.length) * Math.PI * 2 - Math.PI / 2)}
          className="cs-wheel-ring"
          strokeWidth="0.4"
        />
      ))}
      {/* Fill polygon */}
      <path d={polyPath} className="cs-wheel-fill" fill="currentColor" fillOpacity="0.15" strokeWidth="1.5" />
      {/* Dots */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2" className="cs-wheel-fill" fill="currentColor" strokeWidth="0" />
      ))}
      {/* Center */}
      <circle cx={cx} cy={cy} r="3" className="cs-wheel-center" strokeWidth="0.5" />
    </svg>
  );
}

/* ── Single panel ── */
function CoffeePanel({ coffee, index, activeIndex }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`cs-panel cs-panel--${coffee.theme}`} id={`cs-panel-${coffee.id}`}>
      <div className="cs-panel__grain" />

      {/* Big decorative number */}
      <span className="cs-panel-number" aria-hidden="true">{coffee.panelNumber}</span>

      {/* Scroll progress sidebar */}
      <div className="cs-scroll-progress">
        <span className="cs-scroll-progress-label">Scroll</span>
        <div className="cs-scroll-progress-track">
          <div className="cs-scroll-progress-fill" style={{ height: '30%' }} />
        </div>
      </div>

      {/* Image column */}
      <div className="cs-panel__img-col">
        <div className="cs-panel__deco-circle" />
        <div className="cs-panel__img-wrap" data-img>
          {imgError ? (
            <div className="cs-panel__img-placeholder">
              <span className="cs-panel__img-placeholder-emoji">☕</span>
              <span className="cs-panel__img-placeholder-name">{coffee.name}</span>
            </div>
          ) : (
            <img
              src={coffee.img}
              alt={`Embalagem ${coffee.name}`}
              className="cs-panel__img"
              onError={() => setImgError(true)}
            />
          )}
        </div>
      </div>

      {/* Text column */}
      <div className="cs-panel__text-col">
        <span className={`cs-eyebrow cs-text-light`}>{coffee.eyebrow}</span>

        <h2 className={`cs-product-name cs-text-main`}>{coffee.name}</h2>

        <div>
          <p className={`cs-notes-label cs-text-accent`}>{coffee.notesLabel}</p>
          <p className={`cs-notes-value cs-text-main`}>{coffee.notes}</p>
        </div>

        <div className="cs-divider" />

        <p className={`cs-body cs-text-body`}>{coffee.description}</p>

        <div className="cs-tags">
          {coffee.tags.map((tag) => (
            <span key={tag} className="cs-tag">{tag}</span>
          ))}
        </div>

        <div className="cs-bottom-row">
          <FlavorWheel data={coffee.flavorData} theme={coffee.theme} />
          <a
            href={coffee.link || '#'}
            className="cs-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Saiba Mais
          </a>
        </div>
      </div>

      {/* Dot indicator */}
      <div className="cs-indicator">
        {COFFEES.map((_, i) => (
          <div
            key={i}
            className={`cs-indicator-dot${i === index ? ' is-active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Main showcase ── */
function CoffeeShowcaseSection() {
  const wrapperRef = useRef(null);
  const stageRef   = useRef(null);
  const panelRefs  = useRef([]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage   = stageRef.current;
    const panels  = panelRefs.current;

    if (!wrapper || !stage || panels.length < 3) return;

    // Each panel starts hidden except the first
    // Also disable pointer-events on hidden panels so buttons aren't blocked
    gsap.set(panels[1], { opacity: 0, yPercent: 8, pointerEvents: 'none' });
    gsap.set(panels[2], { opacity: 0, yPercent: 8, pointerEvents: 'none' });

    const ctx = gsap.context(() => {
      // Total scroll distance — 1.4vh feels snappy but still intentional
      const totalScrollHeight = window.innerHeight * 1.4;

      // Set wrapper height to create the scroll space
      gsap.set(wrapper, { height: totalScrollHeight + window.innerHeight });

      // Master timeline scrubbed to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: `+=${totalScrollHeight}`,
          scrub: 0.6,          // was 1.2 — faster response to scroll
          pin: stage,
          pinSpacing: false,
          anticipatePin: 1,
        },
      });

      // Panel 0 → 1 transition
      tl.to(panels[0], {
        opacity: 0,
        yPercent: -6,
        pointerEvents: 'none',
        duration: 1,
        ease: 'power2.inOut',
      }, 0.5);

      tl.to(panels[1], {
        opacity: 1,
        yPercent: 0,
        pointerEvents: 'auto',
        duration: 1,
        ease: 'power2.inOut',
      }, 0.5);

      // Panel 1 → 2 transition
      tl.to(panels[1], {
        opacity: 0,
        yPercent: -6,
        pointerEvents: 'none',
        duration: 1,
        ease: 'power2.inOut',
      }, 1.5);

      tl.to(panels[2], {
        opacity: 1,
        yPercent: 0,
        pointerEvents: 'auto',
        duration: 1,
        ease: 'power2.inOut',
      }, 1.5);

    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <div id="cafes" ref={wrapperRef} className="cs-wrapper">
      <div ref={stageRef} className="cs-stage">
        {COFFEES.map((coffee, index) => (
          <div
            key={coffee.id}
            ref={(el) => (panelRefs.current[index] = el)}
            style={{ position: 'absolute', inset: 0 }}
          >
            <CoffeePanel coffee={coffee} index={index} activeIndex={index} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoffeeShowcaseSection;
