import { makeGetRequest } from '@/utils/api';

// Listar todos los cursos
// NOTA: El backend no tiene endpoint específico para cursos aún
// Por ahora retornamos un array vacío o datos mock
// Cuando el backend implemente GET /api/cursos, usar ese endpoint
export async function listarCursos() {
  // TODO: Implementar cuando el backend tenga el endpoint
  // return await makeGetRequest('/api/cursos');
  
  // Por ahora retornamos array vacío
  // El usuario puede crear matrículas sin curso o el backend puede tener cursos predefinidos
  return [];
}
