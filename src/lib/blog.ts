import { blogPosts } from "@/src/data/blog-posts";
import type { BlogPost } from "@/src/types/blog";

export function getAllPosts(): BlogPost[] {
    return [...blogPosts].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((post) => post.slug === slug);
}

export function getAllTags(): string[] {
    const tagSet = new Set<string>();
    for (const post of blogPosts) {
        for (const tag of post.tags) {
            tagSet.add(tag);
        }
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

export function getReadingTime(post: BlogPost): string {
    if (post.readingTime) {
        return post.readingTime;
    }
    const words = post.content.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
}

export function formatPostDate(date: string): string {
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) {
        return date;
    }
    return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(parsed);
}
