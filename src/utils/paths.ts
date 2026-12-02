const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Resolve an app route or public asset beneath the deployment's base path. */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const boundary = path.search(/[?#]/);
  const pathname = boundary < 0 ? path : path.slice(0, boundary);
  const suffix = boundary < 0 ? '' : path.slice(boundary);
  // Static page directories use trailing slashes; public files retain their
  // extensions. Add the slash before any query or fragment.
  const isFile = /\.[^/]+$/.test(pathname);
  const route = pathname.endsWith('/') || isFile ? pathname : `${pathname}/`;
  return `${base}${route}${suffix}`;
}

/** Use application-relative paths for active navigation on project sites. */
export function routePath(pathname: string): string {
  const local =
    base && (pathname === base || pathname.startsWith(`${base}/`))
      ? pathname.slice(base.length)
      : pathname;
  return local.replace(/\/$/, '') || '/';
}
