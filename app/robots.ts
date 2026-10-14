import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://www.socialupmarketing.in';

  const aiBots = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'anthropic-ai',
    'ClaudeBot',
    'Claude-SearchBot',
    'claude-web',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Google-CloudVertexBot',
    'Bingbot',
    'Applebot-Extended',
    'cohere-ai',
    'DuckAssistBot',
    'Bytespider',
    'meta-externalagent',
    'Meta-ExternalFetcher',
    'facebookexternalhit',
    'Amazonbot',
    'AI2Bot',
    'AI2Bot-Dolma',
    'xAI-Bot',
    'Applebot',
    'PetalBot',
    'YouBot',
    'CCBot'
  ];

  const botRules = aiBots.map((bot) => ({
    userAgent: bot,
    allow: ['/', '/llms.txt', '/llms-full.txt', '/ai/', '/rss.xml'],
    disallow: ['/admin/', '/api/']
  }));

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/']
      },
      ...botRules
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl
  };
}
