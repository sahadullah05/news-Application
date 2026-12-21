const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const isRemoteApiConfigured = Boolean(API_BASE);

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  if (!API_BASE) {
    throw new Error('VITE_API_URL is not configured; using localStorage mode.');
  }
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include', // Send HttpOnly JWT session cookie
    headers: {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers || {})
    },
    ...options
  });
  if (!res.ok) {
    const payload = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(payload.error || `Request failed (${res.status})`);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return (await res.json()) as T;
}

export const apiClient = {
  health: () => request<{ ok: boolean }>('/api/health'),
  register: (body: { name: string; email: string; password: string; bio?: string }) =>
    request('/api/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  getArticles: (params?: { section?: string; region?: string }) => {
    const qs = new URLSearchParams();
    if (params?.section) qs.set('section', params.section);
    if (params?.region) qs.set('region', params.region);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request(`/api/articles${suffix}`);
  },
  createArticle: (body: Record<string, unknown>) =>
    request('/api/articles', { method: 'POST', body: JSON.stringify(body) }),
  deleteArticle: (id: string) => request(`/api/articles/${id}`, { method: 'DELETE' }),
  uploadMedia: (file: File) => {
    const formData = new FormData();
    formData.append('media', file);
    return request<{ url: string; publicId: string }>('/api/upload', {
      method: 'POST',
      body: formData
    });
  }
};
