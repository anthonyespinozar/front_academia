import { useMutation, useQueryClient } from '@tanstack/react-query';
import { crearMatricula, actualizarMatricula } from '@/services/matriculasService';
import { toast } from 'sonner';

// Hook para crear matrícula
export const useCrearMatricula = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: crearMatricula,
    onSuccess: () => {
      toast.success('Matrícula creada correctamente');
      queryClient.invalidateQueries({ queryKey: ['matriculas'] });
      queryClient.invalidateQueries({ queryKey: ['padre', 'mis-tutores'] }); // Actualizar tutores del padre
    },
    onError: (error) => {
      toast.error(error?.message || 'Error al crear matrícula');
    },
  });

  return mutation;
};

// Hook para actualizar matrícula
export const useActualizarMatricula = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, data }) => actualizarMatricula(id, data),
    onSuccess: () => {
      toast.success('Matrícula actualizada correctamente');
      queryClient.invalidateQueries({ queryKey: ['matriculas'] });
      queryClient.invalidateQueries({ queryKey: ['padre', 'mis-tutores'] });
    },
    onError: (error) => {
      toast.error(error?.message || 'Error al actualizar matrícula');
    },
  });

  return mutation;
};
