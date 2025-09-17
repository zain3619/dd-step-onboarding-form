import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" })
  }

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
