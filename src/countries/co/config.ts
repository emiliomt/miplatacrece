import type { CountryConfig } from '../types';

/** Stub: país desactivado (enabled: false). Completar instituciones, impuestos y legal antes de activar. */
export const co: CountryConfig = {
  codigo: 'co',
  enabled: false,
  nombre: 'Colombia',
  gentilicio: 'colombiano',
  moneda: { codigo: 'COP', simbolo: '$', nombre: 'peso colombiano' },
  locale: 'es-CO',
  lang: 'es-CO',
  instituciones: [
    { siglas: 'SFC', nombre: 'Superintendencia Financiera de Colombia', rol: 'Supervisión del sistema financiero', url: 'https://www.superfinanciera.gov.co' },
  ],
  impuestos: [],
  legal: {
    avisoCorto: 'PENDIENTE: texto legal del país.',
    avisoHerramienta: 'PENDIENTE: aviso de herramienta.',
    avisoArticulo: 'PENDIENTE: aviso de artículo.',
  },
};
