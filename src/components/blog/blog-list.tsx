"use client";

import { Box, Chip, Link as MuiLink, Stack, Typography } from "@mui/material";
import NextLink from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { formatPostDate, getReadingTime } from "@/src/lib/blog";
import type { BlogPost } from "@/src/types/blog";

interface BlogListProps {
    posts: BlogPost[];
    tags: string[];
}

function BlogList({ posts, tags }: BlogListProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const activeTag = searchParams?.get("tag") ?? null;

    const filteredPosts = activeTag
        ? posts.filter((post) =>
              post.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase())
          )
        : posts;

    const handleSelectTag = (tag: string | null) => {
        if (!tag || (activeTag && activeTag.toLowerCase() === tag.toLowerCase())) {
            router.push("/blog", { scroll: false });
        } else {
            router.push(`/blog?tag=${encodeURIComponent(tag)}`, { scroll: false });
        }
    };

    return (
        <Stack spacing={4}>
            {tags.length > 0 && (
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap alignItems="center">
                    <Chip
                        label="All"
                        size="small"
                        clickable
                        onClick={() => handleSelectTag(null)}
                        color={!activeTag ? "primary" : "default"}
                        variant={!activeTag ? "filled" : "outlined"}
                        sx={{ fontWeight: !activeTag ? 500 : 300 }}
                    />
                    {tags.map((tag) => {
                        const isSelected = activeTag?.toLowerCase() === tag.toLowerCase();
                        return (
                            <Chip
                                key={tag}
                                label={`#${tag}`}
                                size="small"
                                clickable
                                onClick={() => handleSelectTag(tag)}
                                color={isSelected ? "primary" : "default"}
                                variant={isSelected ? "filled" : "outlined"}
                                sx={{ fontWeight: isSelected ? 500 : 300 }}
                            />
                        );
                    })}
                </Stack>
            )}

            {filteredPosts.length === 0 ? (
                <Box
                    sx={{
                        border: "1px dashed",
                        borderColor: "divider",
                        borderRadius: 2,
                        p: { xs: 3, sm: 5 },
                        textAlign: "center",
                    }}
                >
                    <Typography variant="h6" fontWeight={400} gutterBottom>
                        {activeTag ? `No posts tagged "#${activeTag}" yet` : "No posts yet"}
                    </Typography>
                    <Typography color="text.secondary" fontWeight={300}>
                        {activeTag
                            ? "Try another tag or view all articles."
                            : "Developer articles, notes, and engineering insights are coming soon."}
                    </Typography>
                </Box>
            ) : (
                <Stack spacing={3}>
                    {filteredPosts.map((post) => (
                        <Box
                            key={post.slug}
                            component="article"
                            sx={{
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                p: { xs: 3, sm: 4 },
                                transition: "border-color 0.2s ease",
                                "&:hover": {
                                    borderColor: "text.secondary",
                                },
                            }}
                        >
                            <Stack spacing={2}>
                                <Stack
                                    direction="row"
                                    spacing={1.5}
                                    alignItems="center"
                                    flexWrap="wrap"
                                    useFlexGap
                                    sx={{ color: "text.secondary", fontSize: "0.85rem" }}
                                >
                                    <Typography variant="caption" color="text.secondary">
                                        {formatPostDate(post.date)}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        ·
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {getReadingTime(post)}
                                    </Typography>
                                    {post.author && (
                                        <>
                                            <Typography variant="caption" color="text.secondary">
                                                ·
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {post.author}
                                            </Typography>
                                        </>
                                    )}
                                </Stack>

                                <MuiLink
                                    component={NextLink}
                                    href={`/blog/${post.slug}`}
                                    underline="none"
                                    color="inherit"
                                    sx={{
                                        "&:hover": { color: "primary.main" },
                                        transition: "color 0.2s ease",
                                    }}
                                >
                                    <Typography variant="h5" fontWeight={400}>
                                        {post.title}
                                    </Typography>
                                </MuiLink>

                                <Typography
                                    color="text.secondary"
                                    fontWeight={300}
                                    lineHeight={1.7}
                                    maxWidth="46rem"
                                >
                                    {post.summary}
                                </Typography>

                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={2}
                                    justifyContent="space-between"
                                    alignItems={{ sm: "center" }}
                                    pt={0.5}
                                >
                                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                        {post.tags.map((tag) => (
                                            <Chip
                                                key={tag}
                                                label={`#${tag}`}
                                                size="small"
                                                clickable
                                                onClick={() => handleSelectTag(tag)}
                                                sx={{
                                                    fontWeight: 300,
                                                    bgcolor: "action.hover",
                                                    color: "text.secondary",
                                                }}
                                            />
                                        ))}
                                    </Stack>

                                    <MuiLink
                                        component={NextLink}
                                        href={`/blog/${post.slug}`}
                                        underline="hover"
                                        fontWeight={400}
                                        color="primary"
                                        sx={{ whiteSpace: "nowrap" }}
                                    >
                                        Read article →
                                    </MuiLink>
                                </Stack>
                            </Stack>
                        </Box>
                    ))}
                </Stack>
            )}
        </Stack>
    );
}

export default BlogList;
