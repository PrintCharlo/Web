'use client'

import { getPostBySlug } from '@/content/blog'
import { notFound } from 'next/navigation'

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) return notFound()

  return (
    <div className="max-w-3xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-yellow-600 mb-4">{post.title}</h1>
      <p className="text-sm text-neutral-500 mb-2">{post.date}</p>
      <img src={post.image} alt={post.title} className="w-full rounded-lg mb-6" />
      <div className="prose dark:prose-invert whitespace-pre-line">{post.content}</div>
    </div>
  )
}