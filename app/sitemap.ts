import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { latestUrl } from '@/lib/versions';

export default function sitemap(): MetadataRoute.Sitemap {
  return source.getPages().map((page) => ({ url: new URL(page.url, latestUrl).href }));
}
