import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  const session = await getServerSession(req, res, authOptions)

  if (!session) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  const { firstName, lastName, company, phone, address, city, country } = req.body

  if (!firstName || !lastName) {
    return res.status(400).json({ message: "First name and last name are required" })
  }

  try {
    // Get session cookies for Frappe API calls
    const sid = session.user.sid

    if (!sid) {
      return res.status(401).json({ message: "No valid session found" })
    }

    // Create client profile in Frappe
    const clientData = {
      doctype: "Clients",
      user_email: session.user.email,
      first_name: firstName,
      last_name: lastName,
      company: company || "",
      phone: phone || "",
      address: address || "",
      city: city || "",
      country: country || "",
      full_name: `${firstName} ${lastName}`,
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Clients`, {
      method: "POST",
      headers: {
        Cookie: `sid=${sid}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(clientData),
    })

    const data = await response.json()

    if (response.ok) {
      return res.status(200).json({
        success: true,
        message: "Profile created successfully",
        profile: data.data,
      })
    } else {
      return res.status(400).json({
        success: false,
        message: data.message || "Failed to create profile",
      })
    }
  } catch (error) {
    console.error("Error creating profile:", error)
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    })
  }
}
