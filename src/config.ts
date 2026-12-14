// Shared backend settings. Override the URL with the BACKEND_URL env var.
export const BASE_URL = process.env.BACKEND_URL ?? "https://backend.codingthailand.com";

const TIMEOUT_MS = 10_000;

// fetch with a timeout so a slow backend cannot hang a tool call forever
export function apiFetch(path: string, init?: RequestInit) {
  return fetch(`${BASE_URL}${path}`, {
    ...init,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

// Read an error body without throwing when it is not JSON
export async function readErrorMessage(res: Response): Promise<string> {
  try {
    const body = await res.json();
    return body?.message || res.statusText;
  } catch {
    return res.statusText || `HTTP ${res.status}`;
  }
}
