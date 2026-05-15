import React from 'react';
const bonuses = [
{
  n: 1,
  title: 'Bono #1 · Protocolo Anti-Procrastinación',
  price: '$17 USD',
  img: "/gpt-image-2_Premium_digital_mini-guide_mockup._A_tablet_screen_showing_a_clean_ebook_cover_t-0.jpg",
  alt: 'Mockup tablet — Protocolo Anti-Procrastinación'
},
{
  n: 2,
  title: 'Bono #2 · Guía TDAH & Mente Saturada',
  price: '$19 USD',
  img: "/gpt-image-2_Premium_digital_mini-guide_mockup._A_tablet_screen_showing_a_clean_ebook_cover_t-0_(1).jpg",
  alt: 'Mockup tablet — Guía TDAH & Mente Saturada'
},
{
  n: 3,
  title: 'Bono #3 · Reset de Emergencia 10 Min',
  price: '$17 USD',
  img: "/gpt-image-2_Premium_digital_mini-guide_mockup._A_smartphone_displaying_a_clean_guide_cover_t-0.jpg",
  alt: 'Mockup celular — Reset de Emergencia 10 Min'
},
{
  n: 4,
  title: 'Bono #4 · Rutinas a Prueba de Días Malos',
  price: '$19 USD',
  img: "/gpt-image-2_Premium_digital_mini-guide_mockup._A_tablet_or_e-reader_displaying_a_cover_title-0.jpg",
  alt: 'Mockup tablet — Rutinas a Prueba de Días Malos'
},
{
  n: 5,
  title: 'Bono #5 · Pack Checklists Visuales',
  price: '$9 USD',
  img: "/gpt-image-2_Premium_digital_product_mockup_showing_a_BUNDLE_three_printed_spanish_checklist_-0.jpg",
  alt: 'Bundle de 3 Checklists Esenciales impresos',
  featured: true
}];

export function BonusSection() {
  return (
    <section
      className="ebooks-section"
      style={{
        paddingTop: '32px'
      }}>
      
      <div
        className="container"
        style={{
          maxWidth: '700px',
          textAlign: 'center'
        }}>
        
        <h2>
          🎁 Además, con tu compra de{' '}
          <strong>
            <u>HOY</u>
          </strong>
          , te llevas{' '}
          <strong>
            <u>5 BONOS Exclusivos</u>
          </strong>{' '}
          GRATIS
        </h2>
        <p
          style={{
            fontSize: '14px',
            color: 'var(--mid)',
            marginBottom: '4px'
          }}>
          
          No es solo un método. Es un <strong>sistema completo</strong> para que
          sostengas la calma en tu hogar para siempre.
        </p>
      </div>

      <div
        className="bonus-grid"
        style={{
          maxWidth: '700px',
          margin: '18px auto 0'
        }}>
        
        {bonuses.map((b) =>
        <div
          key={b.n}
          className={`bonus-card-item ${b.featured ? 'bonus-card-featured' : ''}`}>
          
            <div className="bonus-img-wrap">
              <img src={b.img} alt={b.alt} className="bonus-img" />
            </div>
            <h3>{b.title}</h3>
            <div className="price-info">
              <span className="price-crossed">{b.price}</span>
              <span className="price-free">
                <strong>HOY GRATIS</strong>
              </span>
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          maxWidth: '520px',
          margin: '32px auto 0',
          background: 'linear-gradient(160deg, var(--sage-dark), #1a3324)',
          borderRadius: '14px',
          padding: '28px 20px'
        }}>
        
        <p
          style={{
            color: 'rgba(255,255,255,0.55)',
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            textAlign: 'center',
            marginBottom: '14px'
          }}>
          
          Resumen de valor
        </p>
        <div className="stack-table">
          <div className="stack-row">
            <span className="item-name">Casa en Calma — Método Completo</span>
            <span className="item-val">$47</span>
          </div>
          <div className="stack-row">
            <span className="item-name">
              Bono #1 · Protocolo Anti-Procrastinación
            </span>
            <span className="item-val">$17</span>
          </div>
          <div className="stack-row">
            <span className="item-name">
              Bono #2 · Guía TDAH & Mente Saturada
            </span>
            <span className="item-val">$19</span>
          </div>
          <div className="stack-row">
            <span className="item-name">
              Bono #3 · Reset de Emergencia 10 Min
            </span>
            <span className="item-val">$17</span>
          </div>
          <div className="stack-row">
            <span className="item-name">
              Bono #4 · Rutinas a Prueba de Días Malos
            </span>
            <span className="item-val">$19</span>
          </div>
          <div className="stack-row">
            <span className="item-name">
              Bono #5 · Pack Checklists Visuales
            </span>
            <span className="item-val">$9</span>
          </div>
        </div>
        <div className="stack-total">
          <span>Valor Total Real</span>
          <span className="total-price">$128 USD</span>
        </div>

        <div
          className="surprise-gifts-block"
          style={{
            margin: '22px auto 0'
          }}>
          
          <div className="title">Tu inversión hoy</div>
          <div className="value-price">$128 USD</div>
          <div className="free-text">
            <span>Oferta especial:</span>$9.99
          </div>
        </div>

        <a
          className="cta-button"
          href="https://pay.hotmart.com/B101424643A?checkoutMode=10"
          style={{
            marginTop: '20px'
          }}>
          
          ✦ SÍ, QUIERO MI ACCESO AHORA — $9.99
        </a>
        <p
          style={{
            color: 'rgba(255,255,255,0.35)',
            fontSize: '11px',
            textAlign: 'center',
            marginTop: '10px'
          }}>
          
          Pago único · Sin suscripciones · Acceso inmediato
        </p>
      </div>
    </section>);

}