import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth-config";


const FRAPPE_BACKEND_URL = process.env.NEXT_PUBLIC_FRAPPE_URL;

export default async function handler(req, res) {

  try {
    const { clientId } = await req.body;
    console.log('Received clientId:', clientId);
    if (!clientId) {
      return res.status(400).json(
        { success: false, message: 'Client ID is required' },
        { status: 400 }
      );
    }

  const session = await getServerSession(req, res, authOptions);
    const sid = session?.user?.sid;
    if (!sid) {
      return res.status(401).json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    // Fetch notifications from Frappe API
    const notificationResponse = await fetch(`${FRAPPE_BACKEND_URL}/api/resource/Assistance Requests Notification?fields=["*"]&filters=[["receiver_id","=","${clientId}"]]&order_by=creation desc`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `sid=${sid};`
      }
    });

    if (!notificationResponse.ok) {
      const errorText = await notificationResponse.text();
      console.error('Frappe API error:', errorText);
      return res.status(400).json(
        { success: false, message: 'Failed to fetch notifications from Frappe' },
        { status: notificationResponse.status }
      );
    }

    const notificationData = await notificationResponse.json();
    console.log('Fetched notifications:', notificationData);

    // Check if session has expired
    if (notificationData.session_expired === 1) {
      return res.status(401).json({
        success: false,
        session_expired: true,
        error: 'Session expired. Please logout and login again.',
      });
    }

    // Transform the data to match our notification format
    const notifications = notificationData.data ;

    return res.status(200).json({
      success: true,
      message: 'Notifications fetched successfully',
      notifications: notifications,
     
    });

  } catch (error) {
    console.error('Error fetching notifications:', error);
    return res.status(500).json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

