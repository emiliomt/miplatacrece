import type { Tema } from '~/config/temas';

export type CodigoPais = 'mx' | 'co' | 'ar' | 'cl' | 'pe';

export interface Institucion {
  siglas: string;
  nombre: string;
  rol: string;
  url: string;
}

export interface Impuesto {
  siglas: string;
  nombre: string;
  descripcion: string;
  /** Tasa general como fracción (0.16 = 16%). null si no está definida. */
  tasaGeneral: number | null;
  /** true = la cifra debe confirmarse contra fuente primaria antes de publicarse. */
  verificar: boolean;
}

export interface CountryConfig {
  codigo: CodigoPais;
  /** Solo los países con enabled=true generan rutas. */
  enabled: boolean;
  nombre: string;
  gentilicio: string;
  moneda: { codigo: string; simbolo: string; nombre: string };
  /** Locale para Intl (números, fechas). */
  locale: string;
  /** Hreflang / atributo lang del HTML. */
  lang: string;
  instituciones: Institucion[];
  impuestos: Impuesto[];
  legal: {
    avisoCorto: string;
    avisoHerramienta: string;
    avisoArticulo: string;
  };
}

/** Diccionario de UI por país. mx es la fuente de verdad del tipo. */
export interface UiDict {
  nav: {
    inicio: string;
    temas: string;
    herramientas: string;
    glosario: string;
    newsletter: string;
    acerca: string;
    abrirMenu: string;
    menuPrincipal: string;
  };
  temas: Record<Tema, { nombre: string; descripcion: string }>;
  footer: {
    explora: string;
    sitio: string;
    legal: string;
    metodologia: string;
    avisoLegal: string;
    transparencia: string;
    derechos: string;
  };
  tema: { claro: string; oscuro: string; cambiar: string };
  a11y: { saltarAlContenido: string };
  home: { tituloHero: string; subtituloHero: string; ctaHero: string };
  comun: { leerMas: string; verTodos: string; minLectura: string };
}
