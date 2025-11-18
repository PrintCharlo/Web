'use client'

import { blogPost as embarazo1 } from '@/content/blog/ejercicios-embarazo'
import { blogPost as embarazo2 } from '@/content/blog/recuperacion-postparto'
import CardBlog from '@/components/CardBlog'

export default function EmbarazoPage() {
  const articulos = [embarazo1, embarazo2]

  return (
    <div className="max-w-5xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-yellow-600 mb-6">Embarazo y Postparto</h1>

      <h2 className="text-xl font-semibold mb-4">Artículos educativos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {articulos.map((art, i) => (
          <CardBlog key={i} {...art} href={`/blog/${art.slug}`} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Tips generales</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 mb-10">
        <li>Cómo respirar correctamente durante el embarazo</li>
        <li>Posturas seguras para dormir</li>
        <li>Cuándo iniciar ejercicios postparto</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">Recomendaciones</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300">
        <li>Apps para seguimiento del embarazo</li>
        <li>Ejercicios de suelo pélvico</li>
        <li>Ropa cómoda para actividad física prenatal</li>
      </ul>
    </div>
  )
}