import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

// Route definitions (consolidated to avoid duplication)
const PUBLIC_ROUTES = ["/", "/signin", "/signup"]
const PROTECTED_ROUTES = ["/dashboard", "/create-profile"]

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const { pathname } = req.nextUrl
  
    const isPublicRoute = PUBLIC_ROUTES.includes(pathname)
    const isProtectedRoute = PROTECTED_ROUTES.some((route) => pathname.startsWith(route))

    // If user is not authenticated and trying to access protected routes
    if (!token && isProtectedRoute) {
      const signInUrl = new URL("/signin", req.url)
      signInUrl.searchParams.set("callbackUrl", pathname)
      return NextResponse.redirect(signInUrl)
    }

    // If user is authenticated
    if (token) {
      // Determine if user has a profile - use token as source of truth
      const userHasProfile = token.hasProfile === true
      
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
        if (PUBLIC_ROUTES.includes(pathname)) {
          return true
        }

        // Require token for protected routes
        if (PROTECTED_ROUTES.some((route) => pathname.startsWith(route))) {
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
