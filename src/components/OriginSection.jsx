import { useRef, useEffect, useState, useCallback } from 'react';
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

/* ── Conteúdo dos slides ── */
const SLIDES = [
  {
    id: 'historia',
    eyebrow: 'Nossa Origem',
    title: <>Uma história cultivada<br />de geração em geração</>,
    paragraphs: [
      'Mais do que café, a Vespasiano carrega uma tradição familiar construída com tempo, cuidado e respeito pela terra. Somos uma família que vive o café do campo à xícara.',
      'Cada grão nasce de uma relação próxima com a origem, passa por uma seleção criteriosa e chega à sua mesa com o propósito de entregar uma experiência verdadeiramente especial.',
    ],
    closing: 'Da nossa família para a sua.',
    sig: 'Família Vespasiano',
    img: '/images/origem-vespasiano.png',
    imgAlt: 'Família Vespasiano',
  },
  {
    id: 'fazenda',
    eyebrow: 'A Fazenda',
    title: <>A Fazenda<br />Bela Vista</>,
    paragraphs: [
      'São mais de 25 anos de tradição cafeeira. Adquirida em 2000 pela família Vespasiano, a lavoura foi reestruturada unindo condições climáticas e geográficas excepcionais com uma produção dedicada a cafés de qualidade.',
      'Nossa lavoura se estende por mais de 30 hectares de café 100% arábica, em altitude entre 1.000 e 1.200 metros, com temperatura média de 16 a 21 °C e pluviosidade de 1.686 mm anuais — o ambiente ideal para um café excepcional.',
    ],
    closing: 'Terra fértil, café especial.',
    sig: 'Fazenda Bela Vista',
    img: '/images/fazenda-bela-vista.jpg',
    imgAlt: 'Fazenda Bela Vista — terreiro de secagem',
  },
  {
    id: 'regiao',
    eyebrow: 'Nossa Região',
    title: <>O lugar certo faz<br />toda a diferença</>,
    paragraphs: [
      'Estamos em Divinolândia – SP, na fronteira com o Sul de Minas Gerais, onde três das mais importantes regiões cafeeiras do Brasil se encontram: a Média Mogiana, a Região Vulcânica e o Vale da Grama.',
      'Essa combinação única de solo vulcânico, altitude privilegiada e microclima singular define o sabor inconfundível e o perfil sensorial do Café Vespasiano.',
    ],
    closing: 'Origem que se sente na xícara.',
    sig: 'Divinolândia – SP',
    img: '/images/nossa-regiao.jpg',
    imgAlt: 'Florada do cafezal — Região Vulcânica',
  },
];

/* ── Componente principal ── */
function OriginSection() {
  const ref            = useRef(null);
  const [on, setOn]    = useState(false);
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef       = useRef(null);

  /* Entrada na viewport */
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

  /* Navegar para um slide com transição */
  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(idx);
      setAnimating(false);
    }, 320);
  }, [animating]);

  /* Auto-play a cada 6 segundos */
  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
  }, []);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [startTimer]);

  const handleNav = (idx) => {
    goTo(idx);
    startTimer(); // reinicia timer ao clicar
  };
  const handlePrev = () => handleNav((active - 1 + SLIDES.length) % SLIDES.length);
  const handleNext = () => handleNav((active + 1) % SLIDES.length);

  const slide = SLIDES[active];

  return (
    <section ref={ref} id="origem" className={`origin-sec${on ? ' origin-sec--on' : ''}`}>
      {/* Ornamento circular de fundo */}
      <div className="origin-sec__orb" />

      <div className="origin-sec__grid">

        {/* ── Coluna esquerda: texto do carrossel ── */}
        <div className="origin-sec__left">

          {/* Conteúdo do slide com fade */}
          <div className={`origin-slide-content${animating ? ' origin-slide-content--out' : ' origin-slide-content--in'}`}>
            <span className="origin-sec__eyebrow">{slide.eyebrow}</span>
            <h2 className="origin-sec__title">{slide.title}</h2>
            <div className="origin-sec__rule">
              <span /><span /><span />
            </div>
            <div className="origin-sec__body">
              {slide.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <p className="origin-sec__closing">{slide.closing}</p>
            <p className="origin-sec__sig">{slide.sig}</p>
          </div>

          {/* Selos fixos */}
          <ul className="origin-sec__seals">
            {SEALS.map(({ id, Icon, label }) => (
              <li key={id} className="origin-sec__seal">
                <div className="origin-sec__seal-icon"><Icon /></div>
                <span className="origin-sec__seal-label">{label}</span>
              </li>
            ))}
          </ul>

          {/* Navegação do carrossel */}
          <div className="origin-carousel__nav">
            <button className="origin-carousel__arrow" onClick={handlePrev} aria-label="Slide anterior">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="origin-carousel__dots">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`origin-carousel__dot${i === active ? ' origin-carousel__dot--active' : ''}`}
                  onClick={() => handleNav(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <button className="origin-carousel__arrow" onClick={handleNext} aria-label="Próximo slide">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

        </div>

        {/* ── Coluna direita: imagem com fade ── */}
        <div className="origin-sec__right">
          <div className="origin-sec__card">
            <div className="origin-sec__card-bg" />
            <img
              key={slide.id}
              src={slide.img}
              alt={slide.imgAlt}
              className={`origin-sec__img origin-slide-img${animating ? ' origin-slide-img--out' : ' origin-slide-img--in'}`}
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default OriginSection;
