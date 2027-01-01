const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
const TOKEN_STORAGE_KEY = 'veltrix_studio_team_token';

export function getAuthToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setAuthToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}

export function clearAuthToken() {
  setAuthToken('');
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const token = getAuthToken();
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    const err = new Error(data?.message || `API Error (${response.status})`);
    err.status = response.status;
    throw err;
  }

  return data;
}

export const marketApi = {
  getHealth() {
    return request('/health');
  },

  getTeamRoster() {
    return request('/auth/team');
  },

  loginTeam({ identifier, passcode }) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, passcode }),
    });
  },

  getMe() {
    return request('/auth/me');
  },

  logoutTeam() {
    return request('/auth/logout', { method: 'POST' });
  },

  getCategories() {
    return request('/categories');
  },

  getAssets(params = {}) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '' && value !== 'all') {
        search.set(key, String(value));
      }
    });
    const qs = search.toString();
    return request(`/assets${qs ? `?${qs}` : ''}`);
  },

  getAssetBySlug(slug) {
    return request(`/assets/${encodeURIComponent(slug)}`);
  },

  getWishlist() {
    return request('/wishlist');
  },

  toggleWishlist(assetId) {
    return request('/wishlist/toggle', {
      method: 'POST',
      body: JSON.stringify({ assetId }),
    });
  },

  getCollection() {
    return request('/collection');
  },

  createOrder(payload) {
    return request('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getDownloadUrl(slug) {
    return `${API_BASE_URL}/assets/${encodeURIComponent(slug)}/download`;
  },

  getCreatorDashboard() {
    return request('/creator/dashboard');
  },

  createCreatorAsset(payload) {
    return request('/creator/assets', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  deleteCreatorAsset(assetId) {
    return request(`/creator/assets/${encodeURIComponent(assetId)}`, {
      method: 'DELETE',
    });
  },

  createInquiry(payload) {
    return request('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
