import { makeGetRequest, makePostRequest, makePutRequest } from '@/utils/api';

// Listar todos los tutores (ADMIN/TRABAJADOR)
// GET /api/tutores
export async function listarTutores() {
  return await makeGetRequest('/api/tutores');
}

// Obtener un tutor específico
// GET /api/tutores/:id
export async function obtenerTutor(id) {
  return await makeGetRequest(`/api/tutores/${id}`);
}

// Crear tutor (ADMIN/TRABAJADOR)
// POST /api/tutores { usuario_id, nombres, apellidos, telefono, direccion, zona_id, ubicacion_lat, ubicacion_lng }
export async function crearTutor(data) {
  return await makePostRequest('/api/tutores', data);
}

// Actualizar tutor (ADMIN/TRABAJADOR)
// PUT /api/tutores/:id
export async function actualizarTutor(id, data) {
  return await makePutRequest(`/api/tutores/${id}`, data);
}
