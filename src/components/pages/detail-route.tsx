import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageView } from "@/components/pages/page-view";
import { isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";
import type { PageRecord } from "@/types/content";

type Props = { params: Promise<{ slug: string }> };

/** The shared behaviour of every /section/[slug]/ route. */
export function createDetailRoute(records: PageRecord[]) {
  const pages = records.filter(isRoutable);
  const find = async ({ params }: Props) => {
    const { slug } = await params;
    return pages.find((page) => page.slug === slug) ?? notFound();
  };

  return {
    generateStaticParams: () => pages.map(({ slug }) => ({ slug })),
    generateMetadata: async (props: Props): Promise<Metadata> => buildMetadata(await find(props)),
    Page: async (props: Props) => <PageView page={await find(props)} />,
  };
}
