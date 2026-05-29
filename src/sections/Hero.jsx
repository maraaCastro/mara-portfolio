import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { useLang } from '../context/LanguageContext';
import foto from '../assets/mara-castro.jpg';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1], delay },
});

const t = {
  en: {
    available: 'Available for projects',
    hi: "Hi, I'm",
    title: 'Mara Castro',
    role: 'Web & Multimedia Designer',
    desc: (
      <>I design <strong style={{ color:'var(--white)', fontWeight:600 }}>websites</strong> and create{' '}
      <strong style={{ color:'var(--white)', fontWeight:600 }}>visual content</strong>{' '}
      for brands, businesses and digital projects.</>
    ),
    cta1: 'View projects →',
    cta2: "Let's talk ↗",
    scroll: 'Scroll',
  },
  es: {
    available: 'Disponible para proyectos',
    hi: 'Hola, soy',
    title: 'Mara Castro',
    role: 'Diseñadora Multimedia',
    desc: (
      <>Diseño <strong style={{ color:'var(--white)', fontWeight:600 }}>sitios web</strong> y creo{' '}
      <strong style={{ color:'var(--white)', fontWeight:600 }}>contenido visual</strong>{' '}
      para marcas, negocios y proyectos digitales.</>
    ),
    cta1: 'Ver proyectos →',
    cta2: 'Hablemos ↗',
    scroll: 'Scroll',
  },
};

const tools = [
  { name:'Figma', icon:<svg viewBox="0 0 38 57" width="20" height="20"><path d="M19 28.5A9.5 9.5 0 1 1 28.5 19H19v9.5z" fill="#1ABCFE"/><path d="M9.5 47.5a9.5 9.5 0 0 1 9.5-9.5v9.5a9.5 9.5 0 0 1-9.5 9.5v-9.5z" fill="#0ACF83"/><path d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z" fill="#A259FF"/><path d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5z" fill="#F24E1E"/><path d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0z" fill="#FF7262"/></svg>, bg:'rgba(26,12,46,0.92)', border:'rgba(162,89,255,0.45)', x:'55%', y:'2%', delay:0.7, floatY:9, dur:3.8 },
  { name:'React', icon:<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="12" r="2.3" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.1" fill="none"/><ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.1" fill="none" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.1" fill="none" transform="rotate(120 12 12)"/></svg>, bg:'rgba(0,20,40,0.92)', border:'rgba(97,218,251,0.45)', x:'72%', y:'12%', delay:0.85, floatY:8, dur:4.5 },
  { name:'Illustrator', icon:<svg viewBox="0 0 24 24" width="20" height="20"><rect width="24" height="24" rx="5" fill="#330900"/><text x="2.5" y="17" fontSize="11" fontWeight="bold" fill="#FF9A00" fontFamily="Arial">Ai</text></svg>, bg:'rgba(30,8,0,0.92)', border:'rgba(255,154,0,0.45)', x:'76%', y:'38%', delay:0.95, floatY:10, dur:5.0 },
  { name:'VSCode', icon:<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M17 1.5L6.5 12 2 8l-1 1 5 4.5L1 18l1 1 4.5-3.5L17 22.5l5-2v-17l-5-2zM17 19.5L7.5 12 17 4.5v15z" fill="#007ACC"/></svg>, bg:'rgba(0,15,30,0.92)', border:'rgba(0,122,204,0.45)', x:'2%', y:'8%', delay:1.3, floatY:7, dur:4.8 },
  { name:'After Effects', icon:<svg viewBox="0 0 24 24" width="20" height="20"><rect width="24" height="24" rx="5" fill="#00005b"/><text x="2" y="17" fontSize="10" fontWeight="bold" fill="#9999FF" fontFamily="Arial">Ae</text></svg>, bg:'rgba(0,0,28,0.92)', border:'rgba(153,153,255,0.4)', x:'0%', y:'46%', delay:1.2, floatY:9, dur:3.9 },
  { name:'Premiere', icon:<svg viewBox="0 0 24 24" width="20" height="20"><rect width="24" height="24" rx="5" fill="#00005b"/><text x="2.5" y="17" fontSize="11" fontWeight="bold" fill="#9999FF" fontFamily="Arial">Pr</text></svg>, bg:'rgba(0,0,30,0.92)', border:'rgba(153,153,255,0.45)', x:'18%', y:'82%', delay:1.1, floatY:11, dur:4.2 },
  { name:'Photoshop', icon:<svg viewBox="0 0 24 24" width="20" height="20"><rect width="24" height="24" rx="5" fill="#001e36"/><text x="1.5" y="17" fontSize="10" fontWeight="bold" fill="#31A8FF" fontFamily="Arial">Ps</text></svg>, bg:'rgba(0,12,30,0.92)', border:'rgba(49,168,255,0.45)', x:'60%', y:'86%', delay:1.05, floatY:8, dur:3.6 },
];

function ToolChip({ tool }) {
  return (
    <motion.div
      initial={{ opacity:0, scale:0.5 }}
      animate={{ opacity:1, scale:1, y:[0,-tool.floatY,0] }}
      transition={{ opacity:{delay:tool.delay,duration:0.5}, scale:{delay:tool.delay,duration:0.5}, y:{delay:tool.delay+0.5,duration:tool.dur,repeat:Infinity,ease:'easeInOut'} }}
      style={{ position:'absolute', left:tool.x, top:tool.y, background:tool.bg, border:`1.5px solid ${tool.border}`, borderRadius:'12px', padding:'8px 13px', display:'flex', alignItems:'center', gap:'7px', backdropFilter:'blur(12px)', boxShadow:`0 4px 16px rgba(0,0,0,0.5),0 0 0 1px ${tool.border}`, zIndex:5, whiteSpace:'nowrap' }}
    >
      {tool.icon}
      <span style={{ fontSize:'11px', color:'rgba(255,255,255,0.8)', fontFamily:'var(--font-body)', fontWeight:500 }}>{tool.name}</span>
    </motion.div>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const txt = t[lang];

  return (
    <section id="home" style={{ minHeight:'100vh', display:'flex', alignItems:'center', padding:'80px 0 60px', position:'relative', overflow:'hidden', background:'var(--bg)' }}>
      <div style={{ position:'absolute', top:'-120px', right:'-60px', width:'650px', height:'650px', borderRadius:'50%', background:'radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 65%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-80px', left:'-80px', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle, rgba(96,165,250,0.07) 0%, transparent 65%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'35%', right:'15%', width:'300px', height:'300px', borderRadius:'50%', background:'radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 65%)', pointerEvents:'none' }} />

      <div style={{ width:'100%', maxWidth:'1200px', margin:'0 auto', padding:'0 60px', display:'grid', gridTemplateColumns:'1fr 1fr', alignItems:'center', gap:'40px', position:'relative', zIndex:1 }}>
        <div>
          <motion.div {...fadeUp(0.1)} style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'rgba(62,207,142,0.08)', border:'1px solid rgba(62,207,142,0.25)', borderRadius:'var(--radius-pill)', padding:'5px 14px 5px 10px', marginBottom:'32px' }}>
            <motion.span animate={{ opacity:[1,0.2,1] }} transition={{ duration:2, repeat:Infinity }} style={{ width:'7px', height:'7px', borderRadius:'50%', background:'var(--green)', display:'inline-block' }} />
            <span style={{ fontSize:'12px', color:'var(--green-text)', fontWeight:500 }}>{txt.available}</span>
          </motion.div>

          <motion.div {...fadeUp(0.2)}>
            <p style={{ fontFamily:'var(--font-body)', fontSize:'14px', color:'var(--gray-2)', marginBottom:'6px' }}>{txt.hi}</p>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(52px,6vw,86px)', fontWeight:700, lineHeight:1.0, letterSpacing:'-1px', color:'var(--white)', marginBottom:'10px' }}>{txt.title}</h1>
            <h2 style={{ fontFamily:'var(--font-body)', fontSize:'clamp(18px,2.5vw,28px)', fontWeight:600, color:'var(--accent-text)', marginBottom:'24px', display:'flex', alignItems:'center', gap:'10px' }}>
              {txt.role}
              <span style={{ width:'32px', height:'2px', background:'var(--accent)', display:'inline-block', borderRadius:'2px', flexShrink:0 }} />
            </h2>
          </motion.div>

          <motion.p {...fadeUp(0.32)} style={{ fontSize:'15px', color:'var(--gray-2)', lineHeight:1.75, marginBottom:'36px', maxWidth:'400px' }}>
            {txt.desc}
          </motion.p>

          <motion.div {...fadeUp(0.42)} style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
            <Link to="projects" smooth duration={600} offset={-64}>
              <motion.button whileHover={{ scale:1.04, y:-2, boxShadow:'var(--shadow-accent)' }} whileTap={{ scale:0.97 }} style={{ background:'var(--accent)', color:'#fff', border:'none', padding:'12px 26px', borderRadius:'var(--radius-pill)', fontSize:'14px', fontWeight:500, cursor:'pointer', transition:'box-shadow 0.2s' }}>{txt.cta1}</motion.button>
            </Link>
            <Link to="contact" smooth duration={600} offset={-64}>
              <motion.button whileHover={{ scale:1.04, y:-2 }} whileTap={{ scale:0.97 }} style={{ background:'transparent', color:'var(--gray-1)', border:'1px solid var(--border-2)', padding:'12px 26px', borderRadius:'var(--radius-pill)', fontSize:'14px', fontWeight:400, cursor:'pointer' }}>{txt.cta2}</motion.button>
            </Link>
          </motion.div>

        </div>

        <div style={{ position:'relative', height:'520px', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <motion.div animate={{ rotate:360 }} transition={{ duration:40, repeat:Infinity, ease:'linear' }} style={{ position:'absolute', width:'420px', height:'420px', borderRadius:'50%', border:'1px dashed rgba(37,99,235,0.20)' }} />
          <motion.div animate={{ rotate:-360 }} transition={{ duration:28, repeat:Infinity, ease:'linear' }} style={{ position:'absolute', width:'350px', height:'350px', borderRadius:'50%', border:'1.5px dashed rgba(96,165,250,0.28)' }}>
            <div style={{ position:'absolute', top:'-5px', left:'50%', marginLeft:'-5px', width:'10px', height:'10px', borderRadius:'50%', background:'#60a5fa', boxShadow:'0 0 12px #60a5fa' }} />
          </motion.div>
          <motion.div animate={{ rotate:360 }} transition={{ duration:18, repeat:Infinity, ease:'linear' }} style={{ position:'absolute', width:'280px', height:'280px', borderRadius:'50%', border:'1.5px solid rgba(37,99,235,0.40)' }}>
            <div style={{ position:'absolute', top:'-5px', left:'50%', marginLeft:'-5px', width:'10px', height:'10px', borderRadius:'50%', background:'#2563eb', boxShadow:'0 0 12px #2563eb' }} />
          </motion.div>
          <motion.div animate={{ scale:[1,1.04,1], opacity:[0.7,1,0.7] }} transition={{ duration:3, repeat:Infinity, ease:'easeInOut' }} style={{ position:'absolute', width:'225px', height:'225px', borderRadius:'50%', border:'2px solid rgba(37,99,235,0.65)', boxShadow:'0 0 32px rgba(37,99,235,0.25), inset 0 0 32px rgba(37,99,235,0.10)' }} />
          <motion.div initial={{ opacity:0, scale:0.7 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.35, duration:0.7 }} style={{ position:'relative', width:'200px', height:'200px', borderRadius:'50%', border:'3px solid rgba(37,99,235,0.70)', boxShadow:'0 0 40px rgba(37,99,235,0.30), 0 0 80px rgba(96,165,250,0.12)', zIndex:6, overflow:'hidden' }}>
            <img src={foto} alt="Mara Castro" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'30% 60%', transform:'scale(1.5)', transformOrigin:'30% 60%' }} />
          </motion.div>
          {tools.map(tool => <ToolChip key={tool.name} tool={tool} />)}
        </div>
      </div>

      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.8 }} style={{ position:'absolute', bottom:'24px', left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:'5px', zIndex:1 }}>
        <span style={{ fontSize:'9px', color:'var(--gray-4)', letterSpacing:'2px', textTransform:'uppercase', fontWeight:500 }}>{txt.scroll}</span>
        <motion.div animate={{ y:[0,7,0] }} transition={{ duration:1.4, repeat:Infinity }} style={{ width:'1px', height:'24px', background:'linear-gradient(to bottom, var(--gray-4), transparent)' }} />
      </motion.div>

      <style>{`@media(max-width:768px){#home{padding:70px 0 40px!important;min-height:auto!important}#home>div{padding:0 24px!important;grid-template-columns:1fr!important}#home>div>div:last-child{display:none!important}}`}</style>
    </section>
  );
}