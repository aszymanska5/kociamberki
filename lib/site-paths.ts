const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function sitePath(path: string) {
  if (/^(?:https?:)?\/\//i.test(path)) return path;
  return `${basePath}${path}`;
}
