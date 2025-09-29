import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth-config";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const session = await getServerSession(req, res, authOptions);
    const sid = session?.user?.sid;

    if (!sid) {
      return res.status(401).json({ success: false, error: 'Missing authentication cookies' });
    }

    // Access request body directly
    const { profileName, caseTitle, caseReason, caseSummary, caseStatus, selectedService, attachments } = req.body;

    if (!profileName) {
      return res.status(400).json({ success: false, error: 'Profile name is required' });
    }
  const clientData = {
      client_profile: profileName,
      case_title: caseTitle,
      reason: caseReason,
      case_summary: caseSummary,
      case_status: caseStatus,
      selected_service: selectedService,
      note: '',
      message: '',
      attachments: attachments,
    };
    // Fetch client assistance cases from Frappe API
    const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Assistance Requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Cookie: `sid=${sid};`,
      },
      body: JSON.stringify(clientData),
    });

    const data = await response.json();
    console.log('Frappe Response Data:', data);

    if (!response.ok || data.exc_type) {
      const errorMessage = data.message || data.exception || 'Failed to fetch assistance cases';
      return res.status(500).json({
        success: false,
        error: errorMessage,
      });
    }

    // Return the assistance cases data
    return res.status(200).json({
      success: true,
      cases: data,
    });
  } catch (error) {
    console.error('Fetch assistance cases error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'An error occurred while fetching assistance cases',
    });
  }
}