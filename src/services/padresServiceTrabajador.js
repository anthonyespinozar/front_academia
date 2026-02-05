import { makeGetRequest, makePostRequest } from '@/utils/api';

// Crear padre de familia (ADMIN/TRABAJADOR)
// POST /api/padres { usuario_id, nombres?, apellidos?, telefono?, direccion? }
export async function crearPadre(data) {
  return await makePostRequest('/api/padres', data);
}

// Listar todos los padres (ADMIN/TRABAJADOR)
// GET /api/padres/todos
export async function listarPadres() {
  return await makeGetRequest('/api/padres/todos');
}
