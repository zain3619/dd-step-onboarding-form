"use client"

import { useEffect } from "react"
import { useSession } from "next-auth/react"
import { useUserStore } from "@/lib/store"

export default function StoreProvider({ children }) {
  const { data: session, status } = useSession()
  const { setUser, clearUser, setLoading } = useUserStore()

  useEffect(() => {
    if (status === "loading") {
      setLoading(true)
      return
    }

    setLoading(false)

    if (status === "authenticated" && session?.user) {
      setUser(session.user)
    } else if (status === "unauthenticated") {
      clearUser()
    }
  }, [session, status, setUser, clearUser, setLoading])

  return <>{children}</>
}
