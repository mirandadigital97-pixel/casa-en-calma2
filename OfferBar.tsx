import React from 'react';
import { Leaf } from 'lucide-react';
const items = [
'Solo por hoy — 5 Bonos Gratis',
'Oferta Especial: $9.99',
'Acceso instantáneo',
'Garantía de 7 días',
'Cupos limitados'];

export function OfferBar() {
  // Duplicate the items so the loop is seamless
  const track = [...items, ...items];
  return (
    <div
      className="offer-bar"
      role="region"
      aria-label="Oferta de tiempo limitado">
      
      <div className="offer-bar-track">
        {track.map((text, i) =>
        <span className="offer-bar-item" key={i}>
            <Leaf className="offer-bar-leaf" />
            <span>{text}</span>
          </span>
        )}
      </div>
    </div>);

}