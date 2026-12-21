/**
 * Convert a post's Markdown/MDX body into clean plain text for post previews.
 */
export function markdownToPlainText(body: string | undefined): string {
  if (!body) return "";

  return (
    body
      // Fenced code blocks, then inline code markers
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/~~~[\s\S]*?~~~/g, " ")
      .replace(/`([^`]*)`/g, "$1")
      // Images are skipped; links keep their visible text
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      // MDX import/export lines and raw HTML/JSX tags
      .replace(/^(?:import|export)\s.+$/gm, " ")
      .replace(/<[^>]+>/g, " ")
      // Headings, blockquotes, list markers and horizontal rules
      .replace(/^\s{0,3}(?:#{1,6}|>|[-*+]|\d+\.)\s+/gm, " ")
      .replace(/^\s*(?:[-*_]\s*){3,}$/gm, " ")
      // Callout markers like > [!TIP] and emphasis markers
      .replace(/\[!\w+\]/g, " ")
      .replace(/[*_~]{1,3}/g, "")
      // Table divider rows
      .replace(/^\s*\|?(?:\s*:?-+:?\s*\|)+\s*:?-*:?\s*\|?\s*$/gm, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

/**
 * Truncate plain text to at most `maxWords` words, appending "..." if cut.
 */
export function truncateWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(" ");
  return `${words.slice(0, maxWords).join(" ")}...`;
}

/**
 * Truncate plain text to at most `maxChars` characters at a word boundary,
 * appending "..." if cut.
 */
export function truncateChars(text: string, maxChars = 160): string {
  if (text.length <= maxChars) return text;

  // Prefer cutting at a word boundary so words aren't split in half.
  const candidate = text.slice(0, maxChars + 1);
  const lastSpace = candidate.lastIndexOf(" ");
  const cut = lastSpace > maxChars * 0.6 ? lastSpace : maxChars;

  return `${text.slice(0, cut).trimEnd()}...`;
}

/**
 * Default plain-text excerpt built from a post body.
 */
export function getPostExcerpt(
  body: string | undefined,
  maxLength = 160
): string {
  return truncateChars(markdownToPlainText(body), maxLength);
}
