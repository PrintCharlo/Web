'use client'

import Link from 'next/link'
import {
  FaRunning,
  FaChild,
  FaBone,
  FaHeartbeat,
  FaWheelchair,
  FaDumbbell,
  FaUserInjured,
} from 'react-icons/fa'

type Service = {
  name: string
  description: string
  icon: JSX.Element
  href: string
}

const services: Service[] = [
  {
    name: 'Ciática',
    description: 'Alivio del dolor lumbar y pierna por compresión nerviosa.',
    icon: <FaRunning className="text-yellow-600 text-3xl" />,
    href: '/servicios/ciatica',
  },
  {
    name: 'Rodilla',
    description: 'Rehabilitación post-lesión y fortalecimiento articular.',
    icon: <FaDumbbell className="text-yellow-600 text-3xl" />,
    href: '/servicios/rodilla',
  },
  {
    name: 'Hombro',
    description: 'Movilidad y fuerza tras luxaciones o tendinitis.',
    icon: <FaUserInjured className="text-yellow-600 text-3xl" />,
    href: '/servicios/hombro',
  },
  {
    name: 'Columna',
    description: 'Corrección postural y tratamiento de escoliosis.',
    icon: <FaBone className="text-yellow-600 text-3xl" />,
    href: '/servicios/columna',
  },
  {
    name: 'Postquirúrgico',
    description: 'Recuperación funcional tras cirugía ortopédica.',
    icon: <FaWheelchair className="text-yellow-600 text-3xl" />,
    href: '/servicios/postquirurgico',
  },
  {
    name: 'Deportiva',
    description: 'Prevención y tratamiento de lesiones deportivas.',
    icon: <FaHeartbeat className="text-yellow-600 text-3xl" />,
    href: '/servicios/deportiva',
  },
  {
    name: 'Embarazo/Postparto',
    description: 'Ejercicios seguros y recuperación postnatal.',
    icon: <FaChild className="text-yellow-600 text-3xl" />,
    href: '/servicios/embarazo',
  },
]

export default function ServiceCards() {
  return (
    <section className="py-16 px-6 bg-white dark:bg-neutral-900">
      <h2 className="text-3xl font-bold text-center text-neutral-900 dark:text-white mb-10">
        Servicios especializados
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service) => (
          <Link key={service.name} href={service.href} aria-label={`Ir a servicio de ${service.name}`}>
            <div className="bg-neutral-100 dark:bg-neutral-800 p-6 rounded-xl shadow-md hover:shadow-lg transition cursor-pointer hover:scale-[1.02]">
              <div className="mb-4 h-10 w-10 flex items-center justify-center">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-neutral-800 dark:text-white mb-2">
                {service.name}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">
                {service.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
