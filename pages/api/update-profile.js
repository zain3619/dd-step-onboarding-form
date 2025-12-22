import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth-config";

const FRAPPE_BACKEND_URL = process.env.NEXT_PUBLIC_FRAPPE_URL || "https://portal.digitaldistrict.ph";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  try {
    const session = await getServerSession(req, res, authOptions)

    if (!session || !session.user) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      })
    }

    const userEmail = session.user.email
    const sid = session.user.sid || session.user.frappeSid

    if (!sid) {
      return res.status(401).json({
        success: false,
        message: "No Frappe session found",
      })
    }

    // Parse the request body to get profile data
    const profileData = req.body;
    console.log("profileData", profileData);
    // Prepare client data for Frappe
    const clientData = {
      first_name: profileData.first_name || '',
      middle_name: profileData.middle_name || '',
      last_name: profileData.last_name || '',
      suffix: profileData.suffix || '',
      user_email: decodeURIComponent(userEmail),
      date_of_birth: profileData.date_of_birth || '',
      age: profileData.age || '',
      gender: profileData.gender || '',
      marital_status: profileData.marital_status || '',
      religion: profileData.religion || '',
      occupation: profileData.occupation || '',
      phone_number: profileData.phone_number || '',
      municipality: profileData.municipality || '',
      barangay: profileData.barangay || '',
      precinct_number: profileData.precinct_number || '',
      address: profileData.address || '',
      designation: profileData.designation || '',
      leader: "No",
    };
    
    // Add profile picture URL if provided
    if (profileData.picture) {
      clientData.picture = profileData.picture;
    }



    console.log('Client Data to be sent to Frappe:', clientData);

    // First, get the existing client profile to get the profile name/ID
    const getProfileResponse = await fetch(`${FRAPPE_BACKEND_URL}/api/resource/Clients?fields=["*"]&filters=[["user_email","=","${encodeURIComponent(userEmail)}"]]`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cookie': `sid=${sid};`,
      },
      credentials: 'include',
    });

    const profileResult = await getProfileResponse.json();
    console.log('Existing profile lookup:', profileResult);

    // Check if session has expired
    if (profileResult.session_expired === 1) {
      return res.status(401).json({
        success: false,
        session_expired: true,
        error: 'Session expired. Please logout and login again.',
      });
    }

    if (!getProfileResponse.ok || !profileResult.data || profileResult.data.length === 0) {
      console.error('Profile not found for user:', userEmail);
      return res.status(404).json({
        success: false,
        error: "Profile not found",
        details: "No existing profile found for this user",
      });
    }

    const existingProfile = profileResult.data[0];
    const profileName = existingProfile.name;



    // Make PUT request to Frappe API to update the profile
    const frappeResponse = await fetch(`${FRAPPE_BACKEND_URL}/api/resource/Clients/${profileName}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cookie': `sid=${sid};`,
      },
      credentials: 'include',
      body: JSON.stringify(clientData),
    });

    const frappeData = await frappeResponse.json();
    console.log('Frappe response:', frappeData);

    // Check if session has expired
    if (frappeData.session_expired === 1) {
      return res.status(401).json({
        success: false,
        session_expired: true,
        error: 'Session expired. Please logout and login again.',
      });
    }

    if (!frappeResponse.ok) {
      console.error('Frappe API error:', frappeData);
      return res.status(frappeResponse.status).json({
        success: false,
        error: "Failed to update profile",
        details: frappeData.message || "Unknown error",
      });
    }
    console.log('✅ Profile updated successfully:', frappeData);
      return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: frappeData.data,
      profile: frappeData.data,
    });
  
  } catch (error) {
    console.error("Error updating profile:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to update profile",
      details: error.message,
    });
  }
}