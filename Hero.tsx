import React from 'react';
import { Carousel } from './Carousel';
import { BenefitCards } from './BenefitCards';
export function Hero() {
  return (
    <section
      className="gourmet-hero-final"
      style={{
        paddingBottom: 0,
        background: 'var(--sage-dark)'
      }}>
      
      <div
        className="container"
        style={{
          maxWidth: '520px'
        }}>
        
        <div
          className="hero-inner"
          style={{
            padding: '40px 0 0'
          }}>
          
          <span className="hero-pretag">
            ✦ Método Comprobado · Solo por Hoy · 5 Bonos Gratis Incluidos
          </span>
          <div className="main-promise">
            <h2>
              Recupera la <u>Calma en Tu Hogar</u> en Solo{' '}
              <u>15 Minutos al Día</u>
            </h2>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                marginBottom: '18px',
                fontSize: '13px',
                color: 'rgba(255,255,255,0.9)'
              }}>
              
              <span
                style={{
                  color: '#d4a44c',
                  letterSpacing: '2px'
                }}>
                
                ★★★★★
              </span>
              <span>Basado en +2,800 alumnas</span>
            </div>
          </div>

          <Carousel autoScroll>
            <div
              style={{
                height: '280px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--sage-dark)'
              }}>
              
              <img
                src="/c3a8c7a8-876a-4241-a38b-25b74467b65c.png"
                alt="Mockup del libro y tablet Casa en Calma"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block'
                }} />
              
            </div>
            <img
              src="/lucid-origin_A_serene_beautifully_organized_minimalist_living_room_corner._Beige_linen_sofa_w-0.jpg"
              alt="Espacio en calma — sala minimalista"
              style={{
                width: '100%',
                height: '280px',
                objectFit: 'cover',
                display: 'block'
              }} />
            
            <img
              src="/gpt-image-2_Flat_lay_top-down_photograph_of_a_neatly_organized_home_surface_\u2014_a_wooden_des-0.jpg"
              alt="Tu hogar ordenado — escritorio en calma"
              style={{
                width: '100%',
                height: '280px',
                objectFit: 'cover',
                display: 'block'
              }} />
            
          </Carousel>

          <div
            style={{
              maxWidth: '420px',
              margin: '-8px auto 22px auto'
            }}>
            
            <p>
              <strong>Sin rutinas perfectas. Sin empezar el lunes.</strong> Un
              sistema de micro-tareas diseñado para mentes que se agotan, que
              funciona en espacios reales y vidas reales,{' '}
              <u>sin presión ni culpa.</u>
            </p>
          </div>

          <a
            className="cta-button"
            href="https://pay.hotmart.com/B101424643A?checkoutMode=10"
            style={{
              marginBottom: '28px',
              maxWidth: '420px',
              animation: 'pulse-btn 1.8s infinite'
            }}>
            
            ✦ QUIERO MI CASA EN CALMA
          </a>
          <p
            style={{
              color: 'rgba(255,255,255,0.38)',
              fontSize: '11px',
              marginTop: '-16px',
              marginBottom: '28px'
            }}>
            
            Acceso instantáneo · Pago único · Garantía de 7 días
          </p>

          <BenefitCards />
        </div>
      </div>
    </section>);

}