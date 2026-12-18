/** Lógica pura compartida entre el render del servidor (Astro) y el cliente. */

export const money = (n: number): string =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n);

export interface SavingsInput {
  amount: number;
  deductible: number;
  coinsurance: number;
  cap: number;
  ddiscount: number;
  cdiscount: number;
}

export const defaultSavings: SavingsInput = {
  amount: 200000,
  deductible: 30000,
  coinsurance: 10,
  cap: 0,
  ddiscount: 10000,
  cdiscount: 5,
};

export function calcSavings(i: SavingsInput) {
  const beforeD = Math.min(i.amount, i.deductible);
  const afterD = Math.min(i.amount, Math.max(0, i.deductible - i.ddiscount));
  const afterRate = Math.max(0, i.coinsurance - i.cdiscount);
  let beforeC = (Math.max(0, i.amount - beforeD) * i.coinsurance) / 100;
  let afterC = (Math.max(0, i.amount - afterD) * afterRate) / 100;
  if (i.cap > 0) {
    beforeC = Math.min(i.cap, beforeC);
    afterC = Math.min(i.cap, afterC);
  }
  const before = beforeD + beforeC;
  const after = afterD + afterC;
  const max = Math.max(before, after, 1);
  return {
    before,
    after,
    saving: before - after,
    afterD,
    afterC,
    afterRate,
    beforePct: (before / max) * 100,
    afterPct: (after / max) * 100,
  };
}

export interface RevenueInput {
  doctorCount: number;
  doctorFee: number;
  patientCount: number;
  patientFee: number;
  businessCount: number;
  businessFee: number;
  visitCount: number;
  visitFee: number;
  expenses: number;
  billableService: number;
  serviceCount: number;
}

export const defaultRevenue: RevenueInput = {
  doctorCount: 20,
  doctorFee: 750,
  patientCount: 0,
  patientFee: 149,
  businessCount: 3,
  businessFee: 3000,
  visitCount: 10,
  visitFee: 1000,
  expenses: 10000,
  billableService: 0,
  serviceCount: 0,
};

export function calcRevenue(i: RevenueInput) {
  const doc = i.doctorCount * i.doctorFee;
  const patient = i.patientCount * i.patientFee;
  const business = i.businessCount * i.businessFee;
  const visits = i.visitCount * i.visitFee;
  const svc = i.billableService * i.serviceCount;
  const total = doc + patient + business + visits + svc;
  const net = total - i.expenses;
  const entries: [string, number][] = [
    ['Membresías médicas', doc],
    ['Pacientes Plus', patient],
    ['Convenios empresariales', business],
    ['Visitas comerciales', visits],
    ['Servicios adicionales entregados', svc],
    ['Gastos operativos', -i.expenses],
  ];
  return { total, net, entries };
}

export const costPerEmployee = (fee: number, employees: number) => fee / Math.max(1, employees);
