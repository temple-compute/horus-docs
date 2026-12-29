import { source } from '@/lib/source';
import { latestUrl } from '@/lib/versions';

export const revalidate = false;

const intro = `# Horus by Temple Compute: documentation

> Horus by Temple Compute runs your data and compute pipelines across HPC clusters, cloud GPUs and your own machines. These docs cover the open-source engine (horus-runtime: YAML, Python API and CLI) and the web app.

Product site: https://templecompute.com/llms.txt

## Pages
`;

export function GET() {
  const pages = source.getPages().map(({ url, data }) => {
    const link = `- [${data.title}](${new URL(url, latestUrl).href})`;
    return data.description ? `${link}: ${data.description}` : link;
  });
  return new Response(`${intro}\n${pages.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
