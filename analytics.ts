export type AnalyticsEvent =
  | "landing_view" | "diagnosis_start" | "diagnosis_complete"
  | "report_view" | "share_x" | "share_image" | "affiliate_click" | "premium_click";

declare global { interface Window { gtag?: (...args: unknown[]) => void } }

export function trackEvent(event: AnalyticsEvent, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  if (localStorage.getItem("fw-analytics-consent") !== "granted") return;
  window.gtag?.("event", event, params);
}

export function grantAnalyticsConsent() {
  localStorage.setItem("fw-analytics-consent", "granted");
  window.dispatchEvent(new Event("fw-consent-changed"));
}
export function denyAnalyticsConsent() {
  localStorage.setItem("fw-analytics-consent", "denied");
  window.dispatchEvent(new Event("fw-consent-changed"));
}
