# Content quality checklist and editorial process

## Process
1. Take a brief from `docs/content-backlog.md`.
2. Write it. Check every technical statement against its references.
3. A second person with relevant knowledge reviews it.
4. Add it to `src/content/blogs/index.ts` with `publishedAt` and `lastReviewed`.
5. Run `npm run check`, then `npm run seo:audit` against the build.

Authors are added to `src/content/authors` only from details the person supplies and approves.

## Checklist for every article
- [ ] Original: not reworded from another page on this site or elsewhere
- [ ] Accurate, with claims checked against references; no invented statistics
- [ ] Matches the search intent; main question answered near the top
- [ ] Useful: an example or steps a reader can act on
- [ ] One primary keyword, not used by another page
- [ ] Internal links to its service and related pages, with varied anchor text
- [ ] External references that resolve
- [ ] Readable: short paragraphs, clear headings
- [ ] Unique title and description
- [ ] Cover image with accurate alt text, no text or logos in the image
- [ ] Article schema validates
- [ ] Relevant call to action
- [ ] Publication and last reviewed dates set
