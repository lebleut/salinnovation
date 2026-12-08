import { Suspense } from "react";
import type { Metadata } from "next";
import BlogList from "@/src/components/blog/blog-list";
import { getAllPostMeta, getAllTags } from "@/src/lib/blog";

export const metadata: Metadata = {
    title: "Blog",
    description: "Engineering notes and product lessons from SALI Innovation.",
};

function BlogPage() {
    const posts = getAllPostMeta();
    const tags = getAllTags();

    return (
        <div className="container">
            <div className="page-intro" style={{ paddingInline: 0 }}>
                <h1 className="display">Blog</h1>
                <p>Technical notes, architecture deep dives, and lessons learned building products.</p>
            </div>
            <Suspense fallback={null}>
                <BlogList posts={posts} tags={tags} />
            </Suspense>
        </div>
    );
}

export default BlogPage;
