'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-brand-light to-white dark:from-neutral-900 dark:to-neutral-800 py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left flex-1"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-red dark:text-brand-yellow mb-4 leading-tight">
            Recupera tu movilidad. Vive sin dolor.
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            Atención profesional, cercana y efectiva. Más de 300 pacientes recuperados con fisioterapia personalizada.
          </p>
          <div className="flex justify-center md:justify-start gap-4 flex-wrap">
            <Link href="/agendar">
              <button className="bg-brand-yellow text-black font-semibold py-3 px-6 rounded-lg hover:bg-yellow-400 transition">
                Agenda tu cita
              </button>
            </Link>
            <a
              href="https://wa.me/523315722149"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              Habla con nosotros
            </a>
          </div>
          <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
            +300 pacientes atendidos · Certificación internacional · Atención en Guadalajara
          </div>
        </motion.div>

        {/* Imagen */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1"
        >
          <Image
            src="/imagenes/img.jpg"
            alt="Fisioterapeuta atendiendo paciente"
            width={500}
            height={500}
            className="rounded-xl shadow-xl mx-auto border-4 border-brand-red/20"
            priority
          />
        </motion.div>
      </div>
    </section>
  )
}
