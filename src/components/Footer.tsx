'use client'

import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center md:text-left">
        {/* Info */}
        <div>
          <h3 className="font-bold text-lg text-red-600">Alpha Physio</h3>
          <p className="text-sm mt-2">
            Fisioterapia profesional en Guadalajara. Atención personalizada para tu recuperación.
          </p>
        </div>

        {/* Enlaces */}
        <div>
          <h4 className="font-semibold mb-2">Enlaces</h4>
          <ul className="text-sm space-y-1">
            <li><a href="/sucursales" className="hover:text-red-600">Sucursales</a></li>
            <li><a href="/agendar" className="hover:text-red-600">Agendar cita</a></li>
            <li><a href="/privacidad" className="hover:text-red-600">Aviso de privacidad</a></li>
          </ul>
        </div>

        {/* Redes */}
        <div>
          <h4 className="font-semibold mb-2">Síguenos</h4>
          <div className="flex justify-center md:justify-start gap-4 text-red-600 text-xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://wa.me/523315722149" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-xs text-neutral-500 mt-6">
        © {new Date().getFullYear()} Alpha Physio · Todos los derechos reservados
      </div>
    </footer>
  )
}