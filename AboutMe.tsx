import React from 'react';
export function AboutMe() {
  return (
    <section className="about-me-section">
      <div
        className="container"
        style={{
          maxWidth: '640px'
        }}>
        
        <p className="section-label">Quién soy</p>
        <div className="about-me-card">
          <img
            className="about-me-photo"
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
            alt="Camila — creadora de Casa en Calma" />
          
          <div className="about-me-content">
            <h2
              style={{
                textAlign: 'left',
                marginBottom: '12px',
                fontSize: '22px'
              }}>
              
              Hola, soy Camila
            </h2>
            <h2
              style={{
                display: 'none'
              }}>
            </h2>
            <p>
              Hace tres años vivía atrapada en un caos invisible: pilas de ropa,
              cajones explotados, una mente saturada que no podía parar. Probé
              todos los métodos — Marie Kondo, Pinterest, hojas de Excel — y
              todos me fallaron. Hasta que entendí que{' '}
              <strong>el problema no era yo, era el método.</strong> Diseñé Casa
              en Calma para mujeres como tú y como yo: con vidas reales, mentes
              ocupadas y casas vivas. <u>Sin perfeccionismo. Sin culpa.</u> Solo
              un sistema que funciona.
            </p>
            <p className="about-me-signature">
              — Camila, creadora de Casa en{' '}
              <span
                style={{
                  whiteSpace: 'nowrap'
                }}>
                
                Calma 🌿
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>);

}