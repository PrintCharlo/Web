'use client'

import { blogPost as deportiva1 } from '@/content/blog/lesiones-deportivas-comunes'
import { blogPost as deportiva2 } from '@/content/blog/ejercicios-preventivos'
import CardBlog from '@/components/CardBlog'

export default function DeportivaPage() {
  const articulos = [deportiva1, deportiva2]

  return (
    <div className="max-w-5xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-yellows-600 mb-6">Lesiones deportivas</h1>

      <h2 className="text-xl font-semibold mb-4">Artículos educativos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {articulos.map((art, i) => (
          <CardBlog key={i} {...art} href={`/blog/${art.slug}`} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Tips generales</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 mb-10">
        <li>Cómo calentar correctamente antes de entrenar</li>
        <li>Errores comunes al hacer pesas o correr</li>
        <li>Cuándo detener el ejercicio por dolor</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">Recomendaciones</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300">
        <li>Apps para seguimiento de rutinas</li>
        <li>Uso correcto de bandas elásticas y foam roller</li>
        <li>Ejercicios de movilidad para prevenir lesiones</li>
      </ul>
    </div>
  )
}
