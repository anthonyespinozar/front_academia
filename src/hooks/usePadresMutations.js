import { useMutation, useQueryClient } from '@tanstack/react-query';
import { crearPadre } from '@/services/padresServiceTrabajador';
import { toast } from 'sonner';

// Hook para crear padre
export const useCrearPadre = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: crearPadre,
    onSuccess: () => {
      toast.success('Padre creado correctamente');
      queryClient.invalidateQueries({ queryKey: ['padres', 'trabajador'] });
    },
    onError: (error) => {
      toast.error(error?.message || 'Error al crear padre');
    },
  });

  return mutation;
};
