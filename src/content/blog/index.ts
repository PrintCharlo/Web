// Ciática
import { blogPost as ciatica1 } from './que-es-la-ciatica'
import { blogPost as ciatica2 } from './ejercicios-para-ciatica'

// Columna
import { blogPost as columna1 } from './que-es-la-escoliosis'
import { blogPost as columna2 } from './ejercicios-posturales'

// Deportiva
import { blogPost as deportiva1 } from './lesiones-deportivas-comunes'
import { blogPost as deportiva2 } from './ejercicios-preventivos'

// Embarazo/Postparto
import { blogPost as embarazo1 } from './ejercicios-embarazo'
import { blogPost as embarazo2 } from './recuperacion-postparto'

// Hombro
import { blogPost as hombro1 } from './tendinitis-hombro'
import { blogPost as hombro2 } from './ejercicios-hombro'

// Postquirúrgico
import { blogPost as postq1 } from './recuperacion-postcirugia'
import { blogPost as postq2 } from './ejercicios-postquirurgicos'

// Rodilla
import { blogPost as rodilla1 } from './rehabilitacion-rodilla'
import { blogPost as rodilla2 } from './ejercicios-rodilla'

// 👉 Array con todos los artículos
export const blogPosts = [
  ciatica1,
  ciatica2,
  columna1,
  columna2,
  deportiva1,
  deportiva2,
  embarazo1,
  embarazo2,
  hombro1,
  hombro2,
  postq1,
  postq2,
  rodilla1,
  rodilla2,
]

// 👉 Función para buscar por slug
export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}
