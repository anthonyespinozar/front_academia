'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FormCrearMatricula } from '@/components/matriculas/FormCrearMatricula';
import { ListaMatriculas } from '@/components/matriculas/ListaMatriculas';

/**
 * Página para gestionar matrículas (TRABAJADOR/ADMIN)
 * Ruta: /trabajador/matriculas
 * Flujo: Requiere alumnos y tutores existentes. Después de crear matrículas, los padres pueden marcar asistencias.
 */
export default function TrabajadorMatriculasPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Matrículas
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Gestiona las matrículas de alumnos en los distintos programas de tutoría. Requiere alumnos y tutores existentes.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Crear nueva matrícula
          </h2>
          <FormCrearMatricula />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Lista de matrículas
          </h2>
          <ListaMatriculas />
        </div>
      </div>
    </DashboardLayout>
  );
}