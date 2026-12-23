import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata = { title: "Page not found | Ecommerce SEO Service" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Container className="space-y-5 py-20">
          <h1 className="text-h1">Page not found</h1>
          <p className="text-muted-foreground">The page you were looking for does not exist or has moved.</p>
          <Link href="/" className={buttonVariants()}>Back to the home page</Link>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
