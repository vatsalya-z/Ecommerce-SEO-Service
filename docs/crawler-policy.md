# Crawler policy

Reviewed 2026-12-23. **This is a business decision for the site owner.** The default
below allows search and citation and declines model training.

| Crawler | Operator | Purpose | Default |
| --- | --- | --- | --- |
| Googlebot, Bingbot | Google, Microsoft | Search indexing | Allowed |
| OAI-SearchBot | OpenAI | Search results in ChatGPT | Allowed |
| Claude-SearchBot | Anthropic | Search quality | Allowed |
| PerplexityBot | Perplexity | Search results | Allowed |
| ChatGPT-User, Claude-User, Perplexity-User | | Fetches a user asks for | Allowed (some may not apply robots.txt) |
| Google-Extended | Google | Token for Gemini training and grounding; no effect on Search | Allowed |
| GPTBot | OpenAI | Model training | Blocked |
| ClaudeBot | Anthropic | Model training | Blocked |
| CCBot | Common Crawl | Public web dataset, widely used for training | Blocked |
| Applebot-Extended | Apple | Token for Apple model training | Blocked |

Set `AI_TRAINING_CRAWLERS=allow` to allow the blocked ones. Block Google-Extended too
(add it in `src/lib/seo/crawlers.ts`) if you prefer no Gemini training, accepting that
it also limits grounding. Allowing a crawler never guarantees a citation.
Nothing is crawlable while `ALLOW_INDEXING` is not `true`. `/api/` is always disallowed.

Sources:
- https://developers.openai.com/api/docs/bots
- https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- https://developers.google.com/crawling/docs/google-extended
