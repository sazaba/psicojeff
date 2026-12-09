export const RETIRED_BLOG_SLUGS: readonly string[] = [
  "psicoterapia-online-en-colombia-pereira-armenia-medellin-bogota-ejecafetero",
] as const;

const retiredBlogSlugSet = new Set<string>(RETIRED_BLOG_SLUGS);

export function isRetiredBlogSlug(slug?: string | null): boolean {
  if (!slug) return false;
  return retiredBlogSlugSet.has(slug);
}
