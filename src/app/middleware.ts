import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server' // We can use the server client here!

export async function middleware(request: NextRequest) {
  try {
    // This is the simplest way to refresh a session
    const supabase = await createClient()
    await supabase.auth.getUser()

    return NextResponse.next()
  } catch (e) {
    // An error occurred, probably no session
    return NextResponse.next({
      request: {
        headers: request.headers,
      },
    })
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}