import React from 'react';
import { Smartphone } from 'lucide-react';
const reviews = [
{
  avatar:
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
  name: 'Valentina R., 34 años · Ciudad de México',
  text:
  <>
        "Llevo más de dos meses y es la primera vez en mi vida que siento que el
        orden es algo que puedo <strong>sostener de verdad</strong>. Porque
        nunca me piden la perfección que sé que no puedo dar."
      </>

},
{
  avatar:
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80',
  name: 'Sofía M., 29 años · Buenos Aires',
  text:
  <>
        "La estrategia del reset visual lo cambió todo. No ordeno perfecto. Pero
        tengo tres rincones que siempre están despejados y eso cambió
        completamente <strong>cómo me siento cuando llego a casa.</strong>"
      </>

},
{
  avatar:
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
  name: 'Daniela C., 38 años · Bogotá · Madre de 2',
  text:
  <>
        "Tengo dos hijos y trabajo desde casa. Con el Reset de Emergencia, en 10
        minutos mi espacio pasa de desastre total a{' '}
        <strong>algo que puedo tolerar.</strong> Es suficiente. Y eso me
        libera."
      </>

},
{
  avatar:
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=150&q=80',
  name: 'Carolina P., 31 años · Lima',
  text:
  <>
        "El bono de TDAH fue lo que me convenció. Siento que finalmente{' '}
        <strong>hay un método hecho para mí</strong>, no para alguien que ya
        tiene todo bajo control. Gracias de verdad."
      </>

}];

export function Testimonials() {
  return (
    <section className="testimonials">
      <div
        className="container"
        style={{
          maxWidth: '700px'
        }}>
        
        <h2
          style={{
            fontSize: '22px',
            lineHeight: '1.4'
          }}>
          
          Únete a más de 2,800 mujeres que ya transformaron su hogar <br />
          <span
            style={{
              fontSize: '18px'
            }}>
            
            ★★★★★
          </span>
        </h2>

        <section
          id="reviews-compact"
          style={{
            padding: 0
          }}>
          
          <div className="rvc-list">
            {reviews.map((r, i) =>
            <div className="rvc-item" key={i}>
                <div className="rvc-header">
                  <img
                  className="testimonial-avatar"
                  src={r.avatar}
                  alt={r.name} />
                
                  <div className="rvc-content">
                    <div className="rvc-name">{r.name}</div>
                    <div className="rvc-rating">★★★★★</div>
                  </div>
                </div>
                <p className="rvc-text">{r.text}</p>
              </div>
            )}
          </div>
        </section>

        <div className="testimonial-gif-container">
          <h2>Mira Casa en Calma por dentro 📲</h2>
          <div
            className="testimonial-img"
            style={{
              boxShadow: 'none',
              background: 'transparent'
            }}>
            
            <video
              src="/Design sem nome (1).mp4"
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: '100%',
                maxWidth: '340px',
                display: 'block',
                margin: '0 auto',
                mixBlendMode: 'multiply'
              }} />
            
          </div>
        </div>
      </div>
    </section>);

}