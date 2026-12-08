"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { formatPostDate } from "@/src/lib/blog-utils";
import type { BlogPostMeta } from "@/src/types/blog";

interface BlogListProps {
    posts: BlogPostMeta[];
    tags: string[];
}

function BlogList({ posts, tags }: BlogListProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const activeTag = searchParams?.get("tag") ?? null;

    const filteredPosts = activeTag
        ? posts.filter((post) => post.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase()))
        : posts;

    const selectTag = (tag: string | null) => {
        if (!tag || (activeTag && activeTag.toLowerCase() === tag.toLowerCase())) {
            router.push("/blog", { scroll: false });
        } else {
            router.push(`/blog?tag=${encodeURIComponent(tag)}`, { scroll: false });
        }
    };

    return (
        <div>
            {tags.length > 0 && (
                <div className="tag-filter" aria-label="Filtrer par tag">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ minHeight: "auto", padding: 0, width: "auto" }}
                        onClick={() => selectTag(null)}
                        aria-current={!activeTag ? "true" : undefined}
                    >
                        Tous
                    </button>
                    {tags.map((tag) => {
                        const selected = activeTag?.toLowerCase() === tag.toLowerCase();
                        return (
                            <button
                                key={tag}
                                type="button"
                                className="btn btn-secondary"
                                style={{ minHeight: "auto", padding: 0, width: "auto" }}
                                onClick={() => selectTag(tag)}
                                aria-current={selected ? "true" : undefined}
                            >
                                {tag}
                            </button>
                        );
                    })}
                </div>
            )}

            {filteredPosts.length === 0 ? (
                <p className="muted">
                    {activeTag ? `Aucun article pour « ${activeTag} ».` : "Aucun article pour le moment."}
                </p>
            ) : (
                <div className="blog-list">
                    {filteredPosts.map((post) => (
                        <article key={post.slug} className="blog-item">
                            <div className="blog-item__meta">
                                {formatPostDate(post.date)} · {post.readingTime}
                                {post.author ? ` · ${post.author}` : ""}
                            </div>
                            <h2>
                                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                            </h2>
                            <p>{post.summary}</p>
                            <div className="blog-item__tags">
                                {post.tags.map((tag) => (
                                    <button
                                        key={tag}
                                        type="button"
                                        className="btn btn-secondary"
                                        style={{ minHeight: "auto", padding: 0, width: "auto" }}
                                        onClick={() => selectTag(tag)}
                                    >
                                        {tag}
                                    </button>
                                ))}
                                <Link href={`/blog/${post.slug}`}>Lire →</Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default BlogList;
