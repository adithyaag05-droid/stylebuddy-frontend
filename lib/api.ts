const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('stylebuddy_token');
}

async function request(path: string, opts: RequestInit = {}) {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opts.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...opts.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  register: (email: string, password: string, name: string) =>
    request('/api/auth/register', { method: 'POST', body: JSON.stringify({ email, password, name }) }),
  login: (email: string, password: string) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  guest: () => request('/api/auth/guest', { method: 'POST' }),
  me: () => request('/api/auth/me'),

  generateOutfits: (data: object) =>
    request('/api/outfits/generate', { method: 'POST', body: JSON.stringify(data) }),
  shareOutfit: (token: string) => request(`/api/outfits/share/${token}`),
  saveOutfit: (id: string) => request(`/api/outfits/${id}/save`, { method: 'POST' }),
  savedOutfits: () => request('/api/outfits/saved'),
  myOutfits: () => request('/api/outfits/my'),
  trackClick: (productId: string, outfitId: string) =>
    request('/api/outfits/click', { method: 'POST', body: JSON.stringify({ productId, outfitId }) }),
  voteOutfit: (outfitId: string, vote: 'yes' | 'no') =>
    request('/api/outfits/vote', { method: 'POST', body: JSON.stringify({ outfitId, vote }) }),

  plans: () => request('/api/payments/plans'),
  createOrder: (plan: string) =>
    request('/api/payments/order', { method: 'POST', body: JSON.stringify({ plan }) }),
  verifyPayment: (data: object) =>
    request('/api/payments/verify', { method: 'POST', body: JSON.stringify(data) }),

  getTrends: () => request('/api/trends'),
};

export function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) return resolve(true);
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export async function initiatePayment({ plan, userEmail, userName, onSuccess, onError }: {
  plan: string; userEmail: string; userName: string;
  onSuccess: () => void; onError: (e: string) => void;
}) {
  const loaded = await loadRazorpay();
  if (!loaded) return onError('Payment gateway failed to load');
  const order = await api.createOrder(plan);
  const rzp = new (window as any).Razorpay({
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: order.amount,
    currency: order.currency,
    name: 'StyleBuddy',
    description: order.plan,
    order_id: order.orderId,
    prefill: { email: userEmail, name: userName },
    theme: { color: '#d4a843' },
    handler: async (response: any) => {
      try { await api.verifyPayment({ ...response, plan }); onSuccess(); }
      catch (e: any) { onError(e.message); }
    },
    modal: { ondismiss: () => onError('Payment cancelled') },
  });
  rzp.open();
}
