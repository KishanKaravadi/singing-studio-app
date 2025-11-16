import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          // --- ADD THIS CHECK ---
          // If we're on the server, document won't exist.
          if (typeof document === 'undefined') {
            return []
          }
          // --- END CHECK ---

          const cookies = document.cookie.split('; ')
          return cookies.map((cookie) => {
            const [name, value] = cookie.split('=')
            return { name, value }
          })
        },
        setAll(cookiesToSet) {
          // --- ADD THIS CHECK ---
          if (typeof document === 'undefined') {
            return // Just do nothing if on the server
          }
          // --- END CHECK ---

          cookiesToSet.forEach(({ name, value, options }) => {
            let cookieString = `${name}=${value}`
            if (options) {
              if (options.path) cookieString += `; path=${options.path}`
              if (options.maxAge) cookieString += `; max-age=${options.maxAge}`
              if (options.httpOnly) cookieString += '; httpOnly'
              if (options.secure) cookieString += '; secure'
              // Add other options as needed
            }
            document.cookie = cookieString
          })
        },
      },
    }
  )
}