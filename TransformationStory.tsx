import React from 'react';
import { Quote } from 'lucide-react';
export function TransformationStory() {
  return (
    <section className="transformation-story-section">
      <div
        className="container"
        style={{
          maxWidth: '640px'
        }}>
        
        <p className="section-label">Una historia real</p>
        <h2>De "no puedo más" a respirar en casa otra vez</h2>

        <div className="story-card">
          <Quote className="story-quote-icon" size={32} />

          <p className="story-paragraph">
            <strong>Mariana, 36 años, dos hijos.</strong> Llegaba cada día a
            casa con el estómago apretado. El comedor era el depósito de
            mochilas, el lavadero rebalsaba, el dormitorio ya no se podía abrir
            sin pisar algo. Llevaba dos años así.
          </p>

          <div className="story-divider">
            <span>↓</span>
          </div>

          <p className="story-paragraph">
            La primera semana con Casa en Calma eligió solo{' '}
            <strong>tres puntos</strong>: la mesa del comedor, la silla del
            cuarto y el cajón de la cocina. <u>15 minutos al día.</u> Sin tocar
            nada más.
          </p>

          <p className="story-paragraph">
            Al <strong>día 21</strong>, los tres puntos seguían despejados. Al
            mes, su hija de 8 años empezó a guardar su mochila sola — copiando
            lo que veía.
          </p>

          <div className="story-highlight">
            <p>
              "Mariana no transformó su casa.
              <br />
              Transformó el primer punto donde su mente{' '}
              <strong>volvió a respirar</strong>."
            </p>
          </div>
        </div>
      </div>
    </section>);

}