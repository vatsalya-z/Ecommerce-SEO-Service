"use client";

import Link from "next/link";
import { useState } from "react";

import { Input, Label } from "@/components/ui/field";

interface Item { path: string; title: string; intro: string; category: string }

/** Searches the published articles in the browser; results appear only while searching. */
export function ArticleSearch({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const q = query.trim().toLowerCase();
  const results = items.filter(
    (item) => (!category || item.category === category) && `${item.title} ${item.intro}`.toLowerCase().includes(q),
  );
  const categories = [...new Set(items.map((item) => item.category))];

  return (
    <div className="space-y-4">
      <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="article-search">Search articles</Label>
          <Input id="article-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="article-category">Category</Label>
          <select id="article-category" value={category} onChange={(e) => setCategory(e.target.value)} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm">
            <option value="">All categories</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
      </div>
      <div aria-live="polite">
        {(q || category) && (
          results.length === 0 ? <p>No articles match.</p> : (
            <ul className="space-y-2">
              {results.map((item) => <li key={item.path}><Link href={item.path} className="font-semibold text-primary underline">{item.title}</Link></li>)}
            </ul>
          )
        )}
      </div>
    </div>
  );
}
