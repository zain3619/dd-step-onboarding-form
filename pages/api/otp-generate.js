export default async function handler(req, res) {
  // Restrict to POST method
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    // Parse request body manually
    let body;
    try {
      body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    } catch (error) {
      return res.status(400).json({ message: 'Invalid JSON in request body' });
    }

    const { method, email, phone } = body;

    // Validate input: method must be 'email' or 'phone'
    if (!method || !['email', 'phone'].includes(method)) {
      return res.status(400).json({ message: 'Invalid verification method' });
    }

    // Validate email presence and format for email method
    if (method === 'email') {
      if (!email) {
        return res.status(400).json({ message: 'Email is required for email verification' });
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email format' });
      }
    }

    // Validate phone presence and format for phone method (Philippine format)
    if (method === 'phone') {
      if (!phone) {
        return res.status(400).json({ message: 'Phone number is required for SMS verification' });
      }
      const digitsOnly = phone.replace(/[\s()-]/g, '');
      if (digitsOnly.length !== 11) {
        return res.status(400).json({ message: 'Phone number must be 11 digits (e.g., 09XXXXXXXXX)' });
      }
      if (!digitsOnly.startsWith('09')) {
        return res.status(400).json({ message: 'Philippine phone numbers must start with 09' });
      }
    }

    // Prepare data for Frappe API
    const identifier = method === 'email' ? email : phone;
    const frappeData = { identifier, method };

    // Make request to Frappe API
    const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/digitaldistrict.api.generateotp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Add authorization if required, e.g., 'Authorization': `Bearer ${process.env.FRAPPE_API_KEY}`,
      },
      body: JSON.stringify(frappeData),
    });

    const data = await response.json();

    // Handle Frappe API errors
    if (!response.ok) {
      throw new Error(data.message || 'Failed to generate OTP');
    }

    // Return successful response
    return res.status(200).json(data);
  } catch (error) {
    console.error('OTP generation error:', error);
    return res.status(error.status || 500).json({ message: error.message || 'Internal server error' });
  }
}