import fs from "fs";
import path from "path";
import { marked } from "marked";

export type LegalDoc = { html: string; hasPlaceholders: boolean };

// Unresolved [TBD: …] / [CONFIRM …] notes in the drafts. They are highlighted on the page so
// none slip through, and while any remain the page is kept out of search engines.
const PLACEHOLDER = /\[(?:TBD|CONFIRM)[^\]<]*\]/g;

/** Read a legal document from src/content/legal and render it to HTML (build time only). */
export function loadLegalDoc(name: "privacy" | "terms"): LegalDoc {
  const file = path.join(process.cwd(), "src", "content", "legal", `${name}.md`);
  const markdown = fs.readFileSync(file, "utf8");
  const rendered = marked.parse(markdown, { async: false }) as string;
  
  return {
    html: rendered.replace(PLACEHOLDER, (m) => `<mark class="legal-tbd">${m}</mark>`),
    hasPlaceholders: markdown.search(PLACEHOLDER) !== -1,
  };
}
