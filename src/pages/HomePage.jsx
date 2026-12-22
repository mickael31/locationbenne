import { NavLink } from "react-router-dom";
import ElfsightGoogleReviews from "../components/ElfsightGoogleReviews";
import PhoneFirstNotice from "../components/PhoneFirstNotice";
import SectionCta from "../components/SectionCta";
import SiteImage from "../components/SiteImage";
import { company, home } from "../data/content";
import { locationPages } from "../data/locationPages";
import useScrollReveal from "../hooks/useScrollReveal";

export default function HomePage() {
  useScrollReveal();

  return (
    <>
      <section className="hero hero-premium">
        <div className="container hero-grid hero-grid-pro">
          <div className="hero-copy">
            <p className="eyebrow">{home.hero.eyebrow}</p>
            <h1>{home.hero.title}</h1>
            <p className="hero-lead">{home.hero.description}</p>

            <div className="button-row hero-actions">
              <a href={`tel:${company.phoneRaw}`} className="btn btn-primary">
                Appeler le {company.phoneLocalDisplay}
              </a>
              <NavLink to="/contact/" className="btn btn-ghost">
                Demander un devis
              </NavLink>
              <NavLink to="/bennes/" className="btn btn-ghost">
                Voir les bennes
              </NavLink>
            </div>

            <ul className="hero-proof-list">
              <li>Desserte vérifiée à Montauban, Toulouse, Albi et alentours.</li>
              <li>Quatre volumes disponibles : 3, 7, 10 et 15 m³.</li>
              <li>Déchets, accès et lieu de pose validés avant le devis.</li>
            </ul>

            <div className="hero-kpis hero-facts" aria-label="Nos repères de service">
              <article className="hero-kpi">
                <strong>Adresse vérifiée</strong>
                <span>Desserte confirmée</span>
              </article>
              <article className="hero-kpi">
                <strong>3 à 15 m³</strong>
                <span>Tailles disponibles</span>
              </article>
              <article className="hero-kpi">
                <strong>Devis gratuit</strong>
                <span>Sans engagement</span>
              </article>
            </div>
          </div>

          <div className="hero-media">
            <figure className="hero-figure">
              <SiteImage
                src={home.hero.image}
                alt="Camion livrant une benne sur un chantier en Occitanie"
                width={1536}
                height={1024}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 980px) 92vw, 44vw"
              />
              <figcaption className="hero-media-caption">
                Une logistique préparée selon votre accès, vos déchets et votre volume.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="hero-advice">
        <div className="container">
          <PhoneFirstNotice compact />
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <article className="trust-item fade-in">Particuliers et professionnels</article>
          <article className="trust-item fade-in stagger-1">Zones urbaines et périurbaines</article>
          <article className="trust-item fade-in stagger-2">Déchets vérifiés avant devis</article>
          <article className="trust-item fade-in stagger-3">Accompagnement de A à Z</article>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <p className="eyebrow fade-in">Nos zones principales</p>
          <h2 className="fade-in">Location de benne à Montauban, Toulouse et Albi</h2>
          <p className="section-lead fade-in">
            Découvrez les informations utiles pour préparer votre location selon votre ville et contactez-nous pour valider votre besoin.
          </p>
          <div className="cards">
            {locationPages.map((location, index) => (
              <article className={`card scale-in stagger-${index + 1}`} key={location.path}>
                <h3>{location.city}</h3>
                <p>{location.lead}</p>
                <NavLink to={location.path} className="btn btn-secondary small">
                  Location de benne à {location.city}
                </NavLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <SiteImage
            className="fade-in-left"
            src={home.intro.image}
            alt="Professionnel contrôlant une benne avant livraison"
            width={1536}
            height={1024}
            sizes="(max-width: 980px) 92vw, 44vw"
          />
          <div className="fade-in-right">
            <h2>{home.intro.title}</h2>
            <p>{home.intro.text}</p>
            <NavLink to="/about/" className="btn btn-secondary">
              En savoir plus
            </NavLink>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <p className="eyebrow fade-in">Services</p>
          <h2 className="fade-in">Nos services de location de bennes en Occitanie</h2>
          <div className="cards">
            {home.services.map((service, i) => (
              <article className={`card scale-in stagger-${i + 1}`} key={service.number}>
                <p className="card-index">{service.number}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section quick-cta">
        <div className="container quick-cta-content fade-in">
          <div>
            <h2>Prêt à évacuer vos déchets ?</h2>
            <p className="quick-cta-note">Un appel suffit pour lancer votre demande.</p>
          </div>
          <div className="button-row">
            <NavLink to="/contact/" className="btn btn-primary">
              Demander un devis
            </NavLink>
            <a href={`tel:${company.phoneRaw}`} className="btn btn-light">
              Appeler maintenant
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow fade-in">Nos atouts</p>
          <h2 className="fade-in">Des avantages concrets pour vos projets</h2>
          <div className="cards">
            {home.benefits.map((item, i) => (
              <article className={`card scale-in stagger-${i + 1}`} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <p className="eyebrow fade-in">Étapes</p>
          <h2 className="fade-in">Un parcours simple, du devis à l'enlèvement</h2>
          <div className="process-grid">
            {home.process.map((item, i) => (
              <article className={`process-card scale-in stagger-${i + 1}`} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow fade-in">Engagement</p>
          <h2 className="fade-in">Pourquoi choisir Location Benne Occitanie ?</h2>
          <div className="cards">
            {home.commitments.map((item, i) => (
              <article className={`card scale-in stagger-${i + 1}`} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="google-reviews-title">
        <div className="container">
          <p className="eyebrow fade-in">Avis Google</p>
          <h2 id="google-reviews-title" className="fade-in">
            Les avis réels de nos clients
          </h2>
          <p className="section-lead fade-in">
            Retrouvez les avis publiés sur la fiche Google de Location Benne Occitanie.
          </p>
          <div className="fade-in">
            <ElfsightGoogleReviews />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="fade-in">Questions fréquentes</h2>
          <div className="faq-list">
            {home.faqs.map((faq) => (
              <details className="fade-in" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SectionCta showPhoneNotice={false} />
    </>
  );
}
