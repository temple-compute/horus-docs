// Docs version of this branch: 'latest' on main, 'vX.Y' on the old version branches.
export const version: string = 'latest';

// Empty: the docs show the latest release only, so latest has no version menu.
// Old versioned sites read it from /api/versions; see DEPLOYMENT.md.
export const versions: string[] = [];

export const isLatest = version === 'latest';
export const latestUrl = 'https://docs.templecompute.com';

// v0.12 -> v0-12, used in the host and the worker name.
export function versionSlug(v: string): string {
  return v.replace('.', '-');
}

export function versionUrl(v: string): string {
  return `https://${versionSlug(v)}.docs.templecompute.com`;
}

// Link to the same page on another version; /api/goto falls back to its home.
export function gotoUrl(base: string, pathname: string): string {
  return `${base}/api/goto?path=${encodeURIComponent(pathname)}`;
}
