export const basePath = process.env.NODE_ENV === "production" ? "/portfolio" : "";

export function withBasePath(path: string) {
  return `${basePath}${path}`;
}
