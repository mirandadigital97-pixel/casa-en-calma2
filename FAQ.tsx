import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';
const faqData = [
{
  q: '🏡 ¿Cómo recibo el programa? ¿Me llega algo físico?',
  a: 'Todo es <strong>100% digital.</strong> Al completar tu compra, recibes un correo con tu link de acceso instantáneo. Funciona desde el teléfono, tablet o computadora. Sin espera, sin envíos, sin complicaciones.'
},
{
  q: '❓ ¿Sirve si nunca he podido sostener el orden antes?',
  a: '<strong>Especialmente para ese caso.</strong> Casa en Calma fue diseñado para situaciones reales y complejas — no para casas de revista. Si tu punto de partida es caótico, el sistema de micro-tareas te da exactamente el camino que necesitas.'
},
{
  q: '💳 ¿Es pago único o tiene cargos mensuales?',
  a: '<strong>Pago único de $9.99 USD.</strong> Sin suscripciones, sin sorpresas, sin cargos adicionales. Una vez que accedes, el contenido es tuyo de por vida.'
},
{
  q: '⚡ ¿Funciona si tengo TDAH o mente saturada?',
  a: 'Sí, y para eso existe el <strong>Bono #2 — Guía TDAH & Mente Saturada</strong>, con adaptaciones específicas si tu mente se dispersa, te paraliza o simplemente funciona diferente. El sistema fue pensado para esto.'
},
{
  q: '🛡 ¿Y si no me funciona?',
  a: 'Tu compra está protegida por <strong>7 días de garantía total.</strong> Si por cualquier razón no estás satisfecha, escríbenos y te devolvemos el 100% de tu dinero — sin preguntas, sin drama.'
}];

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <section className="faq-section">
      <div
        className="container"
        style={{
          maxWidth: '500px'
        }}>
        
        <h2>🍃 Preguntas Frecuentes</h2>
        <div className="faq-container">
          {faqData.map((item, index) =>
          <div className="faq-item" key={index}>
              <div
              className={`faq-question ${activeIndex === index ? 'active' : ''}`}
              onClick={() => toggle(index)}>
              
                {item.q}
              </div>
              <div
              className="faq-answer"
              style={{
                maxHeight: activeIndex === index ? '500px' : '0'
              }}>
              
                <div
                className="faq-answer-content"
                dangerouslySetInnerHTML={{
                  __html: `<p>${item.a}</p>`
                }} />
              
              </div>
            </div>
          )}
        </div>
        <a
          className="cta-button"
          href="https://pay.hotmart.com/B101424643A?checkoutMode=10"
          style={{
            marginTop: '22px'
          }}>
          
          ✦ QUIERO MI CASA EN CALMA — $9.99
        </a>
        <div className="payment-methods">
          <div className="payment-placeholder">
            <CreditCard
              style={{
                color: '#8c7f72',
                width: '28px',
                height: '28px'
              }} />
            
            <CreditCard
              style={{
                color: '#8c7f72',
                width: '28px',
                height: '28px'
              }} />
            
            <CreditCard
              style={{
                color: '#8c7f72',
                width: '28px',
                height: '28px'
              }} />
            
          </div>
        </div>
      </div>
    </section>);

}