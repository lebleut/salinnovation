import Link from "next/link";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="container site-footer__inner">
                <p>© {new Date().getFullYear()} SALI Innovation</p>
                <div className="site-footer__links">
                    <Link href="/products">Produits</Link>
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
                </div>
            </div>
        </footer>
    );
}

export default Footer;
