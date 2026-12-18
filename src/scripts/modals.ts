/** Plantillas de contenido para el diálogo modal. */
import type { Doctor } from '../data/site';
import { esc } from './ui';

export const profileModal = (d: Doctor) => `
  <span class="pill">Perfil de demostración</span>
  <h2 style="margin-top:13px">${esc(d.name)}</h2>
  <p class="role">${esc(d.spec)}</p>
  <div class="modal-detail">
    <strong>Hospital ${esc(d.hospital)}</strong>
    <p>Hospital mencionado en el proyecto; vínculo, sede y condiciones no verificados.</p>
    <strong>Aseguradoras de ejemplo</strong>
    <p>${esc(d.insurers.join(', '))}. No implica aceptación real.</p>
    <strong>Área de atención</strong>
    <p>${esc(d.description)}</p>
    <strong>Beneficios</strong>
    <p>Reducción hipotética de $10,000 en deducible y 5 puntos de coaseguro, previa validación de convenio.</p>
  </div>
  <p>En la versión final el paciente decide libremente y contacta al prestador, quien se encarga del expediente, cobertura y atención clínica.</p>
  <button class="btn primary full" data-contact="${d.id}">Simular contacto directo</button>
  <button class="btn outline full" data-go="beneficios">Abrir simulador de ahorro</button>`;

export const contactModal = (d: Doctor) => `
  <h2>Solicitud simulada</h2>
  <p>Seleccionaste ${esc(d.name)} (${esc(d.spec)}). Se agregó una solicitud ficticia al panel.</p>
  <div class="notice">No se envió ningún mensaje, dato personal ni solicitud médica. En producción, el enlace llevaría al canal autorizado del prestador.</div>
  <button class="btn primary full" data-go="panel">Ver panel de negocio</button>
  <button class="btn outline full" data-go="especialistas">Volver al directorio</button>`;

export const planModal = (plan: string) => `
  <h2>Alta de ${esc(plan)}</h2>
  <p>Esta es una simulación del flujo de incorporación, no una contratación.</p>
  <div class="modal-detail">
    <strong>Antes de una alta real</strong>
    <ul class="check-list">
      <li>Validación de identidad y documentación aplicable</li>
      <li>Revisión de alcance y precio del servicio</li>
      <li>Consentimiento expreso para cobros recurrentes y mecanismo de cancelación</li>
      <li>Condiciones y privacidad transparentes</li>
    </ul>
  </div>
  <button class="btn primary full" data-confirm-plan="${esc(plan)}">Confirmar alta simulada</button>`;

export const staticModals: Record<string, string> = {
  terms: `
    <h2>Alcance de la demostración</h2>
    <p>Z Medical Network se presenta aquí como un concepto de marketplace. Los perfiles, precios, aseguradoras y beneficios son ejemplos y no constituyen convenios ni ofertas confirmadas. No es un seguro ni un establecimiento asistencial. No ofrece consejo médico ni garantiza acceso, cobertura, descuentos o resultados.</p>
    <p>La futura operación depende de validar contratos, credenciales, requisitos sanitarios, privacidad, derechos del consumidor y conflictos de interés.</p>`,
  privacy: `
    <h2>Privacidad de la demo</h2>
    <p>Esta demostración no solicita nombres, teléfonos, pólizas, identificaciones, documentos clínicos ni datos financieros. No hay cuentas, pagos, formularios de contacto real ni almacenamiento en servidor. Las solicitudes y las altas simuladas existen únicamente en la memoria de esta página.</p>
    <p>La versión operativa necesitaría aviso de privacidad, bases legales, controles de acceso y procesos adecuados de tratamiento y transferencia de datos.</p>`,
};
