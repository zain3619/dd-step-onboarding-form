/**
 * Utility function to handle API responses and check for session expiration
 * This should be used after fetching from API routes
 */
export async function handleApiResponse(response, showSessionExpired) {
  const data = await response.json();
  
  // Check if session has expired
  if (data.session_expired || data.sessionExpired) {
    if (showSessionExpired) {
      showSessionExpired();
    }
    return { ...data, sessionExpired: true };
  }
  
  return data;
}

/**
 * Wrapper for fetch that automatically handles session expiration
 */
export async function apiFetch(url, options = {}, showSessionExpired) {
  const response = await fetch(url, options);
  const data = await response.json();
  
  // Check if session has expired
  if (data.session_expired || data.sessionExpired) {
    if (showSessionExpired) {
      showSessionExpired();
    }
  }
  
  return { response, data };
}

