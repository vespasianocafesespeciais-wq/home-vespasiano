import { useRef, useState, useEffect } from 'react';
import { Sprout, Search, Flame, Package, Coffee } from 'lucide-react';
import './ProcessSection.css';

const STEPS = [
  {
    Icon: Sprout,
    title: 'Cultivo',
    desc: 'Grãos criados em altitude, solo vulcânico e microclima único',
    num: '01',
  },
  {
    Icon: Search,
    title: 'Seleção',
    desc: 'Colheita seletiva e separação manual das cerejas no ponto exato',
    num: '02',
  },
  {
    Icon: Flame,
    title: 'Torra',
    desc: 'Torra artesanal que revela o perfil único de cada variedade',
    num: '03',
  },
  {
    Icon: Package,
    title: 'Embalagem',
    desc: 'Embalagem com válvula desgaseificante para preservar frescor',
    num: '04',
  },
  {
    Icon: Coffee,
    title: 'Sua Xícara',
    desc: 'Uma experiência sensorial construída com cuidado em cada etapa',
    num: '05',
  },
];

function ProcessSection() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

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
    <section id="processo" ref={ref} className={`process${on ? ' process--on' : ''}`}>
      <div className="process__grain" />
      <div className="process__inner">
        {/* Header */}
        <div className="process__header">
          <div>
            <span className="process__eyebrow">Do campo à xícara</span>
            <h2 className="process__title">
              UM PROCESSO FEITO<br />COM CUIDADO<br />EM CADA ETAPA
            </h2>
          </div>
          <p className="process__subtitle">
            Do plantio à sua mesa, cada passo é executado com intenção.
            A família Vespasiano não aceita atalhos — porque o café de
            qualidade começa muito antes da torra.
          </p>
        </div>

        {/* Steps */}
        <ol className="process__steps">
          {STEPS.map(({ Icon, title, desc, num }) => (
            <li key={title} className="process__step">
              <div className="process__step-icon">
                <Icon size={20} strokeWidth={1.5} />
                <span className="process__step-num">{num.slice(-1)}</span>
              </div>
              <h3 className="process__step-title">{title}</h3>
              <p className="process__step-desc">{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ProcessSection;
