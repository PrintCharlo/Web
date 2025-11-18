'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supaBaseClient'
import AuthGuard from '@/components/AuthGuard'

type Cita = {
  id: string
  nombre: string
  telefono: string
  sucursal: string
  fecha: string
  hora: string
  motivo: string
}

export default function DashboardPage() {
  const [citas, setCitas] = useState<Cita[]>([])
  const [loading, setLoading] = useState(true)
  const [fechaFiltro, setFechaFiltro] = useState('')
  const [sucursalFiltro, setSucursalFiltro] = useState('')
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const [formulario, setFormulario] = useState<Partial<Cita>>({})

  const cargarCitas = async () => {
    let query = supabase.from('citas').select('*')

    if (fechaFiltro) query = query.eq('fecha', fechaFiltro)
    if (sucursalFiltro) query = query.eq('sucursal', sucursalFiltro)

    const { data, error } = await query
      .order('fecha', { ascending: true })
      .order('hora', { ascending: true })

    if (error) {
      console.error('Error al cargar citas:', error)
    } else {
      setCitas(data || [])
    }
    setLoading(false)
  }

  const cancelarCita = async (id: string) => {
    const confirmar = window.confirm('¿Estás seguro de que deseas cancelar esta cita?')
    if (!confirmar) return

    const { error } = await supabase.from('citas').delete().eq('id', id)

    if (error) {
      alert('Error al cancelar la cita')
      console.error(error)
    } else {
      setCitas(prev => prev.filter(cita => cita.id !== id))
    }
  }

  const iniciarEdicion = (cita: Cita) => {
    setEditandoId(cita.id)
    setFormulario(cita)
  }

  const guardarEdicion = async () => {
    if (!editandoId) return

    const { error } = await supabase
      .from('citas')
      .update(formulario)
      .eq('id', editandoId)

    if (error) {
      alert('Error al guardar cambios')
      console.error(error)
    } else {
      setEditandoId(null)
      setFormulario({})
      cargarCitas()
    }
  }

  const cerrarSesion = async () => {
    await supabase.auth.signOut()
    window.location.href = 'login'
  }

  useEffect(() => {
    cargarCitas()
  }, [fechaFiltro, sucursalFiltro])

  return (
    <AuthGuard>
      <div className="max-w-5xl mx-auto mt-10 p-6 bg-white dark:bg-neutral-900 rounded-xl shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-red-600">Panel del Fisioterapeuta</h2>
          <button onClick={cerrarSesion} className="btn-yellow px-4 py-2 text-sm">Cerrar sesión</button>
        </div>

        <div className="flex gap-4 mb-6">
          <input
            type="date"
            value={fechaFiltro}
            onChange={e => setFechaFiltro(e.target.value)}
            className="input w-1/2"
          />
          <select
            value={sucursalFiltro}
            onChange={e => setSucursalFiltro(e.target.value)}
            className="input w-1/2"
          >
            <option value="">Todas las sucursales</option>
            <option value="Alpha Physio Bugambilias">Bugambilias</option>
            <option value="Alpha Physio La Rioja">La Rioja</option>
          </select>
        </div>

        {loading ? (
          <p className="text-neutral-500">Cargando citas...</p>
        ) : citas.length === 0 ? (
          <p className="text-neutral-500">No hay citas para los filtros seleccionados.</p>
        ) : (
          <table className="w-full text-sm border border-neutral-300 dark:border-neutral-700">
            <thead className="bg-neutral-100 dark:bg-neutral-800">
              <tr>
                <th className="p-2 text-left">Fecha</th>
                <th className="p-2 text-left">Hora</th>
                <th className="p-2 text-left">Nombre</th>
                <th className="p-2 text-left">Teléfono</th>
                <th className="p-2 text-left">Sucursal</th>
                <th className="p-2 text-left">Motivo</th>
                <th className="p-2 text-left">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {citas.map(cita => (
                <tr key={cita.id} className="border-t border-neutral-200 dark:border-neutral-700">
                  {editandoId === cita.id ? (
                    <>
                      <td className="p-2">
                        <input type="date" value={formulario.fecha || ''} onChange={e => setFormulario(f => ({ ...f, fecha: e.target.value }))} className="input" />
                      </td>
                      <td className="p-2">
                        <input type="time" value={formulario.hora || ''} onChange={e => setFormulario(f => ({ ...f, hora: e.target.value }))} className="input" />
                      </td>
                      <td className="p-2">
                        <input type="text" value={formulario.nombre || ''} onChange={e => setFormulario(f => ({ ...f, nombre: e.target.value }))} className="input" />
                      </td>
                      <td className="p-2">
                        <input type="text" value={formulario.telefono || ''} onChange={e => setFormulario(f => ({ ...f, telefono: e.target.value }))} className="input" />
                      </td>
                      <td className="p-2">
                        <select value={formulario.sucursal || ''} onChange={e => setFormulario(f => ({ ...f, sucursal: e.target.value }))} className="input">
                          <option value="Alpha Physio Bugambilias">Bugambilias</option>
                          <option value="Alpha Physio La Rioja">La Rioja</option>
                        </select>
                      </td>
                      <td className="p-2">
                        <input type="text" value={formulario.motivo || ''} onChange={e => setFormulario(f => ({ ...f, motivo: e.target.value }))} className="input" />
                      </td>
                      <td className="p-2 flex gap-2">
                        <button onClick={guardarEdicion} className="text-red-600 hover:underline text-sm">Guardar</button>
                        <button onClick={() => setEditandoId(null)} className="text-neutral-500 hover:underline text-sm">Cancelar</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-2">{cita.fecha}</td>
                      <td className="p-2">{cita.hora.slice(0, 5)}</td>
                      <td className="p-2">{cita.nombre}</td>
                      <td className="p-2">{cita.telefono}</td>
                      <td className="p-2">{cita.sucursal}</td>
                      <td className="p-2">{cita.motivo}</td>
                      <td className="p-2 flex gap-2">
                        <button onClick={() => iniciarEdicion(cita)} className="text-blue-600 hover:underline text-sm">Editar</button>
                        <button onClick={() => cancelarCita(cita.id)} className="text-red-600 hover:underline text-sm">Cancelar</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AuthGuard>
  )
}