import { Button, Container } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return <Container><div className="py-32"><p className="font-mono text-sm text-accent">404</p><h1 className="mt-4 font-display text-5xl font-bold">That page is not here.</h1><p className="mb-8 mt-4 text-soft">The link may be old or expired.</p><Button href="/">Back to home</Button></div></Container>;
}
