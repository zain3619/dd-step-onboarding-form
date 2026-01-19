export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { email, otp } = req.body;

    // Validate required fields
    if (!email || !otp) {
      return res.status(400).json({ message: 'Email and OTP are required' });
    }

    // Validate OTP format
    if (!/^\d{6}$/.test(otp)) {
      return res.status(400).json({ message: 'OTP must be 6 digits' });
    }

    // Prepare data for Frappe API
    const frappeData = {
      email: email,
      method: 'email',
      otp: otp,
     // Indicate this is for password reset verification
    };

    // Make request to Frappe API to verify OTP
    const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/digitaldistrict.api.verify_reset_otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(frappeData),
    });

    const data = await response.json();

    // Handle Frappe API errors
    if (!response.ok || data.message?.status === 'error') {
      return res.status(400).json({ 
        message: data.message?.message || 'Invalid or expired OTP. Please try again.' 
      });
    }

    // Return success with token (use OTP as token for password reset)
    return res.status(200).json({
      message: {
        status: 'success',
        message: 'OTP verified successfully',
        token: otp, // Use OTP as token for password reset
      },
    });
  } catch (error) {
    console.error('Verify reset OTP error:', error);
    return res.status(error.status || 500).json({ message: error.message || 'Internal server error' });
  }
}

