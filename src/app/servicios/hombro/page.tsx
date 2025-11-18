'use client'

import { blogPost as hombro1 } from '@/content/blog/tendinitis-hombro'
import { blogPost as hombro2 } from '@/content/blog/ejercicios-hombro'
import CardBlog from '@/components/CardBlog'

export default function HombroPage() {
  const articulos = [hombro1, hombro2]

  return (
    <div className="max-w-5xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-yellow-600 mb-6">Hombro</h1>

      <h2 className="text-xl font-semibold mb-4">Artículos educativos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {articulos.map((art, i) => (
          <CardBlog key={i} {...art} href={`/blog/${art.slug}`} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Tips generales</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 mb-10">
        <li>Cómo evitar sobrecarga en el hombro</li>
        <li>Posturas seguras para dormir si hay dolor</li>
        <li>Cuándo aplicar hielo o calor</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">Recomendaciones</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300">
        <li>Bandas elásticas para movilidad</li>
        <li>Apps para ejercicios guiados</li>
        <li>Ejercicios suaves para fortalecer el manguito rotador</li>
      </ul>
    </div>
  )
}