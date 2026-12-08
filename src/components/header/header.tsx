"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import logo from "../../../public/images/logo.png";
import { LINKEDIN_URL } from "@/src/content/offerings";

const navItems = [
    { href: "/", label: "Home", exact: true },
    { href: "/products", label: "Products" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
    { href: "/contact-us", label: "Contact" },
];

function isNavActive(pathname: string, href: string, exact?: boolean) {
    if (exact) {
        return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
}

function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <header className="site-header">
            <div className="container site-header__inner">
                <Link href="/" className="site-logo" onClick={() => setOpen(false)}>
                    <Image src={logo} alt="" width={80} height={80} className="logo" priority />
                    <span>SALI Innovation</span>
                </Link>

                <button
                    type="button"
                    className="nav-toggle"
                    aria-expanded={open}
                    aria-controls="site-nav"
                    onClick={() => setOpen((value) => !value)}
                >
                    Menu
                </button>

                <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Primary">
                    {navItems.map(({ href, label, exact }) => {
                        const active = isNavActive(pathname ?? "", href, exact);
                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={active ? "page" : undefined}
                                onClick={() => setOpen(false)}
                            >
                                {label}
                            </Link>
                        );
                    })}
                    <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                    >
                        LinkedIn
                    </a>
                </nav>
            </div>
        </header>
    );
}

export default Header;
