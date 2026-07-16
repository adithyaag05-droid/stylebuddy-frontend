'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { useAuth } from '@/store/auth';

interface Product {
  id: string; name: string; brand: string; category: string;
  price_inr: number; image_url: string; buy_url: string; color: string;
}
interface Outfit {
  id: string; title: string; occasion: string; style: string;
  items: Product[]; total_price: number; is_ai_generated: boolean;
  share_token: string; description?: string; styling_tip?: string;
}

const CAT_ICON: Record<string, string> = { top: '👕', bottom: '👖', footwear: '👟', accessory: '💍' };
const CAT_COLOR: Record<string, string> = { top: '#d4a843', bottom: '#8060e0', footwear: '#40c0a0', accessory: '#e060a0' };

export default function ResultsPage() {
  const { user, token } = useAuth();
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [isAI, setIsAI] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [active, setActive] = useState(0);
  const [imgErrors, setImgErrors] = useState<Set<string>>(new Set());

  useEffect(() => {
    const stored = localStorage.getItem('stylebuddy_outfits');
    const ai = localStorage.getItem('stylebuddy_isAI');
    if (stored) setOutfits(JSON.parse(stored));
    if (ai) setIsAI(JSON.parse(ai));
  }, []);

  const handleSave = async (id: string) => {
    if (!token) { toast.error('Sign in to save outfits'); return; }
    try { await api.saveOutfit(id); setSaved(p => new Set([...p, id])); toast.success('Saved to your collection ✦'); }
    catch { toast.error('Failed to save'); }
  };

  const handleBuy = async (product: Product, outfitId: string) => {
    await api.trackClick(product.id, outfitId);
    window.open(product.buy_url, '_blank');
  };

  const handleShare = (outfit: Outfit) => {
    const url = `${window.location.origin}/outfit/${outfit.share_token}`;
    navigator.clipboard.writeText(url);
    toast.success('Share link copied ✦');
  };

  const handleWhatsApp = (outfit: Outfit) => {
    const url = `https://wa.me/?text=Check out this outfit I found on StyleBuddy! ${window.location.origin}/outfit/${outfit.share_token}`;
    window.open(url, '_blank');
  };

  if (outfits.length === 0) return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <div style={{ fontSize: 64, animation: 'float 3s ease-in-out infinite' }}>✦</div>
      <h2 className="font-display" style={{ fontSize: 28, fontWeight: 700 }}>No outfits found</h2>
      <Link href="/create" className="btn-gold">Build My Outfit</Link>
    </div>
  );

  const outfit = outfits[active];
  const items: Product[] = typeof outfit.items === 'string' ? JSON.parse(outfit.items) : outfit.items;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Nav */}
      <nav style={{ padding: '18px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'rgba(6,6,8,0.95)', backdropFilter: 'blur(20px)', zIndex: 100 }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
        </Link>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link href="/saved" className="btn-glass" style={{ padding: '8px 18px', fontSize: 13 }}>My Saves</Link>
          <Link href="/create" className="btn-gold" style={{ padding: '10px 22px', fontSize: 13 }}>New Outfit ✦</Link>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div className="tag">✦ Your Curated Looks</div>
            {isAI && <span className="badge-ai">✦ AI Styled</span>}
          </div>
          <h1 className="font-display" style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>
            {outfits.length} outfits, <em style={{ color: 'var(--gold)' }}>styled for you</em>
          </h1>
        </div>

        {/* Look selector */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 40, overflowX: 'auto', paddingBottom: 4 }}>
          {outfits.map((o, i) => {
            const oit: Product[] = typeof o.items === 'string' ? JSON.parse(o.items) : o.items;
            return (
              <button key={i} onClick={() => setActive(i)} style={{
                border: `1.5px solid ${active === i ? 'var(--gold)' : 'var(--border)'}`,
                background: active === i ? 'rgba(212,168,67,0.06)' : 'var(--card)',
                borderRadius: 16, padding: '14px 20px', cursor: 'pointer',
                minWidth: 160, textAlign: 'left', transition: 'all 0.25s', flexShrink: 0,
              }}>
                <div style={{ fontSize: 11, color: active === i ? 'var(--gold)' : 'var(--text3)', fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>LOOK {i + 1}</div>
                <div style={{ fontWeight: 600, fontSize: 13, color: active === i ? 'var(--text)' : 'var(--text2)', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{o.title}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold)' }}>₹{o.total_price?.toLocaleString()}</div>
              </button>
            );
          })}
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24 }}>
          {/* Left - outfit items */}
          <div>
            {/* Outfit header */}
            <div className="premium-card" style={{ padding: 28, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>{outfit.title}</h2>
                  {outfit.description && <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.6 }}>{outfit.description}</p>}
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 16 }}>
                  <div className="font-display" style={{ fontSize: 28, fontWeight: 700, color: 'var(--gold)' }}>₹{outfit.total_price?.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>TOTAL BUDGET</div>
                </div>
              </div>

              {/* Product cards */}
              <div style={{ display: 'grid', gap: 12 }}>
                {items.map((product) => (
                  <div key={product.id} style={{
                    display: 'flex', gap: 16, padding: 16,
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid var(--border)',
                    borderRadius: 14, alignItems: 'center',
                    transition: 'all 0.2s',
                  }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                  >
                    {/* Product image */}
                    <div style={{ width: 80, height: 80, borderRadius: 10, overflow: 'hidden', flexShrink: 0, background: 'var(--card2)' }}>
                      {!imgErrors.has(product.id) ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={() => setImgErrors(p => new Set([...p, product.id]))}
                        />
                      ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
                          {CAT_ICON[product.category] || '👗'}
                        </div>
                      )}
                    </div>

                    {/* Product info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: CAT_COLOR[product.category] || 'var(--gold)', textTransform: 'uppercase', background: `${CAT_COLOR[product.category] || 'var(--gold)'}15`, padding: '2px 8px', borderRadius: 100 }}>
                          {product.category}
                        </span>
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text2)' }}>{product.brand} · <span style={{ color: 'var(--text3)' }}>{product.color}</span></div>
                    </div>

                    {/* Price + buy */}
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--gold)', marginBottom: 10 }}>₹{product.price_inr?.toLocaleString()}</div>
                      <button onClick={() => handleBuy(product, outfit.id)} style={{
                        background: 'linear-gradient(135deg, #d4a843, #f0c060)',
                        color: '#060608', border: 'none', borderRadius: 100,
                        padding: '7px 18px', cursor: 'pointer', fontSize: 12, fontWeight: 700,
                        transition: 'all 0.2s', whiteSpace: 'nowrap',
                      }}
                        onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
                        onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
                      >
                        Buy Now →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Styling tip */}
              {outfit.styling_tip && (
                <div style={{ marginTop: 20, padding: 16, background: 'rgba(212,168,67,0.04)', border: '1px solid rgba(212,168,67,0.15)', borderRadius: 12 }}>
                  <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2, color: 'var(--gold)', marginBottom: 6 }}>✦ AI STYLING TIP</div>
                  <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}>{outfit.styling_tip}</div>
                </div>
              )}
            </div>
          </div>

          {/* Right sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Actions */}
            <div className="premium-card" style={{ padding: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', marginBottom: 16 }}>ACTIONS</div>
              <div style={{ display: 'grid', gap: 10 }}>
                <button onClick={() => handleSave(outfit.id)} style={{
                  width: '100%', padding: '12px', borderRadius: 12,
                  border: `1.5px solid ${saved.has(outfit.id) ? '#40c0a0' : 'var(--gold3)'}`,
                  background: saved.has(outfit.id) ? 'rgba(64,192,160,0.06)' : 'rgba(212,168,67,0.04)',
                  color: saved.has(outfit.id) ? '#40c0a0' : 'var(--gold)',
                  cursor: 'pointer', fontWeight: 700, fontSize: 14, transition: 'all 0.2s',
                }}>
                  {saved.has(outfit.id) ? '✓ Saved to Collection' : '🔖 Save Outfit'}
                </button>
                <button onClick={() => handleShare(outfit)} style={{ width: '100%', padding: '12px', borderRadius: 12, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text2)', cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>
                  🔗 Copy Share Link
                </button>
                <button onClick={() => handleWhatsApp(outfit)} style={{ width: '100%', padding: '12px', borderRadius: 12, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text2)', cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>
                  📱 Share on WhatsApp
                </button>
              </div>
            </div>

            {/* Budget breakdown */}
            <div className="premium-card" style={{ padding: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', marginBottom: 16 }}>BUDGET BREAKDOWN</div>
              {items.map(p => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
                  <span style={{ color: 'var(--text2)', textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 14 }}>{CAT_ICON[p.category]}</span> {p.category}
                  </span>
                  <span style={{ fontWeight: 600 }}>₹{p.price_inr?.toLocaleString()}</span>
                </div>
              ))}
              <div className="gold-line" style={{ margin: '12px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 16 }}>
                <span>Total</span>
                <span style={{ color: 'var(--gold)' }}>₹{outfit.total_price?.toLocaleString()}</span>
              </div>
            </div>

            {/* Upgrade CTA */}
            {(!user?.plan || user.plan === 'free') && (
              <div style={{ padding: 24, background: 'linear-gradient(145deg, #12080a, #0f0f14)', border: '1px solid #3a1a2a', borderRadius: 20, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, var(--pink), transparent)' }} />
                <div style={{ fontSize: 28, marginBottom: 10 }}>✨</div>
                <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 8 }}>Unlock AI Styling</div>
                <div style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 20, lineHeight: 1.6 }}>
                  Let Claude AI pick outfits specifically for your body type and preferences.
                </div>
                <Link href="/upgrade" style={{ display: 'block', textAlign: 'center', padding: '12px', borderRadius: 100, background: 'linear-gradient(135deg, var(--pink), var(--purple))', color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: 14 }}>
                  Upgrade to Premium →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Bottom actions */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 40 }}>
          <Link href="/create" className="btn-glass">🔄 Try Different Style</Link>
          <Link href="/saved" style={{ color: 'var(--text3)', textDecoration: 'none', fontSize: 14, padding: '14px 20px' }}>View saved outfits →</Link>
        </div>
      </div>
    </div>
  );
}
