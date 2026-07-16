'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { useAuth } from '@/store/auth';

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.register(email, password, name);
      setAuth(data.token, data.user);
      toast.success('Welcome to StyleBuddy ✦');
      router.push('/create');
    } catch (e: any) { toast.error(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'fixed', top: '30%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,168,67,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <nav style={{ padding: '20px 48px', borderBottom: '1px solid var(--border)' }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
        </Link>
      </nav>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div className="tag" style={{ marginBottom: 16 }}>✦ Get Started Free</div>
          <h1 className="font-display" style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1, marginBottom: 8 }}>
            Create your<br /><em style={{ color: 'var(--gold)' }}>style profile</em>
          </h1>
          <p style={{ color: 'var(--text2)', marginBottom: 40, fontSize: 15 }}>5 free outfit sets. No credit card needed.</p>

          <form onSubmit={handleRegister} style={{ display: 'grid', gap: 16, marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8 }}>Your Name</div>
              <input className="input-premium" placeholder="Virat Kumar" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8 }}>Email</div>
              <input className="input-premium" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8 }}>Password</div>
              <input className="input-premium" type="password" placeholder="Min 8 characters" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required />
            </div>
            <button type="submit" className="btn-gold" style={{ width: '100%', fontSize: 16, padding: '15px', marginTop: 8, borderRadius: 12 }} disabled={loading}>
              {loading ? 'Creating...' : 'Create Account & Start ✦'}
            </button>
          </form>

          <p style={{ textAlign: 'center', color: 'var(--text3)', fontSize: 13, marginBottom: 12 }}>
            Already have an account? <Link href="/login" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>Sign in →</Link>
          </p>
          <p style={{ textAlign: 'center', color: 'var(--text3)', fontSize: 12 }}>
            By signing up you agree to our <Link href="/privacy" style={{ color: 'var(--text3)' }}>Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
