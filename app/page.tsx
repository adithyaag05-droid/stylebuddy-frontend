'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const ROTATING_WORDS = ['Office Looks', 'Date Nights', 'College Days', 'Wedding Wear', 'Party Fits', 'Travel Style'];

const OCCASIONS = [
  { id: 'office', label: 'Office', emoji: '💼', desc: 'Professional & sharp' },
  { id: 'date', label: 'Date Night', emoji: '🌙', desc: 'Effortlessly romantic' },
  { id: 'college', label: 'College', emoji: '🎓', desc: 'Cool & comfortable' },
  { id: 'party', label: 'Party', emoji: '✨', desc: 'Bold & unforgettable' },
  { id: 'wedding', label: 'Wedding', emoji: '💒', desc: 'Elegant & festive' },
  { id: 'travel', label: 'Travel', emoji: '✈️', desc: 'Stylish on the go' },
];

const STATS = [
  { value: '50K+', label: 'Outfits Created' },
  { value: '₹199', label: 'Starting Price' },
  { value: '4.9★', label: 'User Rating' },
  { value: '60s', label: 'Avg. Time' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Tell us your vibe', desc: 'Pick your occasion, style preference, gender, and budget range.' },
  { step: '02', title: 'AI curates your look', desc: 'Claude AI or our smart engine picks complete outfits — top, bottom, footwear, accessories.' },
  { step: '03', title: 'Shop with one tap', desc: 'Every item links directly to Myntra, Ajio, or Amazon. Ready to buy instantly.' },
  { step: '04', title: 'Share & get votes', desc: 'Send your outfit card to friends. Let them vote on which look you should wear.' },
];

const FEATURES_NEW = [
  { icon: '🗓️', title: '7-Day Outfit Calendar', desc: 'Plan your entire week of outfits in advance. Never repeat looks.' },
  { icon: '🗳️', title: 'Friend Voting', desc: 'Can\'t decide? Share two looks and let friends vote on the best one.' },
  { icon: '🔥', title: 'Trending Lookbooks', desc: 'Weekly curated lookbooks by occasion — wedding season, monsoon, office, and more.' },
  { icon: '📊', title: 'Style DNA Profile', desc: 'The more you use, the smarter StyleBuddy gets. It learns your taste over time.' },
  { icon: '🎁', title: 'Budget Bundles', desc: 'Complete outfit bundles under ₹999, ₹2000, or ₹5000 — curated for every budget.' },
  { icon: '🤝', title: 'Refer & Unlock', desc: 'Refer 3 friends to unlock an extra free outfit generation. Grow the style tribe.' },
];

export default function Home() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % ROTATING_WORDS.length);
        setVisible(true);
      }, 300);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>

      {/* ── NAV ── */}
      <nav style={{
        padding: '20px 48px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(6,6,8,0.9)', backdropFilter: 'blur(20px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #d4a843, #f0c060)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>✦</div>
          <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>
            <span style={{ color: 'var(--gold)' }}>Style</span>
            <span style={{ color: 'var(--text)' }}>Buddy</span>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Link href="/trends" className="btn-glass" style={{ padding: '8px 18px', fontSize: 13 }}>Trends</Link>
          <Link href="/login" style={{ color: 'var(--text2)', textDecoration: 'none', padding: '8px 16px', fontSize: 14 }}>Sign in</Link>
          <Link href="/create" className="btn-gold" style={{ padding: '10px 24px', fontSize: 14 }}>Get Styled ✦</Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '120px 48px 80px', position: 'relative' }}>
        {/* Background glow */}
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,168,67,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ textAlign: 'center', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(212,168,67,0.08)', border: '1px solid rgba(212,168,67,0.2)', borderRadius: 100, padding: '6px 16px', marginBottom: 40 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold)', animation: 'pulse-gold 2s infinite' }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase' }}>AI-Powered Personal Stylist</span>
          </div>

          <h1 style={{ fontSize: 'clamp(48px, 8vw, 88px)', fontWeight: 900, lineHeight: 1.0, letterSpacing: -3, marginBottom: 24 }}
            className="font-display">
            The AI that styles<br />
            <span style={{
              display: 'inline-block',
              color: 'var(--gold)',
              minWidth: 320,
              transition: 'opacity 0.3s',
              opacity: visible ? 1 : 0,
              fontStyle: 'italic',
            }}>
              {ROTATING_WORDS[wordIndex]}
            </span>
          </h1>

          <p style={{ fontSize: 18, color: 'var(--text2)', lineHeight: 1.8, maxWidth: 520, margin: '0 auto 56px', fontWeight: 400 }}>
            Tell StyleBuddy your occasion, budget, and vibe. Get 5 complete outfits with real buy links — in under 60 seconds.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 80 }}>
            <Link href="/create" className="btn-gold" style={{ padding: '16px 44px', fontSize: 16, borderRadius: 100 }}>
              ✦ Build My Outfit
            </Link>
            <Link href="/trends" className="btn-glass" style={{ padding: '16px 32px', fontSize: 15 }}>
              Browse Lookbooks →
            </Link>
          </div>

          {/* Stats bar */}
          <div style={{ display: 'flex', gap: 0, justifyContent: 'center', flexWrap: 'wrap' }}>
            {STATS.map((s, i) => (
              <div key={s.label} style={{
                padding: '20px 40px',
                borderLeft: i > 0 ? '1px solid var(--border)' : 'none',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--gold)', letterSpacing: -1 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4, letterSpacing: 0.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-line" style={{ margin: '0 48px' }} />

      {/* ── OCCASIONS ── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
          <div>
            <div className="tag" style={{ marginBottom: 12 }}>✦ Browse by Occasion</div>
            <h2 className="font-display" style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
              Every moment,<br /><em>perfectly dressed</em>
            </h2>
          </div>
          <Link href="/create" style={{ color: 'var(--gold)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
            See all occasions →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {OCCASIONS.map((o, i) => (
            <Link key={o.id} href={`/create?occasion=${o.id}`} style={{ textDecoration: 'none' }}>
              <div className="premium-card hover-card" style={{
                padding: 28,
                cursor: 'pointer',
                background: i === 0 ? 'linear-gradient(145deg, #1a1408, #0f0f14)' : undefined,
                borderColor: i === 0 ? 'var(--gold3)' : undefined,
              }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{o.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6, color: i === 0 ? 'var(--gold)' : 'var(--text)' }}>{o.label}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)' }}>{o.desc}</div>
                <div style={{ marginTop: 20, fontSize: 12, color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>Get styled</span>
                  <span style={{ color: 'var(--gold)' }}>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="gold-line" style={{ margin: '0 48px' }} />

      {/* ── HOW IT WORKS ── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="tag" style={{ marginBottom: 12, justifyContent: 'center' }}>✦ Process</div>
          <h2 className="font-display" style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>
            From clueless to <em style={{ color: 'var(--gold)' }}>iconic</em><br />in 60 seconds
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {HOW_IT_WORKS.map((h, i) => (
            <div key={h.step} style={{ position: 'relative' }}>
              {i < 3 && (
                <div style={{ position: 'absolute', top: 20, left: '60%', width: '80%', height: 1, background: 'linear-gradient(90deg, var(--gold), transparent)', opacity: 0.3, zIndex: 0 }} />
              )}
              <div className="premium-card" style={{ padding: 28, position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, color: 'var(--gold)', opacity: 0.5, marginBottom: 16 }}>{h.step}</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{h.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{h.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="gold-line" style={{ margin: '0 48px' }} />

      {/* ── NEW FEATURES ── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
          <div>
            <div className="tag" style={{ marginBottom: 12 }}>✦ What Makes Us Different</div>
            <h2 className="font-display" style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
              More than just<br /><em>outfit suggestions</em>
            </h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {FEATURES_NEW.map((f, i) => (
            <div key={f.title} className="premium-card hover-card" style={{ padding: 28 }}>
              <div style={{ fontSize: 32, marginBottom: 16 }}>{f.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="gold-line" style={{ margin: '0 48px' }} />

      {/* ── PRICING ── */}
      <section style={{ maxWidth: 800, margin: '0 auto', padding: '80px 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="tag" style={{ marginBottom: 12, justifyContent: 'center' }}>✦ Pricing</div>
          <h2 className="font-display" style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>
            Simple, <em style={{ color: 'var(--gold)' }}>transparent</em> pricing
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Free */}
          <div className="premium-card" style={{ padding: 36 }}>
            <div style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 500, marginBottom: 8 }}>Free</div>
            <div className="font-display" style={{ fontSize: 48, fontWeight: 700, marginBottom: 4 }}>₹0</div>
            <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 28 }}>5 outfit sets included</div>
            <div className="gold-line" style={{ marginBottom: 24 }} />
            {['Rule-based styling', '3 outfit options', 'Real buy links', 'Share outfits', 'Friend voting'].map(f => (
              <div key={f} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: 'var(--text2)' }}>
                <span style={{ color: 'var(--text3)' }}>○</span> {f}
              </div>
            ))}
            <Link href="/create" className="btn-glass" style={{ display: 'block', marginTop: 28, textAlign: 'center' }}>Start Free</Link>
          </div>

          {/* Premium */}
          <div style={{ padding: 36, background: 'linear-gradient(145deg, #1a1408, #0f0f14)', border: '1px solid var(--gold3)', borderRadius: 20, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }} />
            <div style={{ position: 'absolute', top: 16, right: 16 }}>
              <span className="badge-premium">Most Popular</span>
            </div>
            <div style={{ fontSize: 14, color: 'var(--gold)', fontWeight: 600, marginBottom: 8 }}>Premium</div>
            <div className="font-display" style={{ fontSize: 48, fontWeight: 700, marginBottom: 4, color: 'var(--gold)' }}>₹199</div>
            <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 28 }}>per month · cancel anytime</div>
            <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, var(--gold3), transparent)', marginBottom: 24 }} />
            {['Claude AI styling', '5 outfit options', 'Body-type aware looks', '7-day outfit calendar', 'Trending lookbooks', 'Priority support', 'Style DNA profile'].map(f => (
              <div key={f} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: 'var(--text)' }}>
                <span style={{ color: 'var(--gold)' }}>✦</span> {f}
              </div>
            ))}
            <Link href="/upgrade" className="btn-gold" style={{ display: 'block', marginTop: 28, textAlign: 'center' }}>Upgrade to Premium</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '80px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,168,67,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <div className="tag" style={{ justifyContent: 'center', marginBottom: 20 }}>✦ Start Today</div>
          <h2 className="font-display" style={{ fontSize: 56, fontWeight: 900, letterSpacing: -2, marginBottom: 20 }}>
            Stop guessing.<br />
            <em style={{ color: 'var(--gold)' }}>Start dressing.</em>
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: 16, marginBottom: 48 }}>Free forever. No credit card needed.</p>
          <Link href="/create" className="btn-gold" style={{ padding: '18px 56px', fontSize: 17, borderRadius: 100 }}>
            ✦ Build My Outfit Now
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '32px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: 'linear-gradient(135deg, #d4a843, #f0c060)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>✦</div>
          <span style={{ fontSize: 14, fontWeight: 700 }}><span style={{ color: 'var(--gold)' }}>Style</span>Buddy</span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          <Link href="/privacy" style={{ color: 'var(--text3)', textDecoration: 'none', fontSize: 13 }}>Privacy</Link>
          <Link href="/admin" style={{ color: 'var(--text3)', textDecoration: 'none', fontSize: 13 }}>Admin</Link>
        </div>
        <div style={{ fontSize: 13, color: 'var(--text3)' }}>© 2025 StyleBuddy</div>
      </footer>
    </div>
  );
}
