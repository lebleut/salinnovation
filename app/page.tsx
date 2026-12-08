import type { Metadata } from "next";
import Link from "next/link";
import { products, services } from "@/src/content/offerings";

export const metadata: Metadata = {
    title: "SALI Innovation | Digital products & services",
    description:
        "Website sysadmin, full-stack development, WordPress extensions, and mobile apps — plus products like LoolyTv and Tooltipy.",
};

export default function Home() {
    return (
        <>
            <section className="hero" aria-label="SALI Innovation introduction">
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
                    <h1 className="display hero__headline">Digital products and services that make sense on day one.</h1>
                    <p className="hero__support">
                        From website operations and full-stack builds to WordPress extensions and mobile apps — crafted
                        for real users, not demo decks.
                    </p>
                    <div className="hero__ctas">
                        <Link href="/products" className="btn btn-primary">
                            View products
                        </Link>
                        <Link href="/services" className="btn btn-secondary">
                            Explore services
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="display section__title reveal">Products</h2>
                    <p className="section__lead muted reveal">
                        Concrete product anchors: a family video app and a WordPress glossary plugin.
                    </p>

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
                                <p>{product.description}</p>
                                <a className="product-row__link" href={product.href} target="_blank" rel="noopener noreferrer">
                                    {product.hrefLabel}
                                </a>
                            </div>
                        </article>
                    ))}

                    <p className="reveal" style={{ marginTop: "1.75rem" }}>
                        <Link href="/products" className="product-row__link">
                            Full product library →
                        </Link>
                    </p>
                </div>
            </section>

            <section className="section section--soft">
                <div className="container">
                    <h2 className="display section__title reveal">Services</h2>
                    <p className="section__lead muted reveal">
                        Four ways we partner with teams — operations, engineering, WordPress, and mobile.
                    </p>
                    <ul className="skill-list reveal">
                        {services.map((service) => (
                            <li key={service.slug}>
                                <strong>{service.title}</strong>
                                {service.summary}
                            </li>
                        ))}
                    </ul>
                    <p className="reveal" style={{ marginTop: "1.75rem" }}>
                        <Link href="/services" className="product-row__link">
                            See all services →
                        </Link>
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="display section__title reveal">How we work</h2>
                    <p className="section__lead muted reveal">From real usage to a shippable result — without innovation theater.</p>
                    <ol className="method-list reveal">
                        <li>
                            <div>
                                <strong>Understand the job</strong>
                                <span className="muted"> Who uses it, where it runs, what must not break.</span>
                            </div>
                        </li>
                        <li>
                            <div>
                                <strong>Prototype what matters</strong>
                                <span className="muted"> Clear interface and architecture before feature sprawl.</span>
                            </div>
                        </li>
                        <li>
                            <div>
                                <strong>Ship and iterate</strong>
                                <span className="muted"> Durable delivery, polish, and a short feedback loop.</span>
                            </div>
                        </li>
                    </ol>
                </div>
            </section>

            <section className="cta-band">
                <div className="container reveal">
                    <h2 className="display">Need a product partner or a reliable service line?</h2>
                    <p>Tell us what you are building — or what needs to stay online.</p>
                    <Link href="/contact-us" className="btn btn-brand">
                        Talk with SALI Innovation
                    </Link>
                </div>
            </section>
        </>
    );
}
