import type { CountryConfig } from '../types';

export const mx: CountryConfig = {
  codigo: 'mx',
  enabled: true,
  nombre: 'México',
  gentilicio: 'mexicano',
  moneda: { codigo: 'MXN', simbolo: '$', nombre: 'peso mexicano' },
  locale: 'es-MX',
  lang: 'es-MX',
  instituciones: [
    { siglas: 'Banxico', nombre: 'Banco de México', rol: 'Banco central: tasa de referencia, inflación, tipo de cambio', url: 'https://www.banxico.org.mx' },
    { siglas: 'INEGI', nombre: 'Instituto Nacional de Estadística y Geografía', rol: 'Estadística oficial: INPC, UDI de referencia, empleo', url: 'https://www.inegi.org.mx' },
    { siglas: 'CONDUSEF', nombre: 'Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros', rol: 'Protección al usuario, comparativos y reclamaciones', url: 'https://www.condusef.gob.mx' },
    { siglas: 'CNBV', nombre: 'Comisión Nacional Bancaria y de Valores', rol: 'Supervisión de bancos, casas de bolsa y fondos', url: 'https://www.gob.mx/cnbv' },
    { siglas: 'CNSF', nombre: 'Comisión Nacional de Seguros y Fianzas', rol: 'Supervisión de aseguradoras', url: 'https://www.gob.mx/cnsf' },
    { siglas: 'Consar', nombre: 'Comisión Nacional del Sistema de Ahorro para el Retiro', rol: 'Regulación de las Afore', url: 'https://www.gob.mx/consar' },
    { siglas: 'SAT', nombre: 'Servicio de Administración Tributaria', rol: 'Impuestos federales y declaración anual', url: 'https://www.sat.gob.mx' },
    { siglas: 'IMSS', nombre: 'Instituto Mexicano del Seguro Social', rol: 'Seguridad social, semanas cotizadas y pensiones', url: 'https://www.imss.gob.mx' },
  ],
  impuestos: [
    { siglas: 'IVA', nombre: 'Impuesto al Valor Agregado', descripcion: 'Impuesto al consumo.', tasaGeneral: 0.16, verificar: true },
    { siglas: 'ISR', nombre: 'Impuesto Sobre la Renta', descripcion: 'Impuesto a los ingresos; las personas físicas tributan con tarifa progresiva.', tasaGeneral: null, verificar: true },
  ],
  legal: {
    avisoCorto:
      'Contenido solo con fines educativos. No constituye asesoría financiera, fiscal, legal ni de inversión, ni una recomendación de productos. Consulta a un profesional autorizado antes de decidir.',
    avisoHerramienta:
      'Solo ilustrativo: los resultados son estimaciones con los supuestos que ingresas y no garantizan rendimientos ni resultados reales.',
    avisoArticulo:
      'Este artículo es solo informativo y educativo. No es asesoría de inversión ni una recomendación de productos concretos. Las cifras pueden cambiar: verifícalas en la fuente primaria citada.',
  },
};
