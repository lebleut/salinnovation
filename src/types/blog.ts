export interface BlogPost {
    /** Dérivé du nom du fichier, ex. "mon-premier-post.md" -> "mon-premier-post" */
    slug: string;
    title: string;
    summary: string;
    /** Format AAAA-MM-JJ */
    date: string;
    tags: string[];
    author?: string;
    /** Si true, le post n'est visible qu'en développement (npm run dev) */
    draft: boolean;
    /** Calculé automatiquement, sauf si défini dans le frontmatter */
    readingTime: string;
    /** Contenu Markdown (sans le frontmatter) */
    content: string;
}

/** Version légère du post, sans le contenu, utilisable dans les composants client */
export type BlogPostMeta = Omit<BlogPost, "content">;
