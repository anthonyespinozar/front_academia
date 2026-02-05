'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FormConfirmarAsistencia } from '@/components/asistencia/FormConfirmarAsistencia';
import { ListaAsistenciasPendientesTutor } from '@/components/asistencia/ListaAsistenciasPendientesTutor';
import { useMisAsistenciasTutor } from '@/hooks/useTutores';

/**
 * Página para que el TUTOR (rol_id = 4) corrobore asistencias marcadas por padres
 * Ruta: /tutor/asistencias
 * Mejora UX: Esta es la primera página que ve el tutor al iniciar sesión
 */
export default function TutorAsistenciasPage() {
  // NOTA: El endpoint aún no existe, por eso está deshabilitado
  // Cuando el backend implemente GET /api/tutores/mis-asistencias, activar este hook
  const { asistencias, isLoading } = useMisAsistenciasTutor();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Corroborar asistencias
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Confirma las asistencias que los padres han marcado para tus sesiones. Solo puedes confirmar asistencias que ya fueron marcadas por el padre.
          </p>
        </div>

        {/* Lista de asistencias pendientes (cuando el backend lo implemente) */}
        {/* <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Asistencias pendientes de confirmar
          </h2>
          <ListaAsistenciasPendientesTutor asistencias={asistencias} isLoading={isLoading} />
        </div> */}

        {/* Formulario para confirmar asistencia */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Confirmar asistencia
          </h2>
          <FormConfirmarAsistencia />
        </div>
      </div>
    </DashboardLayout>
  );
}