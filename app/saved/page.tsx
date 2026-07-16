'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/store/auth';

export default function SavedPage() {
  const router = useRouter();
  const { token, refresh } = useAuth();
  const [outfits, setOutfits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    refresh();
    api.savedOutfits().then(d => setOutfits(d.outfits || [])).catch(() => {}).finally(() => setLoading(false));
  }, [token]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <nav style={{ padding: '18px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'rgba(6,6,8,0.95)', backdropFilter: 'blur(20px)', zIndex: 100 }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
        </Link>
        <Link href="/create" className="btn-gold" style={{ padding: '10px 22px', fontSize: 13 }}>New Outfit ✦</Link>
      </nav>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px' }}>
        <div className="tag" style={{ marginBottom: 14 }}>✦ Your Collection</div>
        <h1 className="font-display" style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1, marginBottom: 40 }}>
          Saved <em style={{ color: 'var(--gold)' }}>Outfits</em>
        </h1>

        {loading && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {[1, 2, 3].map(i => (
              <div key={i} className="premium-card shimmer" style={{ height: 280 }} />
            ))}
          </div>
        )}

        {!loading && outfits.length === 0 && (
          <div style={{ textAlign: 'center', padding: '100px 24px', border: '1px dashed var(--border)', borderRadius: 24 }}>
            <div style={{ fontSize: 64, marginBottom: 20, animation: 'float 3s ease-in-out infinite' }}>✦</div>
            <h3 className="font-display" style={{ fontSize: 28, fontWeight: 700, marginBottom: 10 }}>No saved outfits yet</h3>
            <p style={{ color: 'var(--text2)', marginBottom: 32, fontSize: 15 }}>Generate outfits and save your favourites here.</p>
            <Link href="/create" className="btn-gold" style={{ padding: '14px 36px' }}>Create My First Outfit</Link>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
          {outfits.map(outfit => {
            const items = typeof outfit.items === 'string' ? JSON.parse(outfit.items) : outfit.items;
            return (
              <div key={outfit.id} className="premium-card hover-card" style={{ overflow: 'hidden' }}>
                {/* Images strip */}
                <div style={{ display: 'flex', height: 100, overflow: 'hidden' }}>
                  {items.slice(0, 3).map((item: any, i: number) => (
                    <div key={i} style={{ flex: 1, overflow: 'hidden' }}>
                      <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    </div>
                  ))}
                </div>

                <div style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, flex: 1, marginRight: 12 }}>{outfit.title}</div>
                    <div style={{ color: 'var(--gold)', fontWeight: 800, fontSize: 15, flexShrink: 0 }}>₹{outfit.total_price?.toLocaleString()}</div>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16, textTransform: 'capitalize' }}>
                    {outfit.occasion} · {outfit.style}
                  </div>
                  <button onClick={() => {
                    localStorage.setItem('stylebuddy_outfits', JSON.stringify([outfit]));
                    window.location.href = '/results';
                  }} style={{ width: '100%', padding: '10px', borderRadius: 100, border: '1px solid var(--gold3)', background: 'rgba(212,168,67,0.04)', color: 'var(--gold)', cursor: 'pointer', fontWeight: 600, fontSize: 13, transition: 'all 0.2s', fontFamily: 'Inter, sans-serif' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(212,168,67,0.1)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(212,168,67,0.04)')}>
                    View Outfit →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
