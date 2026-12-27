import { Box, Link, Stack, Typography } from "@mui/material";
import type { Metadata } from "next";
import NextLink from "next/link";

export const metadata: Metadata = {
    title: "SaliWallet Privacy Policy | SALI Innovation",
    description:
        "Privacy policy for SaliWallet, the Android expense and income notebook published by SALI Innovation. Data stays on the device.",
};

const sectionTitleSx = { fontSize: "1.15rem", fontWeight: 500, mt: 1 };

function PrivacyPolicy() {
    return (
        <Stack spacing={4} maxWidth="44rem" pb={2}>
            <Box>
                <Link
                    component={NextLink}
                    href="/products"
                    underline="hover"
                    color="text.secondary"
                    sx={{ fontSize: "0.9rem" }}
                >
                    ← Back to products
                </Link>
            </Box>

            <Stack spacing={1.5}>
                <Typography variant="h3" component="h1" fontWeight={300} lineHeight={1.2}>
                    SaliWallet privacy policy
                </Typography>
                <Typography color="text.secondary" fontWeight={300}>
                    SaliWallet · SALI Innovation · last updated: 27 December 2026
                </Typography>
            </Stack>

            <Stack component="section" spacing={2}>
                <Typography color="text.secondary" fontWeight={300} lineHeight={1.75}>
                    This policy explains how the SaliWallet app, published by SALI Innovation, handles
                    information related to its use. SaliWallet is an expense and income notebook. Data
                    entered by the user stays on the device.
                </Typography>

                <Typography component="h3" sx={sectionTitleSx}>
                    Data stored on the device
                </Typography>
                <Typography color="text.secondary" fontWeight={300} lineHeight={1.75}>
                    The app stores locally: settings (currency, language, theme), categories,
                    subcategories and items, and transactions (amount, date, note, category). This data
                    is not sent to a SALI Innovation server. There is no user account.
                </Typography>

                <Typography component="h3" sx={sectionTitleSx}>
                    Data we do not collect
                </Typography>
                <Typography color="text.secondary" fontWeight={300} lineHeight={1.75}>
                    SaliWallet does not collect a name, email address, phone number, location, contacts,
                    photos, or advertising ID. The app shows no ads and uses no analytics SDK.
                </Typography>

                <Typography component="h3" sx={sectionTitleSx}>
                    Network requests
                </Typography>
                <Typography color="text.secondary" fontWeight={300} lineHeight={1.75}>
                    Internet is used only to load emoji images from the public jsDelivr CDN and fonts
                    from Google Fonts. Those services may see the device IP address, as with any web
                    download. No notebook data is attached to those requests. SALI Innovation does not
                    receive this data.
                </Typography>

                <Typography component="h3" sx={sectionTitleSx}>
                    Export, import, and sharing
                </Typography>
                <Typography color="text.secondary" fontWeight={300} lineHeight={1.75}>
                    The user can export a JSON or CSV backup, or import a JSON file. A backup leaves the
                    device only if the user shares it. SALI Innovation does not receive those files.
                </Typography>

                <Typography component="h3" sx={sectionTitleSx}>
                    Retention and deletion
                </Typography>
                <Typography color="text.secondary" fontWeight={300} lineHeight={1.75}>
                    Data stays on the device while the app is installed. The user can delete it in the
                    app, import another backup, clear app storage, or uninstall the app.
                </Typography>

                <Typography component="h3" sx={sectionTitleSx}>
                    Children
                </Typography>
                <Typography color="text.secondary" fontWeight={300} lineHeight={1.75}>
                    SaliWallet is not directed at children under 18.
                </Typography>

                <Typography component="h3" sx={sectionTitleSx}>
                    Contact
                </Typography>
                <Typography color="text.secondary" fontWeight={300} lineHeight={1.75}>
                    For questions about this policy:{" "}
                    <Link href="mailto:jamel@salinnovation.com" underline="hover">
                        jamel@salinnovation.com
                    </Link>
                    .
                </Typography>
            </Stack>
        </Stack>
    );
}

export default PrivacyPolicy;
