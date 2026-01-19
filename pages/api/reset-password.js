export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { email, otp, new_password } = req.body;

    // Validate required fields
    if (!email || !otp || !new_password) {
      return res.status(400).json({ message: 'Email, OTP, and new password are required' });
    }

    // Validate password length
    if (new_password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Prepare data for Frappe API
    const frappeData = {
      email: email,
      method: 'email',
      otp: otp,
      new_password: new_password,
    };

    // Make request to Frappe API to reset password
    // Adjust the endpoint based on your Frappe API structure
    const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/digitaldistrict.api.reset_password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(frappeData),
    });

    const data = await response.json();
    console.log('Frappe API response:>>', data,frappeData);
    // Handle Frappe API errors
    if (!response.ok || data.message?.status === 'error') {
      return res.status(400).json({ 
        message: data.message?.message || 'Failed to reset password. Please try again.' 
      });
    }

    // Return success response
    return res.status(200).json({
      message: {
        status: 'success',
        message: 'Password reset successfully',
      },
    });
  } catch (error) {
    console.error('Reset password error:', error);
    return res.status(error.status || 500).json({ message: error.message || 'Internal server error' });
  }
}

