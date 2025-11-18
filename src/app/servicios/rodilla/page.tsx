'use client'

import { blogPost as rodilla1 } from '@/content/blog/rehabilitacion-rodilla'
import { blogPost as rodilla2 } from '@/content/blog/ejercicios-rodilla'
import CardBlog from '@/components/CardBlog'

export default function RodillaPage() {
  const articulos = [rodilla1, rodilla2]

  return (
    <div className="max-w-5xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-yellow-600 mb-6">Rodilla</h1>

      <h2 className="text-xl font-semibold mb-4">Artículos educativos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {articulos.map((art, i) => (
          <CardBlog key={i} {...art} href={`/blog/${art.slug}`} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Tips generales</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 mb-10">
        <li>Cómo evitar sobrecarga en la rodilla</li>
        <li>Cuándo usar rodillera o soporte</li>
        <li>Errores comunes al subir escaleras o hacer sentadillas</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">Recomendaciones</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300">
        <li>Apps para ejercicios de movilidad</li>
        <li>Ejercicios de bajo impacto para fortalecer</li>
        <li>Rutinas para mejorar estabilidad articular</li>
      </ul>
    </div>
  )
}