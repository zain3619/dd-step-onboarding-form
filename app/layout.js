import "./globals.css"
import AuthSessionProvider from "@/components/providers/session-provider"
import StoreProvider from "@/components/providers/store-provider"
import { LanguageProvider } from "@/contexts/LanguageContext"

export const metadata = {
  title: "Digital District",
  description: "client portal for Digital District",
    generator: 'digitaldistrict.ph',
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
            <LanguageProvider>
              {children}
            </LanguageProvider>
          </StoreProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
