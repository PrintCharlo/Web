import { createClient } from '@supabase/supabase-js'

// Variables de entorno públicas
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Validación de configuración
if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase URL y Key son requeridos. Verifica tu archivo .env.local')
}

// Cliente Supabase exportado
export const supabase = createClient(supabaseUrl, supabaseKey)