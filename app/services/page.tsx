import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/src/content/offerings";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Website sysadmin, full-stack development, WordPress extensions, and mobile app product work by SALI Innovation.",
};

function ServicesPage() {
    return (
        <>
            <div className="page-intro container">
                <h1 className="display">Services</h1>
                <p>
                    Professional delivery across operations, engineering, WordPress, and mobile — the same craft we put
                    into LoolyTv and Tooltipy.
                </p>
            </div>

            <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <ul className="skill-list">
                        {services.map((service) => (
                            <li key={service.slug} className="reveal">
                                <strong>{service.title}</strong>
                                <p className="muted" style={{ margin: "0.35rem 0 0.75rem" }}>
                                    {service.summary}
                                </p>
                                <ul className="muted" style={{ margin: 0, paddingLeft: "1.1rem" }}>
                                    {service.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="cta-band">
                <div className="container reveal">
                    <h2 className="display">Tell us which service you need</h2>
                    <p>Pick a topic in the contact form — we will follow up with clear next steps.</p>
                    <Link href="/contact-us" className="btn btn-brand">
                        Contact us
                    </Link>
                </div>
            </section>
        </>
    );
}

export default ServicesPage;
