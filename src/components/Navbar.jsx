import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { useLang } from '../context/LanguageContext';

const navLinks = {
  en: [
    { label: 'Services', to: 'services' },
    { label: 'Projects', to: 'projects' },
    { label: 'About',    to: 'about'    },
    { label: 'Contact',  to: 'contact'  },
  ],
  es: [
    { label: 'Servicios', to: 'services' },
    { label: 'Proyectos', to: 'projects' },
    { label: 'Sobre mí',  to: 'about'    },
    { label: 'Contacto',  to: 'contact'  },
  ],
};

const cta = { en: "Let's talk ↗", es: 'Hablemos ↗' };

export default function Navbar() {
  const { lang, toggle } = useLang();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const links = navLinks[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 48px', height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background:    scrolled ? 'rgba(24,26,32,0.90)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)'         : 'none',
        borderBottom:  scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <Link to="home" smooth duration={800}>
        <motion.div whileHover={{ scale: 1.04 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, cursor: 'pointer', color: 'var(--white)', letterSpacing: '-0.5px' }}
        >
          Mara<span style={{ color: 'var(--accent-text)' }}>.</span>
        </motion.div>
      </Link>

      {/* Desktop nav */}
      <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="nav-desktop">
        {links.map(l => (
          <Link key={l.to} to={l.to} smooth duration={600} offset={-64}
            style={{ fontSize: '14px', color: 'var(--gray-2)', cursor: 'pointer', fontWeight: 400, transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--white)'}
            onMouseLeave={e => e.target.style.color = 'var(--gray-2)'}
          >{l.label}</Link>
        ))}

        {/* EN / ES toggle */}
        <motion.button
          onClick={toggle}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-2)',
            borderRadius: 'var(--radius-pill)',
            padding: '5px 4px',
            display: 'flex', alignItems: 'center',
            cursor: 'pointer', gap: '2px',
            position: 'relative',
          }}
          title="Switch language"
        >
          {['en', 'es'].map(l => (
            <span key={l}
              style={{
                fontSize: '11px', fontWeight: 600, padding: '3px 8px',
                borderRadius: 'var(--radius-pill)',
                background:   lang === l ? 'var(--accent)' : 'transparent',
                color:        lang === l ? '#fff'          : 'var(--gray-3)',
                transition: 'all 0.25s ease',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
              }}
            >{l}</span>
          ))}
        </motion.button>

        {/* CTA button */}
        <Link to="contact" smooth duration={600} offset={-64}>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: 'var(--shadow-accent)' }}
            whileTap={{ scale: 0.97 }}
            style={{ background: 'var(--accent)', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: 'var(--radius-pill)', fontSize: '13px', fontWeight: 500, cursor: 'pointer', transition: 'box-shadow 0.2s' }}
          >{cta[lang]}</motion.button>
        </Link>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="nav-mobile-btn"
        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: '5px', padding: '4px' }}
      >
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: '22px', height: '1.5px', background: 'var(--white)', display: 'block', transition: 'all 0.3s',
            transform: i===0&&menuOpen ? 'rotate(45deg) translate(4px,4px)' : i===2&&menuOpen ? 'rotate(-45deg) translate(4px,-4px)' : 'none',
            opacity: i===1&&menuOpen ? 0 : 1,
          }}/>
        ))}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0  }}
            exit={{    opacity: 0, y: -10 }}
            style={{ position: 'absolute', top: '60px', left: 0, right: 0, background: 'rgba(24,26,32,0.97)', backdropFilter: 'blur(18px)', borderBottom: '1px solid var(--border)', padding: '20px 40px 28px', display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            {links.map(l => (
              <Link key={l.to} to={l.to} smooth duration={600} offset={-64} onClick={() => setMenuOpen(false)}
                style={{ fontSize: '16px', color: 'var(--gray-1)', cursor: 'pointer' }}
              >{l.label}</Link>
            ))}
            {/* Language toggle in mobile menu */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '12px', color: 'var(--gray-3)' }}>Language</span>
              <motion.button
                onClick={toggle} whileTap={{ scale: 0.95 }}
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border-2)', borderRadius: 'var(--radius-pill)', padding: '5px 4px', display: 'flex', cursor: 'pointer', gap: '2px' }}
              >
                {['en', 'es'].map(l => (
                  <span key={l} style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: 'var(--radius-pill)', background: lang === l ? 'var(--accent)' : 'transparent', color: lang === l ? '#fff' : 'var(--gray-3)', transition: 'all 0.25s ease', textTransform: 'uppercase' }}>{l}</span>
                ))}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`@media(max-width:768px){.nav-desktop{display:none!important}.nav-mobile-btn{display:flex!important}}`}</style>
    </motion.nav>
  );
}