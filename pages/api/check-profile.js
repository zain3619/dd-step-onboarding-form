import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  try {
    const session = await getServerSession(req, res, authOptions)

    if (!session || !session.user) {
      return res.status(401).json({
        success: false,
        hasProfile: false,
        profile: null,
        message: "No session found",
      })
    }

    const email = session.user.email
    const sid = session.user.sid || session.user.frappeSid

    if (!sid) {
      return res.status(401).json({
        success: false,
        hasProfile: false,
        profile: null,
        message: "No Frappe session found",
      })
    }

    // Fetch user profile from Frappe
    const profileUrl = `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Clients?fields=["*"]&filters=[["user_email","=","${encodeURIComponent(email)}"]]`

    const response = await fetch(profileUrl, {
      method: "GET",
      headers: {
        Cookie: `sid=${sid}`,
        "Content-Type": "application/json",
      },
    })

    const data = await response.json()
    console.log("📋 Profile check response:", JSON.stringify(data, null, 2))

    const hasProfile = Array.isArray(data.data) && data.data.length > 0
    const profile = hasProfile ? data.data[0] : null

    return res.status(200).json({
      success: true,
      hasProfile,
      profile,
    })
  } catch (error) {
    console.error("Error checking profile:", error)
    return res.status(500).json({
      success: false,
      hasProfile: false,
      profile: null,
      message: "Internal server error",
    })
  }
}
