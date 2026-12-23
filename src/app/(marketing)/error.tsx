"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="space-y-5 py-20">
      <h1 className="text-h1">Something went wrong</h1>
      <p className="text-muted-foreground">Please try again.</p>
      <Button onClick={reset}>Try again</Button>
    </Container>
  );
}
