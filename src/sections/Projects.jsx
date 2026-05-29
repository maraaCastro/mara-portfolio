import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../context/LanguageContext';

// ── Asset imports — filenames match exactly what's in src/assets/ ──────
import imgPil          from '../assets/pil.png';
import imgInjured      from '../assets/injuredunited.png';
import imgVerda        from '../assets/verdamedia.png';
import imgMedcenter    from '../assets/medcenter.png';
import imgMoneyswap    from '../assets/moneyswap.png';
import imgEmpleodental from '../assets/empleodental.png';
import imgEmpleodentIG from '../assets/empleodentalIG.png';
import imgEmpleandomex from '../assets/empleandomexicoIG.png';
import imgRincon       from '../assets/rinconmarronIG.png';
import imgLorilaw      from '../assets/lorilawIG.png';

const projects = [
  {
    id:1,
    img:imgPil,
    title:'Pioneer Injury Law',
    category:'Web Design',
    year:'2025',
    url:'https://pioneerinjurylaw.com/',
    accentHex:'#5b8fff',
    colorDim:'var(--blue-dim)',
    colorText:'var(--blue-text)',
    desc:{
      en:"Website developed for a personal injury law firm focused on creating a clear, trustworthy and professional online presence.",
      es:"Sitio web desarrollado para un despacho legal enfocado en transmitir confianza, claridad y una experiencia profesional."
    }
  },
  {
    id:2,
    img:imgInjured,
    title:'Injured United',
    category:'Web Design',
    year:'2025',
    url:'https://injuredunited.com/',
    accentHex:'#f43f5e',
    colorDim:'rgba(244,63,94,0.12)',
    colorText:'#fb7185',
    desc:{
      en:"Legal platform designed to connect accident victims with attorneys through a modern and accessible user experience.",
      es:"Plataforma legal diseñada para conectar víctimas de accidentes con abogados mediante una experiencia moderna y accesible."
    }
  },
  {
    id:3,
    img:imgVerda,
    title:'Verda Media',
    category:'Web Design',
    year:'2025',
    url:'https://www.verdamedia.com/',
    accentHex:'#3ecf8e',
    colorDim:'rgba(62,207,142,0.12)',
    colorText:'#3ecf8e',
    desc:{
      en:"Creative agency website with a clean visual direction focused on showcasing the brand and its creative work.",
      es:"Sitio para agencia creativa con una dirección visual limpia enfocada en destacar la marca y su trabajo creativo."
    }
  },
  {
    id:4,
    img:imgMedcenter,
    title:'MedCenter 247',
    category:'Web Design',
    year:'2025',
    url:'https://medcenter247.com/',
    accentHex:'#60a5fa',
    colorDim:'var(--blue-dim)',
    colorText:'var(--blue-text)',
    desc:{
      en:"Healthcare platform created to provide patients with a simple, accessible and trustworthy digital experience.",
      es:"Plataforma médica creada para ofrecer a los pacientes una experiencia digital simple, accesible y confiable."
    }
  },
  {
    id:5,
    img:imgMoneyswap,
    title:'MoneySwap MX',
    category:'Web Design',
    year:'2026',
    url:'https://moneyswapmx.com/',
    accentHex:'#f59e0b',
    colorDim:'rgba(245,158,11,0.12)',
    colorText:'#f59e0b',
    desc:{
      en:"Landing page designed to explain the service clearly while building trust through a clean and modern interface.",
      es:"Landing page diseñada para explicar el servicio de forma clara y generar confianza mediante una interfaz moderna."
    }
  },
  {
    id:6,
    img:imgEmpleodental,
    title:'Empleo Dental MX',
    category:'Web Design',
    year:'2024',
    url:'https://empleodental.mx/',
    accentHex:'#a78bfa',
    colorDim:'var(--lavender-dim)',
    colorText:'var(--lavender-text)',
    desc:{
      en:"Dental job board built to connect clinics and professionals through an intuitive and easy-to-use platform.",
      es:"Bolsa de trabajo dental desarrollada para conectar clínicas y profesionales mediante una plataforma intuitiva."
    }
  },
  {
    id:7,
    img:imgEmpleodentIG,
    title:'Empleo Dental',
    category:'Video',
    year:'2024',
    url:'https://www.instagram.com/empleodental/',
    accentHex:'#c026d3',
    colorDim:'var(--accent-dim)',
    colorText:'var(--accent-text)',
    desc:{
      en:"Social media content and video editing focused on helping a dental platform grow its online presence.",
      es:"Contenido para redes sociales y edición de video enfocados en fortalecer la presencia digital de una plataforma dental."
    }
  },
  {
    id:8,
    img:imgEmpleandomex,
    title:'Empleando México',
    category:'Video',
    year:'2024',
    url:'https://www.instagram.com/empleando.mexico/',
    accentHex:'#c026d3',
    colorDim:'var(--accent-dim)',
    colorText:'var(--accent-text)',
    desc:{
      en:"Short-form video content created for social media focused on employment, visibility and audience engagement.",
      es:"Contenido en video para redes sociales enfocado en empleo, alcance digital y conexión con la audiencia."
    }
  },
  {
    id:9,
    img:imgRincon,
    title:'Rincón Marrón',
    category:'Content',
    year:'2023',
    url:'https://www.instagram.com/rincon_marron/',
    accentHex:'#a78bfa',
    colorDim:'var(--lavender-dim)',
    colorText:'var(--lavender-text)',
    desc:{
      en:"Visual content and social media design created to give the brand a more authentic and recognizable identity.",
      es:"Contenido visual y diseño para redes sociales creados para darle a la marca una identidad más auténtica y reconocible."
    }
  },
  {
    id:10,
    img:imgLorilaw,
    title:"Hey It's Lori Law",
    category:'Content',
    year:'2024',
    url:'https://www.instagram.com/heyitslorilaw/',
    accentHex:'#a78bfa',
    colorDim:'var(--lavender-dim)',
    colorText:'var(--lavender-text)',
    desc:{
      en:"Social media content created to make legal information feel more approachable, modern and engaging.",
      es:"Contenido para redes sociales creado para hacer que la información legal se sintiera más cercana y dinámica."
    }
  },
];

const ui = {
  en: { eyebrow:'My work', heading:'Projects', filters:['All','Web Design','Video','Content'], visitSite:'Visit site', viewIG:'View on Instagram' },
  es: { eyebrow:'Mi trabajo', heading:'Proyectos', filters:['Todos','Web Design','Video','Contenido'], visitSite:'Ver sitio', viewIG:'Ver en Instagram' },
};
const filterMap = {
  en: { 'All':null,'Web Design':'Web Design','Video':'Video','Content':'Content' },
  es: { 'Todos':null,'Web Design':'Web Design','Video':'Video','Contenido':'Content' },
};

function ProjectCard({ p, i, lang, ui }) {
  const isIG = p.url.includes('instagram.com');

  return (
    <motion.div
      key={p.id} layout
      initial={{ opacity:0, scale:0.95, y:10 }}
      animate={{ opacity:1, scale:1, y:0 }}
      exit={{ opacity:0, scale:0.95 }}
      transition={{ duration:0.35, delay:i*0.06 }}
      whileHover={{ y:-6 }}
      style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', overflow:'hidden', cursor:'pointer', transition:'border-color 0.3s, box-shadow 0.3s', boxShadow:'var(--shadow-sm)' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor=p.accentHex+'55'; e.currentTarget.style.boxShadow=`0 8px 32px rgba(0,0,0,0.5), 0 0 24px ${p.accentHex}18`; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.boxShadow='var(--shadow-sm)'; }}
      onClick={() => window.open(p.url,'_blank','noopener noreferrer')}
    >
      {/* ── Image thumbnail ── */}
      <div style={{ height:'180px', position:'relative', overflow:'hidden' }}>

        <img
          src={p.img}
          alt={p.title}
          style={{
            width:'100%', height:'100%',
            objectFit:'cover',
            objectPosition: isIG ? 'center top' : 'center top',
            display:'block',
            transition:'transform 0.5s ease',
          }}
        />

        {/* Dark base overlay — kills white backgrounds on web screenshots */}
        <div style={{
          position:'absolute', inset:0,
          background:'rgba(12,12,15,0.52)',
          pointerEvents:'none',
        }} />

        {/* Accent color tint on top */}
        <div style={{
          position:'absolute', inset:0,
          background:`linear-gradient(150deg, ${p.accentHex}22 0%, transparent 60%)`,
          pointerEvents:'none',
        }} />

        {/* Bottom fade so card body bleeds in cleanly */}
        <div style={{
          position:'absolute', bottom:0, left:0, right:0, height:'70px',
          background:'linear-gradient(to top, var(--bg-card) 0%, transparent 100%)',
          pointerEvents:'none',
        }} />

        {/* Category badge — solid dark bg so it's always readable */}
        <span style={{
          position:'absolute', top:'10px', left:'10px',
          fontSize:'10px', padding:'4px 10px', borderRadius:'var(--radius-pill)',
          background:'rgba(12,12,15,0.75)',
          color:p.colorText, fontWeight:600,
          backdropFilter:'blur(12px)',
          border:`1px solid ${p.accentHex}55`,
        }}>
          {p.category}
        </span>

        {/* Instagram icon badge */}
        {isIG && (
          <span style={{ position:'absolute', bottom:'14px', right:'12px', fontSize:'10px', color:'rgba(255,255,255,0.4)', display:'flex', alignItems:'center', gap:'4px' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
            </svg>
            Instagram
          </span>
        )}
      </div>

      {/* ── Text info ── */}
      <div style={{ padding:'15px 18px 18px' }}>
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:'15px', fontWeight:700, color:'var(--white)', letterSpacing:'-0.2px', marginBottom:'6px' }}>
          {p.title}
        </h3>
        <p style={{ fontSize:'12px', color:'var(--gray-2)', lineHeight:1.65 }}>
          {p.desc[lang]}
        </p>
        <div style={{ marginTop:'12px', display:'flex', alignItems:'center', gap:'5px', fontSize:'12px', color:p.accentHex, fontWeight:500 }}>
          <span>{isIG ? ui.viewIG : ui.visitSite}</span>
          <span>→</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { lang } = useLang();
  const txt = ui[lang];
  const [active, setActive] = useState(txt.filters[0]);
  const categoryKey = filterMap[lang][active];
  const filtered = categoryKey ? projects.filter(p => p.category === categoryKey) : projects;

  return (
    <section id="projects" style={{ padding:'100px 40px', borderTop:'1px solid var(--border)' }}>
      <div style={{ maxWidth:'960px', margin:'0 auto' }}>
        <motion.div
          initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.6 }}
          style={{ marginBottom:'36px', display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'16px' }}
        >
          <div>
            <p style={{ fontSize:'11px', color:'var(--gray-3)', letterSpacing:'2.5px', textTransform:'uppercase', fontWeight:500, marginBottom:'12px' }}>{txt.eyebrow}</p>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(32px,5vw,54px)', fontWeight:700, color:'var(--white)', letterSpacing:'-1px', lineHeight:1.05 }}>{txt.heading}</h2>
          </div>
          <div style={{ display:'flex', gap:'4px', background:'var(--bg-card)', padding:'4px', borderRadius:'var(--radius-pill)', border:'1px solid var(--border)' }}>
            {txt.filters.map(f => (
              <motion.button key={f} onClick={() => setActive(f)} whileTap={{ scale:0.96 }}
                style={{ background:active===f?'var(--accent)':'transparent', color:active===f?'#fff':'var(--gray-2)', border:'none', padding:'6px 14px', borderRadius:'var(--radius-pill)', fontSize:'12px', fontWeight:active===f?500:400, cursor:'pointer', transition:'all 0.2s' }}
              >{f}</motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div layout style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'16px' }}>
          <AnimatePresence>
            {filtered.map((p,i) => <ProjectCard key={p.id} p={p} i={i} lang={lang} ui={txt} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}