'use client';
import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '@/store/auth';
import { initiatePayment } from '@/lib/api';

const FREE_FEATURES = ['5 outfit sets total', 'Rule-based styling', '3 outfit options', 'Real buy links', 'Share & friend voting'];
const PREMIUM_FEATURES = ['Unlimited outfit sets', 'Claude AI styling', '5 outfit options per session', 'Body-type aware looks', 'Personal styling tips', '7-day outfit calendar', 'Trending lookbooks access', 'Style DNA profile', 'Priority support'];

export default function UpgradePage() {
  const { user, refresh } = useAuth();
  const [plan, setPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) { toast.error('Please sign in first'); return; }
    setLoading(true);
    try {
      await initiatePayment({
        plan,
        userEmail: user.email,
        userName: user.name,
        onSuccess: () => { toast.success('Welcome to Premium ✦'); refresh(); setLoading(false); },
        onError: (e) => { toast.error(e); setLoading(false); },
      });
    } catch (e: any) { toast.error(e.message); setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <nav style={{ padding: '18px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
        </Link>
        <Link href="/create" style={{ color: 'var(--text2)', textDecoration: 'none', fontSize: 14 }}>← Back to app</Link>
      </nav>

      <div style={{ maxWidth: 760, margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
        {/* Glow */}
        <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,168,67,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="tag" style={{ justifyContent: 'center', marginBottom: 16 }}>✦ Premium</div>
        <h1 className="font-display" style={{ fontSize: 52, fontWeight: 900, letterSpacing: -2, marginBottom: 20, lineHeight: 1.05 }}>
          Unlock <em style={{ color: 'var(--gold)' }}>AI Styling</em>
        </h1>
        <p style={{ color: 'var(--text2)', fontSize: 17, marginBottom: 56, maxWidth: 440, margin: '0 auto 56px' }}>
          Let Claude AI pick complete outfits based on your body type, personal preferences, and exact occasion.
        </p>

        {/* Plan toggle */}
        <div style={{ display: 'inline-flex', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 100, padding: 4, marginBottom: 52 }}>
          {(['monthly', 'yearly'] as const).map(p => (
            <button key={p} onClick={() => setPlan(p)} style={{
              padding: '10px 28px', borderRadius: 100, border: 'none',
              background: plan === p ? 'linear-gradient(135deg, #d4a843, #f0c060)' : 'transparent',
              color: plan === p ? '#060608' : 'var(--text2)',
              fontWeight: 700, cursor: 'pointer', fontSize: 14, transition: 'all 0.3s',
              fontFamily: 'Inter, sans-serif',
            }}>
              {p === 'monthly' ? 'Monthly' : '✦ Yearly — Save 37%'}
            </button>
          ))}
        </div>

        {/* Plans */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 48 }}>
          {/* Free */}
          <div className="premium-card" style={{ padding: 36, textAlign: 'left' }}>
            <div style={{ fontSize: 13, color: 'var(--text2)', fontWeight: 600, marginBottom: 10 }}>Free</div>
            <div className="font-display" style={{ fontSize: 44, fontWeight: 700, marginBottom: 4 }}>₹0</div>
            <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 28 }}>5 outfit sets</div>
            <div className="gold-line" style={{ marginBottom: 24 }} />
            {FREE_FEATURES.map(f => (
              <div key={f} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: 'var(--text2)' }}>
                <span style={{ color: 'var(--text3)', marginTop: 1 }}>○</span> {f}
              </div>
            ))}
            <Link href="/create" className="btn-glass" style={{ display: 'block', marginTop: 28, textAlign: 'center' }}>Continue Free</Link>
          </div>

          {/* Premium */}
          <div style={{ padding: 36, textAlign: 'left', background: 'linear-gradient(145deg, #1a1508, #0f0f14)', border: '1px solid var(--gold3)', borderRadius: 20, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }} />
            <div style={{ position: 'absolute', top: 16, right: 16 }}><span className="badge-premium">Most Popular</span></div>
            <div style={{ fontSize: 13, color: 'var(--gold)', fontWeight: 600, marginBottom: 10 }}>Premium</div>
            <div className="font-display" style={{ fontSize: 44, fontWeight: 700, color: 'var(--gold)', marginBottom: 4 }}>
              {plan === 'monthly' ? '₹199' : '₹1,499'}
              <span style={{ fontSize: 15, color: 'var(--text3)', fontFamily: 'Inter,sans-serif', fontWeight: 400 }}>{plan === 'monthly' ? '/mo' : '/yr'}</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 28 }}>
              {plan === 'yearly' ? 'Just ₹125/month, billed yearly' : 'Billed monthly · cancel anytime'}
            </div>
            <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, var(--gold3), transparent)', marginBottom: 24 }} />
            {PREMIUM_FEATURES.map(f => (
              <div key={f} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: 'var(--text)' }}>
                <span style={{ color: 'var(--gold)', marginTop: 1 }}>✦</span> {f}
              </div>
            ))}
            <button onClick={handleUpgrade} className="btn-gold" style={{ width: '100%', marginTop: 28, fontSize: 15, padding: '14px' }} disabled={loading}>
              {loading ? 'Processing...' : `Upgrade — ${plan === 'monthly' ? '₹199/mo' : '₹1,499/yr'}`}
            </button>
          </div>
        </div>

        <p style={{ color: 'var(--text3)', fontSize: 13 }}>🔒 Secure payment via Razorpay · Cancel anytime · No hidden fees</p>
      </div>
    </div>
  );
}
