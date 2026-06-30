export default function ArticleHero() {
  return (
    <article className="article-hero" id="ultimas">
      <h1>
        Ultima hora: una cadena de errores menores en despliegues de apps financieras desata
        una tormenta de caidas, hotfixes improvisados y decisiones de arquitectura que
        comprometen la experiencia de millones de usuarios en tiempo real
      </h1>

      <img
        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=100&w=8000"
        alt="Portada de la noticia principal con un escritorio lleno de codigo"
      />

      <p className="hero-kicker">
        Analizamos como una serie de microfallos escalo hasta convertirse en un incidente de
        rendimiento global.
      </p>
    </article>
  );
}
