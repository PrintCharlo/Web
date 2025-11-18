'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supaBaseClient'
import { FiMenu, FiX } from 'react-icons/fi'

export default function Navbar() {
  const [logueado, setLogueado] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  let timeoutId: NodeJS.Timeout

  useEffect(() => {
    const verificarSesion = async () => {
      const { data } = await supabase.auth.getSession()
      setLogueado(!!data.session)
    }

    verificarSesion()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setLogueado(!!session)
    })

    return () => {
      listener?.subscription.unsubscribe()
    }
  }, [])

  const cerrarSesion = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  const handleMouseEnter = () => {
    clearTimeout(timeoutId)
    setDropdownOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutId = setTimeout(() => setDropdownOpen(false), 150)
  }

  return (
    <nav className="fixed top-0 left-0 w-full bg-brand-red text-white shadow z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src="/imagenes/logo.png" alt="Logo Alpha Physio" width={36} height={36} />
          <span className="text-xl font-bold">Alpha Physio</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 relative">
          <Link href="/" className="hover:text-brand-yellow transition">Inicio</Link>

          {/* Dropdown Servicios */}
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="hover:text-brand-yellow flex items-center gap-1">
              Servicios
              <svg
                className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {dropdownOpen && (
              <div
                className="absolute left-0 mt-2 w-56 bg-white text-black dark:bg-neutral-800 dark:text-white shadow-lg rounded-lg py-2 z-50"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <Link href="/servicios/ciatica" className="block px-4 py-2 hover:bg-brand-yellow/20">Ciática</Link>
                <Link href="/servicios/rodilla" className="block px-4 py-2 hover:bg-brand-yellow/20">Rodilla</Link>
                <Link href="/servicios/hombro" className="block px-4 py-2 hover:bg-brand-yellow/20">Hombro</Link>
                <Link href="/servicios/columna" className="block px-4 py-2 hover:bg-brand-yellow/20">Columna</Link>
                <Link href="/servicios/postquirurgico" className="block px-4 py-2 hover:bg-brand-yellow/20">Postquirúrgico</Link>
                <Link href="/servicios/deportiva" className="block px-4 py-2 hover:bg-brand-yellow/20">Deportiva</Link>
                <Link href="/servicios/embarazo" className="block px-4 py-2 hover:bg-brand-yellow/20">Embarazo/Postparto</Link>
              </div>
            )}
          </div>

          <Link href="/contacto" className="hover:text-brand-yellow transition">Contacto</Link>

          {!logueado ? (
            <>
              <Link href="/sucursales" className="hover:text-brand-yellow transition">Sucursales</Link>
              <Link href="/login" className="hover:text-brand-yellow transition">Iniciar sesión</Link>
            </>
          ) : (
            <>
              <Link href="/dashboard" className="hover:text-brand-yellow transition">Panel</Link>
              <button onClick={cerrarSesion} className="hover:text-brand-yellow transition">Cerrar sesión</button>
            </>
          )}

          {/* CTA */}
          <Link
            href="/agendar"
            className="ml-4 px-4 py-2 bg-brand-yellow text-black rounded-lg font-semibold hover:bg-yellow-400 transition"
          >
            Agendar cita
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-brand-red text-white shadow-lg px-6 py-4 space-y-4">
          <Link href="/" className="block hover:text-brand-yellow">Inicio</Link>

          {/* Dropdown en mobile */}
          <details>
            <summary className="cursor-pointer hover:text-brand-yellow">Servicios</summary>
            <div className="pl-4 mt-2 space-y-2">
              <Link href="/servicios/ciatica" className="block hover:text-brand-yellow">Ciática</Link>
              <Link href="/servicios/rodilla" className="block hover:text-brand-yellow">Rodilla</Link>
              <Link href="/servicios/hombro" className="block hover:text-brand-yellow">Hombro</Link>
              <Link href="/servicios/columna" className="block hover:text-brand-yellow">Columna</Link>
              <Link href="/servicios/postquirurgico" className="block hover:text-brand-yellow">Postquirúrgico</Link>
              <Link href="/servicios/deportiva" className="block hover:text-brand-yellow">Deportiva</Link>
              <Link href="/servicios/embarazo" className="block hover:text-brand-yellow">Embarazo/Postparto</Link>
            </div>
          </details>

          <Link href="/contacto" className="block hover:text-brand-yellow">Contacto</Link>

          {!logueado ? (
            <>
              <Link href="/sucursales" className="block hover:text-brand-yellow">Sucursales</Link>
              <Link href="/login" className="block hover:text-brand-yellow">Iniciar sesión</Link>
            </>
          ) : (
            <>
              <Link href="/dashboard" className="block hover:text-brand-yellow">Panel</Link>
              <button onClick={cerrarSesion} className="block hover:text-brand-yellow">Cerrar sesión</button>
            </>
          )}

          <Link
            href="/agendar"
            className="block px-4 py-2 bg-brand-yellow text-black rounded-lg font-semibold hover:bg-yellow-400 transition text-center"
          >
            Agendar cita
          </Link>
        </div>
      )}
    </nav>
  )
}
