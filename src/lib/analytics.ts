/** Sends a GA4 event. Does nothing until the visitor has accepted analytics (gtag only exists then). */
export const track = (event: string, params: Record<string, string | number> = {}) => {
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", event, params);
};
