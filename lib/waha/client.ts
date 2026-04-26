/**
 * Reusable WAHA (WhatsApp HTTP API) client.
 * Config from env: WAHA_BASE_URL, WAHA_API_KEY (optional).
 */

export class WahaApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body: unknown
  ) {
    super(message);
    this.name = 'WahaApiError';
  }
}

function getBaseUrl(): string {
  const url = process.env.WAHA_BASE_URL;
  if (!url?.trim()) {
    throw new Error('WAHA_BASE_URL is not set');
  }
  return url.replace(/\/$/, '');
}

function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  const apiKey = process.env.WAHA_API_KEY;
  if (apiKey?.trim()) {
    headers['X-Api-Key'] = apiKey.trim();
  }
  return headers;
}

function buildUrl(path: string): string {
  const base = getBaseUrl();
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

/**
 * POST to a WAHA API path. Throws WahaApiError on non-2xx.
 */
export async function wahaPost<T = unknown>(
  path: string,
  body: object
): Promise<T> {
  const url = buildUrl(path);
  const res = await fetch(url, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(body),
  });

  let parsed: unknown;
  const text = await res.text();
  try {
    parsed = text ? JSON.parse(text) : undefined;
  } catch {
    parsed = text;
  }

  if (!res.ok) {
    const message =
      typeof parsed === 'object' && parsed !== null && 'message' in parsed
        ? String((parsed as { message: unknown }).message)
        : res.statusText || `WAHA request failed: ${res.status}`;
    throw new WahaApiError(message, res.status, parsed);
  }

  return parsed as T;
}

/**
 * GET a WAHA API path. Throws WahaApiError on non-2xx.
 */
export async function wahaGet<T = unknown>(path: string): Promise<T> {
  const url = buildUrl(path);
  const res = await fetch(url, {
    method: 'GET',
    headers: getHeaders(),
  });

  let parsed: unknown;
  const text = await res.text();
  try {
    parsed = text ? JSON.parse(text) : undefined;
  } catch {
    parsed = text;
  }

  if (!res.ok) {
    const message =
      typeof parsed === 'object' && parsed !== null && 'message' in parsed
        ? String((parsed as { message: unknown }).message)
        : res.statusText || `WAHA request failed: ${res.status}`;
    throw new WahaApiError(message, res.status, parsed);
  }

  return parsed as T;
}
