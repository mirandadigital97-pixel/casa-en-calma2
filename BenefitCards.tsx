import React from 'react';
import { UserX, XCircle, ArrowDown, Star, CheckCircle2 } from 'lucide-react';
export function BenefitCards() {
  return (
    <>
      <div
        className="benefit-card pain-card"
        style={{
          marginBottom: 0
        }}>
        
        <div className="benefit-header">
          <h3>
            <UserX />
            ¿Te sientes identificada?
          </h3>
        </div>
        <div className="benefit-list">
          <div className="benefit-item">
            <XCircle />
            <span>
              Trabajas todo el día y al llegar{' '}
              <strong>solo quieres descansar</strong>, pero te espera un
              "segundo turno" interminable de tareas domésticas.
            </span>
          </div>
          <div className="benefit-item">
            <XCircle />
            <span>
              Sientes que <strong>eres la única que limpia</strong> y que si tú
              no te ocupas, la casa simplemente se viene abajo.
            </span>
          </div>
          <div className="benefit-item">
            <XCircle />
            <span>
              Te distraes rápido: vas a guardar algo al cuarto, ves otra cosa
              desordenada, y terminas{' '}
              <strong>sin terminar ninguna de las dos.</strong>
            </span>
          </div>
          <div className="benefit-item">
            <XCircle />
            <span>
              Entras a casa y en vez de relajarte,{' '}
              <strong>la ansiedad sube de golpe</strong> — el desorden te agota
              antes de empezar.
            </span>
          </div>
          <div className="benefit-item">
            <XCircle />
            <span>
              Probaste Pinterest, el método KonMari y mil tutoriales.{' '}
              <strong>Todos te duraron 3 días.</strong>
            </span>
          </div>
          <div className="benefit-item">
            <XCircle />
            <span>
              Sientes que el desorden refleja el caos de tu mente,{' '}
              <strong>y eso te genera culpa cada día.</strong>
            </span>
          </div>
        </div>
      </div>

      <div
        className="transformation-divider"
        style={{
          paddingTop: '16px'
        }}>
        
        <ArrowDown />
        <ArrowDown />
        <ArrowDown />
      </div>

      <div
        className="benefit-card gain-card"
        style={{
          marginBottom: '28px'
        }}>
        
        <div className="benefit-header">
          <h3>
            <Star />
            Con Casa en Calma vas a lograr…
          </h3>
        </div>
        <div className="benefit-list">
          <div className="benefit-item">
            <CheckCircle2 />
            <span>
              <strong>Recuperar el control de tu hogar</strong> sin necesitar
              energía infinita, ni un apartamento enorme, ni días{' '}
              <span
                style={{
                  whiteSpace: 'nowrap'
                }}>
                
                libres. ✨
              </span>
            </span>
          </div>
          <div className="benefit-item">
            <CheckCircle2 />
            <span>
              <strong>Sentir calma mental real en minutos</strong> trabajando
              solo los 3 puntos de tu casa que más ansiedad te{' '}
              <span
                style={{
                  whiteSpace: 'nowrap'
                }}>
                
                generan. 🌿
              </span>
            </span>
          </div>
          <div className="benefit-item">
            <CheckCircle2 />
            <span>
              <strong>Sostener el orden por primera vez</strong> con
              micro-tareas tan pequeñas que tu cerebro no puede justificar
              <span
                style={{
                  whiteSpace: 'nowrap'
                }}>
                
                {' '}
                posponerlas. 🏡
              </span>
            </span>
          </div>
          <div className="benefit-item">
            <CheckCircle2 />
            <span>
              <strong>Entrar a tu casa y respirar</strong> — sin ansiedad, sin
              culpa, con la sensación de que tu hogar es tu{' '}
              <span
                style={{
                  whiteSpace: 'nowrap'
                }}>
                
                refugio. 💚
              </span>
            </span>
          </div>
        </div>
      </div>
    </>);

}