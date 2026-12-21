'use client';

import { useEffect, useState } from 'react';

const mots = ['les capteurs', 'les objets', 'les données', 'les bâtiments', 'les machines'];

export default function Mots() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % mots.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="mot" key={i}>
      {mots[i]}
    </span>
  );
}
