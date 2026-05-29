import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext';

const services = {
  en: [
    {
      number:'01',
      icon:'⬡',
      title:'Web Design',
      desc:'Custom websites designed to help brands look professional, build trust and create a stronger online presence.',
      tags:['WordPress','Framer','React','HTML','UI/UX'],
      color:'var(--blue)',
      colorDim:'var(--blue-dim)',
      colorText:'var(--blue-text)'
    },

    {
      number:'02',
      icon:'▶',
      title:'Video Editing',
      desc:'Short-form videos and visual content created for social media, marketing and digital campaigns.',
      tags:['Premiere Pro','After Effects','CapCut','Reels'],
      color:'#f43f5e',
      colorDim:'rgba(244,63,94,0.14)',
      colorText:'#fb7185'
    },

    {
      number:'03',
      icon:'✦',
      title:'Content Creation',
      desc:'Creative content for brands that want to communicate clearly, connect with their audience and stand out online.',
      tags:['Social Media','Content Design','Branding','Copywriting'],
      color:'var(--lavender)',
      colorDim:'var(--lavender-dim)',
      colorText:'var(--lavender-text)'
    },
  ],

  es: [
    {
      number:'01',
      icon:'⬡',
      title:'Diseño Web',
      desc:'Sitios web personalizados diseñados para ayudar a marcas y negocios a verse profesionales y fortalecer su presencia digital.',
      tags:['WordPress','Framer','React','UI/UX'],
      color:'var(--blue)',
      colorDim:'var(--blue-dim)',
      colorText:'var(--blue-text)'
    },

    {
      number:'02',
      icon:'▶',
      title:'Edición de Video',
      desc:'Videos y contenido visual para redes sociales, campañas digitales y marketing de contenido.',
      tags:['Premiere Pro','After Effects','CapCut','Reels'],
      color:'#f43f5e',
      colorDim:'rgba(244,63,94,0.14)',
      colorText:'#fb7185'
    },

    {
      number:'03',
      icon:'✦',
      title:'Creación de Contenido',
      desc:'Contenido creativo para marcas que buscan comunicar mejor, conectar con su audiencia y destacar en línea.',
      tags:['Social Media','Diseño de Contenido','Branding','Copywriting'],
      color:'var(--lavender)',
      colorDim:'var(--lavender-dim)',
      colorText:'var(--lavender-text)'
    },
  ],
};

const headings = {
  en: { heading:'Services' },
  es: { heading:'Servicios' },
};

export default function Services() {
  const { lang } = useLang();
  const list = services[lang];
  const h = headings[lang];

  return (
    <section id="services" style={{ padding:'100px 40px', borderTop:'1px solid var(--border)' }}>
      <div style={{ maxWidth:'960px', margin:'0 auto' }}>
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }} style={{ marginBottom:'52px' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(32px,5vw,54px)', fontWeight:700, color:'var(--white)', letterSpacing:'-1px', lineHeight:1.05 }}>{h.heading}</h2>
        </motion.div>
        <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
          {list.map((s,i) => (
            <motion.div key={s.number}
              initial={{ opacity:0,y:32 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.55, delay:i*0.11 }}
              whileHover={{ x:4, boxShadow:'var(--shadow-md)' }}
              style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', padding:'26px 28px', display:'grid', gridTemplateColumns:'68px 1fr', gap:'20px', alignItems:'center', cursor:'default', transition:'all 0.3s', boxShadow:'var(--shadow-sm)' }}
              onMouseEnter={e => e.currentTarget.style.borderColor=s.color+'44'}
              onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}
            >
              <div style={{ textAlign:'center' }}>
                <div style={{ width:'42px', height:'42px', borderRadius:'var(--radius-sm)', background:s.colorDim, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'17px', marginBottom:'5px' }}>{s.icon}</div>
                <span style={{ fontSize:'11px', color:'var(--gray-4)', fontWeight:500 }}>{s.number}</span>
              </div>
              <div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'18px', fontWeight:700, color:'var(--white)', marginBottom:'6px', letterSpacing:'-0.3px' }}>{s.title}</h3>
                <p style={{ fontSize:'14px', color:'var(--gray-2)', lineHeight:1.65, marginBottom:'12px', maxWidth:'480px' }}>{s.desc}</p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'5px' }}>
                  {s.tags.map(tag => <span key={tag} style={{ fontSize:'11px', padding:'3px 10px', borderRadius:'var(--radius-pill)', background:s.colorDim, color:s.colorText, fontWeight:500 }}>{tag}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}