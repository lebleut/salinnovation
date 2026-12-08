export const services = [
    {
        slug: "site-sysadmin",
        title: "Website sysadmin",
        summary:
            "Hosting, hardening, monitoring, backups, and day-to-day operations so your sites stay fast and reliable.",
        points: [
            "Server setup and maintenance",
            "Security updates and monitoring",
            "Performance and uptime care",
        ],
    },
    {
        slug: "fullstack",
        title: "Full-stack development",
        summary:
            "End-to-end web products — APIs, dashboards, and customer-facing apps — built for real usage.",
        points: [
            "Modern web stacks (Next.js and beyond)",
            "Product UX with clean architecture",
            "From prototype to production",
        ],
    },
    {
        slug: "wordpress",
        title: "WordPress extensions",
        summary:
            "Custom plugins and editorial tools that fit publishing workflows — including glossary and content UX.",
        points: [
            "Custom plugins and integrations",
            "Editorial and glossary experiences",
            "Maintainable, upgrade-friendly code",
        ],
    },
    {
        slug: "mobile-apps",
        title: "Mobile apps",
        summary:
            "Family-friendly and consumer apps for phones, tablets, and connected screens — starting with LoolyTv.",
        points: [
            "Android / multi-screen product thinking",
            "Calm, parent-aware UX",
            "Roadmap for future apps",
        ],
    },
] as const;

export const products = [
    {
        slug: "loolytv",
        name: "LoolyTv",
        tagline: "Curated kids video — calm, ad-free, parent-controlled.",
        description:
            "LoolyTv brings carefully curated kids videos to Android phones, tablets, and TV. Parents choose the library; kids explore freely — without endless scroll or ads.",
        points: [
            "Made for Kids catalog reviewed by our team",
            "Family library synced across phone, tablet, and TV",
            "No ads — parents stay in control",
        ],
        href: "https://www.loolytv.com/",
        hrefLabel: "Visit loolytv.com →",
        status: "Live product",
    },
    {
        slug: "tooltipy",
        name: "Tooltipy",
        tagline: "WordPress glossary & keyword tooltips by SALI Innovation.",
        description:
            "Tooltipy (Keywords Tooltip Generator) is Jamel’s WordPress plugin for glossary and keyword tooltips. It helps readers understand key terms without breaking the reading flow — ideal for documentation, education, and editorial sites.",
        points: [
            "Automatic keyword detection and tooltip display",
            "Glossary experiences tailored to content sites",
            "Built for WordPress editorial workflows",
            "Available on WordPress.org",
        ],
        href: "https://wordpress.org/plugins/bluet-keywords-tooltip-generator/",
        hrefLabel: "View on WordPress.org →",
        status: "WordPress.org plugin",
    },
] as const;

export const contactSubjects = [
    { value: "Website sysadmin", label: "Website sysadmin" },
    { value: "Full-stack development", label: "Full-stack development" },
    { value: "WordPress extensions", label: "WordPress extensions" },
    { value: "Mobile apps", label: "Mobile apps" },
    { value: "LoolyTv", label: "LoolyTv" },
    { value: "Tooltipy", label: "Tooltipy / WordPress plugin" },
    { value: "General inquiry", label: "General inquiry" },
    { value: "Other", label: "Other" },
] as const;

export const LINKEDIN_URL = "https://www.linkedin.com/company/salinnovation";
