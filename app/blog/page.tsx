import { Suspense } from "react";
import type { Metadata } from "next";
import BlogList from "@/src/components/blog/blog-list";
import { getAllPostMeta, getAllTags } from "@/src/lib/blog";

export const metadata: Metadata = {
    title: "Blog",
    description: "Notes d’ingénierie et retours d’expérience par SALI Innovation.",
};

function BlogPage() {
    const posts = getAllPostMeta();
    const tags = getAllTags();

    return (
        <div className="container">
            <div className="page-intro" style={{ paddingInline: 0 }}>
                <h1 className="display">Blog</h1>
                <p>Notes techniques, architecture et leçons apprises en construisant des produits.</p>
            </div>
            <Suspense fallback={null}>
                <BlogList posts={posts} tags={tags} />
            </Suspense>
        </div>
    );
}

export default BlogPage;
