import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext';
import foto from '../assets/mara-castro.jpg';

const skills = [
  { name:'Figma',           color:'blue'    },
  { name:'React',           color:'blue'    },
  { name:'HTML & CSS',      color:'blue'    },
  { name:'Premiere Pro',    color:'pink'    },
  { name:'After Effects',   color:'pink'    },
  { name:'DaVinci Resolve', color:'pink'    },
  { name:'Copywriting',     color:'lavender'},
  { name:'Social Media',    color:'lavender'},
  { name:'Branding',        color:'lavender'},
];

const colorMap = {
  blue:     { bg:'var(--blue-dim)',      text:'var(--blue-text)'     },
  pink:     { bg:'rgba(244,63,94,0.12)', text:'#fb7185'              },
  lavender: { bg:'var(--lavender-dim)',  text:'var(--lavender-text)' },
};

const t = {
  en: {
    eyebrow: 'About',
    heading: 'About me',
    p1: "I'm Mara Castro, a multimedia designer focused on helping businesses build a stronger online presence through web design, content creation and visual communication.",
    p2: "I enjoy turning ideas into digital experiences that feel clear, professional and approachable. Whether it's a website, a social media campaign or a video project, my goal is always the same: create work that people genuinely connect with.",
    p3: "Outside of work, you'll usually find me listening to music, playing video games, working out, or learning something new related to design, content creation and technology.",
    skillsLabel: 'Tools & workflow',
  },
  es: {
    eyebrow: 'Quién soy',
    heading: 'Sobre mí',
    p1: 'Soy Mara Castro, diseñadora multimedia enfocada en ayudar a empresas y marcas a fortalecer su presencia digital a través del diseño web, la creación de contenido y la comunicación visual.',
    p2: 'Disfruto transformar ideas en experiencias digitales claras, profesionales y cercanas. Ya sea un sitio web, una campaña para redes sociales o un proyecto audiovisual, mi objetivo es siempre el mismo: crear trabajo con el que las personas realmente conecten.',
    p3: 'Fuera del trabajo normalmente me encontrarás escuchando música, jugando videojuegos, haciendo ejercicio o aprendiendo algo nuevo relacionado con diseño, contenido o tecnología.',
  },
};

export default function About() {
  const { lang } = useLang();
  const txt = t[lang];

  return (
    <section id="about" style={{ padding:'100px 40px', borderTop:'1px solid var(--border)' }}>
      <div style={{ maxWidth:'960px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'60px', alignItems:'center' }}>

        <motion.div initial={{ opacity:0,x:-28 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true }} transition={{ duration:0.7 }}>
          <p style={{ fontSize:'11px', color:'var(--gray-3)', letterSpacing:'2.5px', textTransform:'uppercase', fontWeight:500, marginBottom:'12px' }}>{txt.eyebrow}</p>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(32px,4vw,50px)', fontWeight:700, color:'var(--white)', letterSpacing:'-1px', lineHeight:1.05, marginBottom:'24px' }}>{txt.heading}</h2>
          <p style={{ fontSize:'15px', color:'var(--gray-2)', lineHeight:1.8, marginBottom:'14px' }}>{txt.p1}</p>
          <p style={{ fontSize:'15px', color:'var(--gray-2)', lineHeight:1.8, marginBottom:'14px' }}>{txt.p2}</p>
          <p style={{ fontSize:'15px', color:'var(--gray-2)', lineHeight:1.8, marginBottom:'36px' }}>{txt.p3}</p>
        </motion.div>

        <motion.div initial={{ opacity:0,x:28 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true }} transition={{ duration:0.7, delay:0.15 }}>
          <div style={{ width:'100%', aspectRatio:'4/5', border:'1px solid var(--border)', borderRadius:'var(--radius-xl)', marginBottom:'22px', position:'relative', overflow:'hidden', boxShadow:'var(--shadow-lg)' }}>
            <img src={foto} alt="Mara Castro" style={{ width:'120%', height:'120%', objectFit:'cover', objectPosition:'center 80%', position:'absolute', top:'-10%', left:'-10px' }} />
            <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'30%', background:'linear-gradient(to top, rgba(24,26,32,0.6), transparent)' }} />
          </div>
          <p style={{ fontSize:'11px', color:'var(--gray-3)', letterSpacing:'1.5px', textTransform:'uppercase', fontWeight:500, marginBottom:'10px' }}>{txt.skillsLabel}</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'6px' }}>
            {skills.map((sk,i) => (
              <motion.span key={sk.name} initial={{ opacity:0, scale:0.8 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }} transition={{ delay:0.3+i*0.04 }}
                style={{ fontSize:'12px', padding:'5px 12px', borderRadius:'var(--radius-pill)', background:colorMap[sk.color].bg, color:colorMap[sk.color].text, fontWeight:500 }}
              >{sk.name}</motion.span>
            ))}
          </div>
        </motion.div>
      </div>
      <style>{`@media(max-width:768px){#about>div{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}