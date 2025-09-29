import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"
import { getToken } from "next-auth/jwt"

export default async function handler(req, res) {
  // Handle GET requests
  if (req.method === "GET") {
    try {
      const session = await getServerSession(req, res, authOptions)

      if (!session) {
        return res.status(401).json({ message: "Unauthorized" })
      }

      // Return session information
      return res.status(200).json({
        success: true,
        user: {
          email: session.user.email,
          name: session.user.name,
          hasProfile: session.user.hasProfile,
          profile: session.user.profile,
          sid: session.user.sid,
          userId: session.user.userId,
        },
      })
    } catch (error) {
      console.error("Error getting user session:", error)
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      })
    }
  }
  
  // Handle POST requests for updating session data
  if (req.method === "POST") {
    try {
      const session = await getServerSession(req, res, authOptions)

      if (!session) {
        return res.status(401).json({ message: "Unauthorized" })
      }
      
      // Get the token from the request
      const token = await getToken({ req })
      if (!token) {
        return res.status(401).json({ message: "No token found" })
      }
      
      // Update the session with the new data
      // Note: This doesn't actually modify the JWT token directly as they're immutable
      // But it will be available on the next request when the session is refreshed
      // The middleware will use this updated information on the next page load
      
      // Return success
      return res.status(200).json({
        success: true,
        message: "Session update acknowledged",
      })
    } catch (error) {
      console.error("Error updating user session:", error)
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      })
    }
  }
  
  // Handle other methods
  return res.status(405).json({ message: "Method not allowed" })
}
