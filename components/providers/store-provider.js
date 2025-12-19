"use client"

import { useEffect, useRef } from "react"
import { useSession } from "next-auth/react"
import { useUserStore } from "@/lib/store"

export default function StoreProvider({ children }) {
  const { data: session, status } = useSession()
  const { setUser, clearUser, setLoading, refreshProfile } = useUserStore()
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    if (status === "loading") {
      setLoading(true)
      return
    }

    setLoading(false)

    if (status === "authenticated" && session?.user) {
    
      if (!hasFetchedRef.current) {
        hasFetchedRef.current = true
      
        refreshProfile().then((result) => {
          if (result?.success) {
       
            const updatedUser = {
              ...session.user,
              hasProfile: result.hasProfile,
              profile: result.profile,
            }
            setUser(updatedUser)
          } else {
            // Fallback to session data if refetch fails
            const storeState = useUserStore.getState()
            const finalUserData = {
              ...session.user,
              hasProfile: session.user.hasProfile || storeState.hasProfile || !!session.user.profile,
              profile: session.user.profile || storeState.profile || null,
            }
            setUser(finalUserData)
          }
        })
      } else {
        // After initial fetch, just sync session data
        const storeState = useUserStore.getState()
        const finalUserData = {
          ...session.user,
          hasProfile: session.user.hasProfile || storeState.hasProfile || !!session.user.profile,
          profile: session.user.profile || storeState.profile || null,
        }

        // Only update if profile data actually changed to prevent unnecessary re-renders
        const currentProfile = storeState.profile
        const newProfile = finalUserData.profile
        const profileChanged = !currentProfile || !newProfile || 
          JSON.stringify(currentProfile) !== JSON.stringify(newProfile)

        if (finalUserData.hasProfile && newProfile && profileChanged) {
          useUserStore.getState().setProfile(newProfile)
        }

        // Only update user if data actually changed
        const userChanged = !storeState.user || 
          storeState.user.email !== finalUserData.email ||
          storeState.hasProfile !== finalUserData.hasProfile ||
          profileChanged

        if (userChanged) {
          setUser(finalUserData)
        }
      }
    } else if (status === "unauthenticated") {
      hasFetchedRef.current = false
      clearUser()
    }
  }, [session, status, setUser, clearUser, setLoading, refreshProfile])

  return <>{children}</>
}
