'use client';

import { useEffect, useState } from 'react';

// Petit clin d'œil au projet de détection d'incendie :
// des valeurs de capteurs qui bougent, et un bouton pour simuler un départ de feu.
export default function Capteurs() {
  const [t, setT] = useState(0);
  const [feu, setFeu] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setT((x) => x + 1), 1200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!feu) return;
    const id = setTimeout(() => setFeu(false), 4000);
    return () => clearTimeout(id);
  }, [feu]);

  const bruit = (base: number, amp: number, k: number) =>
    (base + Math.sin(t * 0.9 + k) * amp + Math.sin(t * 2.3 + k) * amp * 0.3).toFixed(1);

  const temp = feu ? (58 + (t % 5) * 3.1).toFixed(1) : bruit(24, 0.6, 1);
  const hum = feu ? '22.4' : bruit(61, 1.5, 2);
  const co2 = feu ? '1850' : bruit(430, 8, 3).split('.')[0];

  return (
    <div id="simulation" className={`capteurs ${feu ? 'alerte' : ''}`}>
      <div className="capteurs-tete">
        <span className="voyant" /> capteurs.log
      </div>
      <dl>
        <div><dt>température</dt><dd>{temp} °C</dd></div>
        <div><dt>humidité</dt><dd>{hum} %</dd></div>
        <div><dt>CO₂</dt><dd>{co2} ppm</dd></div>
        <div><dt>flamme</dt><dd>{feu ? 'DÉTECTÉE' : 'non'}</dd></div>
      </dl>
      <button type="button" onClick={() => setFeu(true)} disabled={feu}>
        {feu ? '⚠ alerte envoyée au téléphone' : 'simuler un départ de feu'}
      </button>
    </div>
  );
}
