'use client';
import Link from 'next/link';

const LOOKBOOKS = [
  {
    title: 'Office Chic 2025',
    desc: 'Sharp, modern workwear for the new-age professional.',
    occasion: 'office',
    items: 12,
    color: 'var(--gold)',
    gradient: 'linear-gradient(135deg, #1a1408, #0f0f14)',
    emoji: '💼',
    tags: ['Smart Casual', 'Formal', 'Minimalist'],
  },
  {
    title: 'Wedding Season',
    desc: 'Festive outfits for every role — guest, groomsmen, bridesmaids.',
    occasion: 'wedding',
    items: 18,
    color: '#e060a0',
    gradient: 'linear-gradient(135deg, #1a0810, #0f0f14)',
    emoji: '💒',
    tags: ['Ethnic Fusion', 'Formal', 'Festive'],
  },
  {
    title: 'Monsoon Mood',
    desc: 'Stay stylish through the rain — layered, cosy, and chic.',
    occasion: 'casual',
    items: 10,
    color: '#4080e0',
    gradient: 'linear-gradient(135deg, #08101a, #0f0f14)',
    emoji: '🌧️',
    tags: ['Streetwear', 'Utility', 'Casual'],
  },
  {
    title: 'College Freshers',
    desc: 'First-day-of-college energy. Bold, comfortable, statement.',
    occasion: 'college',
    items: 14,
    color: '#8060e0',
    gradient: 'linear-gradient(135deg, #100814, #0f0f14)',
    emoji: '🎓',
    tags: ['Streetwear', 'Trendy', 'Casual'],
  },
  {
    title: 'Date Night Edit',
    desc: 'Outfits that make a statement without trying too hard.',
    occasion: 'date',
    items: 8,
    color: '#e060a0',
    gradient: 'linear-gradient(135deg, #1a0810, #0f0f14)',
    emoji: '🌙',
    tags: ['Trendy', 'Smart Casual', 'Minimalist'],
  },
  {
    title: 'Travel Capsule',
    desc: 'Versatile pieces that work across climates and occasions.',
    occasion: 'travel',
    items: 10,
    color: '#40c0a0',
    gradient: 'linear-gradient(135deg, #081410, #0f0f14)',
    emoji: '✈️',
    tags: ['Utility', 'Minimalist', 'Smart Casual'],
  },
];

const TRENDING_TAGS = ['Oversized', 'Monochrome', 'Co-Ords', 'Y2K Revival', 'Quiet Luxury', 'Gorpcore', 'Coastal Aesthetic', 'Indie Sleaze'];

export default function TrendsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <nav style={{ padding: '18px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'rgba(6,6,8,0.95)', backdropFilter: 'blur(20px)', zIndex: 100 }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
        </Link>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link href="/saved" className="btn-glass" style={{ padding: '8px 18px', fontSize: 13 }}>My Saves</Link>
          <Link href="/create" className="btn-gold" style={{ padding: '10px 22px', fontSize: 13 }}>Get Styled ✦</Link>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <div className="tag" style={{ marginBottom: 14 }}>✦ Weekly Lookbooks</div>
          <h1 className="font-display" style={{ fontSize: 52, fontWeight: 700, letterSpacing: -2, marginBottom: 16 }}>
            What's <em style={{ color: 'var(--gold)' }}>trending</em><br />this week
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: 16, maxWidth: 480 }}>
            Curated outfit collections for every season, occasion, and style moment. Pick a lookbook and get styled instantly.
          </p>
        </div>

        {/* Trending tags */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: 'var(--text3)', marginBottom: 16, textTransform: 'uppercase' }}>Trending Styles</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {TRENDING_TAGS.map(tag => (
              <Link key={tag} href={`/create?style=${tag.toLowerCase()}`} className="chip-select" style={{ textDecoration: 'none' }}>
                {tag}
              </Link>
            ))}
          </div>
        </div>

        <div className="gold-line" style={{ marginBottom: 56 }} />

        {/* Lookbook grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {LOOKBOOKS.map((lb, i) => (
            <div key={lb.title} className="hover-card" style={{
              padding: 0, borderRadius: 20, overflow: 'hidden',
              border: `1px solid var(--border)`,
              background: lb.gradient,
              cursor: 'pointer',
            }}>
              {/* Top colored bar */}
              <div style={{ height: 3, background: `linear-gradient(90deg, ${lb.color}, transparent)` }} />

              <div style={{ padding: 28 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  <span style={{ fontSize: 40 }}>{lb.emoji}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: lb.color, background: `${lb.color}15`, padding: '4px 12px', borderRadius: 100, letterSpacing: 0.5 }}>
                    {lb.items} Looks
                  </span>
                </div>

                <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 8, letterSpacing: -0.3 }}>{lb.title}</h3>
                <p style={{ color: 'var(--text2)', fontSize: 13, lineHeight: 1.6, marginBottom: 20 }}>{lb.desc}</p>

                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 24 }}>
                  {lb.tags.map(tag => (
                    <span key={tag} style={{ fontSize: 10, fontWeight: 600, color: 'var(--text3)', border: '1px solid var(--border)', borderRadius: 100, padding: '3px 10px' }}>{tag}</span>
                  ))}
                </div>

                <Link href={`/create?occasion=${lb.occasion}`} style={{
                  display: 'block', textAlign: 'center',
                  padding: '11px', borderRadius: 100,
                  border: `1px solid ${lb.color}44`,
                  color: lb.color, textDecoration: 'none',
                  fontSize: 13, fontWeight: 700,
                  background: `${lb.color}08`,
                  transition: 'all 0.2s',
                }}>
                  Get this look →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: 80 }}>
          <div className="tag" style={{ justifyContent: 'center', marginBottom: 20 }}>✦ Or start fresh</div>
          <h2 className="font-display" style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1, marginBottom: 20 }}>
            Build your own <em style={{ color: 'var(--gold)' }}>custom look</em>
          </h2>
          <p style={{ color: 'var(--text2)', marginBottom: 36, fontSize: 15 }}>Answer 5 questions, get styled in 60 seconds.</p>
          <Link href="/create" className="btn-gold" style={{ padding: '16px 48px', fontSize: 16 }}>
            ✦ Build My Outfit
          </Link>
        </div>
      </div>
    </div>
  );
}
