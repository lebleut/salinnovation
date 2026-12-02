/**
 * Fonctions utilisables côté client et côté serveur (pas de `fs` ici).
 */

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
