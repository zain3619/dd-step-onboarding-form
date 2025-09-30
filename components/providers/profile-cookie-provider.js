"use client"

import { useEffect } from "react"
import { useSession } from "next-auth/react"
import { useUserStore } from "@/lib/store"

export default function ProfileCookieProvider({ children }) {
  const { data: session } = useSession()
  const { setProfile } = useUserStore()
  
  useEffect(() => {
    // Only run this effect if we have a session but no profile
    if (session?.user && !session.user.profile) {
      try {
        // Check for profile data in cookies
        const profileCookie = document.cookie
          .split('; ')
          .find(row => row.startsWith('profileData='))
          
        if (profileCookie) {
          const profileData = JSON.parse(decodeURIComponent(profileCookie.split('=')[1]))
          
          // Merge with existing store state
          const storeState = useUserStore.getState()
          const updatedUser = {
            ...session.user,
            hasProfile: true,
            profile: profileData || storeState.profile || null,
          }
          
          // Update the store
          setProfile(updatedUser.profile)
          useUserStore.getState().setUser(updatedUser)
          
          console.log("Retrieved and set profile from cookie:", updatedUser.profile)
        }
      } catch (error) {
        console.error("Error parsing profile cookie:", error)
      }
    }
  }, [session, setProfile])

  return <>{children}</>
}