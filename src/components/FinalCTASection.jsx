import { useRef, useState, useEffect } from 'react';
import { ShoppingBag, MessageCircle } from 'lucide-react';
import './FinalCTASection.css';

function FinalCTASection() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [imgError, setImgError] = useState(false);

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
    <section ref={ref} className={`final-cta${on ? ' final-cta--on' : ''}`}>
      <div className="final-cta__grain" />
      <span className="final-cta__bg-text" aria-hidden="true">VESPASIANO</span>

      <div className="final-cta__inner">
        {/* Left: cup image */}
        <div className="final-cta__img-col">
          <div className="final-cta__img-wrap">
            {imgError ? (
              <div className="final-cta__img-placeholder">
                <span className="final-cta__img-placeholder-icon">☕</span>
                <span className="final-cta__img-placeholder-text">Sua xícara Vespasiano</span>
              </div>
            ) : (
              <img
                src="/images/xicara-vespasiano.png"
                alt="Xícara Vespasiano"
                className="final-cta__img"
                onError={() => setImgError(true)}
              />
            )}
          </div>
        </div>

        {/* Center: headline */}
        <div className="final-cta__copy">
          <span className="final-cta__eyebrow">Pronto para provar?</span>
          <h2 className="final-cta__title">
            CAFÉ VESPASIANO,<br />DO NOSSO LAR<br />PARA A SUA CASA.
          </h2>
          <span className="final-cta__script">Escolha o seu Vespasiano</span>
        </div>

        {/* Right: buttons */}
        <div className="final-cta__actions">
          <a
            href="https://www.cafevespasiano.com.br/"
            className="final-cta__btn final-cta__btn--primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ShoppingBag size={16} strokeWidth={1.5} />
            Comprar no E-Commerce
          </a>
          <a
            href="https://wa.me/"
            className="final-cta__btn final-cta__btn--secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} strokeWidth={1.5} />
            Falar pelo WhatsApp
          </a>
        </div>
      </div>

      {/* Footer strip */}
      <footer className="final-cta__footer">
        <span className="final-cta__footer-brand">VESPASIANO</span>
        <span className="final-cta__footer-copy">
          © {new Date().getFullYear()} Vespasiano Cafés Especiais · Sul de Minas · Brasil
        </span>
      </footer>
    </section>
  );
}

export default FinalCTASection;
