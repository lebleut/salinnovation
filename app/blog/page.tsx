import { Suspense } from "react";
import { Stack, Typography } from "@mui/material";
import type { Metadata } from "next";
import BlogList from "@/src/components/blog/blog-list";
import { getAllPostMeta, getAllTags } from "@/src/lib/blog";

export const metadata: Metadata = {
    title: "Developer Blog | SALI Innovation",
    description:
        "Engineering notes, architecture deep dives, and developer stories from SALI Innovation.",
};

function BlogPage() {
    const posts = getAllPostMeta();
    const tags = getAllTags();

    return (
        <Stack spacing={5}>
            <Stack spacing={1}>
                <Typography variant="h3" fontWeight={300} lineHeight={1.2}>
                    Developer Blog
                </Typography>
                <Typography color="text.secondary" fontWeight={300}>
                    Engineering notes, technical deep dives, and lessons learned building products.
                </Typography>
            </Stack>

            <Suspense fallback={null}>
                <BlogList posts={posts} tags={tags} />
            </Suspense>
        </Stack>
    );
}

export default BlogPage;
