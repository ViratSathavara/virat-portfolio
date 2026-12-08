import { resumePdf } from "@/lib/pdf";

export const dynamic = "force-static";

export function GET() {
  return new Response(new Uint8Array(resumePdf()), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": 'inline; filename="Virat-Sathavara-Frontend-Engineer-Resume.pdf"' },
  });
}
