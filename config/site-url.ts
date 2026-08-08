import { brand } from "@/config/brand";

const canonicalProductionUrl = `https://www.${brand.domain}`;

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!configuredUrl || !/^https?:\/\//i.test(configuredUrl)) {
    return canonicalProductionUrl;
  }

  try {
    const parsedUrl = new URL(configuredUrl);
    const hostname = parsedUrl.hostname.toLowerCase();

    if (hostname === brand.domain || hostname === `www.${brand.domain}`) {
      return canonicalProductionUrl;
    }
  } catch {
    return canonicalProductionUrl;
  }

  return configuredUrl.replace(/\/+$/, "");
}
