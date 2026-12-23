import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <Container className="py-20">
      <p role="status" className="text-muted-foreground">Loading…</p>
    </Container>
  );
}
