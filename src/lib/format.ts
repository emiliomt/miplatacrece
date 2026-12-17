import type { CountryConfig } from '~/countries/types';

/** Formatea dinero según la moneda y el locale del país. */
export function formatMoney(valor: number, pais: Pick<CountryConfig, 'locale' | 'moneda'>, decimales = 0): string {
  return new Intl.NumberFormat(pais.locale, {
    style: 'currency',
    currency: pais.moneda.codigo,
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(valor);
}

/** Formatea una fracción como porcentaje (0.0725 → "7.25%"). */
export function formatPercent(fraccion: number, locale: string, decimales = 2): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(fraccion);
}

export function formatDate(fecha: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(fecha);
}
