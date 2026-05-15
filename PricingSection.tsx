import React from 'react';
import {
  Shield,
  Zap,
  RotateCcw,
  Leaf,
  CreditCard,
  ShieldCheck } from
'lucide-react';
import { useCountdown } from '../hooks/useCountdown';
export function PricingSection() {
  const timeLeft = useCountdown();
  const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const s = String(timeLeft % 60).padStart(2, '0');
  return (
    <section
      className="hero"
      id="comprar"
      style={{
        paddingTop: 0,
        paddingBottom: 0,
        background: 'var(--sage-dark)'
      }}>
      
      <div
        className="container"
        style={{
          maxWidth: '500px',
          paddingTop: '32px',
          paddingBottom: '32px'
        }}>
        
        <div
          className="hero-image"
          style={{
            background: 'transparent',
            boxShadow: 'none',
            minHeight: 'unset'
          }}>
          
          <img
            src="/gpt-image-2_Premium_digital_product_mockup_of_an_ebook_called_Casa_en_Calma_._Multiple_devic-0.jpg"
            alt="Mockup de Casa en Calma — laptop, tablet, teléfono y libro sobre escritorio"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '10px'
            }} />
          
        </div>

        <div className="product-title-block">
          <p
            className="product-downloads"
            style={{
              color: 'var(--sage-light)'
            }}>
            
            ACCESO DE POR VIDA · DIGITAL · INMEDIATO
          </p>
          <h1
            className="product-main-title"
            style={{
              color: 'white'
            }}>
            
            🏡 Casa en Calma — Método Completo + 5 Bonos Exclusivos
          </h1>
        </div>

        <div className="offer-box">
          <div className="price-comparison">
            <div className="price-old">Precio regular: $47 USD</div>
            <div className="price-new">Hoy $9.99</div>
            <div className="savings">AHORRAS $37 USD</div>
          </div>
          <p className="launch-note">
            Oferta especial para las próximas <strong>200 compradoras</strong>
          </p>
          <div className="trust-signals">
            <div className="trust-signal-item">
              <Shield /> Compra Segura
            </div>
            <div className="trust-signal-item">
              <Zap /> Acceso Instantáneo
            </div>
            <div className="trust-signal-item">
              <RotateCcw /> 7 días garantía
            </div>
          </div>
        </div>

        <div className="offer-warning-enhanced">
          <h3>
            <Leaf /> ¡OFERTA SOLO POR HOY!
          </h3>
          <p>
            Tu acceso con los 5 BONOS de REGALO está reservado solo por los
            próximos minutos. ¡No pierdas esta oportunidad de transformar tu
            hogar!
          </p>
          <div className="countdown-label-text">La oferta termina en:</div>
          <div className="countdown-timer-enhanced">
            <div className="countdown-segment">
              <div className="countdown-number">{m}</div>
              <div className="countdown-label">Min</div>
            </div>
            <div className="countdown-segment">
              <div className="countdown-number">{s}</div>
              <div className="countdown-label">Seg</div>
            </div>
          </div>
          <div className="final-savings">AHORRAS $37 USD</div>
        </div>

        <a
          className="cta-button"
          href="https://pay.hotmart.com/B101424643A?checkoutMode=10">
          
          ✦ QUIERO MI CASA EN CALMA — $9.99
        </a>

        <div className="guarantee-box">
          <ShieldCheck className="guarantee-icon" size={42} strokeWidth={1.5} />
          <div
            className="guarantee-text"
            style={{
              textAlign: 'left'
            }}>
            
            <h3>Garantía "Ámalo o Te Lo Devuelvo" 💚</h3>
            <p>
              <strong>7 días</strong> para probarlo sin ningún riesgo.
              Devolución del 100%, sin preguntas.
            </p>
          </div>
        </div>

        <div className="payment-methods">
          <div className="payment-placeholder">
            <CreditCard
              style={{
                color: '#1a1f71'
              }} />
            
            <CreditCard
              style={{
                color: '#eb001b'
              }} />
            
            <CreditCard
              style={{
                color: '#003087'
              }} />
            
            <CreditCard
              style={{
                color: '#635bff'
              }} />
            
          </div>
        </div>
      </div>
    </section>);

}