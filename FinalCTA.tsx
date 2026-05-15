import React from 'react';
import { Shield, Zap, Leaf } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';
export function FinalCTA() {
  const timeLeft = useCountdown();
  const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const s = String(timeLeft % 60).padStart(2, '0');
  return (
    <section className="offer-section">
      <div
        className="container"
        style={{
          maxWidth: '500px'
        }}>
        
        <h2>¡Tu Acceso Inmediato a Casa en Calma!</h2>
        <p>
          Un único pago de $9.99. El método completo + 5 bonos exclusivos +
          garantía de 7 días. Empieza hoy.
        </p>

        <div
          className="hero-image"
          style={{
            margin: '20px auto',
            maxWidth: '440px',
            background: 'transparent',
            boxShadow: 'none',
            minHeight: 'unset'
          }}>
          
          <img
            src="/e7823d84-0fa3-495f-a41c-d65ce532d614.jpg"
            alt="Casa en Calma — libro y los 5 bonos: Protocolo Anti-Procrastinación, TDAH & Mente Saturada, Rutinas a Prueba de Días Malos, Checklists Esenciales y Reset de Emergencia 10 Min"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '12px'
            }} />
          
        </div>

        <div className="product-title-block">
          <p className="product-downloads">
            ACCESO DE POR VIDA · DIGITAL · INMEDIATO
          </p>
          <h1 className="product-main-title">
            🏡 Casa en Calma — Método Completo + 5 Bonos
          </h1>
        </div>

        <div className="offer-box">
          <div className="price-comparison">
            <div className="price-old">Precio regular: $47 USD</div>
            <div className="price-new">Hoy $9.99</div>
            <div className="savings">OFERTA ESPECIAL</div>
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
          </div>
        </div>

        <div className="offer-warning-enhanced">
          <h3>
            <Leaf /> ¡OFERTA SOLO POR HOY!
          </h3>
          <p>
            Tu acceso con los 5 BONOS de REGALO está reservado solo por los
            próximos minutos.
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
        </div>

        <a
          className="cta-button"
          href="https://pay.hotmart.com/B101424643A?checkoutMode=10">
          
          ✦ ASEGURAR MI LUGAR AHORA — $9.99
        </a>

        <p
          style={{
            color: 'rgba(255,255,255,0.3)',
            fontSize: '11px',
            textAlign: 'center',
            marginTop: '10px'
          }}>
          
          🔒 Pago 100% seguro y encriptado · Garantía de 7 días incluida
        </p>
      </div>
    </section>);

}