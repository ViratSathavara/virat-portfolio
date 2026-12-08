import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Long-form text kept as Markdown in src/content/<folder>/<slug>.md. Read at build time only. */
export const readContent = (folder: "case-studies" | "services", slug: string) =>
  readFileSync(join(process.cwd(), "src", "content", folder, `${slug}.md`), "utf8").replace(/\r\n/g, "\n").trim();
