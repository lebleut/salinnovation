import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "SALI Innovation | Produits numériques utiles",
    description:
        "Apps familiales et outils WordPress conçus pour un usage réel — LoolyTv, Tooltipy, et du craft produit soigné.",
};

export default function Home() {
    return (
        <>
            <section className="hero" aria-label="Introduction SALI Innovation">
                <div className="hero__media" aria-hidden />
                <div className="hero__stage" aria-hidden>
                    <div className="hero__devices">
                        <div className="device device--tablet">
                            <div className="device__screen" />
                        </div>
                        <div className="device device--panel">
                            <div className="device__screen" />
                        </div>
                    </div>
                </div>
                <div className="hero__content">
                    <p className="display hero__brand">SALI Innovation</p>
                    <h1 className="display hero__headline">Des produits numériques qui se comprennent tout de suite.</h1>
                    <p className="hero__support">
                        Apps familiales et outils WordPress, conçus pour un usage réel — pas pour la démo.
                    </p>
                    <div className="hero__ctas">
                        <Link href="/products" className="btn btn-primary">
                            Voir les produits
                        </Link>
                        <Link href="/contact-us" className="btn btn-secondary">
                            Nous écrire
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="display section__title reveal">Preuves produit</h2>
                    <p className="section__lead muted reveal">
                        Deux ancres concrètes : une app famille, un plugin WordPress pour la lecture éditoriale.
                    </p>

                    <article className="product-row reveal">
                        <div className="product-row__media">
                            <div className="product-row__visual" data-label="LoolyTv" />
                        </div>
                        <div>
                            <h3>LoolyTv</h3>
                            <p>
                                Une expérience vidéo calme pour les enfants : catalogue curaté, contrôle parental, sans
                                publicité ni défilement sans fin.
                            </p>
                            <a
                                className="product-row__link"
                                href="https://www.loolytv.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visiter LoolyTv →
                            </a>
                        </div>
                    </article>

                    <article className="product-row product-row--flip reveal">
                        <div className="product-row__media">
                            <div className="product-row__visual" data-label="Tooltipy" />
                        </div>
                        <div>
                            <h3>Tooltipy</h3>
                            <p>
                                Un plugin WordPress de glossaire et tooltips : clarifier les termes clés sans casser le
                                flux de lecture.
                            </p>
                            <a
                                className="product-row__link"
                                href="https://wordpress.org/plugins/bluet-keywords-tooltip-generator/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Voir le plugin →
                            </a>
                        </div>
                    </article>
                </div>
            </section>

            <section className="section section--soft">
                <div className="container">
                    <h2 className="display section__title reveal">Savoir-faire</h2>
                    <p className="section__lead muted reveal">Trois métiers, une exigence : clarté d’usage et exécution propre.</p>
                    <ul className="skill-list reveal">
                        <li>
                            <strong>WordPress & plugins</strong>
                            Outils éditoriaux, glossaires, intégrations et workflows sur mesure.
                        </li>
                        <li>
                            <strong>Design produit</strong>
                            Interfaces pensées pour le premier usage — pas pour la slide deck.
                        </li>
                        <li>
                            <strong>Apps & produits famille</strong>
                            Expériences sûres, sobres, adaptées aux vrais foyers et écrans connectés.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="display section__title reveal">Méthode</h2>
                    <p className="section__lead muted reveal">
                        Du besoin réel au livrable utilisable, sans theater d’innovation.
                    </p>
                    <ol className="method-list reveal">
                        <li>
                            <div>
                                <strong>Comprendre l’usage</strong>
                                <span className="muted"> Qui s’en sert, dans quel contexte, avec quelles contraintes.</span>
                            </div>
                        </li>
                        <li>
                            <div>
                                <strong>Prototyper utile</strong>
                                <span className="muted"> Une interface lisible avant d’empiler les features.</span>
                            </div>
                        </li>
                        <li>
                            <div>
                                <strong>Livrer et itérer</strong>
                                <span className="muted"> Architecture durable, polish, et boucle de feedback courte.</span>
                            </div>
                        </li>
                    </ol>
                </div>
            </section>

            <section className="cta-band">
                <div className="container reveal">
                    <h2 className="display">Un produit, un plugin, une idée d’app ?</h2>
                    <p>Parlons de ce qu’il faut construire — et de ce qu’il vaut mieux laisser de côté.</p>
                    <Link href="/contact-us" className="btn btn-brand">
                        Parler avec SALI Innovation
                    </Link>
                </div>
            </section>
        </>
    );
}
