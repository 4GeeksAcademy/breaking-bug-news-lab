import ArticleHero from "./components/ArticleHero";
import LiveComments from "./components/LiveComments";
import NavbarAndAd from "./components/NavbarAndAd";

export default function HomePage() {
  return (
    <main className="news-page">
      <NavbarAndAd />

      <ArticleHero />

      <section className="article-body" id="tecnologia">
        <p>
          Fuentes internas revelan que el incidente comenzo con una migracion aparentemente
          menor que nunca fue validada bajo carga real. El sistema aguanto unos minutos, pero
          luego la latencia se disparo y los clientes empezaron a reportar bloqueos.
        </p>
        <p>
          La cadena de dependencias cruzadas y scripts manuales para mitigar errores produjo
          una degradacion sostenida de la experiencia. Cada intento de arreglo genero un nuevo
          cuello de botella en produccion.
        </p>
        <p>
          En este laboratorio, reproducimos decisiones de implementacion deficientes para que
          puedas medir Core Web Vitals y corregir progresivamente cada problema.
        </p>
      </section>

      <LiveComments />
    </main>
  );
}
