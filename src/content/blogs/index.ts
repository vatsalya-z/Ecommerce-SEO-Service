import { draftArticles } from "@/content/blogs/drafts";
import type { BlogArticle } from "@/types/content";

export const blogArticles: BlogArticle[] = [...draftArticles];
