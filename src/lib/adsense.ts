export const adsenseClient = 'ca-pub-2670656710621766';

// Only the commercial release loads AdSense; development and review stay ad-free.
export function adsenseEnabled(site: URL | undefined, noindex = false) {
  return import.meta.env.PROD
    && import.meta.env.EDITORIAL_PREVIEW !== 'true'
    && !noindex
    && ['polinizadigital.com.br', 'www.polinizadigital.com.br'].includes(site?.hostname || '');
}
