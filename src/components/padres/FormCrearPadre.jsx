'use client';

import { useState } from 'react';
import { createUser } from '@/services/userService';
import { useCrearPadre } from '@/hooks/usePadresMutations';
import { toast } from 'sonner';
import { ROLES } from '@/utils/roles';

/**
 * Formulario para crear un padre de familia
 * Flujo:
 * 1. Crea un usuario con rol_id = 3 (PADRE)
 * 2. Crea el registro en la tabla padres con usuario_id + datos opcionales
 * 
 * Campos según BD:
 * - usuario_id (requerido, FK a usuarios)
 * - nombres (opcional)
 * - apellidos (opcional)
 * - telefono (opcional)
 * - direccion (opcional)
 */
export function FormCrearPadre({ onSuccess }) {
  const crearPadreMutation = useCrearPadre();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    nombres: '',
    apellidos: '',
    telefono: '',
    direccion: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Paso 1: Crear el usuario con rol PADRE
      const usuario = await createUser({
        email: formData.email.trim(),
        password: formData.password,
        rol_id: ROLES.PADRE, // 3
      });

      // Paso 2: Crear el registro en la tabla padres
      // Solo enviamos campos que tengan valor (trim y verificar que no estén vacíos)
      const datosPadre = {
        usuario_id: usuario.id,
      };

      if (formData.nombres?.trim()) {
        datosPadre.nombres = formData.nombres.trim();
      }
      if (formData.apellidos?.trim()) {
        datosPadre.apellidos = formData.apellidos.trim();
      }
      if (formData.telefono?.trim()) {
        datosPadre.telefono = formData.telefono.trim();
      }
      if (formData.direccion?.trim()) {
        datosPadre.direccion = formData.direccion.trim();
      }

      await crearPadreMutation.mutateAsync(datosPadre);

      // Limpiar formulario solo si todo fue exitoso
      setFormData({
        email: '',
        password: '',
        nombres: '',
        apellidos: '',
        telefono: '',
        direccion: '',
      });

      if (onSuccess) {
        onSuccess(usuario);
      }
    } catch (error) {
      // Si falla la creación del padre pero el usuario ya fue creado,
      // mostramos un mensaje específico
      if (error?.message?.includes('ya está registrado')) {
        toast.error('El usuario fue creado pero ya existe un registro de padre. Contacta al administrador.');
      } else if (error?.message?.includes('Usuario no encontrado')) {
        toast.error('Error al crear el usuario. Intenta nuevamente.');
      }
      // Los demás errores ya se manejan en los hooks con toast
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Contraseña <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            minLength={6}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Nombres <span className="text-slate-400">(opcional)</span>
          </label>
          <input
            type="text"
            value={formData.nombres}
            onChange={(e) => setFormData({ ...formData, nombres: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            placeholder="Nombres del padre"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Apellidos <span className="text-slate-400">(opcional)</span>
          </label>
          <input
            type="text"
            value={formData.apellidos}
            onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            placeholder="Apellidos del padre"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Teléfono <span className="text-slate-400">(opcional)</span>
          </label>
          <input
            type="tel"
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            placeholder="Ej: +51 999 999 999"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Dirección <span className="text-slate-400">(opcional)</span>
          </label>
          <textarea
            value={formData.direccion}
            onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
            rows={2}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            placeholder="Dirección de residencia"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || crearPadreMutation.isPending}
        className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-primary-400"
      >
        {isLoading || crearPadreMutation.isPending ? 'Creando...' : 'Crear padre de familia'}
      </button>
    </form>
  );
}
