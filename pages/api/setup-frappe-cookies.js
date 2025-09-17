import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  try {
    const session = await getServerSession(req, res, authOptions)

    if (!session || !session.user) {
      return res.status(401).json({ message: "Not authenticated" })
    }

    const cookieConfig = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    }

    // Set sid cookie if available
    if (session.user.frappeSid) {
      res.setHeader("Set-Cookie", [
        `sid=${session.user.frappeSid}; ${Object.entries(cookieConfig)
          .map(([key, value]) => `${key}=${value}`)
          .join("; ")}`,
        `user_id=${session.user.frappeEmail || session.user.email}; ${Object.entries(cookieConfig)
          .map(([key, value]) => `${key}=${value}`)
          .join("; ")}`,
        `user_data=${JSON.stringify(session.user.frappeSessionData || {})}; ${Object.entries(cookieConfig)
          .map(([key, value]) => `${key}=${value}`)
          .join("; ")}`,
      ])

      console.log("🍪 Set Frappe cookies for user:", session.user.email)
    }

    return res.status(200).json({
      message: "Cookies set successfully",
      hasSid: !!session.user.frappeSid,
    })
  } catch (error) {
    console.error("Error setting Frappe cookies:", error)
    return res.status(500).json({ message: "Internal server error" })
  }
}
