import { getServerSession } from "next-auth/next"
import { authOptions } from "../../lib/auth-config"

export default async function handler(req, res) {
    try {
        // Get cookies
        const session = await getServerSession(req, res, authOptions)
        const sid = session.user.sid || session.user.frappeSid
        if (!sid) {
            return res.status(401).json(
                { success: false, error: 'Missing authentication cookies' },
                { status: 401 }
            );
        }

        // Parse request body
        const { caseId, status, comments, resolution } = req.body;

        if (!caseId || !status) {
            return res.status(400).json(
                { success: false, error: 'Case ID and status are required' },
                { status: 400 }
            );
        }

        // Prepare update data
        const updateData = {
            name: caseId,
            status: status
        };
        
        if (comments) {
            updateData.comments = comments;
        }
        
        if (resolution) {
            updateData.resolution = resolution;
        }

        // Update assistance case in Frappe API
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/update-customer-assistance-request`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Cookie: `sid=${sid};`,
                },
                body: JSON.stringify(updateData),
                credentials: 'include',
            }
        );

        const data = await response.json();
        console.log('Frappe Response Data:', data);

        // Check if session has expired
        if (data.session_expired === 1) {
            return res.status(401).json({
                success: false,
                session_expired: true,
                error: 'Session expired. Please logout and login again.',
            });
        }

        if (!response.ok || data.exc_type) {
            const errorMessage = data.message || data.exception || 'Failed to update assistance case';
            return res.status(500).json({
                success: false,
                error: errorMessage,
            });
        }

        // Return success response
        return res.status(200).json({
            success: true,
            message: 'Case updated successfully',
        });
    } catch (error) {
        console.error('Update assistance case error:', error);
        return res.status(500).json(
            {
                success: false,
                error: error.message || 'An error occurred while updating assistance case',
            },
            { status: 500 }
        );
    }
}