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
      // First check if the user has a profile in the session
      if (session.user.hasProfile && session.user.profile) {
        // Update profile first to ensure it's set correctly
        useUserStore.getState().setProfile(session.user.profile)
      }
      
      // Then update the complete user data
      setUser(session.user)
      
      // Log the current state to verify it's correctly set
      const currentState = useUserStore.getState()
      console.log('Store state after session update:', {
        hasProfile: currentState.hasProfile,
        profile: currentState.profile,
        user: currentState.user,
        fullState: currentState
      })
    } else if (status === "unauthenticated") {
      clearUser()
    }
  }, [session, status, setUser, clearUser, setLoading])

  return <>{children}</>
}
