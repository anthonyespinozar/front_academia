'use client';

import { useState } from 'react';
import { useCrearMatricula } from '@/hooks/useMatriculasMutations';
import { useAlumnos } from '@/hooks/useAlumnos';
import { useTutores } from '@/hooks/useTutoresTrabajador';
import { useCursos } from '@/hooks/useCursos';
import { LoadingSpinner } from '@/components/LoadingSpinner';

/**
 * Formulario para crear una matrícula
 * Requiere: alumno_id, tutor_id, curso_id
 * Valida que el alumno no tenga matrícula activa
 */
export function FormCrearMatricula({ onSuccess }) {
  const { alumnos, isLoading: isLoadingAlumnos } = useAlumnos();
  const { tutores, isLoading: isLoadingTutores } = useTutores();
  const { cursos, isLoading: isLoadingCursos } = useCursos();
  const crearMatriculaMutation = useCrearMatricula();

  const [formData, setFormData] = useState({
    alumno_id: '',
    tutor_id: '',
    curso_id: '',
    direccion_clases: '',
    fecha_inicio: '',
    fecha_fin: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.alumno_id || !formData.tutor_id || !formData.curso_id) {
      return;
    }

    try {
      const matricula = await crearMatriculaMutation.mutateAsync({
        alumno_id: Number(formData.alumno_id),
        tutor_id: Number(formData.tutor_id),
        curso_id: Number(formData.curso_id),
        direccion_clases: formData.direccion_clases || null,
        fecha_inicio: formData.fecha_inicio || null,
        fecha_fin: formData.fecha_fin || null,
      });

      // Limpiar formulario
      setFormData({
        alumno_id: '',
        tutor_id: '',
        curso_id: '',
        direccion_clases: '',
        fecha_inicio: '',
        fecha_fin: '',
      });

      if (onSuccess) {
        onSuccess(matricula);
      }
    } catch (error) {
      // El error ya se maneja en el hook con toast
    }
  };

  const isLoading = isLoadingAlumnos || isLoadingTutores || isLoadingCursos;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <LoadingSpinner />
      </div>
    );
  }

  // Filtrar alumnos que no tienen matrícula activa
  const alumnosDisponibles = alumnos.filter((alumno) => {
    // Por ahora mostramos todos, el backend validará si tiene matrícula activa
    return true;
  });

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
      {alumnosDisponibles.length === 0 ? (
        <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4">
          <p className="text-sm text-yellow-800">
            No hay alumnos disponibles. Primero debes crear un alumno.
          </p>
        </div>
      ) : tutores.length === 0 ? (
        <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4">
          <p className="text-sm text-yellow-800">
            No hay tutores disponibles. Primero debes crear un tutor.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Alumno <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.alumno_id}
                onChange={(e) => setFormData({ ...formData, alumno_id: e.target.value })}
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              >
                <option value="">Selecciona un alumno</option>
                {alumnosDisponibles.map((alumno) => (
                  <option key={alumno.id} value={alumno.id}>
                    {alumno.nombres} {alumno.apellidos} {alumno.padre && `- ${alumno.padre}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Tutor <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.tutor_id}
                onChange={(e) => setFormData({ ...formData, tutor_id: e.target.value })}
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              >
                <option value="">Selecciona un tutor</option>
                {tutores.map((tutor) => (
                  <option key={tutor.id} value={tutor.id}>
                    {tutor.nombres} {tutor.apellidos} {tutor.email && `(${tutor.email})`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Curso <span className="text-red-500">*</span>
              </label>
              {cursos.length === 0 ? (
                <input
                  type="number"
                  value={formData.curso_id}
                  onChange={(e) => setFormData({ ...formData, curso_id: e.target.value })}
                  placeholder="ID del curso"
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                />
              ) : (
                <select
                  value={formData.curso_id}
                  onChange={(e) => setFormData({ ...formData, curso_id: e.target.value })}
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                  <option value="">Selecciona un curso</option>
                  {cursos.map((curso) => (
                    <option key={curso.id} value={curso.id}>
                      {curso.nombre}
                    </option>
                  ))}
                </select>
              )}
              <p className="mt-1 text-xs text-slate-500">
                {cursos.length === 0 && 'Ingresa el ID del curso. El backend aún no tiene endpoint de cursos.'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Fecha de inicio
              </label>
              <input
                type="date"
                value={formData.fecha_inicio}
                onChange={(e) => setFormData({ ...formData, fecha_inicio: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Dirección de clases
              </label>
              <textarea
                value={formData.direccion_clases}
                onChange={(e) => setFormData({ ...formData, direccion_clases: e.target.value })}
                rows={2}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                placeholder="Dirección donde se realizarán las clases"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Fecha de fin
              </label>
              <input
                type="date"
                value={formData.fecha_fin}
                onChange={(e) => setFormData({ ...formData, fecha_fin: e.target.value })}
                min={formData.fecha_inicio}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={crearMatriculaMutation.isPending || !formData.alumno_id || !formData.tutor_id || !formData.curso_id}
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-primary-400"
          >
            {crearMatriculaMutation.isPending ? 'Creando...' : 'Crear matrícula'}
          </button>
        </>
      )}
    </form>
  );
}
