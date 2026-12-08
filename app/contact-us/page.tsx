import ContactFormWrapper from "@/src/components/contact/contact-form-wrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description: "Écrire à SALI Innovation — projets produit, WordPress, apps.",
};

function ContactUs() {
    return (
        <div className="container">
            <div className="contact-grid">
                <div className="contact-copy">
                    <h1 className="display">Contact</h1>
                    <p>
                        Décrivez votre besoin — produit, plugin WordPress ou app. Réponse à{" "}
                        <strong>jamel@salinnovation.com</strong>.
                    </p>
                    <ul>
                        <li>Idée de produit à clarifier et cadrer</li>
                        <li>Amélioration WordPress / glossaire / éditorial</li>
                        <li>App famille ou expérience multi-écrans</li>
                    </ul>
                </div>
                <div className="contact-panel">
                    <ContactFormWrapper />
                </div>
            </div>
        </div>
    );
}

export default ContactUs;
