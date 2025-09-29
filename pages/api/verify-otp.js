
export default async function handler(req, res) {

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  try {
    const { identifier, method, otp, first_name, last_name, password } = req.body;
    // Validate required fields
    if (!identifier || !method || !otp || !first_name || !last_name || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Validate method
    if (!['email', 'phone'].includes(method)) {
      return res.status(400).json({ message: 'Invalid verification method' });
    }


    // Prepare data for Frappe API
    const frappeData = {
      identifier,
      method,
      otp,
      first_name,
      last_name,
      password,
    };

    // Make request to Frappe API
    const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/digitaldistrict.api.verifyotp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',

      },
      body: JSON.stringify(frappeData),
    });

    const data = await response.json();
    console.log('Frappe API response:', data);

    // Handle Frappe API errors
    if (!response.ok || data.message?.status === 'error') {
      return res.status(400).json({ message: data.message?.message || 'Failed to verify OTP' });
    }

    return res.status(200).json(data);
  } catch (error) {
    console.error('OTP verification error:', error);
    return res.status(error.status || 500).json({ message: error.message || 'Internal server error' });
  }
}
