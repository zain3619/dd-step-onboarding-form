import "./globals.css"
import AuthSessionProvider from "@/components/providers/session-provider"
import StoreProvider from "@/components/providers/store-provider"
import ProfileCookieProvider from "@/components/providers/profile-cookie-provider"
import { LanguageProvider } from "@/contexts/LanguageContext"

export const metadata = {
  title: "Digital District",
  description: "Next.js app with Frappe authentication",
    generator: 'v0.app',
     icons: {
    icon: "/images/fav_icons.png",   // default favicon
    shortcut: "/images/fav_icons.png",
    apple: "/images/fav_icons.png", 
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthSessionProvider>
          <StoreProvider>
            <ProfileCookieProvider>
              <LanguageProvider>
                {children}
              </LanguageProvider>
            </ProfileCookieProvider>
          </StoreProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
