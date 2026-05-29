import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { useLang } from '../context/LanguageContext';

const t = {
  en: { copy: '© 2025 Mara Castro — Designed & built with intention.', top: 'Back to top ↑' },
  es: { copy: '© 2025 Mara Castro — Diseñado & construido con intención.', top: 'Volver arriba ↑' },
};

export default function Footer() {
  const { lang } = useLang();
  return (
    <footer style={{ borderTop:'1px solid var(--border)', padding:'28px 48px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'14px', background:'var(--bg-2)' }}>
      <Link to="home" smooth duration={800}>
        <motion.span whileHover={{ scale:1.04 }} style={{ fontFamily:'var(--font-display)', fontSize:'16px', fontWeight:700, color:'var(--white)', cursor:'pointer', letterSpacing:'-0.5px' }}>
          Mara<span style={{ color:'var(--accent-text)' }}>.</span>
        </motion.span>
      </Link>
      <p style={{ fontSize:'12px', color:'var(--gray-3)', fontWeight:400 }}>{t[lang].copy}</p>
      <motion.a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top:0, behavior:'smooth' }); }} whileHover={{ y:-2 }}
        style={{ fontSize:'12px', color:'var(--gray-3)', cursor:'pointer' }}
      >{t[lang].top}</motion.a>
    </footer>
  );
}