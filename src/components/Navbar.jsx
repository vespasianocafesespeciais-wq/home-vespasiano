import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'O Café',        href: '#origem',    external: false },
  { label: 'Origens',       href: '#vulcanica', external: false },
  { label: 'Produtos',      href: '#cafes',     external: false },
  { label: 'Experiências',  href: '#processo',  external: false },
  { label: 'Seja Parceiro', href: '/parcerias', external: true  },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href, external) => {
    e.preventDefault();
    setMenuOpen(false);

    if (external) {
      // Go to the internal route (e.g. /parcerias)
      navigate(href);
      window.scrollTo({ top: 0 });
      return;
    }

    if (href.startsWith('#')) {
      if (window.location.pathname !== '/') {
        // Not on home — navigate to home + hash so browser auto-scrolls
        window.location.href = '/' + href;
        return;
      }
      // Already on home — just smooth-scroll
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--solid' : 'navbar--transparent'}`}>
        {/* Logo */}
        <a
          href="/"
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault();
            if (window.location.pathname !== '/') {
              navigate('/');
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          VESPASIANO
          <span className="navbar__logo-sub">Cafés Especiais</span>
        </a>

        {/* Desktop links */}
        <ul className="navbar__links">
          {NAV_LINKS.map(({ label, href, external }) => (
            <li key={label}>
              <a
                className={`navbar__link${external ? ' navbar__link--parceiro' : ''}`}
                href={href}
                onClick={(e) => handleNavClick(e, href, external)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a className="navbar__cta" href="#cafes" onClick={(e) => handleNavClick(e, '#cafes', false)}>
          Nossos Cafés
        </a>

        {/* Burger (mobile) */}
        <button
          className={`navbar__burger${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Abrir menu"
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`navbar__mobile${menuOpen ? ' is-open' : ''}`}>
        {NAV_LINKS.map(({ label, href, external }) => (
          <a
            key={label}
            className={`navbar__mobile-link${external ? ' navbar__mobile-link--parceiro' : ''}`}
            href={href}
            onClick={(e) => handleNavClick(e, href, external)}
          >
            {label}
          </a>
        ))}
      </div>
    </>
  );
}

export default Navbar;
