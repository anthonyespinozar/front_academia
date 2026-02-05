'use client';

import { useMatriculas } from '@/hooks/useMatriculas';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { DataTable } from '@/components/tables/DataTable';

/**
 * Componente que muestra la lista de matrículas
 */
export function ListaMatriculas() {
  const { matriculas, isLoading } = useMatriculas();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <LoadingSpinner />
      </div>
    );
  }

  if (matriculas.length === 0) {
    return (
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
        <p className="text-sm text-slate-600">
          No hay matrículas registradas aún.
        </p>
      </div>
    );
  }

  const columns = [
    {
      key: 'alumno',
      header: 'Alumno',
    },
    {
      key: 'tutor',
      header: 'Tutor',
    },
    {
      key: 'curso',
      header: 'Curso',
    },
    {
      key: 'estado',
      header: 'Estado',
      render: (row) => (
        <span
          className={`px-2 py-1 text-xs font-medium rounded-full ${
            row.estado === 'ACTIVO'
              ? 'bg-green-100 text-green-700'
              : row.estado === 'FINALIZADO'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {row.estado}
        </span>
      ),
    },
  ];

  return <DataTable columns={columns} data={matriculas} isLoading={isLoading} />;
}
