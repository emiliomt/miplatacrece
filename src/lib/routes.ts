/** Construye rutas internas con país y barra final (coherente con trailingSlash: 'always'). */
export function ruta(pais: string, ...segmentos: string[]): string {
  const limpio = segmentos.map((s) => s.replace(/^\/+|\/+$/g, '')).filter(Boolean);
  return `/${[pais, ...limpio].join('/')}/`;
}
