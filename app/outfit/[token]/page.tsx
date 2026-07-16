'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

const CAT_ICON: Record<string, string> = { top: '👕', bottom: '👖', footwear: '👟', accessory: '💍' };

export default function SharePage({ params }: { params: { token: string } }) {
  const [outfit, setOutfit] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.shareOutfit(params.token).then(d => setOutfit(d.outfit)).catch(() => setOutfit(null)).finally(() => setLoading(false));
  }, [params.token]);

  if (loading) return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ color: 'var(--gold)', fontSize: 20, animation: 'float 2s ease-in-out infinite' }}>✦</div>
    </div>
  );

  if (!outfit) return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <div style={{ fontSize: 56 }}>👗</div>
      <h2 className="font-display" style={{ fontSize: 28 }}>Outfit not found</h2>
      <Link href="/" className="btn-gold">Create your own</Link>
    </div>
  );

  const items = typeof outfit.items === 'string' ? JSON.parse(outfit.items) : outfit.items;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <nav style={{ padding: '18px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
        </Link>
        <Link href="/create" className="btn-gold" style={{ padding: '10px 22px', fontSize: 13 }}>Get My Look ✦</Link>
      </nav>

      <div style={{ maxWidth: 560, margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="tag" style={{ justifyContent: 'center', marginBottom: 14 }}>✦ Shared Outfit</div>
          <h1 className="font-display" style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>{outfit.title}</h1>
          <p style={{ color: 'var(--text2)', textTransform: 'capitalize' }}>{outfit.occasion} · {outfit.style}</p>
        </div>

        <div className="premium-card" style={{ padding: 24, marginBottom: 24 }}>
          <div style={{ display: 'grid', gap: 12 }}>
            {items.map((product: any) => (
              <div key={product.id} style={{ display: 'flex', gap: 14, padding: 14, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 14, alignItems: 'center' }}>
                <div style={{ width: 64, height: 64, borderRadius: 10, overflow: 'hidden', flexShrink: 0, background: 'var(--card2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { const img = e.target as HTMLImageElement; img.style.display = 'none'; const sib = img.nextElementSibling as HTMLElement; if (sib) sib.style.display = 'flex'; }} />
                  <span style={{ display: 'none', fontSize: 24 }}>{CAT_ICON[product.category]}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{product.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)' }}>{product.brand}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'var(--gold)', fontWeight: 700, marginBottom: 8 }}>₹{product.price_inr?.toLocaleString()}</div>
                  <a href={product.buy_url} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ padding: '6px 16px', fontSize: 12, borderRadius: 100 }}>Buy</a>
                </div>
              </div>
            ))}
          </div>
          <div className="gold-line" style={{ margin: '16px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 17 }}>
            <span style={{ color: 'var(--text2)' }}>Total</span>
            <span className="font-display" style={{ color: 'var(--gold)' }}>₹{outfit.total_price?.toLocaleString()}</span>
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '32px 24px', background: 'rgba(212,168,67,0.03)', border: '1px solid rgba(212,168,67,0.1)', borderRadius: 20 }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>✦</div>
          <h3 className="font-display" style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Want your own AI outfit?</h3>
          <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 24 }}>Free to use. Real buy links. Ready in 60 seconds.</p>
          <Link href="/create" className="btn-gold" style={{ padding: '14px 40px', fontSize: 15 }}>✦ Build My Outfit</Link>
        </div>
      </div>
    </div>
  );
}
