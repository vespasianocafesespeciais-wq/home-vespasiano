import { useRef, useState, useEffect } from 'react';
import './CoffeeIntroSection.css';

function CoffeeIntroSection() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setOn(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleCTAClick = (e) => {
    e.preventDefault();
    const target = document.querySelector('#cafes');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={ref} className={`coffee-intro${on ? ' coffee-intro--on' : ''}`}>
      {/* Background decorative number */}
      <span className="coffee-intro__bg-number" aria-hidden="true">03</span>

      <div className="coffee-intro__inner">
        {/* Left: big headline */}
        <div className="coffee-intro__left">
          <span className="coffee-intro__eyebrow">Coleção Vespasiano</span>
          <h2 className="coffee-intro__title">
            TRÊS ORIGENS.<br />EXPERIÊNCIAS<br />ÚNICAS.
          </h2>
        </div>

        {/* Right: support copy + CTA */}
        <div className="coffee-intro__right">
          <div className="coffee-intro__divider" />
          <p className="coffee-intro__body">
            Cada café da família Vespasiano carrega a personalidade do solo
            onde nasceu. São três perfis de torra, processamento e sabor
            — cada xícara uma descoberta diferente, cada sorvo uma história
            que começa no campo e termina em você.
          </p>
          <a
            href="#cafes"
            className="coffee-intro__scroll-cta"
            onClick={handleCTAClick}
          >
            Conhecer os cafés
            <span className="coffee-intro__scroll-cta-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default CoffeeIntroSection;
