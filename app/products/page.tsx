import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/src/content/offerings";

export const metadata: Metadata = {
    title: "Products",
    description: "LoolyTv and Tooltipy — products by SALI Innovation.",
};

function Products() {
    return (
        <>
            <div className="page-intro container">
                <h1 className="display">Products</h1>
                <p>
                    A focused product library: family-tech with LoolyTv, and WordPress glossary tooling with Tooltipy —
                    plus room for what comes next.
                </p>
            </div>

            <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    {products.map((product, index) => (
                        <article
                            key={product.slug}
                            className={`product-row reveal${index % 2 === 1 ? " product-row--flip" : ""}`}
                        >
                            <div className="product-row__media">
                                <div className="product-row__visual" data-label={product.name} />
                            </div>
                            <div>
                                <p className="muted" style={{ margin: "0 0 0.35rem", fontSize: "0.9rem" }}>
                                    {product.status}
                                </p>
                                <h3>{product.name}</h3>
                                <p style={{ marginBottom: "0.65rem", fontWeight: 600 }}>{product.tagline}</p>
                                <p>{product.description}</p>
                                <ul className="muted" style={{ margin: "0 0 1rem", paddingLeft: "1.1rem" }}>
                                    {product.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                                <a
                                    className="product-row__link"
                                    href={product.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {product.hrefLabel}
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="cta-band">
                <div className="container reveal">
                    <h2 className="display">Building the next product?</h2>
                    <p>Mobile apps, WordPress tools, or a new digital experience — let’s scope the useful next step.</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
                        <Link href="/contact-us" className="btn btn-brand">
                            Contact us
                        </Link>
                        <Link href="/services" className="btn btn-secondary">
                            Browse services
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Products;
