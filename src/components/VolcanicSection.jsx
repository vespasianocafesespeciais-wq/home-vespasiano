import { useRef, useState, useEffect } from 'react';
import { Mountain, Wind, Leaf } from 'lucide-react';
import './VolcanicSection.css';

const FEATURES = [
  {
    Icon: Mountain,
    title: 'Altitude',
    value: '900–1.200 m acima do nível do mar',
  },
  {
    Icon: Leaf,
    title: 'Solo Vulcânico',
    value: 'Minerais únicos, sabor inimitável',
  },
  {
    Icon: Wind,
    title: 'Variedades Selecionadas',
    value: 'Icatu, Paraíso e cultivares exclusivas',
  },
];

function VolcanicSection() {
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
    <section id="vulcanica" ref={ref} className={`volcanic${on ? ' volcanic--on' : ''}`}>
      <div className="volcanic__grain" />

      <div className="volcanic__inner">
        {/* Image column */}
        <div className="volcanic__img-wrap">
          {imgError ? (
            <div className="volcanic__img-placeholder">
              <span className="volcanic__img-placeholder-icon">🌋</span>
              <span className="volcanic__img-placeholder-text">Sul de Minas · Região Vulcânica</span>
            </div>
          ) : (
            <img
              src="/images/regiao-vulcanica.jpg"
              alt="Região vulcânica de Sul de Minas"
              className="volcanic__img"
              onError={() => setImgError(true)}
            />
          )}
        </div>

        {/* Center copy */}
        <div className="volcanic__copy">
          <span className="volcanic__eyebrow">Terroir & Origem</span>
          <h2 className="volcanic__title">
            REGIÃO VULCÂNICA,<br />SOLO RICO,<br />CAFÉ EXCEPCIONAL
          </h2>
          <div className="volcanic__divider" />
          <p className="volcanic__body">
            No coração do Sul de Minas, onde os solos guardam a memória
            de erupções antigas, o café da família Vespasiano encontrou
            sua identidade. A altitude, os minerais e o cuidado de
            gerações transformam cada grão em uma expressão única de terroir.
          </p>
        </div>

        {/* Features */}
        <ul className="volcanic__features">
          {FEATURES.map(({ Icon, title, value }) => (
            <li key={title} className="volcanic__feature">
              <div className="volcanic__feature-icon">
                <Icon size={16} strokeWidth={1.5} />
              </div>
              <div className="volcanic__feature-content">
                <p className="volcanic__feature-title">{title}</p>
                <p className="volcanic__feature-value">{value}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default VolcanicSection;
