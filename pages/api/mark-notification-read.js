import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth-config";


const FRAPPE_BACKEND_URL = process.env.NEXT_PUBLIC_FRAPPE_URL || 'https://portal.digitaldistrict.ph';

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  try {
    const session = await getServerSession(req, res, authOptions);
    const sid = session?.user?.sid;

    if (!sid) {
      return res.status(401).json({ success: false, error: 'Missing authentication cookies' });
    }

    // Parse request body
    const { profileName, notificationId } = req.body;


    // Fetch case details from Frappe API
    const response = await fetch(
      `${FRAPPE_BACKEND_URL}/api/resource/Assistance Requests Notification/${notificationId}`,
      {
         method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `sid=${sid};`
      },
      body: JSON.stringify({"notification_read":1})
      }
    );

   const data = await response.json();
    console.log("Frappe API Response:", {
      status: response.status,
      data: data.data,
    });

    // Check if session has expired
    if (data.session_expired === 1) {
      return res.status(401).json({
        success: false,
        session_expired: true,
        error: 'Session expired. Please logout and login again.',
      });
    }

    // Check for Frappe API errors
    if (!response.ok || data.exc_type || !data.data) {
      const errorMessage = data.message || data.exception || "Failed to update notification";
      return res.status(response.status >= 400 ? response.status : 500).json({
        success: false,
        error: errorMessage,
      });
    }

    // Return the case data
    return res.status(200).json({
      success: true,
      notification: data.data,
    });
  } catch (error) {
    console.error("Fetch case details error:", {
      message: error.message,
      stack: error.stack,
    });
    return res.status(500).json({
      success: false,
      notification: error.message || "Internal server error",
    });
  }
}
