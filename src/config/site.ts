/**
 * Configuración global de la marca. Es el ÚNICO lugar donde se cambia el nombre,
 * dominio y las declaraciones de transparencia del sitio.
 */
export const site = {
  nombre: 'Rico con Razón',
  eslogan: 'Construye patrimonio con razón, no con adivinanzas',
  descripcion:
    'Educación financiera gratuita y sin jerga para México: ahorro, crédito, inversión, retiro y seguros explicados en lenguaje sencillo.',
  // Dominio de producción (se usa en sitemap, RSS, canonical y Open Graph).
  url: process.env.SITE_URL ?? 'https://ricoconrazon.example',
  paisPorDefecto: 'mx',
  newsletter: { nombre: 'La Razón Semanal', dia: 'domingos' },
  contacto: { email: 'hola@ricoconrazon.example' },
  redes: { x: '', instagram: '', youtube: '' },
  /** Declaraciones de la página de Transparencia. Cámbialas solo si la realidad cambia. */
  transparencia: {
    afiliados: false,
    anuncios: false,
    patrocinios: false,
  },
} as const;
