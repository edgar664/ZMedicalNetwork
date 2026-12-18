/** Utilidades de interfaz: selección, escape, modal y toast. */

export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

export const esc = (s: unknown) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Lee un input numérico acotado entre 0 y max. */
export const num = (id: string, max = 1e12) => Math.min(max, Math.max(0, Number($<HTMLInputElement>(id).value) || 0));

export function openModal(html: string) {
  const modal = $<HTMLDialogElement>('modal');
  $('modalContent').innerHTML = html;
  if (!modal.open) modal.showModal();
}

export const closeModal = () => $<HTMLDialogElement>('modal').close();

let toastTimer: ReturnType<typeof setTimeout>;
export function showToast(message: string) {
  const t = $('toast');
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}
