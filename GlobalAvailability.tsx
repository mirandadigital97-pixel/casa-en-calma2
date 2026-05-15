import React from 'react';
import { Globe } from 'lucide-react';
export function GlobalAvailability() {
  return (
    <section className="global-availability">
      <div className="container global-availability-inner">
        <div className="global-icon-wrap">
          <Globe strokeWidth={1.6} />
        </div>
        <div className="global-text">
          <h2 className="global-title">DISPONIBLE PARA TODO EL MUNDO</h2>
          <p className="global-sub">
            Paga en la moneda local de tu país · Conversión automática
          </p>
        </div>
      </div>
    </section>);

}