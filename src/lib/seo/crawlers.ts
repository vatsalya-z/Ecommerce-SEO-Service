/**
 * Crawlers that gather content for model training. Search and user-requested
 * fetchers (OAI-SearchBot, Claude-SearchBot, Claude-User, PerplexityBot,
 * Googlebot, Bingbot) are not listed, so they follow the general rule.
 * Google-Extended is left alone because it also affects Gemini grounding.
 * Reasoning and sources: docs/crawler-policy.md.
 */
export const trainingCrawlers = ["GPTBot", "ClaudeBot", "CCBot", "Applebot-Extended"];
