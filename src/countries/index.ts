import type { CodigoPais, CountryConfig, UiDict } from './types';
import { mx } from './mx/config';
import { ui as mxUi } from './mx/ui';
import { co } from './co/config';
import { ui as coUi } from './co/ui';
import { ar } from './ar/config';
import { ui as arUi } from './ar/ui';
import { cl } from './cl/config';
import { ui as clUi } from './cl/ui';
import { pe } from './pe/config';
import { ui as peUi } from './pe/ui';

const registro: Record<CodigoPais, { config: CountryConfig; ui: UiDict }> = {
  mx: { config: mx, ui: mxUi },
  co: { config: co, ui: coUi },
  ar: { config: ar, ui: arUi },
  cl: { config: cl, ui: clUi },
  pe: { config: pe, ui: peUi },
};

export const paisesActivos = (): CountryConfig[] =>
  Object.values(registro).map((p) => p.config).filter((c) => c.enabled);

export const esPaisActivo = (codigo: string): codigo is CodigoPais =>
  codigo in registro && registro[codigo as CodigoPais].config.enabled;

export function getPais(codigo: string): { config: CountryConfig; ui: UiDict } {
  if (!esPaisActivo(codigo)) throw new Error(`País no activo: ${codigo}`);
  return registro[codigo];
}

export type { CodigoPais, CountryConfig, UiDict };
