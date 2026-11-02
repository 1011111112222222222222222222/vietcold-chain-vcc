export async function fetchApi<T = any>(
  endpoint: string,
  options?: RequestInit
): Promise<{ success: boolean; data?: T; message?: string; errors?: any }> {
  try {
    const res = await fetch(endpoint, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
    });

    const json = await res.json();
    if (!res.ok) {
      return {
        success: false,
        message: json.message || `Request failed with status ${res.status}`,
        errors: json.errors,
      };
    }
    return json;
  } catch (err: any) {
    console.error(`API Client error on ${endpoint}:`, err);
    return {
      success: false,
      message: err.message || 'Lỗi kết nối máy chủ',
    };
  }
}
