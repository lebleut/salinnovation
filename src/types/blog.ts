export interface BlogPost {
    slug: string;
    title: string;
    summary: string;
    /** ISO date string, e.g. "2026-12-02" */
    date: string;
    tags: string[];
    author?: string;
    /** Optional override; computed automatically from content if omitted */
    readingTime?: string;
    /** Markdown content */
    content: string;
}
