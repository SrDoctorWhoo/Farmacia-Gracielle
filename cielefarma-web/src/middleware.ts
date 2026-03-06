import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
    const { nextUrl } = req
    const isLoggedIn = !!req.auth
    const userRole = req.auth?.user?.role

    const isApiAuthRoute = nextUrl.pathname.startsWith('/api/auth')
    const isAuthRoute = nextUrl.pathname === '/login' || nextUrl.pathname === '/cadastro' || nextUrl.pathname === '/admin/login'
    const isAdminRoute = nextUrl.pathname.startsWith('/admin')
    const isClientAreaRoute = nextUrl.pathname.startsWith('/minha-conta')

    // Allow next-auth api routes
    if (isApiAuthRoute) {
        return NextResponse.next()
    }

    // Redirect to dashboard/home if trying to access auth routes while logged in
    if (isAuthRoute) {
        if (isLoggedIn) {
            if (userRole === 'ADMIN') {
                return NextResponse.redirect(new URL('/admin/dashboard', nextUrl))
            }
            return NextResponse.redirect(new URL('/minha-conta', nextUrl))
        }
        return NextResponse.next()
    }

    // Protect Admin Routes
    if (isAdminRoute && !isAuthRoute) {
        if (!isLoggedIn) {
            return NextResponse.redirect(new URL('/admin/login', nextUrl))
        }
        if (userRole !== 'ADMIN') {
            return NextResponse.redirect(new URL('/', nextUrl)) // unauthorized
        }
        return NextResponse.next()
    }

    // Protect Client Routes
    if (isClientAreaRoute) {
        if (!isLoggedIn) {
            return NextResponse.redirect(new URL('/login', nextUrl))
        }
        return NextResponse.next()
    }

    return NextResponse.next()
})

// Optionally, don't invoke Middleware on some paths
export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
