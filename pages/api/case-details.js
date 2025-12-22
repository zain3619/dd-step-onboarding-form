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
    const { profileName, caseId } = req.body;


    // Fetch case details from Frappe API
    const response = await fetch(
      `${FRAPPE_BACKEND_URL}/api/resource/Assistance Requests/${caseId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Cookie: `sid=${sid}`,
        },
        credentials: 'include',
      }
    );

    const data = await response.json();
    console.log("data?????????",data);
    
    // Check if session has expired
    if (data.session_expired === 1) {
      return res.status(401).json({
        success: false,
        session_expired: true,
        error: 'Session expired. Please logout and login again.',
      });
    }
    
    // Get the case data
    const caseData =data.data ;
    return res.status(200).json({
      success: true,
      case:caseData,
     
    });
  } catch (error) {
    console.error('Fetch case details error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error'
    });
  }
}