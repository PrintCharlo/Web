'use client'

import { blogPost as ciatica1 } from '@/content/blog/que-es-la-ciatica'
import { blogPost as ciatica2 } from '@/content/blog/ejercicios-para-ciatica'
import CardBlog from '@/components/CardBlog'

export default function CiaticaPage() {
  const articulos = [ciatica1, ciatica2]

  return (
    <div className="max-w-5xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-yellow-600 mb-6">Ciática</h1>

      <h2 className="text-xl font-semibold mb-4">Artículos educativos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {articulos.map((art, i) => (
          <CardBlog key={i} {...art} href={`/blog/${art.slug}`} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Tips generales</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 mb-10">
        <li>Cómo dormir si tienes dolor lumbar</li>
        <li>Posturas que debes evitar si sufres de ciática</li>
        <li>Cuándo acudir a fisioterapia y qué esperar</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">Recomendaciones</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300">
        <li>Almohadas ortopédicas para dormir mejor</li>
        <li>Apps para estiramientos guiados</li>
        <li>Rutinas suaves para casa (5–10 minutos diarios)</li>
      </ul>
    </div>
  )
}
