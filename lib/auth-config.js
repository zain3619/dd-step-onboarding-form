import GoogleProvider from "next-auth/providers/google"
import FacebookProvider from "next-auth/providers/facebook"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
      scope: "email,public_profile", // no user_mobile_phone
      profile(profile) {
        return {
          id: profile.id,
          name: profile.name,
          email: profile.email,          // will be present only if user granted email permission
          image: profile.picture?.data?.url
        };
      },
    }),

    CredentialsProvider({
      name: "Frappe Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          // POST to Frappe login endpoint
          const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
              usr: credentials.email,
              pwd: credentials.password,
            }),
          })

          const data = await response.json()

          if (response.ok && data.message) {
            // Extract cookies from response headers
            const setCookieHeader = response.headers.get("set-cookie")
            let sid = null
            let userId = null

            if (setCookieHeader) {
              const cookies = setCookieHeader.split(",")
              cookies.forEach((cookie) => {
                if (cookie.includes("sid=")) {
                  sid = cookie.split("sid=")[1].split(";")[0]
                }
                if (cookie.includes("user_id=")) {
                  userId = cookie.split("user_id=")[1].split(";")[0]
                }
              })
            }

            return {
              id: userId || credentials.email,
              email: credentials.email,
              name: data.message.full_name || credentials.email,
              sid: sid,
              userId: userId,
              userData: data.message,
            }
          }
          return null
        } catch (error) {
          console.error("Frappe login error:", error)
          return null
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      console.log("signIn", user, account, profile );
      if (account?.provider === "google") {
        try {
          const frappeRequestBody = {
            email: user.email,
            fullname: user.name,
            google_id: user.id,
            image_url: user.image,
          }

          const response = await fetch(
            `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/digitaldistrict.customer-login.login_or_create_user`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(frappeRequestBody),
            },
          )

          const result = await response.json()

          if (result.message?.status !== "success") {
            console.error("❌ Frappe social login failed:", result.message || result)
            return false
          }

          const setCookieHeader = response.headers.get("set-cookie")
          let sidValue = null

          if (setCookieHeader) {
            const sidMatch = setCookieHeader.match(/sid=([^;]+)/)
            if (sidMatch) {
              sidValue = sidMatch[1]
            }
          }

          user.frappeUserId = result.message.user_id
          user.frappeFullName = result.message.full_name
          user.frappeEmail = result.message.email
          user.frappeSid = sidValue || result.message.sid
          user.frappeSessionData = result.message
          user.needsCookieSetup = true // Flag to indicate cookies need to be set

          try {
            const profileCheckUrl = `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Clients?fields=["*"]&filters=[["user_email","=","${encodeURIComponent(user.email)}"]]`
            const profileResponse = await fetch(profileCheckUrl, {
              method: "GET",
              headers: {
                Cookie: `sid=${sidValue || result.message.sid}`,
                "Content-Type": "application/json",
              },
            })

            const profileData = await profileResponse.json()

            // If profileData.data is empty array, user has no profile
            user.hasProfile = profileData.data && profileData.data.length > 0
            user.profile = user.hasProfile ? profileData.data[0] : null
          } catch (profileError) {
            console.error("❌ Error checking profile:", profileError)
            user.hasProfile = false
            user.profile = null
          }

          return true
        } catch (error) {
          console.error("❌ Error during Frappe social login:", error)
          return false
        }
      }
      if (account?.provider === "facebook") {
       
        try {
          const frappeRequestBody = {
            email: user.email,
            fullname: user.name,
            google_id: user.id,
            image_url: user.image,
          }

          const response = await fetch(
            `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/digitaldistrict.customer-login.login_or_create_user`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(frappeRequestBody),
            },
          )

          const result = await response.json()

          if (result.message?.status !== "success") {
            console.error("❌ Frappe social login failed:", result.message || result)
            return false
          }

          const setCookieHeader = response.headers.get("set-cookie")
          let sidValue = null

          if (setCookieHeader) {
            const sidMatch = setCookieHeader.match(/sid=([^;]+)/)
            if (sidMatch) {
              sidValue = sidMatch[1]
            }
          }

          user.frappeUserId = result.message.user_id
          user.frappeFullName = result.message.full_name
          user.frappeEmail = result.message.email
          user.frappeSid = sidValue || result.message.sid
          user.frappeSessionData = result.message
          user.needsCookieSetup = true // Flag to indicate cookies need to be set

          try {
            const profileCheckUrl = `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Clients?fields=["*"]&filters=[["user_email","=","${encodeURIComponent(user.email)}"]]`
            const profileResponse = await fetch(profileCheckUrl, {
              method: "GET",
              headers: {
                Cookie: `sid=${sidValue || result.message.sid}`,
                "Content-Type": "application/json",
              },
            })

            const profileData = await profileResponse.json()

            // If profileData.data is empty array, user has no profile
            user.hasProfile = profileData.data && profileData.data.length > 0
            user.profile = user.hasProfile ? profileData.data[0] : null
          } catch (profileError) {
            console.error("❌ Error checking profile:", profileError)
            user.hasProfile = false
            user.profile = null
          }

          return true
        } catch (error) {
          console.error("❌ Error during Frappe social login:", error)
          return false
        }
      }
      if (account?.provider === "credentials" && user.sid) {
        try {
          const profileCheckUrl = `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Clients?fields=["*"]&filters=[["user_email","=","${encodeURIComponent(user.email)}"]]`
          const profileResponse = await fetch(profileCheckUrl, {
            method: "GET",
            headers: {
              Cookie: `sid=${user.sid}`,
              "Content-Type": "application/json",
            },
          })

          const profileData = await profileResponse.json()

          user.hasProfile = profileData.data && profileData.data.length > 0
          user.profile = user.hasProfile ? profileData.data[0] : null
        } catch (profileError) {
          console.error("❌ Error checking profile:", profileError)
          user.hasProfile = false
          user.profile = null
        }
      }

      return true
    },
    async jwt({ token, user, account, trigger, session }) {
      // Handle the update trigger when session is updated from client side
      if (trigger === "update" && session) {
        // Update the token with the new session data
        return { ...token, ...session.user }
      }
      
      // Initial sign in
      if (user) {
        token.hasProfile = user.hasProfile
        token.profile = user.profile
        token.sid = user.sid || user.frappeSid
        token.userId = user.userId || user.frappeUserId
        token.userData = user.userData || user.frappeSessionData
        token.frappeUserId = user.frappeUserId
        token.frappeFullName = user.frappeFullName
        token.frappeEmail = user.frappeEmail
        token.frappeSid = user.frappeSid
        token.needsCookieSetup = user.needsCookieSetup
      }
      return token
    },
    async session({ session, token }) {
      session.user.hasProfile = token.hasProfile
      session.user.profile = token.profile
      session.user.sid = token.sid
      session.user.userId = token.userId
      session.user.userData = token.userData
      session.user.frappeUserId = token.frappeUserId
      session.user.frappeFullName = token.frappeFullName
      session.user.frappeEmail = token.frappeEmail
      session.user.frappeSid = token.frappeSid
      session.user.needsCookieSetup = token.needsCookieSetup
      return session
    },
  },
  pages: {
    signIn: "/signin",
    signUp: "/signup",
  },
  session: {
    strategy: "jwt",
  },
}
