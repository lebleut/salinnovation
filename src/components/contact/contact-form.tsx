"use client";

import { FormEvent, useState } from "react";

type FormState = {
    name: string;
    email: string;
    subject: string;
    message: string;
    company: string;
};

const initialFormState: FormState = {
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
};

type ContactFormProps = {
    recaptchaReady: boolean;
    getRecaptchaToken: () => Promise<string>;
};

function ContactForm({ recaptchaReady, getRecaptchaToken }: ContactFormProps) {
    const [form, setForm] = useState<FormState>(initialFormState);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

    const updateField = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((current) => ({ ...current, [field]: event.target.value }));
        if (feedback) {
            setFeedback(null);
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        setFeedback(null);

        try {
            const recaptchaToken = await getRecaptchaToken();

            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, recaptchaToken }),
            });

            const data = (await response.json()) as { error?: string; success?: boolean };

            if (!response.ok) {
                throw new Error(data.error ?? "Impossible d’envoyer votre message.");
            }

            setForm(initialFormState);
            setFeedback({
                type: "success",
                message: "Message envoyé. Nous vous répondrons rapidement.",
            });
        } catch (error) {
            setFeedback({
                type: "error",
                message: error instanceof Error ? error.message : "Impossible d’envoyer votre message.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {feedback && (
                <div
                    className={`form-feedback ${feedback.type === "success" ? "form-feedback--ok" : "form-feedback--err"}`}
                    role="status"
                >
                    {feedback.message}
                </div>
            )}

            <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))" }}>
                <label>
                    Nom
                    <input
                        name="name"
                        value={form.name}
                        onChange={updateField("name")}
                        required
                        autoComplete="name"
                        disabled={isSubmitting}
                    />
                </label>
                <label>
                    E-mail
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={updateField("email")}
                        required
                        autoComplete="email"
                        disabled={isSubmitting}
                    />
                </label>
            </div>

            <label>
                Sujet
                <input
                    name="subject"
                    value={form.subject}
                    onChange={updateField("subject")}
                    required
                    disabled={isSubmitting}
                />
            </label>

            <label>
                Message
                <textarea
                    name="message"
                    value={form.message}
                    onChange={updateField("message")}
                    required
                    rows={6}
                    disabled={isSubmitting}
                />
            </label>

            <div className="honeypot" aria-hidden>
                <label>
                    Company
                    <input
                        name="company"
                        value={form.company}
                        onChange={updateField("company")}
                        tabIndex={-1}
                        autoComplete="off"
                    />
                </label>
            </div>

            <button type="submit" className="btn btn-primary" disabled={isSubmitting || !recaptchaReady}>
                {isSubmitting ? "Envoi…" : "Envoyer"}
            </button>

            <p className="form-note">
                Ce site est protégé par reCAPTCHA.{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                    Confidentialité
                </a>{" "}
                et{" "}
                <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
                    Conditions
                </a>{" "}
                Google.
            </p>
        </form>
    );
}

export default ContactForm;
