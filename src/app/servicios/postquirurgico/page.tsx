'use client'

import { blogPost as postq1 } from '@/content/blog/recuperacion-postcirugia'
import { blogPost as postq2 } from '@/content/blog/ejercicios-postquirurgicos'
import CardBlog from '@/components/CardBlog'

export default function PostquirurgicoPage() {
  const articulos = [postq1, postq2]

  return (
    <div className="max-w-5xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-yellow-600 mb-6">Postquirúrgico</h1>

      <h2 className="text-xl font-semibold mb-4">Artículos educativos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {articulos.map((art, i) => (
          <CardBlog key={i} {...art} href={`/blog/${art.slug}`} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Tips generales</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300 mb-10">
        <li>Cómo cuidar la zona operada en casa</li>
        <li>Cuándo iniciar fisioterapia después de cirugía</li>
        <li>Errores comunes en la recuperación</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">Recomendaciones</h2>
      <ul className="list-disc pl-6 text-neutral-700 dark:text-neutral-300">
        <li>Apps para seguimiento de progreso</li>
        <li>Almohadas o soportes para dormir mejor</li>
        <li>Ejercicios suaves para recuperar movilidad</li>
      </ul>
    </div>
  )
}