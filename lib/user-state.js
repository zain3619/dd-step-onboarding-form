// Helper functions for managing user state across API endpoints

/**
 * Updates the user state in the database after profile changes
 * This is used by API endpoints to ensure the user state is consistent
 * @param {string} userEmail - The email of the user whose state needs updating
 * @param {object} session - The user's session object
 */
export async function updateUserState(userEmail, session) {
  try {
    // This function will be called by API endpoints after successful operations
    // that modify user data, to ensure the user state is updated
    
    // We'll use the refresh-profile endpoint to update the user state
    const refreshResponse = await fetch(`${process.env.NEXTAUTH_URL}/api/refresh-profile`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Pass the session cookie to authenticate the request
        'Cookie': `next-auth.session-token=${session.user?.sessionToken || ''}`
      },
      credentials: 'include',
    });

    const refreshData = await refreshResponse.json();
    return refreshData.success;
  } catch (error) {
    console.error('Error updating user state:', error);
    return false;
  }
}