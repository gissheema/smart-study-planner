
const BASE_URL = import.meta.env.VITE_API_URL;

// Reusable API function
export const apiRequest = async (
  endpoint,
  method = "GET",
  body = null,
  token = null
) => {
  try {
    const headers = {
      "Content-Type": "application/json"
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
      `${BASE_URL}${endpoint}`,
      {
        method,
        headers,
        body: body ? JSON.stringify(body) : null
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "API request failed");
    }

    return data;

  } catch (error) {
    throw error;
  }
};
