# Virat Sathavara: portfolio

Next.js App Router site: case studies, services, résumé (page and PDF), contact form, lead admin and private proposal pages.

## Run
    npm install
    npm run dev

Copy `.env.example` to `.env.local` and fill it in.

## Edit
| What | File |
|---|---|
| Name, statement, availability, reply time, "last updated" date | `src/lib/site.ts` |
| Experience, education, skills (also feeds the résumé and PDF) | `src/content/profile.ts` |
| Case study facts, role, results, FAQs | `src/content/case-studies.ts` |
| Case study text | `src/content/case-studies/*.md` |
| Project screenshots and system types | `src/content/work.ts` |
| Services and their text | `src/content/services.ts`, `src/content/services/*.md` |
| Home and About FAQs | `src/content/faq.ts` |
| Redirects and security headers | `next.config.mjs` |
| AI crawler policy | `src/app/robots.ts` |
| Client proposal pages | `src/content/proposals.ts` |
| Colours | `tailwind.config.ts` |
| Logo | `src/components/ui/Logo.tsx`, `public/brand/`, `src/app/icon.svg` |

The résumé PDF is generated from the same data as the About page, so there is no file to replace.
Markdown files support `##`, `###`, paragraphs, `-` and `1.` lists, tables, `**bold**` and links, separated by blank lines.

## Content rules
No invented numbers. List your own work only if you did it. Screenshots show public pages only; private systems use
drawn illustrations with sample data. Get permission before naming an employer or client. Update `site.updated` when
page content changes.

## Lead admin (`/admin`)
Every contact form message is saved as a lead and also emailed. Sign in at `/admin` to search, filter, set a status
and follow-up date, add notes, export CSV or delete.

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SECRET` and `MONGODB_URI` (see `.env.example`) in `.env.local` and in the
hosting settings. Without `MONGODB_URI`, development saves to `.data/leads.json` and production saves nothing.
