import Link from 'next/link'
import Image from 'next/image'

export default function CardBlog({ title, image, summary, href }: {
  title: string
  image: string
  summary: string
  href: string
}) {
  return (
    <Link href={href} className="block rounded-xl overflow-hidden shadow hover:shadow-lg transition bg-white dark:bg-neutral-900">
      <Image src={image} alt={title} width={600} height={300} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold text-green-600">{title}</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-2">{summary}</p>
      </div>
    </Link>
  )
}