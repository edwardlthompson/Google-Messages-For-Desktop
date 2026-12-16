/** Main-frame navigation and openExternal allowlists (no Electron). */

const EXTRA_GOOGLE_HOSTS = [
  "accounts.google.com",
  "google.com",
  "www.google.com",
  "messages.google.com",
  "photos.google.com",
  "voice.google.com",
  "support.google.com",
] as const;

function hostAllowed(host: string): boolean {
  const h = host.toLowerCase();
  return EXTRA_GOOGLE_HOSTS.some((ok) => h === ok || h.endsWith(`.${ok}`));
}

export function allowMainFrameNavigate(url: unknown): boolean {
  if (typeof url !== "string" || !url) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "about:") {
      return parsed.pathname === "blank" || parsed.href === "about:blank";
    }
    if (parsed.protocol === "chrome-error:") {
      return true;
    }
    if (parsed.protocol !== "https:") return false;
    return hostAllowed(parsed.hostname);
  } catch {
    return false;
  }
}

/**
 * Links that leave the app (message links, support, mail) open in the default
 * browser or mail client. Any HTTPS host is allowed for openExternal; the
 * scheme check keeps javascript:, file:, and plain http: out. Issue #21: the
 * old Google-only host list silently dropped most links inside messages.
 * Main-frame navigation stays limited to Google hosts via allowMainFrameNavigate.
 */
export function allowOpenExternalUrl(url: unknown): boolean {
  if (typeof url !== "string" || !url) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "mailto:") return true;
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function allowContextLink(url: unknown): boolean {
  return allowOpenExternalUrl(url);
}
