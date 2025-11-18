'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supaBaseClient'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const citaSchema = z.object({
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  telefono: z.string().min(10, 'Teléfono inválido'),
  sucursal: z.string().min(1, 'Selecciona una sucursal'),
  fecha: z.string().refine(val => !isNaN(Date.parse(val)), {
    message: 'Fecha inválida',
  }),
  hora: z.string().min(1, 'Hora requerida'),
  motivo: z.string().min(5, 'Describe brevemente el motivo'),
})

type CitaForm = z.infer<typeof citaSchema>

export default function AgendarForm() {
  const [estado, setEstado] = useState<'idle' | 'enviando' | 'exito' | 'error' | 'ocupado'>('idle')
  const [citaConfirmada, setCitaConfirmada] = useState<CitaForm | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<CitaForm>({
    resolver: zodResolver(citaSchema),
  })

  const onSubmit = async (datos: CitaForm) => {
    setEstado('enviando')

    // Verificar si ya existe una cita en ese horario
    const { data: existentes, error: errorConsulta } = await supabase
      .from('citas')
      .select('*')
      .eq('sucursal', datos.sucursal)
      .eq('fecha', datos.fecha)
      .eq('hora', datos.hora)

    if (errorConsulta) {
      console.error(errorConsulta)
      setEstado('error')
      return
    }

    if (existentes && existentes.length > 0) {
      setEstado('ocupado')
      return
    }

    // Guardar datos antes de resetear
    setCitaConfirmada(datos)

    const { error } = await supabase.from('citas').insert([datos])

    if (error) {
      console.error(error)
      setEstado('error')
    } else {
      setEstado('exito')
      reset()
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto space-y-4 bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-red-600 mb-4">Agendar cita</h2>

      <div>
        <input {...register('nombre')} placeholder="Nombre completo" className="input" />
        {errors.nombre && <p className="error">{errors.nombre.message}</p>}
      </div>

      <div>
        <input {...register('telefono')} placeholder="Teléfono" className="input" />
        {errors.telefono && <p className="error">{errors.telefono.message}</p>}
      </div>

      <div>
        <select {...register('sucursal')} className="input">
          <option value="">Selecciona sucursal</option>
          <option value="Alpha Physio Bugambilias">Bugambilias</option>
          <option value="Alpha Physio La Rioja">La Rioja</option>
        </select>
        {errors.sucursal && <p className="error">{errors.sucursal.message}</p>}
      </div>

      <div>
        <input type="date" {...register('fecha')} className="input" />
        {errors.fecha && <p className="error">{errors.fecha.message}</p>}
      </div>

      <div>
        <input type="time" {...register('hora')} className="input" />
        {errors.hora && <p className="error">{errors.hora.message}</p>}
      </div>

      <div>
        <textarea {...register('motivo')} placeholder="Motivo de la cita" className="input" />
        {errors.motivo && <p className="error">{errors.motivo.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-green">
        {isSubmitting ? 'Agendando...' : 'Agendar cita'}
      </button>

      {estado === 'exito' && citaConfirmada && (
        <div className="mt-4 text-green-600 text-sm">
          ¡Cita agendada con éxito!{' '}
          <a
            href={`https://wa.me/52${citaConfirmada.telefono}?text=Hola, confirmo mi cita el ${citaConfirmada.fecha} a las ${citaConfirmada.hora.slice(0, 5)} en ${citaConfirmada.sucursal} para ${citaConfirmada.motivo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-green-700"
          >
            Confirmar por WhatsApp
          </a>
        </div>
      )}

      {estado === 'ocupado' && (
        <p className="text-red-600 text-sm mt-2">Ese horario ya está ocupado. Por favor elige otro.</p>
      )}

      {estado === 'error' && (
        <p className="text-red-600 text-sm mt-2">Hubo un error al agendar. Intenta de nuevo.</p>
      )}
    </form>
  )
}