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
      // Merge session data with existing store state to avoid losing profile info
      const storeState = useUserStore.getState()
      const finalUserData = {
        ...session.user,
        hasProfile: session.user.hasProfile || storeState.hasProfile || !!session.user.profile,
        profile: session.user.profile || storeState.profile || null,
      }

      if (finalUserData.hasProfile && finalUserData.profile) {
        // Update profile first to ensure it's set correctly
        useUserStore.getState().setProfile(finalUserData.profile)
      }

      // Then update the complete user data
      setUser(finalUserData)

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
