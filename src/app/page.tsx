const projets = [
  {
    titre: "Détection d'incendies (IoT)",
    role: 'Mobile & IoT',
    logo: '/images/fire_logo.png',
    points: [
      "Capteurs reliés à une application mobile qui signale un départ de feu",
      'Alerte envoyée en temps réel au téléphone',
    ],
  },
  {
    titre: 'ChronoCarto',
    role: 'Full-stack',
    logo: '/images/chrono_carto_logo.png',
    lien: 'https://www.chronocarto.tn',
    points: [
      'Plateforme web pour gérer les cours d’un établissement',
      'Planning et messagerie entre enseignants et étudiants',
      'Quiz en ligne et suivi de la progression',
    ],
  },
];

const competences = [
  { domaine: 'IoT / embarqué', liste: 'capteurs, microcontrôleurs' },
  { domaine: 'Mobile', liste: 'Flutter, Dart, Android Studio' },
  { domaine: 'Web', liste: 'HTML, CSS, JavaScript, React, Next.js, PHP' },
  { domaine: 'Bases de données', liste: 'SQL, MySQL' },
  { domaine: 'Fonctionnel', liste: 'OCaml' },
  { domaine: 'Langues', liste: 'arabe, français, anglais, espagnol' },
];

export default function Home() {
  return (
    <main className="page">
      <header>
        <h1>Mehdi El Abed</h1>
        <p className="sous-titre">
          Étudiant en Master de Recherche en Informatique — Systèmes Pervasifs Intelligents
        </p>
        <p className="contact">
          <a href="mailto:mehdielabed86@gmail.com">mehdielabed86@gmail.com</a>
          <span>·</span>
          <a href="https://github.com/KDB152">github.com/KDB152</a>
          <span>·</span>
          Ksibet Sousse, Tunisie
        </p>
      </header>

      <section>
        <h2>À propos</h2>
        <p>
          Après une licence en ingénierie des systèmes informatiques (spécialité IoT) à
          l’ISITCom Hammam Sousse, je fais maintenant un master de recherche sur les
          systèmes pervasifs intelligents. J’aime les projets où il faut tout faire : brancher
          les capteurs, programmer la carte, puis construire l’application qui utilise les
          données. Je m’intéresse surtout aux systèmes sensibles au contexte et à
          l’intelligence embarquée.
        </p>
      </section>

      <section>
        <h2>Formation</h2>
        <div className="ligne">
          <div>
            <h3>Master de Recherche en Informatique</h3>
            <p>Parcours Systèmes Pervasifs Intelligents</p>
          </div>
          <span className="date">en cours</span>
        </div>
        <div className="ligne">
          <div>
            <h3>Licence en Ingénierie des Systèmes Informatiques</h3>
            <p>Spécialité Internet des Objets — ISITCom Hammam Sousse</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Projets</h2>
        {projets.map((p) => (
          <article key={p.titre} className="projet">
            <img src={p.logo} alt="" width={48} height={48} />
            <div>
              <h3>
                {p.lien ? <a href={p.lien}>{p.titre}</a> : p.titre}
                <span className="role">{p.role}</span>
              </h3>
              <ul>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section>
        <h2>Expérience</h2>
        <div className="ligne">
          <div>
            <h3>Stage technique — La Poste Tunisienne</h3>
            <p>Ksibet Sousse</p>
          </div>
          <span className="date">juil. – sept. 2023</span>
        </div>
        <ul>
          <li>Étude du système d’information et de la structure de la base de données</li>
          <li>Participation aux opérations du service caisse</li>
        </ul>
      </section>

      <section>
        <h2>Compétences</h2>
        <dl className="competences">
          {competences.map((c) => (
            <div key={c.domaine}>
              <dt>{c.domaine}</dt>
              <dd>{c.liste}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer>
        <p>
          Pour me joindre : <a href="mailto:mehdielabed86@gmail.com">mehdielabed86@gmail.com</a>
        </p>
      </footer>
    </main>
  );
}
