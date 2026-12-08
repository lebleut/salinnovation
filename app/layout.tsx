import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";
import Header from "@/src/components/header/header";
import Footer from "@/src/components/footer/footer";
import RevealInit from "@/src/components/motion/reveal-init";
import { Analytics } from "@vercel/analytics/next";

const syne = Syne({
    subsets: ["latin"],
    variable: "--font-syne",
    display: "swap",
    weight: ["600", "700", "800"],
});

const manrope = Manrope({
    subsets: ["latin"],
    variable: "--font-manrope",
    display: "swap",
    weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: {
        default: "SALI Innovation",
        template: "%s | SALI Innovation",
    },
    description:
        "SALI Innovation builds useful digital products and services — website sysadmin, full-stack development, WordPress extensions, and mobile apps such as LoolyTv.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <head>
                <script async src={`https://www.googletagmanager.com/gtag/js?id=G-KP2TV9NQZH`} />
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-KP2TV9NQZH');
                        `,
                    }}
                />
            </head>
            <body className={`${syne.variable} ${manrope.variable}`}>
                <div className="site-shell">
                    <Header />
                    <main className="site-main">{children}</main>
                    <Footer />
                </div>
                <RevealInit />
                <Analytics />
            </body>
        </html>
    );
}
