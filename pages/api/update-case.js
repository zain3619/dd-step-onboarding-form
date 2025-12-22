import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }
  try {
    const { caseId, case_title, case_summary, reason } = await req.body;
    
    if (!caseId) {
      return res.status(400).json(
        { success: false, message: 'Case ID and profile name are required' },
        { status: 400 }
      );
    }

  
  const session = await getServerSession(req, res, authOptions)
 const sid = session.user.sid || session.user.frappeSid
    if (!sid) {
      return res.status(401).json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

 
    const updateData = {};
    if (case_title !== undefined) updateData.case_title = case_title;
    if (case_summary !== undefined) updateData.case_summary = case_summary;
    if (reason !== undefined) updateData.reason = reason;

    // Update the case in Frappe
    const updateResponse = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Assistance Requests/${caseId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `sid=${sid};`
      },
      body: JSON.stringify(updateData)
    });

    const updatedCase = await updateResponse.json();
    console.log('Frappe Response Data:', updatedCase);
    
    // Check if session has expired
    if (updatedCase.session_expired === 1) {
      return res.status(401).json({
        success: false,
        session_expired: true,
        error: 'Session expired. Please logout and login again.',
      });
    }

    if (!updateResponse.ok) {
      const errorText = JSON.stringify(updatedCase);
      console.error('Frappe API error:', errorText);
      return res.status(400).json(
        { success: false, message: 'Failed to update case in Frappe' },
        { status: updateResponse.status }
      );
    }

    console.log('Case updated successfully:', updatedCase);

    return res.status(200).json({
      success: true,
      message: 'Case updated successfully',
      caseData: updatedCase.data
    });

  } catch (error) {
    console.error('Error updating case:', error);
    return res.status(500).json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}