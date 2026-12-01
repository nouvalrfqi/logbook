export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(path, {
    ...init,
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers || {}),
    },
  });

  let json: unknown;
  try {
    json = await res.json();
  } catch {
    if (!res.ok) throw new ApiError(`Gagal terhubung (status ${res.status})`, res.status);
    return {} as T;
  }

  const payload = json as { status?: string; message?: string };
  if (!res.ok || payload.status === 'error') {
    throw new ApiError(payload.message || `Gagal terhubung (status ${res.status})`, res.status);
  }
  return json as T;
}

export function jsonBody(body: unknown): RequestInit {
  return { method: 'POST', body: JSON.stringify(body) };
}

export function patchBody(body: unknown): RequestInit {
  return { method: 'PATCH', body: JSON.stringify(body) };
}

export function deleteRequest(): RequestInit {
  return { method: 'DELETE' };
}
