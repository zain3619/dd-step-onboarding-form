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
        const { profileName } = req.body;

        if (!profileName) {
            return res.status(400).json(
                { success: false, error: 'Profile name is required' },
                { status: 400 }
            );
        }

        // Fetch client assistance cases from Frappe API
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/customer-assistance-requests?fields=["*"]&filters=[["client_profile","=","${profileName}"]]&order_by=creation desc`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Cookie: `sid=${sid};`,
                },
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
            const errorMessage = data.message || data.exception || 'Failed to fetch assistance cases';
            return res.status(500).json({
                success: false,
                error: errorMessage,
            });
        }

        // Return the assistance cases data
        return res.status(200).json({
            success: true,
            cases: data.data || [],
        });
    } catch (error) {
        console.error('Fetch assistance cases error:', error);
        return res.status(500).json(
            {
                success: false,
                error: error.message || 'An error occurred while fetching assistance cases',
            },
            { status: 500 }
        );
    }
}