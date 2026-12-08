"use client";

import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: { main: "#0a5c63" },
        secondary: { main: "#e85d04" },
        text: { primary: "#0b1520", secondary: "#5a6b78" },
        background: { default: "#eef2f5", paper: "#f7f9fb" },
        divider: "#c5d0d8",
    },
    typography: {
        fontFamily: "var(--font-manrope), Manrope, system-ui, sans-serif",
        h1: { fontFamily: "var(--font-syne), Syne, system-ui, sans-serif" },
        h2: { fontFamily: "var(--font-syne), Syne, system-ui, sans-serif" },
        h3: { fontFamily: "var(--font-syne), Syne, system-ui, sans-serif" },
        h4: { fontFamily: "var(--font-syne), Syne, system-ui, sans-serif" },
        h5: { fontFamily: "var(--font-syne), Syne, system-ui, sans-serif" },
        h6: { fontFamily: "var(--font-syne), Syne, system-ui, sans-serif" },
    },
    shape: { borderRadius: 6 },
});

function AppThemeProvider({ children }: { children: React.ReactNode }) {
    return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

export default AppThemeProvider;
