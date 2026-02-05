'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';

export default function TrabajadorTutoresPage() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">
          Tutores
        </h1>
        <p className="text-sm text-slate-600">
          Administración de tutores de la academia, asignación a alumnos y control de su estado
          activo. Más adelante se conectará con el backend de tutores.
        </p>
      </div>
    </DashboardLayout>
  );
}

