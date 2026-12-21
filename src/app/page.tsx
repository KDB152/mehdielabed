const email = 'mehdielabed@chronocarto.tn';

const formation = [
  {
    annees: '2026 — auj.',
    titre: 'Master de Recherche en Informatique',
    detail: 'Parcours Systèmes Pervasifs Intelligents',
  },
  {
    annees: '2022 — 2025',
    titre: 'Licence en Ingénierie des Systèmes Informatiques',
    detail: 'Spécialité Internet des Objets — ISITCom Hammam Sousse',
  },
];

const projets = [
  {
    titre: "Détection d'incendies",
    tag: 'IoT · mobile',
    logo: '/images/fire_logo.png',
    points: [
      'Capteurs reliés à une application mobile qui signale un départ de feu',
      'Alerte envoyée en temps réel au téléphone',
    ],
  },
  {
    titre: 'ChronoCarto',
    tag: 'web · full-stack',
    logo: '/images/chrono_carto_logo.png',
    lien: 'https://www.chronocarto.tn',
    points: [
      'Plateforme pour gérer les cours d’un établissement',
      'Planning et messagerie entre enseignants et étudiants',
      'Quiz en ligne et suivi de la progression',
    ],
  },
];

const competences = [
  { domaine: 'IoT / embarqué', liste: ['capteurs', 'microcontrôleurs'] },
  { domaine: 'Mobile', liste: ['Flutter', 'Dart', 'Android Studio'] },
  { domaine: 'Web', liste: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'PHP'] },
  { domaine: 'Données', liste: ['SQL', 'MySQL'] },
  { domaine: 'Fonctionnel', liste: ['OCaml'] },
  { domaine: 'Langues', liste: ['arabe', 'français', 'anglais', 'espagnol'] },
];

// petit réseau de capteurs dessiné dans l'en-tête
const noeuds = [
  [40, 60], [130, 30], [210, 90], [90, 150], [180, 190], [270, 160], [250, 40],
];
const liens = [
  [0, 1], [1, 2], [0, 3], [3, 2], [3, 4], [2, 5], [4, 5], [1, 6], [6, 2],
];

function Reseau() {
  return (
    <svg className="reseau" viewBox="0 0 310 220" aria-hidden="true">
      {liens.map(([a, b], i) => (
        <line
          key={i}
          x1={noeuds[a][0]} y1={noeuds[a][1]}
          x2={noeuds[b][0]} y2={noeuds[b][1]}
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
      {noeuds.map(([x, y], i) => (
        <circle
          key={i}
          cx={x} cy={y} r={i === 2 ? 9 : 6}
          className={i === 2 ? 'centre' : ''}
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
    </svg>
  );
}

function Titre({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <h2>
      <span className="num">{num}</span>
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <main className="page">
      <header className="entete">
        <div>
          <p className="petit">Ksibet Sousse, Tunisie</p>
          <h1>
            Mehdi
            <br />
            El Abed<span className="point">.</span>
          </h1>
          <p className="sous-titre">
            Étudiant en master de recherche, <em>systèmes pervasifs intelligents</em>.
            Je fais parler les capteurs avec les applications.
          </p>
          <p className="contact">
            <a href={`mailto:${email}`}>{email}</a>
            <a href="https://github.com/KDB152">github/KDB152</a>
          </p>
        </div>
        <Reseau />
      </header>

      <section>
        <Titre num="01">À propos</Titre>
        <p className="texte">
          Après une licence en ingénierie des systèmes informatiques (spécialité IoT) à
          l’ISITCom Hammam Sousse, je fais maintenant un master de recherche sur les
          systèmes pervasifs intelligents. J’aime les projets où il faut tout faire :
          brancher les capteurs, programmer la carte, puis construire l’application qui
          utilise les données. Je m’intéresse surtout aux systèmes sensibles au contexte
          et à l’intelligence embarquée.
        </p>
      </section>

      <section>
        <Titre num="02">Formation</Titre>
        <ol className="frise">
          {formation.map((f) => (
            <li key={f.titre}>
              <span className="annees">{f.annees}</span>
              <div>
                <h3>{f.titre}</h3>
                <p>{f.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <Titre num="03">Projets</Titre>
        <div className="projets">
          {projets.map((p) => (
            <article key={p.titre} className="carte">
              <div className="carte-haut">
                <img src={p.logo} alt="" width={44} height={44} />
                <span className="tag">{p.tag}</span>
              </div>
              <h3>{p.lien ? <a href={p.lien}>{p.titre} ↗</a> : p.titre}</h3>
              <ul>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <Titre num="04">Expérience</Titre>
        <ol className="frise">
          <li>
            <span className="annees">2023</span>
            <div>
              <h3>Stage technique — La Poste Tunisienne</h3>
              <p>Ksibet Sousse, juillet à septembre (3 mois)</p>
              <ul>
                <li>Étude du système d’information et de la structure de la base de données</li>
                <li>Participation aux opérations du service caisse</li>
              </ul>
            </div>
          </li>
        </ol>
      </section>

      <section>
        <Titre num="05">Compétences</Titre>
        <div className="competences">
          {competences.map((c) => (
            <div key={c.domaine}>
              <span className="domaine">{c.domaine}</span>
              <div className="pastilles">
                {c.liste.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p className="petit">Un projet, un stage, une question ?</p>
        <a className="gros-lien" href={`mailto:${email}`}>
          Écrivez-moi →
        </a>
      </footer>
    </main>
  );
}
