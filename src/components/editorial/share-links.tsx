"use client";

import { useState } from "react";

const link = "inline-flex min-h-10 items-center rounded-md border border-border px-3 text-sm font-medium hover:border-primary hover:text-primary";

/** Plain links: no third-party scripts and nothing is sent until clicked. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold">Share</span>
      <a className={link} target="_blank" rel="noopener" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}>LinkedIn</a>
      <a className={link} target="_blank" rel="noopener" href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`}>X</a>
      <a className={link} href={`mailto:?subject=${t}&body=${u}`}>Email</a>
      <button type="button" className={link} onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true))}>
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
