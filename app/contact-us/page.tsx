import ContactFormWrapper from "@/src/components/contact/contact-form-wrapper";
import type { Metadata } from "next";
import { LINKEDIN_URL } from "@/src/content/offerings";

export const metadata: Metadata = {
    title: "Contact",
    description: "Contact SALI Innovation about products, WordPress, sysadmin, full-stack, or mobile apps.",
};

function ContactUs() {
    return (
        <div className="container">
            <div className="contact-grid">
                <div className="contact-copy">
                    <h1 className="display">Contact</h1>
                    <p>
                        Tell us what you need — product, WordPress, operations, or a mobile app. We reply at{" "}
                        <strong>jamel@salinnovation.com</strong>.
                    </p>
                    <ul>
                        <li>Website sysadmin and reliability</li>
                        <li>Full-stack product development</li>
                        <li>WordPress extensions (including Tooltipy-class work)</li>
                        <li>Mobile apps and family products</li>
                    </ul>
                    <p style={{ marginTop: "1.5rem" }}>
                        <a className="product-row__link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                            SALI Innovation on LinkedIn →
                        </a>
                    </p>
                </div>
                <div className="contact-panel">
                    <ContactFormWrapper />
                </div>
            </div>
        </div>
    );
}

export default ContactUs;
