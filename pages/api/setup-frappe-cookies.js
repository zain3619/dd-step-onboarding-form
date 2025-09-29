import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"
import { serialize } from "cookie"

// This is a Pages API route handler (not an App Router handler)
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }
  try {
    const { sid, hasProfile, profileData } = req.body
    
    console.log("Setting up Frappe cookies with sid:", sid)
    if (sid) {
      // Set cookies using the res.setHeader method
      const maxAge = 60 * 60 * 24 * 7 // 7 days in seconds
      
      // Set sid cookie
      res.setHeader('Set-Cookie', [
        serialize('sid', sid, {
          httpOnly: true,
          secure: process.env.NODE_ENV !== 'development',
          sameSite: 'lax',
          maxAge: maxAge,
          path: '/'
        }),
        // Set hasProfile cookie
        serialize('hasProfile', hasProfile ? 'true' : 'false', {
          httpOnly: false, // Allow client-side access
          secure: process.env.NODE_ENV !== 'development',
          sameSite: 'lax',
          maxAge: maxAge,
          path: '/'
        }),
        // Set profileData cookie if available
        profileData ? serialize('profileData', JSON.stringify(profileData), {
          httpOnly: false, // Allow client-side access
          secure: process.env.NODE_ENV !== 'development',
          sameSite: 'lax',
          maxAge: maxAge,
          path: '/'
        }) : null
      ].filter(Boolean)) // Filter out null values
      
      console.log("🍪 Set Frappe cookies for user with sid:", sid)
    }
    
    return res.status(200).json({
      success: true,
      message: "Cookies set successfully"
    })
  } catch (error) {
    console.error("Error setting Frappe cookies:", error)
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    })
  }
}
