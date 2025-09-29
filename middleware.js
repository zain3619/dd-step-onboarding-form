import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

// Note: localStorage is not available in middleware as it runs on the server
// We'll need to use cookies or other server-side storage mechanisms instead

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const { pathname } = req.nextUrl
    
    // Check for hasProfile cookie as a fallback
    const hasProfileCookie = req.cookies.get('hasProfile')?.value 
  
    // Public routes that don't require authentication
    const publicRoutes = ["/", "/signin", "/signup", "/api/otp-generate"]
    const isPublicRoute = publicRoutes.includes(pathname)

    // Protected routes that require authentication
    const protectedRoutes = ["/dashboard", "/create-profile"]
    const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))

    // If user is not authenticated and trying to access protected routes
    if (!token && isProtectedRoute) {
      const signInUrl = new URL("/signin", req.url)
      signInUrl.searchParams.set("callbackUrl", pathname)
      return NextResponse.redirect(signInUrl)
    }

    // If user is authenticated
    if (token) {
      // Determine if user has a profile - check token first, then cookie as fallback
      // Also check if profile exists in the token as an additional verification
      const userHasProfile = token.hasProfile === true || hasProfileCookie === 'true' || !!token.profile
      
      // If user has no profile and is not on create-profile page, redirect to create-profile
      if (!userHasProfile && pathname !== "/create-profile") {
        return NextResponse.redirect(new URL("/create-profile", req.url))
      }

      // If user has profile and is trying to access public routes, redirect to dashboard
      if (userHasProfile && isPublicRoute) {
        return NextResponse.redirect(new URL("/dashboard", req.url))
      }

      // If user has profile and is on create-profile page, redirect to dashboard
      if (userHasProfile && pathname === "/create-profile") {
        return NextResponse.redirect(new URL("/dashboard", req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl

        // Allow access to public routes without token
        const publicRoutes = ["/", "/signin", "/signup"]
        if (publicRoutes.includes(pathname)) {
          return true
        }

        // Require token for protected routes
        const protectedRoutes = ["/dashboard", "/create-profile"]
        if (protectedRoutes.some((route) => pathname.startsWith(route))) {
          return !!token
        }

        // Allow access to other routes
        return true
      },
    },
  },
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
}
