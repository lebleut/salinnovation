import { Box, Chip, Divider, Link as MuiLink, Stack, Typography } from "@mui/material";
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import MarkdownContent from "@/src/components/blog/markdown-content";
import { getAllPosts, getPostBySlug } from "@/src/lib/blog";
import { formatPostDate } from "@/src/lib/blog-utils";

interface BlogPostPageProps {
    params: {
        slug: string;
    };
}

export function generateStaticParams() {
    return getAllPosts().map((post) => ({
        slug: post.slug,
    }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
    const post = getPostBySlug(params.slug);
    if (!post) {
        return {
            title: "Post Not Found | SALI Innovation",
        };
    }

    return {
        title: `${post.title} | Developer Blog | SALI Innovation`,
        description: post.summary,
    };
}

function BlogPostPage({ params }: BlogPostPageProps) {
    const post = getPostBySlug(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <Stack spacing={4} maxWidth="48rem">
            <Box>
                <MuiLink
                    component={NextLink}
                    href="/blog"
                    underline="hover"
                    color="text.secondary"
                    sx={{ fontSize: "0.9rem" }}
                >
                    ← Back to Developer Blog
                </MuiLink>
            </Box>

            <Stack spacing={2}>
                <Typography variant="h3" component="h1" fontWeight={300} lineHeight={1.2}>
                    {post.title}
                </Typography>

                <Stack
                    direction="row"
                    spacing={1.5}
                    alignItems="center"
                    flexWrap="wrap"
                    useFlexGap
                    sx={{ color: "text.secondary" }}
                >
                    <Typography variant="body2" color="text.secondary" fontWeight={300}>
                        {formatPostDate(post.date)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        ·
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight={300}>
                        {post.readingTime}
                    </Typography>
                    {post.author && (
                        <>
                            <Typography variant="body2" color="text.secondary">
                                ·
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontWeight={300}>
                                {post.author}
                            </Typography>
                        </>
                    )}
                </Stack>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {post.tags.map((tag) => (
                        <Chip
                            key={tag}
                            component={NextLink}
                            href={`/blog?tag=${encodeURIComponent(tag)}`}
                            label={`#${tag}`}
                            size="small"
                            clickable
                            sx={{
                                fontWeight: 300,
                                bgcolor: "action.hover",
                                color: "text.secondary",
                            }}
                        />
                    ))}
                </Stack>
            </Stack>

            <Divider />

            <Box component="article">
                <MarkdownContent content={post.content} />
            </Box>
        </Stack>
    );
}

export default BlogPostPage;
