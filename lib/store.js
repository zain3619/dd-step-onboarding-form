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
      setUser: (userData) => {
        // Determine if the user has a profile
        const hasProfileValue = userData?.hasProfile || (userData?.profile ? true : false);
        
        // Ensure the user object itself has the correct hasProfile value
        const updatedUserData = userData ? {
          ...userData,
          hasProfile: hasProfileValue,
        } : null;
        
        set({
          user: updatedUserData,
          isAuthenticated: !!userData,
          hasProfile: hasProfileValue,
          profile: userData?.profile || null,
          error: null,
        });
      },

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
            const currentUser = get().user
            set({
              hasProfile: data.hasProfile,
              profile: data.profile,
              loading: false,
            })
            // Update user object with fresh profile
            if (currentUser) {
              set({
                user: {
                  ...currentUser,
                  hasProfile: data.hasProfile,
                  profile: data.profile,
                }
              })
            }
            return { success: true, profile: data.profile, hasProfile: data.hasProfile }
          } else {
            set({ error: data.message, loading: false })
            return { success: false, error: data.message }
          }
        } catch (error) {
          set({ error: "Failed to refresh profile", loading: false })
          return { success: false, error: "Failed to refresh profile" }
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
        // Only persist user and auth state, NOT profile data
        // Profile will be fetched fresh from API on each page load
        user: state.user ? {
          ...state.user,
          profile: null, // Don't persist profile - fetch fresh on load
        } : null,
        isAuthenticated: state.isAuthenticated,
        hasProfile: state.hasProfile,
        // profile: null, // Don't persist profile - always fetch fresh
      }),
      // Add storage event listener to sync across tabs
      onRehydrateStorage: (state) => {
        return (hydrated, error) => {
          if (error) {
            console.error('Error rehydrating user store:', error);
          } else if (hydrated) {
            // Clear profile on rehydration - will be fetched fresh
            if (state) {
              state.profile = null;
              if (state.user) {
                state.user.profile = null;
              }
            }
          }
        };
      },
      // Force immediate storage updates
      skipHydration: false,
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
