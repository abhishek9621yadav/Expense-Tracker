import { getAccessTokenFromLocalStorage } from "./LocalStorageService";

export const getDashboardData = async () => {
  try {
    const token = getAccessTokenFromLocalStorage();
    
    if (!token) {
      throw new Error('No access token found');
    }

    const response = await fetch('/api/dashboard', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw {
        status: response.status,
        message: errorData.message || `HTTP error! status: ${response.status}`,
        response: { data: errorData }
      };
    }

    return await response.json();
  } catch (error) {
    console.error('Error in getDashboardData:', error);
    throw error;
  }
};