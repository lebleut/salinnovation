import { Box, Chip, Link, Stack, Typography } from "@mui/material";
import type { Metadata } from "next";
import NextLink from "next/link";
import GooglePlayComingSoon from "@/src/components/products/google-play-coming-soon";

export const metadata: Metadata = {
    title: "Our Products | SALI Innovation",
    description:
        "Discover apps built by SALI Innovation, including LoolyTv — curated kids video for Android — and SaliWallet, a private daily expense tracker.",
};

type ProductLink = {
    href: string;
    label: string;
    external?: boolean;
};

const products: {
    name: string;
    tags: string[];
    description: string;
    bullets: string[];
    links: ProductLink[];
    comingSoonOnPlay: boolean;
}[] = [
    {
        name: "LoolyTv",
        tags: ["Application", "Kids", "Education", "TV"],
        description:
            "LoolyTv brings carefully curated kids videos to Android phones, tablets, and TV. A calm, ad-free experience where parents choose the content and kids explore freely — no wild scrolling, no surprises.",
        bullets: [
            "Curated Made for Kids catalog, reviewed by our team",
            "Family library that syncs across phone, tablet, and TV",
            "No ads — built for families, with parents in control",
        ],
        links: [{ href: "https://www.loolytv.com/", label: "loolytv.com →", external: true }],
        comingSoonOnPlay: true,
    },
    {
        name: "SaliWallet",
        tags: ["Application", "Android", "Finance", "Privacy"],
        description:
            "SaliWallet is a daily expense and income notebook for Android, currently in development. Track spending quickly, organize categories, and keep the journal on your device — no account, no ads, no cloud sync.",
        bullets: [
            "Fast entry for expenses and income, with categories, subcategories, and items",
            "Period views, calendars, and charts that stay on the phone",
            "Data remains on the device; export a JSON or CSV backup when you choose",
        ],
        links: [{ href: "/saliwallet/privacy", label: "Privacy policy →" }],
        comingSoonOnPlay: true,
    },
];

function Products() {
    return (
        <Stack spacing={5}>
            <Stack spacing={1}>
                <Typography variant="h3" fontWeight={300} lineHeight={1.2}>
                    Our Products
                </Typography>
                <Typography color="text.secondary" fontWeight={300}>
                    Apps crafted with care by SALI Innovation.
                </Typography>
            </Stack>

            {products.map((product) => (
                <Box
                    key={product.name}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        p: { xs: 3, sm: 4 },
                    }}
                >
                    <Stack spacing={3}>
                        <Stack spacing={1}>
                            <Typography variant="h4" fontWeight={400}>
                                {product.name}
                            </Typography>
                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                {product.tags.map((tag) => (
                                    <Chip
                                        key={tag}
                                        label={tag}
                                        size="small"
                                        sx={{
                                            fontWeight: 300,
                                            bgcolor: "action.hover",
                                            color: "text.secondary",
                                        }}
                                    />
                                ))}
                            </Stack>
                        </Stack>

                        <Typography color="text.secondary" fontWeight={300} lineHeight={1.7} maxWidth="36rem">
                            {product.description}
                        </Typography>

                        <Stack component="ul" spacing={0.75} sx={{ m: 0, pl: 2.5, color: "text.secondary" }}>
                            {product.bullets.map((bullet) => (
                                <Typography key={bullet} component="li" variant="body2" fontWeight={300}>
                                    {bullet}
                                </Typography>
                            ))}
                        </Stack>

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }}>
                            {product.links.map((link) =>
                                link.external ? (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        underline="hover"
                                        fontWeight={400}
                                        color="primary"
                                    >
                                        {link.label}
                                    </Link>
                                ) : (
                                    <Link
                                        key={link.href}
                                        component={NextLink}
                                        href={link.href}
                                        underline="hover"
                                        fontWeight={400}
                                        color="primary"
                                    >
                                        {link.label}
                                    </Link>
                                ),
                            )}

                            {product.comingSoonOnPlay ? <GooglePlayComingSoon /> : null}
                        </Stack>
                    </Stack>
                </Box>
            ))}
        </Stack>
    );
}

export default Products;
