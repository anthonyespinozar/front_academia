'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';

/**
 * Página principal del TUTOR - Redirige automáticamente a corroboración de asistencias
 * Mejora UX: El tutor ve primero lo más importante (corroborar asistencias)
 */
export default function TutorDashboardPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirigir automáticamente a la página de asistencias
    router.replace('/tutor/asistencias');
  }, [router]);

  return (
    <DashboardLayout>
      <div className="flex items-center justify-center h-64">
        <p className="text-sm text-slate-600">Redirigiendo...</p>
      </div>
    </DashboardLayout>
  );
}

