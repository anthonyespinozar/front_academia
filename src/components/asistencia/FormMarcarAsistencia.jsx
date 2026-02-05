'use client';

import { useState, useMemo } from 'react';
import { useAsistenciasPadre } from '@/hooks/useAsistenciasPadre';
import { useMisAsistencias } from '@/hooks/usePadres';
import { SelectHijo } from '@/components/padres/SelectHijo';
import { SelectMatricula } from '@/components/padres/SelectMatricula';
import { ExclamationCircleIcon, MapPinIcon } from '@heroicons/react/24/outline';

/**
 * Formulario para que el PADRE marque la asistencia de un tutor
 * Consume: POST /api/asistencias/padre con { matricula_id, ubicacion_lat, ubicacion_lng }
 */
export function FormMarcarAsistencia() {
  const [alumnoId, setAlumnoId] = useState('');
  const [matriculaId, setMatriculaId] = useState('');
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [locationError, setLocationError] = useState(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const { asistencias } = useMisAsistencias();
  const { marcarAsistencia, isPending } = useAsistenciasPadre();

  // Obtener ubicación del navegador
  const obtenerUbicacion = () => {
    setIsGettingLocation(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Tu navegador no soporta geolocalización');
      setIsGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setIsGettingLocation(false);
      },
      (error) => {
        setLocationError('No se pudo obtener tu ubicación. Puedes continuar sin ella.');
        setIsGettingLocation(false);
      }
    );
  };

  // Validar duplicado: verificar si ya existe asistencia para esta matrícula hoy
  const asistenciaDuplicada = useMemo(() => {
    if (!matriculaId) return false;

    const hoy = new Date().toISOString().split('T')[0];
    return asistencias.some(
      (asistencia) =>
        asistencia.matricula_id === Number(matriculaId) &&
        asistencia.fecha === hoy
    );
  }, [asistencias, matriculaId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (asistenciaDuplicada || !matriculaId) {
      return;
    }

    try {
      await marcarAsistencia({
        matriculaId: Number(matriculaId),
        lat: location.lat,
        lng: location.lng,
      });

      // Limpiar formulario
      setAlumnoId('');
      setMatriculaId('');
      setLocation({ lat: null, lng: null });
      setLocationError(null);
    } catch (error) {
      // El error ya se maneja en el hook con toast
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Selecciona tu hijo <span className="text-red-500">*</span>
          </label>
          <SelectHijo
            value={alumnoId}
            onChange={(e) => {
              setAlumnoId(e.target.value);
              setMatriculaId(''); // Reset matrícula cuando cambia el hijo
            }}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Matrícula (Tutor asignado) <span className="text-red-500">*</span>
          </label>
          <SelectMatricula
            alumnoId={alumnoId}
            value={matriculaId}
            onChange={(e) => setMatriculaId(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Ubicación */}
      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Ubicación (opcional)
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={obtenerUbicacion}
            disabled={isGettingLocation}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <MapPinIcon className="h-4 w-4" />
            {isGettingLocation ? 'Obteniendo...' : 'Obtener ubicación'}
          </button>
          {location.lat && location.lng && (
            <span className="inline-flex items-center rounded-lg bg-green-50 px-3 py-2 text-xs text-green-700">
              Ubicación obtenida
            </span>
          )}
        </div>
        {locationError && (
          <p className="mt-1 text-xs text-amber-600">{locationError}</p>
        )}
        {location.lat && location.lng && (
          <p className="mt-1 text-xs text-slate-500">
            Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
          </p>
        )}
      </div>

      {/* Alerta de duplicado */}
      {asistenciaDuplicada && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3">
          <div className="flex items-start gap-2">
            <ExclamationCircleIcon className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800">
                Ya existe una asistencia registrada
              </p>
              <p className="mt-1 text-xs text-red-700">
                Ya marcaste la asistencia para esta matrícula hoy. No puedes duplicar asistencias.
              </p>
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isPending || asistenciaDuplicada || !matriculaId}
        className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-primary-400"
      >
        {isPending ? 'Marcando asistencia...' : 'Marcar asistencia'}
      </button>
    </form>
  );
}
