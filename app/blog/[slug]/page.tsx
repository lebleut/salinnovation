import type { Metadata } from "next";
import Link from "next/link";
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
        return { title: "Article introuvable" };
    }

    return {
        title: post.title,
        description: post.summary,
    };
}

function BlogPostPage({ params }: BlogPostPageProps) {
    const post = getPostBySlug(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <article className="article-wrap">
            <Link href="/blog" className="back-link">
                ← Retour au blog
            </Link>
            <h1 className="display">{post.title}</h1>
            <div className="article-meta">
                {formatPostDate(post.date)} · {post.readingTime}
                {post.author ? ` · ${post.author}` : ""}
                {post.tags.length > 0 ? ` · ${post.tags.join(" · ")}` : ""}
            </div>
            <div className="article-body">
                <MarkdownContent content={post.content} />
            </div>
        </article>
    );
}

export default BlogPostPage;
