import { create } from "zustand"
import { persist } from "zustand/middleware"

// User store for global user state management
export const useUserStore = create(
  persist(
    (set, get) => ({
      // User state
      user: null,
      isAuthenticated: false,
      hasProfile: false,
      profile: null,
      loading: false,
      error: null,

      // Actions
      setUser: (userData) =>
        set({
          user: userData,
          isAuthenticated: !!userData,
          hasProfile: userData?.hasProfile || false,
          profile: userData?.profile || null,
          error: null,
        }),

      setProfile: (profileData) =>
        set({
          hasProfile: true,
          profile: profileData,
        }),

      setLoading: (loading) => set({ loading }),

      setError: (error) => set({ error }),

      clearUser: () =>
        set({
          user: null,
          isAuthenticated: false,
          hasProfile: false,
          profile: null,
          error: null,
        }),

      // Async actions
      refreshProfile: async () => {
        set({ loading: true, error: null })
        try {
          const response = await fetch("/api/refresh-profile", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          })

          const data = await response.json()

          if (data.success) {
            set({
              hasProfile: data.hasProfile,
              profile: data.profile,
              loading: false,
            })
          } else {
            set({ error: data.message, loading: false })
          }
        } catch (error) {
          set({ error: "Failed to refresh profile", loading: false })
        }
      },

      createProfile: async (profileData) => {
        set({ loading: true, error: null })
        try {
          const response = await fetch("/api/create-profile", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(profileData),
          })

          const data = await response.json()

          if (data.success) {
            set({
              hasProfile: true,
              profile: data.profile,
              loading: false,
            })
            return { success: true, profile: data.profile }
          } else {
            set({ error: data.message, loading: false })
            return { success: false, error: data.message }
          }
        } catch (error) {
          const errorMessage = "Failed to create profile"
          set({ error: errorMessage, loading: false })
          return { success: false, error: errorMessage }
        }
      },
    }),
    {
      name: "user-store", // unique name for localStorage key
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        hasProfile: state.hasProfile,
        profile: state.profile,
      }),
    },
  ),
)

// App store for general application state
export const useAppStore = create((set, get) => ({
  // UI state
  sidebarOpen: false,
  theme: "light",
  notifications: [],

  // Actions
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),

  // Notifications
  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        ...state.notifications,
        {
          id: Date.now(),
          timestamp: new Date(),
          ...notification,
        },
      ],
    })),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  clearNotifications: () => set({ notifications: [] }),
}))
