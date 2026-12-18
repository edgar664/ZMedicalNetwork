/** Lógica del cliente: navegación por hash, directorio, favoritos, simuladores y panel. */
import { doctors, views, type View } from '../data/site';
import { calcRevenue, calcSavings, costPerEmployee, defaultSavings, money } from '../lib/calc';
import { contactModal, planModal, profileModal, staticModals } from './modals';
import { $, closeModal, esc, num, openModal, showToast } from './ui';

interface Activity {
  type: 'Solicitud de contacto' | 'Alta de prueba';
  label: string;
}

const state = {
  favorites: new Set<number>(),
  savedOnly: false,
  activity: [] as Activity[],
  view: 'inicio' as View,
};

const isView = (v: string): v is View => (views as readonly string[]).includes(v);

/* ---------- Navegación ---------- */
function go(target: string, updateHash = true) {
  const view: View = isView(target) ? target : 'inicio';
  state.view = view;
  document.querySelectorAll<HTMLElement>('[data-view]').forEach((el) => {
    const active = el.dataset.view === view;
    el.classList.toggle('active', active);
    el.hidden = !active;
  });
  document.querySelectorAll<HTMLElement>('nav [data-go]').forEach((el) => {
    const active = el.dataset.go === view;
    el.classList.toggle('active', active);
    active ? el.setAttribute('aria-current', 'page') : el.removeAttribute('aria-current');
  });
  if (updateHash && location.hash !== '#' + view) history.pushState(null, '', '#' + view);
  window.scrollTo(0, 0);
  if (view === 'especialistas') renderResults();
  if (view === 'panel') renderActivity();
}

/* ---------- Directorio ---------- */
const filters = {
  query: () => $<HTMLInputElement>('query'),
  spec: () => $<HTMLSelectElement>('specFilter'),
  hospital: () => $<HTMLSelectElement>('hospitalFilter'),
  insurer: () => $<HTMLSelectElement>('insurerFilter'),
};

function renderResults() {
  const q = filters.query().value.trim().toLocaleLowerCase('es-MX');
  const spec = filters.spec().value;
  const hosp = filters.hospital().value;
  const ins = filters.insurer().value;
  let count = 0;
  for (const d of doctors) {
    const match =
      (!q || `${d.name} ${d.spec}`.toLocaleLowerCase('es-MX').includes(q)) &&
      (!spec || spec === d.spec) &&
      (!hosp || hosp === d.hospital) &&
      (!ins || d.insurers.includes(ins)) &&
      (!state.savedOnly || state.favorites.has(d.id));
    const card = document.querySelector<HTMLElement>(`#results [data-doctor="${d.id}"]`);
    if (card) card.hidden = !match;
    if (match) count++;
  }
  $('emptyResults').hidden = count > 0;
  $('resultCount').textContent = `${count} ${count === 1 ? 'especialista' : 'especialistas'} de prueba`;
  $('savedToggle').textContent = state.savedOnly ? 'Ver todos los perfiles' : `Ver favoritos (${state.favorites.size})`;
}

function resetFilters() {
  filters.query().value = '';
  filters.spec().value = '';
  filters.hospital().value = '';
  filters.insurer().value = '';
  state.savedOnly = false;
  renderResults();
}

function toggleFavorite(id: number) {
  const on = !state.favorites.has(id);
  on ? state.favorites.add(id) : state.favorites.delete(id);
  document.querySelectorAll<HTMLButtonElement>(`[data-fav="${id}"]`).forEach((b) => {
    b.classList.toggle('on', on);
    b.textContent = on ? '♥' : '♡';
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', `${on ? 'Quitar de' : 'Añadir a'} favoritos`);
  });
  renderResults();
  showToast(on ? 'Añadido a favoritos' : 'Quitado de favoritos');
}

/* ---------- Panel / actividad ---------- */
function renderActivity() {
  $('requestsNum').textContent = String(state.activity.filter((a) => a.type === 'Solicitud de contacto').length);
  $('enrollNum').textContent = String(state.activity.filter((a) => a.type === 'Alta de prueba').length);
  $('activity').innerHTML = state.activity.length
    ? state.activity
        .map(
          (a) =>
            `<div class="activity-item"><div><strong>${esc(a.type)}</strong><br><small>${esc(a.label)}</small></div><span class="pill">Simulado</span></div>`,
        )
        .join('')
    : '<p class="muted">Aún no hay simulaciones. Explora el directorio o prueba una membresía.</p>';
}

function simulateContact(id: number) {
  const d = doctors.find((x) => x.id === id);
  if (!d) return;
  state.activity.unshift({ type: 'Solicitud de contacto', label: `${d.name} · ${d.spec}` });
  renderActivity();
  openModal(contactModal(d));
  showToast('Solicitud registrada solo en esta demo');
}

/* ---------- Calculadoras ---------- */
const savingsIds = ['amount', 'deductible', 'coinsurance', 'cap', 'ddiscount', 'cdiscount'] as const;

function calc() {
  const s = calcSavings({
    amount: num('amount'),
    deductible: num('deductible'),
    coinsurance: num('coinsurance', 100),
    cap: num('cap'),
    ddiscount: num('ddiscount'),
    cdiscount: num('cdiscount', 100),
  });
  $('normalPay').textContent = money(s.before);
  $('newPay').textContent = money(s.after);
  $('saving').textContent = money(s.saving);
  $('normalBar').style.width = s.beforePct + '%';
  $('newBar').style.width = s.afterPct + '%';
  $('afterDed').textContent = money(s.afterD);
  $('afterRate').textContent = String(s.afterRate);
  $('afterCo').textContent = money(s.afterC);
}

function companyCalc() {
  $('costPerEmployee').textContent = money(costPerEmployee(num('companyFee'), num('employees')));
}

const revenueIds = [
  'doctorCount', 'doctorFee', 'patientCount', 'patientFee', 'businessCount', 'businessFee',
  'visitCount', 'visitFee', 'expenses', 'billableService', 'serviceCount',
] as const;

function revenue() {
  const r = calcRevenue(Object.fromEntries(revenueIds.map((id) => [id, num(id)])) as Record<(typeof revenueIds)[number], number>);
  $('monthlyTotal').textContent = money(r.total);
  $('netTotal').textContent = money(r.net);
  $('netTotal').style.color = r.net < 0 ? '#b93f29' : '';
  $('revenueBreakdown').innerHTML = r.entries
    .map(([label, value]) => `<div class="data-row"><span>${label}</span><strong>${money(value)}</strong></div>`)
    .join('');
}

/* ---------- Eventos ---------- */
$('quickSearch').addEventListener('submit', (e) => {
  e.preventDefault();
  resetFilters();
  filters.spec().value = $<HTMLSelectElement>('quickSpec').value;
  filters.hospital().value = $<HTMLSelectElement>('quickHospital').value;
  filters.insurer().value = $<HTMLSelectElement>('quickInsurer').value;
  go('especialistas');
});
['query', 'specFilter', 'hospitalFilter', 'insurerFilter'].forEach((id) => $(id).addEventListener('input', renderResults));
$('resetFilters').addEventListener('click', resetFilters);
$('savedToggle').addEventListener('click', () => {
  state.savedOnly = !state.savedOnly;
  renderResults();
});

savingsIds.forEach((id) => $(id).addEventListener('input', calc));
$('resetCalc').addEventListener('click', () => {
  savingsIds.forEach((id) => ($<HTMLInputElement>(id).value = String(defaultSavings[id])));
  calc();
});
['employees', 'companyFee'].forEach((id) => $(id).addEventListener('input', companyCalc));
revenueIds.forEach((id) => $(id).addEventListener('input', revenue));

$('clearActivity').addEventListener('click', () => {
  state.activity = [];
  renderActivity();
  showToast('Actividad demo reiniciada');
});
$('closeModal').addEventListener('click', closeModal);
$('modal').addEventListener('click', (e) => {
  if (e.target === $('modal')) closeModal();
});

// Delegación de clics para todos los elementos con data-*
document.addEventListener('click', (e) => {
  const target = (e.target as HTMLElement).closest<HTMLElement>(
    '[data-go],[data-specialty],[data-profile],[data-fav],[data-contact],[data-plan],[data-confirm-plan],[data-reset],[data-modal]',
  );
  if (!target) return;
  const d = target.dataset;
  if (d.go) {
    e.preventDefault();
    closeModal();
    go(d.go);
  } else if (d.specialty) {
    resetFilters();
    filters.spec().value = d.specialty;
    go('especialistas');
  } else if (d.profile) {
    const doc = doctors.find((x) => x.id === Number(d.profile));
    if (doc) openModal(profileModal(doc));
  } else if (d.fav) {
    toggleFavorite(Number(d.fav));
  } else if (d.contact) {
    simulateContact(Number(d.contact));
  } else if (d.plan) {
    openModal(planModal(d.plan));
  } else if (d.confirmPlan) {
    state.activity.unshift({ type: 'Alta de prueba', label: d.confirmPlan });
    renderActivity();
    closeModal();
    showToast('Alta registrada en la demo, sin cobro');
    go('panel');
  } else if (d.reset !== undefined) {
    resetFilters();
  } else if (d.modal && staticModals[d.modal]) {
    openModal(staticModals[d.modal]);
  }
});

window.addEventListener('popstate', () => go(location.hash.slice(1), false));
window.addEventListener('hashchange', () => {
  if (location.hash.slice(1) !== state.view) go(location.hash.slice(1), false);
});

go(location.hash.slice(1) || 'inicio', false);
