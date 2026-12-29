// Conversion events (donate clicks, form submits) pushed to the dataLayer.
// Google Tag Manager (components/site/google-tag-manager.tsx) reads them; use
// each event name as a Custom Event trigger there.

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
}
