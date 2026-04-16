import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const error_desc = searchParams.get('error_description')
  const next = searchParams.get('next') ?? '/'

  console.log("=== OAUTH CALLBACK HIT ===", request.url);
  if (error_desc) {
    console.error("OAuth Provider Error:", error_desc);
  }

  if (code) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (error) {
      console.error("Exchange Code Error:", error.message, error.name);
    } else {
      console.log("Exchange Code Success! User ID:", data?.user?.id);
    }

    if (!error) {
      const forwardedHost = request.headers.get('x-forwarded-host') // original origin before load balancer
      const isLocalEnv = process.env.NODE_ENV === 'development'
      
      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${next}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`)
      } else {
        return NextResponse.redirect(`${origin}${next}`)
      }
    }
  } else if (!code && !error_desc) {
    console.warn("Callback called without code or error_description");
  }

  // return the user to an error page with instructions
  console.log("Redirecting to login with error...");
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`)
}
