import React from 'react';
import { ShieldCheck } from 'lucide-react';
export function GuaranteeSection() {
  return (
    <section className="guarantee-section">
      <div
        className="container"
        style={{
          maxWidth: '500px'
        }}>
        
        <h2>Compra 100% Sin Riesgos</h2>
        <p>
          Estamos tan seguras de que este sistema funciona que te ofrecemos 7
          días completos para probarlo. Si no ves resultados o simplemente no
          conectas con el método, escríbenos y te devolvemos el 100% de tu
          dinero — sin preguntas, sin drama, sin letras pequeñas.
        </p>
        <div className="guarantee-box">
          <ShieldCheck className="guarantee-icon" size={42} strokeWidth={1.5} />
          <div
            className="guarantee-text"
            style={{
              textAlign: 'left'
            }}>
            
            <h3>Garantía "Ámalo o Te Lo Devuelvo" 💚</h3>
            <p>7 días para probar sin ningún riesgo</p>
          </div>
        </div>
      </div>
    </section>);

}