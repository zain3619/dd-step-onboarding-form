import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"
import { getToken } from "next-auth/jwt"

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  try {
    const session = await getServerSession(req, res, authOptions)

    if (!session) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const email = session.user.email
    const sid = session.user.sid || session.user.frappeSid

    if (!sid) {
      return res.status(401).json({
        success: false,
        message: "No Frappe session found",
      })
    }

    const profileUrl = `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Clients?fields=["*"]&filters=[["user_email","=","${encodeURIComponent(email)}"]]`

    const response = await fetch(profileUrl, {
      method: "GET",
      headers: {
        Cookie: `sid=${sid}`,
        "Content-Type": "application/json",
      },
    })

    const data = await response.json()
    console.log("📋 Profile refresh response:", JSON.stringify(data, null, 2))

    const hasProfile = response.ok && data.data && data.data.length > 0
    const profile = hasProfile ? data.data[0] : null

    // The session token will be updated client-side using the update() method from useSession()
    // We don't need to update it here as that would require more complex JWT manipulation
    
    // Return the updated profile information
    return res.status(200).json({
      success: true,
      hasProfile: hasProfile,
      profile: profile,
      message: hasProfile ? "Profile refreshed successfully" : "No profile found",
    })
  } catch (error) {
    console.error("Error refreshing profile:", error)
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    })
  }
}
