'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaClock, FaPhoneAlt } from 'react-icons/fa'

type Sucursal = {
  nombre: string
  direccion: string
  horario: string
  telefono: string
  mapa: string
}

const sucursales: Sucursal[] = [
  {
    nombre: 'Alpha Physio Bugambilias',
    direccion: 'Blvd. Bugambilias 2299-L-B17, Bugambilias, 45237 Zapopan, Jal., Mexico',
    horario: 'Lunes a Sabado · 8:00 AM – 9:00 PM',
    telefono: '33 1572 2149',
    mapa: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3141.3820454412353!2d-103.45026258244178!3d20.598934586349976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ad5e54ea12d5%3A0x93b53e2672a24cde!2sPlaza%20Bugambilias!5e0!3m2!1ses!2smx!4v1758558324571!5m2!1ses!2smx',
  },
  {
    nombre: 'Alpha Physio La Rioja',
    direccion: 'Av. Adolfo López Mateos Sur 6900, 45645 Tlajomulco de Zuñiga, Jalisco',
    horario: 'Lunes a domingo · 8:00 AM – 9:00 PM',
    telefono: '33 1572 2149',
    mapa: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3735.4756791557656!2d-103.46119032415163!3d20.568623103422375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ab53e8dc475d%3A0xb8916ce1f6223cd3!2sPlaza%20La%20Rioja!5e0!3m2!1ses!2smx!4v1758558110064!5m2!1ses!2smx',
  },
]

export default function SucursalesPage() {
  const [seleccionada, setSeleccionada] = useState<Sucursal>(sucursales[0])

  return (
    <section className="py-16 px-6 bg-white dark:bg-neutral-900">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-10 text-neutral-900 dark:text-white">
          Nuestras sucursales
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sucursales.map((sucursal, index) => (
            <motion.button
              key={sucursal.nombre}
              onClick={() => setSeleccionada(sucursal)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`p-4 rounded-xl shadow-md text-left transition ${
                seleccionada.nombre === sucursal.nombre
                  ? 'bg-red-100 dark:bg-red-900'
                  : 'bg-neutral-100 dark:bg-neutral-800'
              }`}
            >
              <h2 className="text-xl font-semibold text-neutral-800 dark:text-white mb-2">
                {sucursal.nombre}
              </h2>

              <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300 mb-1">
                <FaMapMarkerAlt className="text-red-600" />
                <span>{sucursal.direccion}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300 mb-1">
                <FaClock className="text-red-600" />
                <span>{sucursal.horario}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
                <FaPhoneAlt className="text-red-600" />
                <span>{sucursal.telefono}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-10 rounded-xl overflow-hidden shadow-lg">
          <iframe
            src={seleccionada.mapa}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}