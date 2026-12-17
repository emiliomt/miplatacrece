/** Slugs de tema compartidos por todos los países. El copy visible vive en el diccionario de cada país. */
export const TEMAS = [
  'finanzas-personales',
  'libertad-financiera',
  'banca-y-credito',
  'inversion',
  'seguros',
  'tendencias',
] as const;

export type Tema = (typeof TEMAS)[number];
