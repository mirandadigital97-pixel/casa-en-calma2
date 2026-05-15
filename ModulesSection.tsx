import React from 'react';
export function ModulesSection() {
  return (
    <section
      className="ebooks-section"
      style={{
        paddingTop: '8px'
      }}>
      
      <div
        className="container"
        style={{
          maxWidth: '700px'
        }}>
        
        <h2>🌿 ¿Qué encontrarás en Casa en Calma?</h2>
        <div className="ebook-grid">
          <div className="ebook-card">
            <img
              src="/gpt-image-2_Close-up_flat_lay_of_a_simple_handwritten_checklist_in_spanish_on_a_white_notebo-0_(1).jpg"
              alt="Cuaderno con plan de micro-tareas y timer"
              style={{
                width: '100%',
                height: '180px',
                objectFit: 'cover',
                display: 'block',
                borderRadius: '10px 10px 0 0'
              }} />
            
            <div className="ebook-content">
              <span className="ebook-number">Módulo 1</span>
              <h3 className="ebook-title">
                <strong>Micro-Tareas: El Inicio Más Bajo Posible</strong>
              </h3>
              <p>
                Cada acción está fragmentada en pasos tan pequeños que tu
                cerebro no puede justificar posponerlos.
              </p>
              <ul>
                <li>15 minutos al día, resultados reales</li>
                <li>Sin fuerza de voluntad</li>
                <li>Funciona desde el primer día</li>
              </ul>
            </div>
          </div>

          <div className="ebook-card">
            <img
              src="/lucid-origin_Before-and-after_style_flat_lay_or_a_single_organized_vignette_a_small_tray_or_s-0.jpg"
              alt="Bandeja minimalista con plantita en pared verde — reset visual"
              style={{
                width: '100%',
                height: '180px',
                objectFit: 'cover',
                display: 'block',
                borderRadius: '10px 10px 0 0'
              }} />
            
            <div className="ebook-content">
              <span className="ebook-number">Módulo 2</span>
              <h3 className="ebook-title">
                <strong>Reset Visual: Calma Mental en Minutos</strong>
              </h3>
              <p>
                Identifica los 3 puntos que más ansiedad te generan y trabájalos
                primero para experimentar calma inmediata.
              </p>
              <ul>
                <li>Neurociencia aplicada a tu espacio</li>
                <li>Método de puntos críticos</li>
                <li>Resultados aunque el resto no esté perfecto</li>
              </ul>
            </div>
          </div>

          <div className="ebook-card">
            <img
              src="/lucid-origin_A_cozy_real-feeling_small_apartment_corner_or_compact_living_space_neatly_organi-0.jpg"
              alt="Rincón ordenado de apartamento pequeño"
              style={{
                width: '100%',
                height: '180px',
                objectFit: 'cover',
                display: 'block',
                borderRadius: '10px 10px 0 0'
              }} />
            
            <div className="ebook-content">
              <span className="ebook-number">Módulo 3</span>
              <h3 className="ebook-title">
                <strong>Funciona Con Lo Que Tienes</strong>
              </h3>
              <p>
                Sin comprar organizadores. Sin un apartamento enorme. Sin
                energía infinita. Adaptado a tu vida real.
              </p>
              <ul>
                <li>Funciona en casas con niños</li>
                <li>Para espacios pequeños y cuartos compartidos</li>
                <li>El sistema se adapta a ti</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>);

}