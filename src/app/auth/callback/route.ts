
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')

  if (code) {
    const supabase = await createClient()

    const { error: authError } =
      await supabase.auth.exchangeCodeForSession(code)

    if (!authError) {
      const { data: { user }, error: userError } =
        await supabase.auth.getUser()

      if (user && !userError) {
        // Check whether this account is an administrator
        const { data: isAdmin, error: adminError } =
          await supabase.rpc('is_admin')

        // Only record non-admin Google visitors
        if (!adminError && !isAdmin) {
          const { error: insertError } = await supabase
            .from('visitor_activity')
            .insert({
              user_id: user.id,
            })

          if (insertError) {
            console.error(
              'Visitor tracking failed:',
              insertError.message
            )
          }
        }
      }

      return NextResponse.redirect(`${origin}/`)
    }
  }

  return NextResponse.redirect(
    `${origin}/?auth_error=callback`
  )
}
