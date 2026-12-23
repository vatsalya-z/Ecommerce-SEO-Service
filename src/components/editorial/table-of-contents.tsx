export function TableOfContents({ items }: { items: { id: string; label: string }[] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="On this page" className="rounded-lg border border-border bg-surface p-5 lg:sticky lg:top-24">
      <p className="text-sm font-semibold">On this page</p>
      <ol className="mt-3 text-sm">
        {items.map((item) => (
          <li key={item.id}><a href={`#${item.id}`} className="inline-block py-1.5 text-muted-foreground hover:text-primary">{item.label}</a></li>
        ))}
      </ol>
    </nav>
  );
}
