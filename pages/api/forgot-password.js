export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { email } = req.body;

    // Validate email
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // Prepare data for Frappe API - password reset OTP
    const frappeData = {
      email: email,
      method: 'email',
      purpose: 'password_reset', // Indicate this is for password reset
    };

    // Make request to Frappe API
    const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/digitaldistrict.api.send_reset_password_otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(frappeData),
    });

    const data = await response.json();

    // Handle Frappe API errors
    if (!response.ok) {
      return res.status(400).json({ 
        message: data.message?.message || data.message || 'Failed to send OTP. Please check if the email exists.' 
      });
    }

    // Return successful response
    return res.status(200).json(data);
  } catch (error) {
    console.error('Forgot password error:', error);
    return res.status(error.status || 500).json({ message: error.message || 'Internal server error' });
  }
}



