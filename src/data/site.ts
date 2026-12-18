export interface Specialty {
  name: string;
  mark: string;
}

export interface Doctor {
  id: number;
  name: string;
  spec: string;
  hospital: string;
  insurers: string[];
  initial: string;
  description: string;
}

export const specialties: Specialty[] = [
  { name: 'Traumatología', mark: 'TR' },
  { name: 'Cirugía general', mark: 'CG' },
  { name: 'Medicina interna', mark: 'MI' },
  { name: 'Urología', mark: 'UR' },
  { name: 'Coloproctología', mark: 'CP' },
  { name: 'Ginecología', mark: 'GI' },
  { name: 'Otorrinolaringología', mark: 'OR' },
];

export const hospitals = ['Ángeles', 'La Joya'];

export const insurers = ['AXA', 'GNP', 'MetLife', 'Seguros Monterrey'];

export const doctors: Doctor[] = [
  { id: 1, name: 'Especialista A', spec: 'Traumatología', hospital: 'Ángeles', insurers: ['AXA', 'GNP'], initial: 'TR', description: 'Consultas de ortopedia y valoración de patologías musculoesqueléticas.' },
  { id: 2, name: 'Especialista B', spec: 'Cirugía general', hospital: 'La Joya', insurers: ['GNP', 'MetLife'], initial: 'CG', description: 'Valoración de patología quirúrgica general y cirugía programada.' },
  { id: 3, name: 'Especialista C', spec: 'Medicina interna', hospital: 'Ángeles', insurers: ['AXA', 'MetLife'], initial: 'MI', description: 'Valoración integral de adultos y atención de condiciones médicas.' },
  { id: 4, name: 'Especialista D', spec: 'Urología', hospital: 'La Joya', insurers: ['AXA', 'Seguros Monterrey'], initial: 'UR', description: 'Valoración de afecciones urológicas y alternativas de tratamiento.' },
  { id: 5, name: 'Especialista E', spec: 'Coloproctología', hospital: 'Ángeles', insurers: ['GNP', 'Seguros Monterrey'], initial: 'CP', description: 'Valoración de afecciones del colon, recto y región anorrectal.' },
  { id: 6, name: 'Especialista F', spec: 'Ginecología', hospital: 'La Joya', insurers: ['MetLife', 'GNP'], initial: 'GI', description: 'Valoración ginecológica y atención quirúrgica cuando esté indicada.' },
  { id: 7, name: 'Especialista G', spec: 'Otorrinolaringología', hospital: 'Ángeles', insurers: ['AXA', 'MetLife'], initial: 'OR', description: 'Valoración de afecciones de oído, nariz y garganta.' },
];

export const views = ['inicio', 'especialistas', 'beneficios', 'empresas', 'medicos', 'panel'] as const;
export type View = (typeof views)[number];

export const navItems: { view: View; label: string }[] = [
  { view: 'inicio', label: 'Inicio' },
  { view: 'especialistas', label: 'Especialistas' },
  { view: 'beneficios', label: 'Beneficios' },
  { view: 'empresas', label: 'Empresas' },
  { view: 'medicos', label: 'Profesionales' },
];
