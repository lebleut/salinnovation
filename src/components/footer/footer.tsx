import Link from "next/link";
import { LINKEDIN_URL } from "@/src/content/offerings";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="container site-footer__inner">
                <p>© {new Date().getFullYear()} SALI Innovation</p>
                <div className="site-footer__links">
                    <Link href="/products">Products</Link>
                    <Link href="/services">Services</Link>
                    <Link href="/blog">Blog</Link>
                    <Link href="/contact-us">Contact</Link>
                    <a href="https://www.loolytv.com/" target="_blank" rel="noopener noreferrer">
                        LoolyTv
                    </a>
                    <a
                        href="https://wordpress.org/plugins/bluet-keywords-tooltip-generator/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Tooltipy
                    </a>
                    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
