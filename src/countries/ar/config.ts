import type { CountryConfig } from '../types';

/** Stub: país desactivado (enabled: false). Completar instituciones, impuestos y legal antes de activar. */
export const ar: CountryConfig = {
  codigo: 'ar',
  enabled: false,
  nombre: 'Argentina',
  gentilicio: 'argentino',
  moneda: { codigo: 'ARS', simbolo: '$', nombre: 'peso argentino' },
  locale: 'es-AR',
  lang: 'es-AR',
  instituciones: [
    { siglas: 'BCRA', nombre: 'Banco Central de la República Argentina', rol: 'Supervisión del sistema financiero', url: 'https://www.bcra.gob.ar' },
  ],
  impuestos: [],
  legal: {
    avisoCorto: 'PENDIENTE: texto legal del país.',
    avisoHerramienta: 'PENDIENTE: aviso de herramienta.',
    avisoArticulo: 'PENDIENTE: aviso de artículo.',
  },
};
