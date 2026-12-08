import { resume } from "./resume";
import { site } from "./site";

/**
 * Plain single-column PDF written by hand: selectable text, standard fonts, no tables or icons,
 * so applicant tracking systems can read it. No dependency needed.
 */
type Line = { text: string; size: number; bold: boolean; gap: number; indent: number };

const WIDTH = 595, HEIGHT = 842, MARGIN = 54; // A4 in points

function lines(): Line[] {
  const out: Line[] = [];
  const add = (text: string, { size = 10, bold = false, gap = 0, indent = 0 } = {}) => {
    const max = Math.floor((WIDTH - MARGIN * 2 - indent) / (size * (bold ? 0.55 : 0.5)));
    let row = "";
    let first = true;
    const push = () => { out.push({ text: row, size, bold, gap: first ? gap : 0, indent }); first = false; };
    for (const word of text.split(" ")) {
      if (row && `${row} ${word}`.length > max) { push(); row = word; } else row = row ? `${row} ${word}` : word;
    }
    push();
  };
  const head = (text: string) => add(text.toUpperCase(), { size: 11, bold: true, gap: 12 });

  add(site.name, { size: 22, bold: true });
  add(`${site.role} | ${site.availability}`, { size: 11, gap: 4 });
  add(resume.contacts.slice(0, 3).join(" | "), { gap: 4 });
  add(resume.contacts.slice(3).join(" | "));
  head("Summary");
  add(resume.summary, { gap: 4 });
  head("Experience");
  for (const e of resume.experience) {
    add(`${e.role}, ${e.company}`, { bold: true, gap: 7 });
    add(`${e.period} | ${e.place}`);
    for (const p of e.points) add(`- ${p}`, { indent: 8 });
    add(`Stack: ${e.stack.join(", ")}`, { indent: 8 });
  }
  head("Selected case studies");
  for (const p of resume.projects) add(`${p.name}: ${p.text}`, { gap: 4 });
  head("Skills");
  for (const s of resume.skills) add(`${s.group}: ${s.items.join(", ")}`, { gap: 3 });
  head("Education");
  for (const e of resume.education) add(`${e.degree}, ${e.school} (${[e.period, e.grade].filter(Boolean).join(", ")})`, { gap: 3 });
  head("Languages");
  add(resume.languages.join(", "), { gap: 3 });
  return out;
}

const escape = (text: string) => text.replace(/[–—]/g, "-").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[\\()]/g, "\\$&");

export function resumePdf(): Buffer {
  const pages: string[] = [""];
  let y = HEIGHT - MARGIN;
  for (const l of lines()) {
    y -= l.gap + l.size * 1.35;
    if (y < MARGIN) { pages.push(""); y = HEIGHT - MARGIN - l.size * 1.35; }
    pages[pages.length - 1] += `BT /${l.bold ? "F2" : "F1"} ${l.size} Tf ${MARGIN + l.indent} ${y.toFixed(1)} Td (${escape(l.text)}) Tj ET\n`;
  }

  const objects: string[] = [];
  const add = (body: string) => objects.push(body);
  add("<< /Type /Catalog /Pages 2 0 R /Lang (en-IN) /ViewerPreferences << /DisplayDocTitle true >> >>");
  add(`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${6 + i * 2} 0 R`).join(" ")}] >>`);
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  add(`<< /Title (${escape(`${site.name} - ${site.role} Resume`)}) /Author (${escape(site.name)}) /Subject (${site.role} resume) >>`);
  pages.forEach((content, i) => {
    add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${WIDTH} ${HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${7 + i * 2} 0 R >>`);
    add(`<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}endstream`);
  });

  let pdf = "%PDF-1.7\n";
  const offsets = objects.map((body, i) => {
    const at = Buffer.byteLength(pdf, "latin1");
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
    return at;
  });
  const xref = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, "latin1");
}
