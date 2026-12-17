export function apiUrl(path: string): string {
  const configuredBase = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!configuredBase) {
    throw new Error("API URL is not configured");
  }

  const baseUrl = new URL(configuredBase);
  const basePath = baseUrl.pathname.replace(/\/+/g, "/").replace(/\/+$/, "");
  const apiPath = /\/api$/i.test(basePath) ? basePath : `${basePath}/api`;
  const endpoint = path.replace(/^\/+/, "");

  return `${baseUrl.origin}${apiPath}/${endpoint}`;
}
