import { makeGetRequest } from '@/utils/api';

// Obtener asistencias pendientes del tutor autenticado
// GET /api/tutores/mis-asistencias
// NOTA: Este endpoint aún no existe en el backend, pero lo preparamos para cuando se implemente
export async function getMisAsistenciasTutor() {
  return await makeGetRequest('/api/tutores/mis-asistencias');
}

// Obtener perfil del tutor autenticado
// GET /api/tutores/perfil
export async function getPerfilTutor() {
  return await makeGetRequest('/api/tutores/perfil');
}
