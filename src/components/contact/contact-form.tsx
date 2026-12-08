"use client";

import { FormEvent, useState } from "react";
import { contactSubjects } from "@/src/content/offerings";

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

    const updateField = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
                throw new Error(data.error ?? "Unable to send your message.");
            }

            setForm(initialFormState);
            setFeedback({
                type: "success",
                message: "Your message has been sent. We'll get back to you soon.",
            });
        } catch (error) {
            setFeedback({
                type: "error",
                message: error instanceof Error ? error.message : "Unable to send your message.",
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
                    Name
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
                    Email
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
                Subject / service
                <select
                    name="subject"
                    value={form.subject}
                    onChange={updateField("subject")}
                    required
                    disabled={isSubmitting}
                >
                    <option value="" disabled>
                        Select a topic
                    </option>
                    {contactSubjects.map((item) => (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </select>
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
                {isSubmitting ? "Sending…" : "Send message"}
            </button>

            <p className="form-note">
                This site is protected by reCAPTCHA.{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                </a>{" "}
                and{" "}
                <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
                    Terms of Service
                </a>{" "}
                apply.
            </p>
        </form>
    );
}

export default ContactForm;
