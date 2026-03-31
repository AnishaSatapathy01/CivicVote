import Cookies from "js-cookie";

export async function commonApi({
  url,
  method = 'GET',
  body,
  headers = {},
}: {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: any;
  headers?: Record<string, string>;
}): Promise<any> {
  const BASE_URL = 'http://192.168.200.158:8000';
  const fullUrl = url.startsWith('http') ? url : `${BASE_URL}${url}`;

  const token = Cookies.get("token");

  let fetchOptions: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
  };

  if (body && method !== 'GET') {
    fetchOptions.body = JSON.stringify(body);
  }

  let response = await fetch(fullUrl, fetchOptions);

  // :repeat: HANDLE TOKEN EXPIRY (401 Unauthorized)
  if (response.status === 401 && !url.includes('/auth/refresh')) {
    const storedRefreshToken = Cookies.get("refresh_token") || Cookies.get("refreshtoken");

    if (!storedRefreshToken) {
      console.error("Refresh token missing from cookies.");
      throw new Error("No refresh token found");
    }

    try {
      const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: storedRefreshToken }),
      });

      if (!refreshResponse.ok) throw new Error("Refresh token expired or invalid");

      const refreshData = await refreshResponse.json();
      const newAccessToken = refreshData.access_token || refreshData.data?.access_token;

      if (!newAccessToken) throw new Error("New access token not provided by API");

      // :small_blue_diamond: Update the cookie
      Cookies.set("token", newAccessToken);

      // :small_blue_diamond: RETRY
      return commonApi({ url, method, body, headers });

    } catch (error) {
      Cookies.remove("token");
      Cookies.remove("refresh_token");
      Cookies.remove("refreshtoken");
      window.location.href = "/sign-in";
      throw error;
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}