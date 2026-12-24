import { createClient } from '@/lib/supabase/server'

export type AdminUser = { id: string; email: string }

// Returns the signed-in user only when they are on the admin_users allowlist.
// RLS enforces the same policy at the database level; this is for routing and UI.
export async function getAdminUser(): Promise<AdminUser | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user?.email) return null

  const { data: isAdmin } = await supabase.rpc('is_admin')
  if (!isAdmin) return null

  return { id: user.id, email: user.email }
}
