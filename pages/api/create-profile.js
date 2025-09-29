import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"
import { getToken } from "next-auth/jwt"

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const session = await getServerSession(req, res, authOptions);
    if (!session) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Clients`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Cookie": `sid=${session.user.sid}`,
        },
        body: JSON.stringify(req.body),
      });

      const data = await response.json()
      console.log("data", data);
      
      // Update the session with the new profile data
      const token = await getToken({ req })
      if (token) {
        // The token is immutable, but we can update the session data
        // which will be used on the next request
        console.log("Updating session with new profile data")
        
        // Set cookies to update the session
        const cookieConfig = {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7, // 7 days
        }
        
        // Set profile data in a cookie that can be accessed client-side
        res.setHeader("Set-Cookie", [
          `profileData=${encodeURIComponent(JSON.stringify(data.data))}; path=/; max-age=${60*60*24*7}; SameSite=Lax; ${process.env.NODE_ENV === "production" ? "Secure;" : ""}`
        ])
      }
      
      return res.status(200).json({
        success: true,
        message: "Profile created successfully",
        profile: data.data,
      })
    } catch (error) {
      console.error("Profile creation error:", error);
      return res.status(500).json({
        message: error.message || "Internal server error",
      });
    }

  } catch (error) {
    console.error("Profile creation error:", error);
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
}