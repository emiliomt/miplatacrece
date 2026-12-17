import type { CountryConfig } from '../types';

/** Stub: país desactivado (enabled: false). Completar instituciones, impuestos y legal antes de activar. */
export const pe: CountryConfig = {
  codigo: 'pe',
  enabled: false,
  nombre: 'Perú',
  gentilicio: 'peruano',
  moneda: { codigo: 'PEN', simbolo: 'S/', nombre: 'sol peruano' },
  locale: 'es-PE',
  lang: 'es-PE',
  instituciones: [
    { siglas: 'SBS', nombre: 'Superintendencia de Banca, Seguros y AFP', rol: 'Supervisión del sistema financiero', url: 'https://www.sbs.gob.pe' },
  ],
  impuestos: [],
  legal: {
    avisoCorto: 'PENDIENTE: texto legal del país.',
    avisoHerramienta: 'PENDIENTE: aviso de herramienta.',
    avisoArticulo: 'PENDIENTE: aviso de artículo.',
  },
};
