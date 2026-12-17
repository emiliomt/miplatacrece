import type { CountryConfig } from '../types';

/** Stub: país desactivado (enabled: false). Completar instituciones, impuestos y legal antes de activar. */
export const cl: CountryConfig = {
  codigo: 'cl',
  enabled: false,
  nombre: 'Chile',
  gentilicio: 'chileno',
  moneda: { codigo: 'CLP', simbolo: '$', nombre: 'peso chileno' },
  locale: 'es-CL',
  lang: 'es-CL',
  instituciones: [
    { siglas: 'CMF', nombre: 'Comisión para el Mercado Financiero', rol: 'Supervisión del sistema financiero', url: 'https://www.cmfchile.cl' },
  ],
  impuestos: [],
  legal: {
    avisoCorto: 'PENDIENTE: texto legal del país.',
    avisoHerramienta: 'PENDIENTE: aviso de herramienta.',
    avisoArticulo: 'PENDIENTE: aviso de artículo.',
  },
};
