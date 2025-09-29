"use client"

import { useSession, signIn, signOut } from "next-auth/react"
import { useUserStore } from "@/lib/store"
import { useRouter } from "next/navigation"

export function useAuth() {
  const { data: session, status } = useSession()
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
