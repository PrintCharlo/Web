'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supaBaseClient'
import { useRouter } from 'next/navigation'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [autenticado, setAutenticado] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const verificarSesion = async () => {
      const { data } = await supabase.auth.getSession()
      if (data.session) {
        setAutenticado(true)
      } else {
        router.push('/app/login')
      }
      setLoading(false)
    }

    verificarSesion()
  }, [router])

  if (loading) return <p className="text-center mt-20 text-neutral-500">Verificando sesión...</p>
  if (!autenticado) return null

  return <>{children}</>
}