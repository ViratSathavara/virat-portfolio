# Virat Sathavara: portfolio

Next.js App Router portfolio: projects, experience, freelance services, blog, contact form and private proposal pages.

## Run
    npm install
    npm run dev

Copy `.env.example` to `.env.local` and fill it in.

## Edit
| What | File |
|---|---|
| Name, contact details, links | `src/lib/site.ts` |
| Experience, education, skills | `src/content/profile.ts` |
| Projects and system types | `src/content/work.ts` |
| Services, FAQ, blog | `src/content/` |
| Client proposal pages | `src/content/proposals.ts` |
| Colours | `tailwind.config.ts` |
| Logo | `src/components/ui/Logo.tsx`, `public/brand/`, `src/app/icon.svg`, `favicon.ico`, `apple-icon.png` |

## Showing project work
List your own work in `contribution` only if you did it. Screenshots in `public/projects/` are of public pages only; private systems use drawn illustrations with sample data. Check permission before publishing company or client work.
