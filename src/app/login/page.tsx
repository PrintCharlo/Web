'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supaBaseClient'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError('Credenciales incorrectas')
    } else {
      router.push('dashboard')
    }
  }

  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto mt-20 space-y-4 bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-yellow-600 mb-4">Login</h2>

      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="input"
        required
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="input"
        required
      />

      {error && <p className="error">{error}</p>}

      <button type="submit" className="btn-green">Entrar</button>
    </form>
  )
}