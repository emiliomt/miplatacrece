import type { UiDict } from '../types';

export const ui: UiDict = {
  nav: {
    inicio: 'Inicio',
    temas: 'Temas',
    herramientas: 'Herramientas',
    glosario: 'Glosario',
    newsletter: 'Newsletter',
    acerca: 'Acerca de',
    abrirMenu: 'Menú',
    menuPrincipal: 'Navegación principal',
  },
  temas: {
    'finanzas-personales': { nombre: 'Finanzas Personales', descripcion: 'Presupuesto, ahorro y hábitos para ordenar tu dinero.' },
    'libertad-financiera': { nombre: 'Libertad Financiera', descripcion: 'Retiro, patrimonio y decisiones a largo plazo.' },
    'banca-y-credito': { nombre: 'Banca y Crédito', descripcion: 'Tarjetas, Buró de Crédito, tasas y costo real de endeudarte.' },
    inversion: { nombre: 'Inversión', descripcion: 'Conceptos básicos para entender cómo crece el dinero.' },
    seguros: { nombre: 'Seguros', descripcion: 'Qué cubren, qué no y cómo leer tu póliza.' },
    tendencias: { nombre: 'Tendencias', descripcion: 'Lo que se comenta en las noticias financieras, explicado con calma.' },
  },
  footer: {
    explora: 'Explora',
    sitio: 'El sitio',
    legal: 'Aviso',
    metodologia: 'Metodología editorial',
    avisoLegal: 'Aviso legal',
    transparencia: 'Transparencia',
    derechos: 'Todos los derechos reservados.',
  },
  tema: { claro: 'Modo claro', oscuro: 'Modo oscuro', cambiar: 'Cambiar entre modo claro y oscuro' },
  a11y: { saltarAlContenido: 'Saltar al contenido' },
  home: {
    tituloHero: 'Construye patrimonio con razón, no con adivinanzas',
    subtituloHero: 'Educación financiera clara, gratuita y sin jerga, hecha para México.',
    ctaHero: 'Empieza por aquí',
  },
  comun: { leerMas: 'Leer más', verTodos: 'Ver todos', minLectura: 'min de lectura' },
};
