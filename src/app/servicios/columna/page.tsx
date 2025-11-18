'use client'

import { blogPost as columna1 } from '@/content/blog/que-es-la-escoliosis'
import { blogPost as columna2 } from '@/content/blog/ejercicios-posturales'
import CardBlog from '@/components/CardBlog'

export default function ColumnaPage() {
  const articulos = [columna1, columna2]

  return (
    <div className="max-w-5xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-yellow-600 mb-6">Columna</h1>

      <h2 className="text-xl font-semibold mb-4">Artículos educativos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {articulos.map((art, i) => (
          <CardBlog key={i} {...art} href={`/blog/${art.slug}`} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Tips generales</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 mb-10">
        <li>Cómo mejorar tu postura en el trabajo</li>
        <li>Errores comunes al cargar objetos</li>
        <li>Cuándo acudir a fisioterapia por dolor de espalda</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">Recomendaciones</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300">
        <li>Sillas ergonómicas para oficina</li>
        <li>Apps para corrección postural</li>
        <li>Ejercicios suaves para columna en casa</li>
      </ul>
    </div>
  )
}