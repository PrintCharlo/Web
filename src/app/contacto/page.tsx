'use client'

import { useState } from 'react'
import emailjs from 'emailjs-com'

export default function ContactoPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [enviado, setEnviado] = useState(false)
  const [error, setError] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    emailjs.send(
      'service_inee055',   // Copia de EmailJS
      'template_kp2qaei',  // Copia de EmailJS
      form,
      '22IvQ-13lkvUizk8c'    // Copia de EmailJS
    )
    .then(() => {
      setEnviado(true)
      setError(false)
      setForm({ name: '', email: '', phone: '', message: '' })
    })
    .catch(() => {
      setError(true)
    })
  }

  return (
    <section className="pt-32 pb-20 px-6 bg-white dark:bg-neutral-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        
        {/* Texto e info */}
        <div>
          <h1 className="text-4xl font-bold text-red-600 mb-4">Contáctanos</h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-6">
            Estamos aquí para ayudarte a recuperar tu movilidad y bienestar. 
            Escríbenos o agenda tu cita directamente.
          </p>

          <div className="space-y-4 text-neutral-700 dark:text-neutral-300">
            <p><strong>📍 Dirección:</strong> Av. Ejemplo 123, Guadalajara, Jalisco</p>
            <p><strong>📞 Teléfono:</strong> <a href="tel:+523331234567" className="hover:text-green-600">+52 33 3123 4567</a></p>
            <p><strong>💬 WhatsApp:</strong> <a href="https://wa.me/523315722149" target="_blank" className="hover:text-green-600">+52 33 1572 2149</a></p>
            <p><strong>✉️ Correo:</strong> <a href="mailto:contacto@alphaphysio.com" className="hover:text-green-600">contacto@alphaphysio.com</a></p>
          </div>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="bg-neutral-100 dark:bg-neutral-800 p-6 rounded-lg shadow space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Tu nombre"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
          />
          <input
            type="email"
            name="email"
            placeholder="Tu correo"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Tu teléfono"
            value={form.phone}
            onChange={handleChange}
            className="w-full p-3 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
          />
          <textarea
            name="message"
            placeholder="Escribe tu mensaje"
            value={form.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full p-3 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
          />
          <button
            type="submit"
            className="w-full bg-yellow-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Enviar mensaje
          </button>

          {enviado && (
            <p className="text-green-600 font-semibold text-center mt-2">
              ✅ ¡Tu mensaje fue enviado con éxito!
            </p>
          )}
          {error && (
            <p className="text-red-600 font-semibold text-center mt-2">
              ❌ Hubo un error al enviar el mensaje. Intenta de nuevo.
            </p>
          )}
        </form>
      </div>

      {/* Mapa opcional */}
      <div className="max-w-6xl mx-auto mt-12">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3141.3820454412353!2d-103.45026258244178!3d20.598934586349976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ad5e54ea12d5%3A0x93b53e2672a24cde!2sPlaza%20Bugambilias!5e0!3m2!1ses!2smx!4v1758558324571!5m2!1ses!2smx"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          className="rounded-lg shadow"
        ></iframe>
      </div>
    </section>
  )
}
