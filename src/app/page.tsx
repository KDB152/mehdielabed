import Image from 'next/image';
import Reseau from './Reseau';
import Capteurs from './Capteurs';
import Mots from './Mots';
import Apparition from './Apparition';

const email = 'mehdielabed@chronocarto.tn';

// Fiche Chrono-Carto : ce que chaque espace permet de faire.
const espaces = [
  {
    nom: 'Élève',
    texte: 'Suit ses cours, passe des quiz corrigés et révise avec des fiches. Les questions ratées reviennent plus tard.',
  },
  {
    nom: 'Parent',
    texte: 'Suit les progrès de son enfant, ses résultats aux quiz et son calendrier, et écrit au professeur.',
  },
  {
    nom: 'Professeur',
    texte: 'Gère les cours, le calendrier, la présence et les paiements. Il relit les quiz et les fiches écrits par l’IA.',
  },
];

const technologies = [
  { partie: 'Le site', langages: ['TypeScript', 'HTML', 'CSS'], outils: 'Next.js 14, React 18, Tailwind CSS' },
  { partie: 'Le serveur', langages: ['TypeScript'], outils: 'NestJS et TypeORM, sur Node.js' },
  { partie: 'La base de données', langages: ['SQL'], outils: 'MySQL 8' },
  { partie: 'Les notifications', langages: ['JavaScript'], outils: 'Service worker et Web Push' },
  { partie: 'La sauvegarde de nuit', langages: ['Shell'], outils: 'Script lancé par cron' },
  { partie: 'Les quiz et fiches par IA', langages: ['TypeScript'], outils: 'Google Gemini' },
  { partie: 'La mise en ligne', langages: [], outils: 'Docker Compose et nginx, sur un VPS OVH' },
];

const parcours = [
  {
    annees: '2026 — auj.',
    titre: 'Master de recherche en informatique',
    detail: 'Parcours Systèmes Pervasifs Intelligents',
  },
  {
    annees: '2022 — 2025',
    titre: 'Licence en ingénierie des systèmes informatiques',
    detail: 'Spécialité Internet des Objets, ISITCom Hammam Sousse',
  },
  {
    annees: '2023',
    titre: 'Stage technique à La Poste Tunisienne',
    detail: 'Ksibet Sousse, de juillet à septembre (3 mois)',
    points: [
      'Analyse du système d’information et de la structure de la base de données',
      'Participation aux opérations du service caisse',
    ],
  },
  {
    annees: '2022',
    titre: 'Baccalauréat, section Mathématiques',
    detail: 'Lycée Zaouia Ksibet et Thrayet',
  },
];

const competences = [
  { domaine: 'Langages', liste: ['TypeScript', 'JavaScript', 'SQL', 'Dart', 'PHP', 'OCaml', 'Shell', 'HTML', 'CSS'] },
  { domaine: 'Web', liste: ['React', 'Next.js', 'Tailwind CSS', 'NestJS', 'Node.js', 'MySQL'] },
  { domaine: 'Mobile', liste: ['Flutter', 'Firebase', 'Android Studio'] },
  { domaine: 'IoT / embarqué', liste: ['capteurs', 'microcontrôleurs', 'ESP32-CAM'] },
  { domaine: 'Mise en ligne', liste: ['Docker', 'nginx', 'Vercel', 'Git', 'GitHub'] },
  { domaine: 'Bureautique', liste: ['Word', 'Excel', 'PowerPoint'] },
  { domaine: 'Langues', liste: ['arabe (maternelle)', 'français', 'anglais', 'espagnol'] },
];

const bandeau = competences.slice(0, 5).flatMap((c) => c.liste);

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
    <>
      <Apparition />

      <header className="hero" id="haut">
        <Reseau />
        <nav className="menu" aria-label="Sections de la page">
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <a href="#competences">Compétences</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="hero-contenu">
          <div>
            <p className="petit">
              Ksibet Sousse, Tunisie<span className="astuce"> · bougez la souris</span>
            </p>
            <h1>
              Mehdi
              <br />
              El Abed<span className="point">.</span>
            </h1>
            <p className="accroche">
              Je fais parler <Mots />
              <br />
              avec les applications.
            </p>
            <p className="sous-titre">
              Étudiant en master de recherche, <em>systèmes pervasifs intelligents</em>. Je cherche
              un <strong>stage de recherche</strong> ou un <strong>sujet de mémoire</strong>.
            </p>
            <p className="actions">
              <a className="bouton plein" href={`mailto:${email}`}>M’écrire</a>
              <a className="bouton" href="#projets">Voir mes projets</a>
            </p>
          </div>
          <Capteurs />
        </div>
      </header>

      <div className="bandeau" aria-hidden="true">
        <div>
          {[...bandeau, ...bandeau].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>

      <main className="page">
        <section className="revele">
          <Titre num="01">À propos</Titre>
          <div className="deux-colonnes">
            <p className="texte">
              Je construis des systèmes complets : les capteurs et les microcontrôleurs d’un côté,
              les applications web et mobiles de l’autre. J’ai mis en ligne Chrono-Carto, une
              plateforme de cours, et conçu un système qui détecte un départ de feu et prévient
              sur le téléphone.
            </p>
            <div className="apart">
              <p>
                <strong>Ce qui m’intéresse en recherche</strong> Les systèmes sensibles au
                contexte, les réseaux de capteurs et l’IA embarquée.
              </p>
              <p>
                <strong>En dehors du code</strong> Le football et les jeux vidéo.
              </p>
            </div>
          </div>
        </section>

        <section id="projets">
          <Titre num="02">Projets</Titre>

          <article className="projet vert revele">
            <div className="projet-haut">
              <a
                className="capture"
                href="https://www.chronocarto.tn/"
                aria-label="Ouvrir le site Chrono-Carto"
              >
                <Image
                  src="/images/chrono_carto_accueil.webp"
                  alt="Page d’accueil de Chrono-Carto : « Comprendre le monde, de la frise à la carte »"
                  width={1200}
                  height={630}
                  sizes="(max-width: 820px) 92vw, 560px"
                />
              </a>
              <div>
                <span className="tag">web · en ligne</span>
                <h3>Chrono-Carto</h3>
                <p>
                  Le site de cours d’histoire-géographie et d’EMC d’une classe de lycée, pour
                  préparer le bac. Il s’installe aussi sur le téléphone et envoie des
                  notifications.
                </p>
                <a className="bouton plein" href="https://www.chronocarto.tn/">
                  Ouvrir chronocarto.tn ↗
                </a>
              </div>
            </div>

            <dl className="espaces">
              {espaces.map((e) => (
                <div key={e.nom}>
                  <dt>{e.nom}</dt>
                  <dd>{e.texte}</dd>
                </div>
              ))}
            </dl>

            <h4>Langages et technologies</h4>
            <table className="technos">
              <thead>
                <tr>
                  <th scope="col">Partie</th>
                  <th scope="col">Langage</th>
                  <th scope="col">Outils</th>
                </tr>
              </thead>
              <tbody>
                {technologies.map((t) => (
                  <tr key={t.partie}>
                    <th scope="row">{t.partie}</th>
                    <td className="pastilles">
                      {t.langages.map((l) => (
                        <span key={l}>{l}</span>
                      ))}
                    </td>
                    <td>{t.outils}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>

          <article className="projet rouge revele">
            <div className="projet-feu">
              <Image src="/images/fire_logo.webp" alt="" width={96} height={96} />
              <div>
                <span className="tag">IoT · mobile</span>
                <h3>Détection d’incendie</h3>
                <p>
                  Des capteurs mesurent la température, l’humidité, le CO₂ et la présence d’une
                  flamme. L’application mobile affiche les mesures en direct et envoie une alerte
                  quand un seuil est dépassé.
                </p>
                <p className="pastilles">
                  <span>Dart</span>
                  <span>Flutter</span>
                  <span>Firebase</span>
                  <span>ESP32-CAM</span>
                </p>
                <a className="bouton" href="#simulation">Simuler un départ de feu ↑</a>
              </div>
            </div>
          </article>
        </section>

        <section id="parcours" className="revele">
          <Titre num="03">Parcours</Titre>
          <ol className="frise">
            {parcours.map((f) => (
              <li key={f.titre}>
                <span className="annees">{f.annees}</span>
                <div>
                  <h3>{f.titre}</h3>
                  <p>{f.detail}</p>
                  {f.points && (
                    <ul>
                      {f.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="competences" className="revele">
          <Titre num="04">Compétences</Titre>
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
      </main>

      <footer id="contact">
        <div>
          <p className="petit">Un stage, un sujet de mémoire, une question ?</p>
          <a className="gros-lien" href={`mailto:${email}`}>
            Écrivez-moi <span>→</span>
          </a>
          <p className="contact">
            <a href={`mailto:${email}`}>{email}</a>
            <a href="tel:+21622900603">+216 22 900 603</a>
            <a href="https://github.com/KDB152">github.com/KDB152</a>
          </p>
        </div>
      </footer>
    </>
  );
}
