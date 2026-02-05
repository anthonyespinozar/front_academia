'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FormCrearAlumno } from '@/components/alumnos/FormCrearAlumno';
import { ListaAlumnos } from '@/components/alumnos/ListaAlumnos';

/**
 * Página para gestionar alumnos (TRABAJADOR/ADMIN)
 * Ruta: /trabajador/alumnos
 * Flujo: Requiere padres existentes. Después de crear alumnos, se pueden crear matrículas.
 */
export default function TrabajadorAlumnosPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Alumnos
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Gestiona los alumnos de la academia. Requiere que exista un padre de familia previamente.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Crear nuevo alumno
          </h2>
          <FormCrearAlumno />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Lista de alumnos
          </h2>
          <ListaAlumnos />
        </div>
      </div>
    </DashboardLayout>
  );
}

