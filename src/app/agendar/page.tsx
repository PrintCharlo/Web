'use client'

import AgendarForm from '@/components/AgendarForm'

export default function AgendarPage() {
  return (
    <section className="py-16 px-6 bg-white dark:bg-neutral-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-10 text-yellow-600">
          Agenda tu cita
        </h1>
        <AgendarForm />
      </div>
    </section>
  )
}