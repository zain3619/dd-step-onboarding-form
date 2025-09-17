import "./globals.css"
import AuthSessionProvider from "@/components/providers/session-provider"
import StoreProvider from "@/components/providers/store-provider"

export const metadata = {
  title: "Frappe Auth Next",
  description: "Next.js app with Frappe authentication",
    generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthSessionProvider>
          <StoreProvider>{children}</StoreProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
