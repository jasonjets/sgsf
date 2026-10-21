// Conversion events for Google Ad Grants (accounts must track meaningful
// conversions). Real build: load Google Tag Manager / gtag and map these.

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackConversion(name: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event: name, ...params });
  } catch {}
  console.debug("[conversion]", name, params);
}
