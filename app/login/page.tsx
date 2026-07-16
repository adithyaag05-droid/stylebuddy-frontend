'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { useAuth } from '@/store/auth';

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.login(email, password);
      setAuth(data.token, data.user);
      toast.success(`Welcome back ✦`);
      router.push('/saved');
    } catch (e: any) { toast.error(e.message); }
    finally { setLoading(false); }
  };

  const handleGuest = async () => {
    setLoading(true);
    try {
      const data = await api.guest();
      setAuth(data.token, data.user);
      router.push('/create');
    } catch { toast.error('Guest login failed'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      {/* Background glow */}
      <div style={{ position: 'fixed', top: '30%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,168,67,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <nav style={{ padding: '20px 48px', borderBottom: '1px solid var(--border)' }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
        </Link>
      </nav>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div className="tag" style={{ marginBottom: 16 }}>✦ Welcome back</div>
          <h1 className="font-display" style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1, marginBottom: 8 }}>
            Sign in to<br /><em style={{ color: 'var(--gold)' }}>StyleBuddy</em>
          </h1>
          <p style={{ color: 'var(--text2)', marginBottom: 40, fontSize: 15 }}>Your saved outfits and style profile are waiting.</p>

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: 16, marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8 }}>Email</div>
              <input className="input-premium" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8 }}>Password</div>
              <input className="input-premium" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn-gold" style={{ width: '100%', fontSize: 16, padding: '15px', marginTop: 8, borderRadius: 12 }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in ✦'}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div className="gold-line" style={{ flex: 1 }} />
            <span style={{ color: 'var(--text3)', fontSize: 12 }}>or</span>
            <div className="gold-line" style={{ flex: 1 }} />
          </div>

          <button className="btn-glass" style={{ width: '100%', fontSize: 15, padding: '14px', borderRadius: 12 }} onClick={handleGuest} disabled={loading}>
            Continue as Guest
          </button>

          <p style={{ textAlign: 'center', color: 'var(--text3)', fontSize: 14, marginTop: 28 }}>
            No account? <Link href="/register" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>Create one free →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
