import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext';

const t = {
  en: {
    eyebrow: "Contact",
    heading: 'Tell me about',
    headingAccent: 'your project.',
    sub: "Whether it's a website, content, or a creative idea that's still taking shape, I'd love to hear about it.",
    fields: [
      { name:'name',    label:'Your name',  type:'text',  placeholder:'Mara Castro'         },
      { name:'email',   label:'Your email', type:'email', placeholder:'mara@example.com'   },
    ],
    messageLabel: 'Tell me about your project',
    messagePlaceholder: "Hi Mara, I need a website for...",
    send: 'Send message →',
    successTitle: 'Message sent!',
    successSub: "Thanks for reaching out. I'll get back to you soon.",
    socials: [
      {
        label:'LinkedIn',
        href:'https://www.linkedin.com/in/mara-castro-27444018a/'
      },
      {
        label:'WhatsApp',
        href:'https://wa.me/525530138420?text=Hi%20Mara,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.'
      },
    ],
  },
  es: {
    eyebrow: 'Contacto',
    heading: 'Hablemos de',
    headingAccent: 'tu proyecto.',
    sub: "Ya sea una página web, contenido para redes o una idea que aún está tomando forma, me encantará conocerla.",
    fields: [
      { name:'name',    label:'Tu nombre', type:'text',  placeholder:'Mara Castro'         },
      { name:'email',   label:'Tu email',  type:'email', placeholder:'mara@ejemplo.com'    },
    ],
    messageLabel: 'Cuéntame tu proyecto',
    messagePlaceholder: 'Hola Mara, necesito un sitio web para...',
    send: 'Enviar mensaje →',
    successTitle: '¡Mensaje enviado!',
    successSub: 'Gracias por escribirme. Te respondo pronto.',
    socials: [
      {
        label:'LinkedIn',
        href:'https://www.linkedin.com/in/mara-castro-27444018a/'
      },
      {
        label:'WhatsApp',
        href:'https://wa.me/525530138420?text=Hola%20Mara,%20vi%20tu%20portafolio%20y%20me%20gustaría%20hablar%20sobre%20un%20proyecto.'
      },
    ],
  },
};

const inputStyle = {
  width:'100%', background:'var(--bg-card)', border:'1px solid var(--border-2)',
  borderRadius:'var(--radius-sm)', padding:'12px 15px', fontSize:'14px',
  color:'var(--white)', fontFamily:'var(--font-body)', outline:'none',
  transition:'border-color 0.2s, box-shadow 0.2s', boxShadow:'var(--shadow-sm)',
};

export default function Contact() {
  const { lang } = useLang();
  const txt = t[lang];
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const [sent, setSent] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        'https://formspree.io/f/mgoqrwgy',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        }
      );
      if (response.ok) {
        setSent(true);
        setForm({
          name: '',
          email: '',
          message: '',
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section id="contact" style={{ padding:'100px 40px', borderTop:'1px solid var(--border)' }}>
      <div style={{ maxWidth:'640px', margin:'0 auto' }}>
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }} style={{ textAlign:'center', marginBottom:'52px' }}>
          <p style={{ fontSize:'11px', color:'var(--gray-3)', letterSpacing:'2.5px', textTransform:'uppercase', fontWeight:500, marginBottom:'12px' }}>{txt.eyebrow}</p>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(32px,5vw,54px)', fontWeight:700, color:'var(--white)', letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:'14px' }}>
            {txt.heading}<br/><span style={{ color:'var(--accent-text)' }}>{txt.headingAccent}</span>
          </h2>
          <p style={{ fontSize:'15px', color:'var(--gray-2)', lineHeight:1.7 }}>{txt.sub}</p>
        </motion.div>

        {!sent ? (
          <motion.form initial={{ opacity:0,y:22 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.6, delay:0.15 }}
            onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'14px' }}
          >
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }} className="form-row">
              {txt.fields.map(f => (
                <div key={f.name}>
                  <label style={{ fontSize:'12px', color:'var(--gray-2)', display:'block', marginBottom:'6px', fontWeight:500 }}>{f.label}</label>
                  <input type={f.type} name={f.name} placeholder={f.placeholder} value={form[f.name]} onChange={handleChange} required style={inputStyle}
                    onFocus={e => { e.target.style.borderColor='var(--accent)'; e.target.style.boxShadow='0 0 0 3px var(--accent-dim)'; }}
                    onBlur={e => { e.target.style.borderColor='var(--border-2)'; e.target.style.boxShadow='var(--shadow-sm)'; }}
                  />
                </div>
              ))}
            </div>
            <div>
              <label style={{ fontSize:'12px', color:'var(--gray-2)', display:'block', marginBottom:'6px', fontWeight:500 }}>{txt.messageLabel}</label>
              <textarea name="message" placeholder={txt.messagePlaceholder} value={form.message} onChange={handleChange} required rows={5}
                style={{ ...inputStyle, resize:'vertical' }}
                onFocus={e => { e.target.style.borderColor='var(--accent)'; e.target.style.boxShadow='0 0 0 3px var(--accent-dim)'; }}
                onBlur={e => { e.target.style.borderColor='var(--border-2)'; e.target.style.boxShadow='var(--shadow-sm)'; }}
              />
            </div>
            <motion.button type="submit" whileHover={{ scale:1.02,y:-1,boxShadow:'var(--shadow-accent)' }} whileTap={{ scale:0.97 }}
              style={{ background:'var(--accent)', color:'#fff', border:'none', padding:'14px', borderRadius:'var(--radius-pill)', fontSize:'14px', fontWeight:500, cursor:'pointer', marginTop:'4px', transition:'box-shadow 0.2s' }}
            >{txt.send}</motion.button>
          </motion.form>
        ) : (
          <motion.div initial={{ opacity:0,scale:0.95 }} animate={{ opacity:1,scale:1 }}
            style={{ background:'var(--green-dim)', border:'1px solid rgba(62,207,142,0.22)', borderRadius:'var(--radius-lg)', padding:'44px 36px', textAlign:'center' }}
          >
            <div style={{ width:'48px',height:'48px',borderRadius:'50%',background:'rgba(62,207,142,0.12)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px',fontSize:'20px' }}>✓</div>
            <h3 style={{ fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:700, color:'var(--white)', marginBottom:'8px' }}>{txt.successTitle}</h3>
            <p style={{ fontSize:'14px', color:'var(--green-text)' }}>{txt.successSub}</p>
          </motion.div>
        )}

        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:0.3 }}
          style={{ marginTop:'44px', display:'flex', justifyContent:'center', gap:'10px', flexWrap:'wrap' }}
        >
          {txt.socials.map(s => (
            <motion.a key={s.label} href={s.href} target="_blank" rel="noreferrer" whileHover={{ y:-2 }}
              style={{ fontSize:'12px', color:'var(--gray-2)', border:'1px solid var(--border-2)', padding:'8px 18px', borderRadius:'var(--radius-pill)', background:'var(--bg-card)', transition:'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color='var(--white)'}
              onMouseLeave={e => e.currentTarget.style.color='var(--gray-2)'}
            >{s.label} ↗</motion.a>
          ))}
        </motion.div>
      </div>
      <style>{`@media(max-width:560px){.form-row{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}