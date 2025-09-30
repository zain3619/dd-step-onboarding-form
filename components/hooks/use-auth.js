"use client"

import { useSession, signIn, signOut } from "next-auth/react"
import { useUserStore } from "@/lib/store"
import { useRouter } from "next/navigation"

export function useAuth() {
  const { data: session, status, update } = useSession()
  const router = useRouter()
  const {
    user,
    isAuthenticated,
    hasProfile,
    profile,
    loading: storeLoading,
    error,
    setUser,
    clearUser,
    refreshProfile,
    createProfile,
  } = useUserStore()

  const loading = status === "loading" || storeLoading

  // After authentication, ensure profile status is checked and store/cookies/localStorage updated
  // This covers cases where session has no profile yet, and ensures redirection accordingly
  useEffect(() => {
    const runPostLoginProfileCheck = async () => {
      if (status === "authenticated" && session?.user) {
        try {
          const res = await fetch("/api/refresh-profile", { method: "POST", headers: { "Content-Type": "application/json" } })
          const data = await res.json()

          const hasProfileValue = !!data?.hasProfile
          const profileValue = data?.profile || null

          // Update local store
          if (hasProfileValue && profileValue) {
            useUserStore.getState().setProfile(profileValue)
          }
          useUserStore.getState().setUser({
            ...session.user,
            hasProfile: hasProfileValue,
            profile: profileValue,
          })

          // Sync cookies for middleware and cross-tab
          document.cookie = `hasProfile=${hasProfileValue ? 'true' : 'false'}; path=/; SameSite=Lax`
          if (profileValue) {
            document.cookie = `profileData=${encodeURIComponent(JSON.stringify(profileValue))}; path=/; SameSite=Lax`
          }

          // Persist in localStorage via Zustand persist automatically
          // Also update NextAuth session token so session reflects latest profile
          await update({
            user: {
              ...session.user,
              hasProfile: hasProfileValue,
              profile: profileValue,
            }
          })

          // Redirect based on profile status
          if (hasProfileValue) {
            router.replace("/dashboard")
          } else {
            router.replace("/create-profile")
          }
        } catch (e) {
          console.error("Post-login profile check failed:", e)
          // Fallback redirect using existing state
          if (session?.user?.hasProfile) {
            router.replace("/dashboard")
          } else {
            router.replace("/create-profile")
          }
        }
      }
    }

    runPostLoginProfileCheck()
  }, [status, session, update])

  const login = async (provider, credentials) => {
    try {
      const result = await signIn(provider, {
        ...credentials,
        redirect: false,
      })

      if (result?.error) {
        throw new Error(result.error)
      }

      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = async () => {
    try {
      // Clear custom cookies before signing out
      document.cookie = "profileData=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax"
      document.cookie = "hasProfile=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax"
      
      clearUser()
      await signOut({ callbackUrl: "/" })
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const redirectBasedOnProfile = () => {
    if (isAuthenticated) {
      if (hasProfile === false) {
        router.push("/create-profile")
      } else if (hasProfile === true) {
        router.push("/dashboard")
      }
    } else {
      router.push("/signin")
    }
  }

  return {
    // State
    user: session?.user || user,
    isAuthenticated: !!session || isAuthenticated,
    hasProfile: session?.user?.hasProfile ?? hasProfile,
    profile: session?.user?.profile || profile,
    loading,
    error,

    // Actions
    login,
    logout,
    refreshProfile,
    createProfile,
    redirectBasedOnProfile,
  }
}
