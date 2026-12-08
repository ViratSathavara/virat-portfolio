import { Button, Container } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <Container>
      <div className="py-24 md:py-32">
        <p className="font-mono text-sm text-brand">404</p>
        <h1 className="mt-4 font-display text-5xl font-bold">That page is not here.</h1>
        <p className="mb-8 mt-4 max-w-xl text-lg text-soft">The link may be old or mistyped. These pages are a good place to continue.</p>
        <div className="flex flex-wrap gap-3">
          <Button href="/case-studies">Case studies</Button>
          <Button href="/services" variant="outline">Services</Button>
          <Button href="/contact" variant="outline">Contact</Button>
        </div>
      </div>
    </Container>
  );
}
