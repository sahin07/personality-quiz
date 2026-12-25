/** Local hosts, including loopback and private network addresses used in development. */
export function isLocalHostName(hostname: string) {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (!host) return false;
  if (host === "localhost" || host === "127.0.0.1" || host === "::1" || host.endsWith(".localhost") || host.endsWith(".local")) {
    return true;
  }
  return /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(host);
}

export function isLocalHost(hostname = typeof window === "undefined" ? "" : window.location.hostname) {
  return isLocalHostName(hostname);
}
