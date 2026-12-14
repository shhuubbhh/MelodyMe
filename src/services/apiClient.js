/**
 * Central API Client for future Java Spring Boot backend integration.
 *
 * All endpoints and DTO payloads align with the Spring Boot REST contract.
 * Currently operates in frontend-only mock mode (VITE_USE_MOCK_API !== 'false').
 */

export const API_CONFIG = {
  baseUrl: import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  useMock: true,
  timeoutMs: 12000,
};

export async function apiRequest(endpoint, options = {}) {
  if (API_CONFIG.useMock) {
    throw new Error(`Mock mode enabled — intercept call to ${endpoint} in service layer.`);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      signal: controller.signal,
      ...options,
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(errorBody.message || `Request failed (${response.status})`);
    }

    return response.status === 204 ? null : response.json();
  } finally {
    clearTimeout(timer);
  }
}

export function simulateDelay(ms = 350) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

