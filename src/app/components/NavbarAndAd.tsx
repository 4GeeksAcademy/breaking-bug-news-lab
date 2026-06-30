"use client";

import { useEffect, useState } from "react";

export default function NavbarAndAd() {
  const [adStage, setAdStage] = useState(0);

  useEffect(() => {
    const firstTimerId = window.setTimeout(() => {
      setAdStage(1);
    }, 1500);

    const secondTimerId = window.setTimeout(() => {
      setAdStage(2);
    }, 3000);

    return () => {
      window.clearTimeout(firstTimerId);
      window.clearTimeout(secondTimerId);
    };
  }, []);

  return (
    <header className="site-header">
      {adStage > 0 ? (
        <div className={`ad-banner ad-stage-${adStage}`}>
          <p>Publicidad patrocinada: Aprende a duplicar tus ingresos en 7 dias.</p>
          {adStage === 2 ? (
            <p>Oferta relampago: descarga gratis el reporte premium antes de medianoche.</p>
          ) : null}
          <a href="#">Haz clic para saber mas</a>
        </div>
      ) : null}

      <nav className="top-nav" aria-label="Navegacion principal">
        <p className="logo">Breaking Bug News</p>
        <ul>
          <li>
            <a href="#ultimas">Ultimas</a>
          </li>
          <li>
            <a href="#tecnologia">Tecnologia</a>
          </li>
          <li>
            <a href="#opiniones">Opiniones</a>
          </li>
          <li>
            <a href="#suscripcion">Suscripcion</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
