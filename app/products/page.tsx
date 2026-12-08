import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Produits",
    description: "LoolyTv et Tooltipy — produits conçus par SALI Innovation.",
};

function Products() {
    return (
        <>
            <div className="page-intro container">
                <h1 className="display">Nos produits</h1>
                <p>Des expériences pensées pour des usages précis : famille, lecture, édition.</p>
            </div>

            <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <article className="product-row reveal">
                        <div className="product-row__media">
                            <div className="product-row__visual" data-label="LoolyTv" />
                        </div>
                        <div>
                            <h3>LoolyTv</h3>
                            <p>
                                LoolyTv apporte des vidéos enfants soigneusement sélectionnées sur téléphone, tablette et
                                TV. Une expérience calme, sans pub, où les parents choisissent le contenu et les enfants
                                explorent librement — sans défilement sauvage.
                            </p>
                            <ul className="muted" style={{ margin: "0 0 1rem", paddingLeft: "1.1rem" }}>
                                <li>Catalogue Made for Kids, revu par l’équipe</li>
                                <li>Bibliothèque famille synchronisée multi-écrans</li>
                                <li>Sans publicité — parents aux commandes</li>
                            </ul>
                            <a
                                className="product-row__link"
                                href="https://www.loolytv.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                loolytv.com →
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
                                Plugin WordPress pour glossaires et tooltips : améliorer la compréhension des contenus
                                éditoriaux sans alourdir la page ni casser le rythme de lecture.
                            </p>
                            <ul className="muted" style={{ margin: "0 0 1rem", paddingLeft: "1.1rem" }}>
                                <li>Mots-clés et définitions contextualisées</li>
                                <li>Expérience glossaire adaptée aux sites de contenu</li>
                                <li>Pensé pour les flux éditoriaux WordPress</li>
                            </ul>
                            <a
                                className="product-row__link"
                                href="https://wordpress.org/plugins/bluet-keywords-tooltip-generator/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Voir sur WordPress.org →
                            </a>
                        </div>
                    </article>
                </div>
            </section>

            <section className="cta-band">
                <div className="container reveal">
                    <h2 className="display">Discuter d’un produit</h2>
                    <p>Plugin, app ou expérience web : décrivons le besoin et la prochaine étape utile.</p>
                    <Link href="/contact-us" className="btn btn-brand">
                        Nous écrire
                    </Link>
                </div>
            </section>
        </>
    );
}

export default Products;
