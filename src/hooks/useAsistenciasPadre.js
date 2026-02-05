import { useMutation, useQueryClient } from '@tanstack/react-query';
import { marcarAsistenciaPadre } from '@/services/asistenciasService';
import { toast } from 'sonner';

// Hook para que el PADRE marque asistencias de tutores
export const useAsistenciasPadre = () => {
  const queryClient = useQueryClient();

  const marcarMutation = useMutation({
    mutationFn: marcarAsistenciaPadre,
    onSuccess: () => {
      toast.success('Asistencia marcada correctamente');
      // Invalidar las queries de asistencias para refrescar la lista
      queryClient.invalidateQueries({ queryKey: ['padre', 'mis-asistencias'] });
    },
    onError: (error) => {
      toast.error(error?.message || 'Error al marcar asistencia');
    },
  });

  return {
    marcarAsistencia: marcarMutation.mutateAsync,
    ...marcarMutation,
  };
};

