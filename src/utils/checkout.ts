export const CHECKOUT_URLS = {
  planCompleto: 'https://pay.hotmart.com/S109188090I?off=3o7apptj',
  planUpgrade24: 'https://pay.hotmart.com/S109188090I?off=8xvygbmp',
  planBasico19: 'https://pay.hotmart.com/S109188090I?off=iyy3c8s7',
} as const;

/**
 * Preserves ALL existing query parameters on the destination URL (such as `off`)
 * and appends every non-empty parameter from window.location.search.
 */
export function buildCheckoutUrl(baseUrl: string): string {
  try {
    const target = new URL(baseUrl);
    if (typeof window === 'undefined' || !window.location.search) {
      return target.toString();
    }
    const incoming = new URLSearchParams(window.location.search);
    incoming.forEach((value, key) => {
      if (value !== '' && !target.searchParams.has(key)) {
        target.searchParams.set(key, value);
      }
    });
    return target.toString();
  } catch {
    return baseUrl;
  }
}

export function getFormattedTodayPeru(): string {
  try {
    const now = new Date();
    return new Intl.DateTimeFormat('es-PE', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now);
  } catch {
    return new Date().toLocaleDateString('es-PE');
  }
}
