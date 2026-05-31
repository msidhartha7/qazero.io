import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey  = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

export type SubmitResult =
  | { ok: true }
  | { ok: false; alreadyExists: boolean; message: string }

export async function submitEmail(
  email: string,
  source: 'hero' | 'mid' | 'final'
): Promise<SubmitResult> {
  const { error } = await supabase
    .from('waitlist')
    .insert({ email, source })

  if (!error) return { ok: true }

  if (error.code === '23505') {
    return { ok: false, alreadyExists: true, message: "You're already on the list." }
  }

  return { ok: false, alreadyExists: false, message: error.message }
}
