import React from "react";
import { Box, Divider, Link as MuiLink, Stack, Typography } from "@mui/material";
import AppThemeProvider from "@/src/components/theme/theme-provider";

interface MarkdownContentProps {
    content: string;
}

type Block =
    | { type: "heading"; level: 2 | 3 | 4; text: string }
    | { type: "code"; lang: string; code: string }
    | { type: "ul"; items: string[] }
    | { type: "ol"; items: string[] }
    | { type: "blockquote"; lines: string[] }
    | { type: "hr" }
    | { type: "paragraph"; text: string };

function parseBlocks(markdown: string): Block[] {
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    const blocks: Block[] = [];
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        if (!trimmed) {
            i++;
            continue;
        }

        // Fenced code block
        if (trimmed.startsWith("```")) {
            const lang = trimmed.slice(3).trim();
            const codeLines: string[] = [];
            i++;
            while (i < lines.length && !lines[i].trim().startsWith("```")) {
                codeLines.push(lines[i]);
                i++;
            }
            if (i < lines.length) {
                i++; // skip closing fence
            }
            blocks.push({ type: "code", lang, code: codeLines.join("\n") });
            continue;
        }

        // Horizontal rule
        if (/^([-*_])\1{2,}$/.test(trimmed)) {
            blocks.push({ type: "hr" });
            i++;
            continue;
        }

        // Headings (##, ###, ####)
        const headingMatch = /^(#{2,4})\s+(.+)$/.exec(trimmed);
        if (headingMatch) {
            const level = headingMatch[1].length as 2 | 3 | 4;
            blocks.push({ type: "heading", level, text: headingMatch[2].trim() });
            i++;
            continue;
        }

        // Blockquote
        if (trimmed.startsWith(">")) {
            const quoteLines: string[] = [];
            while (i < lines.length && lines[i].trim().startsWith(">")) {
                quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
                i++;
            }
            blocks.push({ type: "blockquote", lines: quoteLines });
            continue;
        }

        // Unordered list
        if (/^[-*]\s+/.test(trimmed)) {
            const items: string[] = [];
            while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
                items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
                i++;
            }
            blocks.push({ type: "ul", items });
            continue;
        }

        // Ordered list
        if (/^\d+\.\s+/.test(trimmed)) {
            const items: string[] = [];
            while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
                items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
                i++;
            }
            blocks.push({ type: "ol", items });
            continue;
        }

        // Paragraph
        const paraLines: string[] = [];
        while (
            i < lines.length &&
            lines[i].trim() !== "" &&
            !lines[i].trim().startsWith("```") &&
            !/^(#{2,4})\s+/.test(lines[i].trim()) &&
            !lines[i].trim().startsWith(">") &&
            !/^[-*]\s+/.test(lines[i].trim()) &&
            !/^\d+\.\s+/.test(lines[i].trim()) &&
            !/^([-*_])\1{2,}$/.test(lines[i].trim())
        ) {
            paraLines.push(lines[i].trim());
            i++;
        }
        if (paraLines.length > 0) {
            blocks.push({ type: "paragraph", text: paraLines.join(" ") });
        }
    }

    return blocks;
}

function renderInline(text: string): React.ReactNode[] {
    const nodes: React.ReactNode[] = [];
    const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let key = 0;

    while ((match = tokenRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            nodes.push(text.slice(lastIndex, match.index));
        }

        const token = match[0];
        if (token.startsWith("`") && token.endsWith("`")) {
            nodes.push(
                <Box
                    key={key++}
                    component="code"
                    sx={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.875em",
                        px: 0.75,
                        py: 0.2,
                        borderRadius: 1,
                        bgcolor: "action.hover",
                        color: "text.primary",
                    }}
                >
                    {token.slice(1, -1)}
                </Box>
            );
        } else if (token.startsWith("**") && token.endsWith("**")) {
            nodes.push(
                <Box key={key++} component="strong" sx={{ fontWeight: 600, color: "text.primary" }}>
                    {token.slice(2, -2)}
                </Box>
            );
        } else if (token.startsWith("*") && token.endsWith("*")) {
            nodes.push(
                <Box key={key++} component="em">
                    {token.slice(1, -1)}
                </Box>
            );
        } else if (token.startsWith("[")) {
            const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
            if (linkMatch) {
                const isExternal = /^https?:\/\//.test(linkMatch[2]);
                nodes.push(
                    <MuiLink
                        key={key++}
                        href={linkMatch[2]}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        underline="hover"
                        color="primary"
                    >
                        {linkMatch[1]}
                    </MuiLink>
                );
            } else {
                nodes.push(token);
            }
        }

        lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
        nodes.push(text.slice(lastIndex));
    }

    return nodes;
}

function MarkdownContent({ content }: MarkdownContentProps) {
    const blocks = parseBlocks(content);

    return (
        <Stack spacing={2.5}>
            {blocks.map((block, index) => {
                switch (block.type) {
                    case "heading": {
                        const variant = block.level === 2 ? "h5" : block.level === 3 ? "h6" : "subtitle1";
                        return (
                            <Typography
                                key={index}
                                variant={variant}
                                component={`h${block.level}`}
                                fontWeight={500}
                                sx={{ pt: block.level === 2 ? 1.5 : 0.75 }}
                            >
                                {renderInline(block.text)}
                            </Typography>
                        );
                    }

                    case "paragraph":
                        return (
                            <Typography
                                key={index}
                                color="text.secondary"
                                fontWeight={300}
                                lineHeight={1.8}
                                sx={{ fontSize: "1.02rem" }}
                            >
                                {renderInline(block.text)}
                            </Typography>
                        );

                    case "code":
                        return (
                            <Box
                                key={index}
                                sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    overflow: "hidden",
                                    bgcolor: "action.hover",
                                }}
                            >
                                {block.lang && (
                                    <Box
                                        sx={{
                                            px: 2,
                                            py: 0.75,
                                            borderBottom: "1px solid",
                                            borderColor: "divider",
                                            fontFamily: "var(--font-geist-mono), monospace",
                                            fontSize: "0.75rem",
                                            color: "text.secondary",
                                            textTransform: "lowercase",
                                        }}
                                    >
                                        {block.lang}
                                    </Box>
                                )}
                                <Box
                                    component="pre"
                                    sx={{
                                        m: 0,
                                        p: 2,
                                        overflowX: "auto",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        fontSize: "0.875rem",
                                        lineHeight: 1.65,
                                    }}
                                >
                                    <code>{block.code}</code>
                                </Box>
                            </Box>
                        );

                    case "ul":
                        return (
                            <Stack
                                key={index}
                                component="ul"
                                spacing={1}
                                sx={{ m: 0, pl: 3, color: "text.secondary" }}
                            >
                                {block.items.map((item, idx) => (
                                    <Typography
                                        key={idx}
                                        component="li"
                                        fontWeight={300}
                                        lineHeight={1.7}
                                    >
                                        {renderInline(item)}
                                    </Typography>
                                ))}
                            </Stack>
                        );

                    case "ol":
                        return (
                            <Stack
                                key={index}
                                component="ol"
                                spacing={1}
                                sx={{ m: 0, pl: 3, color: "text.secondary" }}
                            >
                                {block.items.map((item, idx) => (
                                    <Typography
                                        key={idx}
                                        component="li"
                                        fontWeight={300}
                                        lineHeight={1.7}
                                    >
                                        {renderInline(item)}
                                    </Typography>
                                ))}
                            </Stack>
                        );

                    case "blockquote":
                        return (
                            <Box
                                key={index}
                                component="blockquote"
                                sx={{
                                    m: 0,
                                    pl: 2.5,
                                    py: 0.5,
                                    borderLeft: "3px solid",
                                    borderColor: "primary.main",
                                    color: "text.secondary",
                                }}
                            >
                                <Typography fontWeight={300} fontStyle="italic" lineHeight={1.7}>
                                    {renderInline(block.lines.join(" "))}
                                </Typography>
                            </Box>
                        );

                    case "hr":
                        return <Divider key={index} />;
                }
            })}
        </Stack>
    );
}

function MarkdownContentWithTheme(props: MarkdownContentProps) {
    return (
        <AppThemeProvider>
            <MarkdownContent {...props} />
        </AppThemeProvider>
    );
}

export default MarkdownContentWithTheme;
