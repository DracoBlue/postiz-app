const DEFAULTS = {
  name: 'Postiz',
  logoUrl: '',
  logoTextUrl: '',
  tutorialUrl:
    'https://www.youtube.com/embed/BdsCVvEYgHU?si=vvhaZJ8I5oXXvVJS?autoplay=1',
  tiktokDefault: '#Postiz',
  sourceUrl: 'https://github.com/gitroomhq/postiz-app',
};

export type BrandVars = typeof DEFAULTS;
type BrandKey = keyof BrandVars;

// Server-side: read from RUNTIME env. These are intentionally NOT prefixed with
// NEXT_PUBLIC_ so Next.js does not inline them at build time - they are read live on
// every request and injected into the page as `window.__BRAND__` (see the layouts).
export const brandVars = (): BrandVars => ({
  name: process.env.BRAND_NAME || DEFAULTS.name,
  logoUrl: process.env.BRAND_LOGO_URL || DEFAULTS.logoUrl,
  logoTextUrl: process.env.BRAND_LOGO_TEXT_URL || DEFAULTS.logoTextUrl,
  tutorialUrl: process.env.BRAND_TUTORIAL_URL || DEFAULTS.tutorialUrl,
  tiktokDefault: process.env.BRAND_TIKTOK_DEFAULT || DEFAULTS.tiktokDefault,
  sourceUrl: process.env.BRAND_SOURCE_URL || DEFAULTS.sourceUrl,
});

// Read a single brand value. On the client it comes from window.__BRAND__ (injected
// synchronously in <head> before hydration, so it is available during the first render
// and there is no hydration mismatch); on the server it comes from runtime env.
export const brandVar = (key: BrandKey): string => {
  if (typeof window !== 'undefined') {
    return (window as any).__BRAND__?.[key] ?? DEFAULTS[key];
  }
  return brandVars()[key];
};
