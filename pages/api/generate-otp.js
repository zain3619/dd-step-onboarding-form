// Frappe API base URL - update this to match your Frappe server
const FRAPPE_BASE_URL = process.env.FRAPPE_URL || "https://portal.digitaldistrict.ph"

// Function to call Frappe API
async function callFrappeAPI(endpoint, data) {
  try {
    const response = await fetch(`${FRAPPE_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`Frappe API error: ${response.status} ${response.statusText}`)
    }

    const responseData = await response.json()
    console.log("Frappe API response:", responseData)

    return responseData
  } catch (error) {
    console.error("Frappe API call failed:", error)
    throw error
  }
}

export default async function handler(req, res) {


  try {
    const { method, email, phone } = req.body
    // Validate email format
    if (method === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" })
      }
    }
    // Validate phone format (Philippine format)
    if (method === "phone") {
      const digitsOnly = phone.replace(/[\s()-]/g, "")
      if (digitsOnly.length !== 11) {
        return res.status(400).json({ message: "Phone number must be 11 digits (09XXXXXXXXX)" })
      } else if (!digitsOnly.startsWith("09")) {
        return res.status(400).json({ message: "Philippine phone numbers must start with 09" })
      }
    }

    const identifier = method === "email" ? email : phone
    const frappeData = {
      identifier,
      method,
    }
    const result = await callFrappeAPI("/api/method/digitaldistrict.api.generateotp", frappeData)
    return res.status(200).json({
      message: `Verification code sent to your ${method === "email" ? "email" : "phone number"}`,
      method,
      contact: identifier,
      result:result,
      expiresIn: 300,
    })
  } catch (error) {
    console.error("❌ [GENERATE OTP ERROR]:", error)
    return res.status(500).json({ message: "Failed to generate OTP. Please try again." })
  }
}
