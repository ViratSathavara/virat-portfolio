import Link from "next/link";
import type { ReactNode } from "react";

/** A small Markdown subset for our own content files: ##, ###, paragraphs, - and 1. lists, tables, **bold**, [links](url). */
function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return link[2].startsWith("/")
      ? <Link key={i} href={link[2]}>{link[1]}</Link>
      : <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
    return part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part;
  });
}

const cells = (row: string) => row.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function Prose({ source }: { source: string }) {
  return (
    <div className="prose">
      {source.split(/\n{2,}/).map((block, i) => {
        if (block.startsWith("### ")) return <h3 key={i}>{block.slice(4)}</h3>;
        if (block.startsWith("## ")) return <h2 key={i}>{block.slice(3)}</h2>;
        const lines = block.split("\n");
        if (block.startsWith("- ")) return <ul key={i}>{lines.map((l) => <li key={l}>{inline(l.slice(2))}</li>)}</ul>;
        if (/^\d+\. /.test(block)) return <ol key={i}>{lines.map((l) => <li key={l}>{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>;
        if (block.startsWith("|")) {
          const [head, , ...rows] = lines.map(cells);
          return (
            <div key={i} className="table-scroll" tabIndex={0} role="region" aria-label="Comparison table">
              <table>
                <thead><tr>{head.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
                <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }
        return <p key={i}>{inline(block)}</p>;
      })}
    </div>
  );
}
