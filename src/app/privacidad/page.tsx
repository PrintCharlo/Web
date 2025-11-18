'use client'

export default function AvisoPrivacidadPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16 text-neutral-800 dark:text-neutral-200">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Aviso de Privacidad</h1>

      <p className="mb-4">
        En Alpha Physio, con domicilio en Guadalajara, Jalisco, México, estamos comprometidos con la protección de sus datos personales. Este aviso explica cómo recopilamos, usamos y protegemos su información conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">1. Datos que recopilamos</h2>
      <ul className="list-disc list-inside mb-4">
        <li>Nombre completo</li>
        <li>Teléfono y correo electrónico</li>
        <li>Historial clínico y datos de salud</li>
        <li>Información de pago (si aplica)</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-2">2. Finalidad del tratamiento</h2>
      <p className="mb-4">
        Los datos personales serán utilizados para agendar citas, brindar atención fisioterapéutica, emitir facturación, dar seguimiento clínico y enviar recordatorios o promociones relacionadas con nuestros servicios.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">3. Protección de datos</h2>
      <p className="mb-4">
        Implementamos medidas de seguridad físicas, administrativas y digitales para proteger su información contra pérdida, mal uso o acceso no autorizado.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">4. Derechos ARCO</h2>
      <p className="mb-4">
        Usted tiene derecho a acceder, rectificar, cancelar u oponerse al uso de sus datos personales. Para ejercer estos derechos, puede contactarnos al correo: <strong>contacto@alphaphysio.mx</strong>
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">5. Cambios al aviso</h2>
      <p className="mb-4">
        Este aviso puede ser modificado en cualquier momento. Las actualizaciones estarán disponibles en nuestro sitio web.
      </p>

      <p className="text-sm text-neutral-500 mt-10">
        Última actualización: 22 de septiembre de 2025
      </p>
    </section>
  )
}