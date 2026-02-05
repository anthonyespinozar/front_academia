'use client';

import { useState } from 'react';
import { useCrearAlumno } from '@/hooks/useAlumnosMutations';
import { usePadres } from '@/hooks/usePadresTrabajador';
import { LoadingSpinner } from '@/components/LoadingSpinner';

/**
 * Formulario para crear un alumno
 * Requiere: padre_id (debe existir un padre primero)
 */
export function FormCrearAlumno({ onSuccess }) {
  const { padres, isLoading: isLoadingPadres } = usePadres();
  const crearAlumnoMutation = useCrearAlumno();
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    fecha_nacimiento: '',
    padre_id: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.padre_id) {
      return;
    }

    try {
      const alumno = await crearAlumnoMutation.mutateAsync({
        nombres: formData.nombres,
        apellidos: formData.apellidos,
        fecha_nacimiento: formData.fecha_nacimiento || null,
        padre_id: Number(formData.padre_id),
      });

      // Limpiar formulario
      setFormData({
        nombres: '',
        apellidos: '',
        fecha_nacimiento: '',
        padre_id: '',
      });

      if (onSuccess) {
        onSuccess(alumno);
      }
    } catch (error) {
      // El error ya se maneja en el hook con toast
    }
  };

  if (isLoadingPadres) {
    return (
      <div className="flex items-center justify-center py-8">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
      {padres.length === 0 ? (
        <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4">
          <p className="text-sm text-yellow-800">
            No hay padres registrados. Primero debes crear un padre de familia.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Padre de familia <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.padre_id}
                onChange={(e) => setFormData({ ...formData, padre_id: e.target.value })}
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              >
                <option value="">Selecciona un padre</option>
                {padres.map((padre) => (
                  <option key={padre.id} value={padre.id}>
                    {padre.email} {padre.nombres && `- ${padre.nombres} ${padre.apellidos}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Fecha de nacimiento
              </label>
              <input
                type="date"
                value={formData.fecha_nacimiento}
                onChange={(e) => setFormData({ ...formData, fecha_nacimiento: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Nombres <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.nombres}
                onChange={(e) => setFormData({ ...formData, nombres: e.target.value })}
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Apellidos <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.apellidos}
                onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={crearAlumnoMutation.isPending || !formData.padre_id}
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-primary-400"
          >
            {crearAlumnoMutation.isPending ? 'Creando...' : 'Crear alumno'}
          </button>
        </>
      )}
    </form>
  );
}
