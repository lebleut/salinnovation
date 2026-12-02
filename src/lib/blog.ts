import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BlogPost, BlogPostMeta } from "@/src/types/blog";

/**
 * Lecture des articles depuis content/blog/*.md.
 * Ce fichier utilise `fs` : il ne doit être importé que dans des Server Components.
 */

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function toDateString(value: unknown): string {
    if (value instanceof Date) {
        return value.toISOString().slice(0, 10);
    }
    return value ? String(value) : "";
}

function calculateReadingTime(content: string): string {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
}

function readPostFile(fileName: string): BlogPost {
    const slug = fileName.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, fileName), "utf8");
    const { data, content } = matter(raw);

    return {
        slug,
        title: data.title ? String(data.title) : slug,
        summary: data.summary ? String(data.summary) : "",
        date: toDateString(data.date),
        tags: Array.isArray(data.tags) ? data.tags.map((tag) => String(tag)) : [],
        author: data.author ? String(data.author) : undefined,
        draft: data.draft === true,
        readingTime: data.readingTime ? String(data.readingTime) : calculateReadingTime(content),
        content,
    };
}

/** Les brouillons sont visibles en local (npm run dev) mais absents du build de production. */
function isVisible(post: BlogPost): boolean {
    return !post.draft || process.env.NODE_ENV !== "production";
}

export function getAllPosts(): BlogPost[] {
    if (!fs.existsSync(BLOG_DIR)) {
        return [];
    }

    return fs
        .readdirSync(BLOG_DIR)
        .filter((file) => file.endsWith(".md"))
        .map(readPostFile)
        .filter(isVisible)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** Même liste, sans le contenu : à utiliser pour les composants client. */
export function getAllPostMeta(): BlogPostMeta[] {
    return getAllPosts().map(({ content: _content, ...meta }) => meta);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
    return getAllPosts().find((post) => post.slug === slug);
}

export function getAllTags(): string[] {
    const tagSet = new Set<string>();
    for (const post of getAllPosts()) {
        for (const tag of post.tags) {
            tagSet.add(tag);
        }
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}
