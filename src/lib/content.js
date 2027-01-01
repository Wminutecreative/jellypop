import blogPosts from "../data/blog-posts.json";
import blogAuthors from "../data/blog-authors.json";
import blogCategories from "../data/blog-categories.json";
import glossaryTerms from "../data/glossary.json";

// Drafts ("draft": true) show in `npm run dev` and stay out of every build,
// unless the build runs with SHOW_DRAFTS=true.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === "true";
const isPublished = (entry) => showDrafts || !entry.draft;

const livePaths = new Set([
    ...blogPosts.filter(isPublished).map((post) => `/blog/${post.slug}`),
    ...glossaryTerms.filter(isPublished).map((term) => `/glossary/${term.slug}`),
]);

// Articles may link to posts and terms that are still drafts. Those links
// become plain text until the page they point to is published.
export function unlinkDrafts(html) {
    return html.replace(
        /<a href="(?:https:\/\/www\.jellypop\.design)?(\/(?:blog|glossary)\/[^"#?]+?)\/?"[^>]*>(.*?)<\/a>/gs,
        (link, path, text) => (livePaths.has(path) ? link : text),
    );
}

// Newest first. Add "draft": true to a post to hide it from the site.
export function getBlogPosts() {
    return blogPosts
        .filter(isPublished)
        .sort((a, b) => new Date(b["published-date"]) - new Date(a["published-date"]));
}

export function getBlogPostBySlug(slug) {
    return blogPosts.find((post) => post.slug === slug) ?? null;
}

export function getAuthors() {
    return blogAuthors;
}

export function getAuthorBySlug(slug) {
    return blogAuthors.find((a) => a.slug === slug) ?? null;
}

export function getCategories() {
    return blogCategories;
}

export function getCategoryBySlug(slug) {
    return blogCategories.find((c) => c.slug === slug) ?? null;
}

// A to Z. Add "draft": true to a term to hide it from the site.
export function getGlossaryTerms() {
    return glossaryTerms
        .filter(isPublished)
        .sort((a, b) => a.term.localeCompare(b.term));
}
