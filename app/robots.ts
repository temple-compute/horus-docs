import type { MetadataRoute } from 'next';
import { isLatest, latestUrl } from '@/lib/versions';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    // Old versions are noindex, so only the latest docs announce a sitemap.
    ...(isLatest && { sitemap: `${latestUrl}/sitemap.xml` }),
  };
}
