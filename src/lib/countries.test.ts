import { describe, expect, it } from 'vitest';
import { esPaisActivo, getPais, paisesActivos } from '~/countries';
import { TEMAS } from '~/config/temas';
import { formatMoney, formatPercent } from './format';
import { ruta } from './routes';

describe('registro de países', () => {
  it('solo México está activo', () => {
    expect(paisesActivos().map((p) => p.codigo)).toEqual(['mx']);
  });
  it('rechaza países desactivados', () => {
    expect(esPaisActivo('co')).toBe(false);
    expect(() => getPais('co')).toThrow();
  });
  it('el diccionario de México cubre todos los temas', () => {
    const { ui } = getPais('mx');
    for (const t of TEMAS) expect(ui.temas[t].nombre).toBeTruthy();
  });
});

describe('formato', () => {
  const { config } = getPais('mx');
  it('formatea pesos mexicanos', () => {
    expect(formatMoney(1234.5, config)).toMatch(/1,235/);
    expect(formatMoney(1234.5, config, 2)).toMatch(/1,234\.50/);
  });
  it('formatea porcentajes', () => {
    expect(formatPercent(0.0725, 'es-MX')).toBe('7.25%');
  });
});

describe('rutas', () => {
  it('agrega país y barra final', () => {
    expect(ruta('mx')).toBe('/mx/');
    expect(ruta('mx', 'tema', '/inversion/')).toBe('/mx/tema/inversion/');
  });
});
