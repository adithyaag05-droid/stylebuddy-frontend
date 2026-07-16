'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/store/auth';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const { token } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [topProducts, setTopProducts] = useState<any[]>([]);
  const [tab, setTab] = useState<'overview' | 'products' | 'users'>('overview');
  const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  const authFetch = (path: string, opts: RequestInit = {}) =>
    fetch(`${BASE}${path}`, { ...opts, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...opts.headers } }).then(r => r.json());

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    authFetch('/api/admin/stats').then(d => setStats(d)).catch(() => {});
    authFetch('/api/admin/top-products').then(d => setTopProducts(d.products || [])).catch(() => {});
    authFetch('/api/admin/users').then(d => setUsers(d.users || [])).catch(() => {});
    authFetch('/api/admin/products').then(d => setProducts(d.products || [])).catch(() => {});
  }, [token]);

  const toggleProduct = async (id: string, is_active: boolean) => {
    await authFetch(`/api/admin/products/${id}`, { method: 'PATCH', body: JSON.stringify({ is_active: !is_active }) });
    setProducts(prev => prev.map(p => p.id === id ? { ...p, is_active: !is_active } : p));
  };

  const STAT_CARDS = stats ? [
    { label: 'Total Users', value: stats.totalUsers?.toLocaleString(), color: 'var(--gold)' },
    { label: 'Outfits Generated', value: stats.totalOutfits?.toLocaleString(), color: 'var(--teal)' },
    { label: 'Product Clicks', value: stats.totalClicks?.toLocaleString(), color: 'var(--purple)' },
    { label: 'Revenue (INR)', value: `₹${stats.revenueInr?.toLocaleString()}`, color: 'var(--pink)' },
  ] : [];

  const TABS = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'products', label: '👗 Products' },
    { id: 'users', label: '👥 Users' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <nav style={{ padding: '18px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'rgba(6,6,8,0.95)', backdropFilter: 'blur(20px)', zIndex: 100 }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
          <span style={{ fontSize: 11, color: 'var(--text3)', marginLeft: 8, letterSpacing: 1 }}>ADMIN</span>
        </Link>
        <Link href="/create" className="btn-glass" style={{ padding: '8px 18px', fontSize: 13 }}>← Back to App</Link>
      </nav>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
        <div className="tag" style={{ marginBottom: 14 }}>✦ Control Panel</div>
        <h1 className="font-display" style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1, marginBottom: 40 }}>
          Admin <em style={{ color: 'var(--gold)' }}>Dashboard</em>
        </h1>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 40, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 4, width: 'fit-content' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id as any)} style={{
              padding: '10px 24px', borderRadius: 10, border: 'none',
              background: tab === t.id ? 'var(--card2)' : 'transparent',
              color: tab === t.id ? 'var(--gold)' : 'var(--text3)',
              fontWeight: tab === t.id ? 700 : 500,
              cursor: 'pointer', fontSize: 14, transition: 'all 0.2s',
              fontFamily: 'Inter, sans-serif',
              borderColor: tab === t.id ? 'var(--border)' : 'transparent',
            }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 40 }}>
              {STAT_CARDS.map(s => (
                <div key={s.label} className="premium-card" style={{ padding: 28 }}>
                  <div className="font-display" style={{ fontSize: 36, fontWeight: 700, color: s.color, marginBottom: 6 }}>{s.value || '—'}</div>
                  <div style={{ fontSize: 13, color: 'var(--text3)' }}>{s.label}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontWeight: 700, marginBottom: 20, fontSize: 18 }}>Top Clicked Products</h3>
            <div className="premium-card" style={{ overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    {['Product', 'Brand', 'Category', 'Price', 'Clicks'].map(h => (
                      <th key={h} style={{ padding: '14px 20px', textAlign: 'left', color: 'var(--text3)', fontWeight: 600, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((p, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                      <td style={{ padding: '14px 20px', fontWeight: 500 }}>{p.name}</td>
                      <td style={{ padding: '14px 20px', color: 'var(--text2)' }}>{p.brand}</td>
                      <td style={{ padding: '14px 20px' }}>
                        <span style={{ background: 'rgba(212,168,67,0.1)', color: 'var(--gold)', padding: '3px 10px', borderRadius: 100, fontSize: 12, textTransform: 'capitalize' }}>{p.category}</span>
                      </td>
                      <td style={{ padding: '14px 20px', color: 'var(--gold)', fontWeight: 600 }}>₹{p.price_inr?.toLocaleString()}</td>
                      <td style={{ padding: '14px 20px', color: 'var(--teal)', fontWeight: 700 }}>{p.click_count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products */}
        {tab === 'products' && (
          <div className="premium-card" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['Name', 'Brand', 'Category', 'Gender', 'Price', 'Clicks', 'Status'].map(h => (
                    <th key={h} style={{ padding: '14px 20px', textAlign: 'left', color: 'var(--text3)', fontWeight: 600, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <td style={{ padding: '12px 20px', fontWeight: 500 }}>{p.name}</td>
                    <td style={{ padding: '12px 20px', color: 'var(--text2)' }}>{p.brand}</td>
                    <td style={{ padding: '12px 20px', color: 'var(--text2)', textTransform: 'capitalize' }}>{p.category}</td>
                    <td style={{ padding: '12px 20px', color: 'var(--text2)' }}>{p.gender}</td>
                    <td style={{ padding: '12px 20px', color: 'var(--gold)', fontWeight: 600 }}>₹{p.price_inr?.toLocaleString()}</td>
                    <td style={{ padding: '12px 20px', color: 'var(--text2)' }}>{p.click_count}</td>
                    <td style={{ padding: '12px 20px' }}>
                      <button onClick={() => toggleProduct(p.id, p.is_active)} style={{
                        padding: '5px 14px', borderRadius: 100, border: 'none', cursor: 'pointer',
                        fontWeight: 700, fontSize: 11, letterSpacing: 0.5, fontFamily: 'Inter, sans-serif',
                        background: p.is_active ? 'rgba(64,192,160,0.15)' : 'rgba(224,64,96,0.15)',
                        color: p.is_active ? 'var(--teal)' : 'var(--red)',
                        transition: 'all 0.2s',
                      }}>
                        {p.is_active ? '● Active' : '● Disabled'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Users */}
        {tab === 'users' && (
          <div className="premium-card" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['Name', 'Email', 'Plan', 'Outfits Generated', 'Joined'].map(h => (
                    <th key={h} style={{ padding: '14px 20px', textAlign: 'left', color: 'var(--text3)', fontWeight: 600, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <td style={{ padding: '12px 20px', fontWeight: 500 }}>{u.name || '—'}</td>
                    <td style={{ padding: '12px 20px', color: 'var(--text2)' }}>{u.email}</td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{
                        background: u.plan === 'premium' ? 'rgba(212,168,67,0.15)' : 'rgba(255,255,255,0.05)',
                        color: u.plan === 'premium' ? 'var(--gold)' : 'var(--text3)',
                        padding: '3px 12px', borderRadius: 100, fontSize: 12, fontWeight: 600, textTransform: 'capitalize',
                      }}>{u.plan}</span>
                    </td>
                    <td style={{ padding: '12px 20px', color: 'var(--text2)' }}>{u.outfits_generated}</td>
                    <td style={{ padding: '12px 20px', color: 'var(--text3)' }}>{new Date(u.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
