
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('projects')
      .select('id')
      .limit(1)

    if (error) {
      console.error('Supabase connection error:', error)

      return NextResponse.json(
        { success: false, message: 'Database query failed.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Supabase database connected successfully!',
      projectsFound: data.length,
    })
  } catch (error) {
    console.error('Unexpected Supabase error:', error)

    return NextResponse.json(
      { success: false, message: 'Unexpected server error.' },
      { status: 500 }
    )
  }
}
