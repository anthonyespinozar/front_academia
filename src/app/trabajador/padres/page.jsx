'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FormCrearPadre } from '@/components/padres/FormCrearPadre';
import { ListaPadres } from '@/components/padres/ListaPadres';

/**
 * Página para gestionar padres de familia (TRABAJADOR/ADMIN)
 * Ruta: /trabajador/padres
 * Flujo: Primero crear padres para luego poder crear alumnos
 */
export default function TrabajadorPadresPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Padres de familia
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Gestiona los padres de familia del sistema. Primero crea un usuario con rol PADRE, luego podrás crear alumnos asociados.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Crear nuevo padre
          </h2>
          <FormCrearPadre />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Lista de padres
          </h2>
          <ListaPadres />
        </div>
      </div>
    </DashboardLayout>
  );
}

