import { Box, Typography } from "@mui/material";

function GooglePlayComingSoon() {
    return (
        <Box
            aria-disabled
            title="Coming soon on Google Play"
            sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 0.75,
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                color: "text.secondary",
                cursor: "not-allowed",
                opacity: 0.7,
                userSelect: "none",
                width: "fit-content",
            }}
        >
            <Box
                component="svg"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden
                sx={{ width: 18, height: 18, flexShrink: 0 }}
            >
                <path
                    fill="currentColor"
                    d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12 3.84 21.85C3.34 21.61 3 21.09 3 20.5m13.81-5.38L6.05 21.34 14.54 12.85 16.81 15.12m3.35-4.31c.34.27.59.69.59 1.19s-.25.92-.59 1.19l-2.27 1.31-2.5-2.5 2.27-1.31 2.5 2.5M6.05 2.66l10.76 6.22-2.27 2.27L6.05 2.66Z"
                />
            </Box>
            <Typography variant="body2" color="inherit">
                Google Play
            </Typography>
            <Typography variant="caption" color="inherit" sx={{ opacity: 0.8 }}>
                Coming soon
            </Typography>
        </Box>
    );
}

export default GooglePlayComingSoon;
