import type { Metadata } from "next";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import Header from "@/src/components/header/header";
import Footer from "@/src/components/footer/footer";
import RevealInit from "@/src/components/motion/reveal-init";
import { Analytics } from "@vercel/analytics/next";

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
            <body>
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
