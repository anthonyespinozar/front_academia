import { makeGetRequest, makePostRequest } from '@/utils/api';

// PADRE marca asistencia usando matricula_id y ubicación
// POST /api/asistencias/padre  { matricula_id, ubicacion_lat, ubicacion_lng }
export async function marcarAsistenciaPadre({ matriculaId, lat, lng }) {
  const payload = {
    matricula_id: matriculaId,
    ubicacion_lat: lat || null,
    ubicacion_lng: lng || null,
  };

  return await makePostRequest('/api/asistencias/padre', payload);
}

// TUTOR confirma asistencia ya creada por el padre
// POST /api/asistencias/tutor/:id/confirmar
export async function confirmarAsistenciaTutor(asistenciaId) {
  return await makePostRequest(`/api/asistencias/tutor/${asistenciaId}/confirmar`);
}

// ADMIN / TRABAJADOR: listar todas las asistencias
// GET /api/asistencias
export async function listarAsistencias() {
  return await makeGetRequest('/api/asistencias');
}

