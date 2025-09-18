// Frappe API base URL - update this to match your Frappe server
const FRAPPE_BASE_URL ="https://portal.digitaldistrict.ph"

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
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  try {
    const { identifier, method, otp, first_name, last_name, password } = req.body

    // Validate input
    if (!identifier || !method || !otp || !first_name || !last_name || !password) {
      return res.status(400).json({ message: "All fields are required" })
    }

    if (otp.length !== 6) {
      return res.status(400).json({ message: "OTP must be 6 digits" })
    }

    // Prepare data for Frappe API
    const frappeData = {
      identifier,
      method,
      otp,
      first_name,
      last_name,
      password,
    }

    console.log(`🔐 [FRAPPE VERIFY] Verifying OTP for ${identifier}`)

    // Call Frappe API to verify OTP and complete registration
    const result = await callFrappeAPI("/api/method/digitaldistrict.api.verifyotp", frappeData)

    console.log(`✅ [FRAPPE VERIFY] OTP verified successfully for ${identifier}`)

    return res.status(200).json({
      message: "Registration completed successfully!",
      user: result.user || null,
    })
  } catch (error) {
    console.error("❌ [VERIFY OTP ERROR]:", error)
    return res.status(400).json({
      message: "Invalid verification code or registration failed. Please try again.",
    })
  }
}
