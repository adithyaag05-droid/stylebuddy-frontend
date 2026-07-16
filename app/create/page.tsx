'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { useAuth } from '@/store/auth';

const GENDERS = [
  { id: 'male', label: 'Men', emoji: '👔', desc: 'Shirts, trousers, kurtas & more' },
  { id: 'female', label: 'Women', emoji: '👗', desc: 'Dresses, kurtis, co-ords & more' },
  { id: 'unisex', label: 'Unisex', emoji: '⚡', desc: 'Gender-neutral, oversized styles' },
];

const OCCASIONS = [
  { id: 'college', label: 'College', emoji: '🎓' },
  { id: 'office', label: 'Office', emoji: '💼' },
  { id: 'date', label: 'Date Night', emoji: '🌙' },
  { id: 'casual', label: 'Casual', emoji: '☕' },
  { id: 'party', label: 'Party', emoji: '✨' },
  { id: 'wedding', label: 'Wedding', emoji: '💒' },
  { id: 'travel', label: 'Travel', emoji: '✈️' },
  { id: 'festive', label: 'Festive', emoji: '🪔' },
];

const STYLES = [
  { id: 'streetwear', label: 'Streetwear', emoji: '🔥' },
  { id: 'minimalist', label: 'Minimalist', emoji: '⬜' },
  { id: 'formal', label: 'Formal', emoji: '👔' },
  { id: 'smart casual', label: 'Smart Casual', emoji: '✨' },
  { id: 'trendy', label: 'Trendy', emoji: '💫' },
  { id: 'ethnic fusion', label: 'Ethnic Fusion', emoji: '🪔' },
  { id: 'utility', label: 'Utility', emoji: '🎒' },
  { id: 'monochrome', label: 'Monochrome', emoji: '🖤' },
];

const BUDGETS = [
  { label: 'Budget', sub: 'Under ₹1,500', min: 500, max: 1500 },
  { label: 'Mid Range', sub: '₹1,500 – ₹3,500', min: 1500, max: 3500 },
  { label: 'Premium', sub: '₹3,500 – ₹7,000', min: 3500, max: 7000 },
  { label: 'Luxury', sub: '₹7,000 and above', min: 7000, max: 20000 },
];

const BODY_TYPES = ['Slim', 'Athletic', 'Regular', 'Plus Size', 'Petite', 'Curvy', 'Tall', 'Short'];
const SEASONS = [{ id: 'all', label: 'All Seasons' }, { id: 'summer', label: '☀️ Summer' }, { id: 'winter', label: '❄️ Winter' }, { id: 'monsoon', label: '🌧️ Monsoon' }];

const STEPS = [
  { id: 0, label: 'Gender', icon: '👤' },
  { id: 1, label: 'Occasion', icon: '📍' },
  { id: 2, label: 'Style', icon: '🎨' },
  { id: 3, label: 'Budget', icon: '💰' },
  { id: 4, label: 'Finalise', icon: '✦' },
];

function CreateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, token, setAuth, refresh } = useAuth();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [gender, setGender] = useState('');
  const [occasion, setOccasion] = useState(searchParams.get('occasion') || '');
  const [style, setStyle] = useState('');
  const [budget, setBudget] = useState({ min: 1500, max: 3500, label: 'Mid Range' });
  const [season, setSeason] = useState('all');
  const [bodyType, setBodyType] = useState('');
  const [preferences, setPreferences] = useState('');

  useEffect(() => { if (token) refresh(); }, []);
  useEffect(() => { if (searchParams.get('occasion')) setStep(0); }, []);

  const ensureAuth = async () => {
    if (token && user) return;
    const data = await api.guest();
    setAuth(data.token, data.user);
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await ensureAuth();
      const data = await api.generateOutfits({ occasion, style, gender, budgetMin: budget.min, budgetMax: budget.max, season, bodyType, preferences });
      localStorage.setItem('stylebuddy_outfits', JSON.stringify(data.outfits));
      localStorage.setItem('stylebuddy_isAI', JSON.stringify(data.isAI));
      router.push('/results');
    } catch (e: any) {
      if (e.message?.includes('limit')) { toast.error('Free limit reached! Upgrade for unlimited.'); router.push('/upgrade'); }
      else toast.error(e.message || 'Generation failed');
    } finally { setLoading(false); }
  };

  const navStyle = {
    padding: '20px 48px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--border)',
    position: 'sticky' as const,
    top: 0,
    zIndex: 100,
    background: 'rgba(6,6,8,0.95)',
    backdropFilter: 'blur(20px)',
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <nav style={navStyle}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>
          <span style={{ color: 'var(--gold)' }}>Style</span><span style={{ color: 'var(--text)' }}>Buddy</span>
        </Link>
        {/* Step progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          {STEPS.map((s, i) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center' }}>
              <button onClick={() => i < step && setStep(i)} style={{
                width: 32, height: 32,
                borderRadius: '50%',
                border: `1.5px solid ${step === i ? 'var(--gold)' : step > i ? 'var(--gold)' : 'var(--border)'}`,
                background: step > i ? 'var(--gold)' : step === i ? 'rgba(212,168,67,0.1)' : 'transparent',
                color: step > i ? '#060608' : step === i ? 'var(--gold)' : 'var(--text3)',
                cursor: i < step ? 'pointer' : 'default',
                fontSize: 12, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s',
              }}>
                {step > i ? '✓' : i + 1}
              </button>
              {i < STEPS.length - 1 && (
                <div style={{ width: 32, height: 1, background: step > i ? 'var(--gold3)' : 'var(--border)', transition: 'all 0.3s' }} />
              )}
            </div>
          ))}
        </div>
        <span style={{ color: 'var(--text3)', fontSize: 13 }}>Step {step + 1} of {STEPS.length}</span>
      </nav>

      <div style={{ maxWidth: 560, margin: '0 auto', padding: '60px 24px' }}>

        {/* STEP 0: Gender */}
        {step === 0 && (
          <div style={{ animation: 'fadeUp 0.5s ease' }}>
            <div className="tag" style={{ marginBottom: 12 }}>✦ Step 1 of 5</div>
            <h2 className="font-display" style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>Who are we<br /><em>styling today?</em></h2>
            <p style={{ color: 'var(--text2)', marginBottom: 40, fontSize: 15 }}>We'll personalise everything based on your answer.</p>
            <div style={{ display: 'grid', gap: 14, marginBottom: 40 }}>
              {GENDERS.map(g => (
                <button key={g.id} onClick={() => setGender(g.id)} style={{
                  border: `1.5px solid ${gender === g.id ? 'var(--gold)' : 'var(--border)'}`,
                  background: gender === g.id ? 'rgba(212,168,67,0.06)' : 'var(--card)',
                  borderRadius: 16, padding: '20px 24px',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 20,
                  transition: 'all 0.25s', textAlign: 'left',
                }}>
                  <span style={{ fontSize: 32 }}>{g.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: gender === g.id ? 'var(--gold)' : 'var(--text)', marginBottom: 3 }}>{g.label}</div>
                    <div style={{ fontSize: 13, color: 'var(--text2)' }}>{g.desc}</div>
                  </div>
                  {gender === g.id && <div style={{ marginLeft: 'auto', color: 'var(--gold)', fontSize: 18 }}>✦</div>}
                </button>
              ))}
            </div>
            <button className="btn-gold" style={{ width: '100%', fontSize: 16, padding: '16px' }} onClick={() => setStep(1)} disabled={!gender}>Continue →</button>
          </div>
        )}

        {/* STEP 1: Occasion */}
        {step === 1 && (
          <div style={{ animation: 'fadeUp 0.5s ease' }}>
            <div className="tag" style={{ marginBottom: 12 }}>✦ Step 2 of 5</div>
            <h2 className="font-display" style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>What's the<br /><em>occasion?</em></h2>
            <p style={{ color: 'var(--text2)', marginBottom: 40, fontSize: 15 }}>Pick where you're heading.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 40 }}>
              {OCCASIONS.map(o => (
                <button key={o.id} onClick={() => setOccasion(o.id)} style={{
                  border: `1.5px solid ${occasion === o.id ? 'var(--gold)' : 'var(--border)'}`,
                  background: occasion === o.id ? 'rgba(212,168,67,0.06)' : 'var(--card)',
                  borderRadius: 14, padding: '18px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.25s',
                }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{o.emoji}</div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: occasion === o.id ? 'var(--gold)' : 'var(--text)' }}>{o.label}</div>
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn-glass" style={{ flex: 1 }} onClick={() => setStep(0)}>← Back</button>
              <button className="btn-gold" style={{ flex: 2, fontSize: 15, padding: '14px' }} onClick={() => setStep(2)} disabled={!occasion}>Continue →</button>
            </div>
          </div>
        )}

        {/* STEP 2: Style */}
        {step === 2 && (
          <div style={{ animation: 'fadeUp 0.5s ease' }}>
            <div className="tag" style={{ marginBottom: 12 }}>✦ Step 3 of 5</div>
            <h2 className="font-display" style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>Your personal<br /><em>aesthetic?</em></h2>
            <p style={{ color: 'var(--text2)', marginBottom: 40, fontSize: 15 }}>Pick the vibe that feels most like you.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 40 }}>
              {STYLES.map(s => (
                <button key={s.id} onClick={() => setStyle(s.id)} style={{
                  border: `1.5px solid ${style === s.id ? 'var(--pink)' : 'var(--border)'}`,
                  background: style === s.id ? 'rgba(224,96,160,0.06)' : 'var(--card)',
                  borderRadius: 14, padding: '16px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.25s',
                }}>
                  <span style={{ fontSize: 22 }}>{s.emoji}</span>
                  <span style={{ fontWeight: 600, fontSize: 14, color: style === s.id ? 'var(--pink)' : 'var(--text)' }}>{s.label}</span>
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn-glass" style={{ flex: 1 }} onClick={() => setStep(1)}>← Back</button>
              <button className="btn-gold" style={{ flex: 2, fontSize: 15, padding: '14px' }} onClick={() => setStep(3)} disabled={!style}>Continue →</button>
            </div>
          </div>
        )}

        {/* STEP 3: Budget */}
        {step === 3 && (
          <div style={{ animation: 'fadeUp 0.5s ease' }}>
            <div className="tag" style={{ marginBottom: 12 }}>✦ Step 4 of 5</div>
            <h2 className="font-display" style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>What's your<br /><em>budget?</em></h2>
            <p style={{ color: 'var(--text2)', marginBottom: 40, fontSize: 15 }}>We'll find complete looks within your range.</p>
            <div style={{ display: 'grid', gap: 12, marginBottom: 32 }}>
              {BUDGETS.map(b => (
                <button key={b.label} onClick={() => setBudget({ min: b.min, max: b.max, label: b.label })} style={{
                  border: `1.5px solid ${budget.label === b.label ? 'var(--gold)' : 'var(--border)'}`,
                  background: budget.label === b.label ? 'rgba(212,168,67,0.06)' : 'var(--card)',
                  borderRadius: 14, padding: '18px 24px', cursor: 'pointer',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.25s',
                }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: budget.label === b.label ? 'var(--gold)' : 'var(--text)', marginBottom: 3 }}>{b.label}</div>
                    <div style={{ fontSize: 13, color: 'var(--text2)' }}>{b.sub}</div>
                  </div>
                  {budget.label === b.label && <span style={{ color: 'var(--gold)', fontSize: 18 }}>✦</span>}
                </button>
              ))}
            </div>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12 }}>Season</div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {SEASONS.map(s => (
                  <button key={s.id} onClick={() => setSeason(s.id)} className={`chip-select${season === s.id ? ' active' : ''}`}>{s.label}</button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn-glass" style={{ flex: 1 }} onClick={() => setStep(2)}>← Back</button>
              <button className="btn-gold" style={{ flex: 2, fontSize: 15, padding: '14px' }} onClick={() => setStep(4)}>Continue →</button>
            </div>
          </div>
        )}

        {/* STEP 4: Finalise */}
        {step === 4 && (
          <div style={{ animation: 'fadeUp 0.5s ease' }}>
            <div className="tag" style={{ marginBottom: 12 }}>✦ Step 5 of 5</div>
            <h2 className="font-display" style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>Almost ready.<br /><em>Last details.</em></h2>
            <p style={{ color: 'var(--text2)', marginBottom: 40, fontSize: 15 }}>These are optional but help us style better.</p>

            {/* Summary */}
            <div className="premium-card" style={{ padding: 20, marginBottom: 28 }}>
              <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 700, letterSpacing: 1, marginBottom: 12 }}>YOUR PREFERENCES</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[gender, occasion, style, budget.label, season].filter(Boolean).map(item => (
                  <span key={item} style={{ background: 'rgba(212,168,67,0.08)', border: '1px solid var(--gold3)', borderRadius: 100, padding: '4px 12px', fontSize: 12, color: 'var(--gold)', textTransform: 'capitalize' }}>{item}</span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12 }}>Body Type (optional)</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {BODY_TYPES.map(b => (
                  <button key={b} onClick={() => setBodyType(bodyType === b ? '' : b)} className={`chip-select${bodyType === b ? ' active' : ''}`}>{b}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1.5, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12 }}>
                Extra Preferences <span style={{ color: 'var(--gold)' }}>(AI Premium Feature)</span>
              </div>
              <textarea
                className="input-premium"
                placeholder="e.g. I prefer loose fits, no bright colours, love layering, avoid synthetic fabrics..."
                value={preferences}
                onChange={e => setPreferences(e.target.value)}
                rows={3}
                style={{ resize: 'none', lineHeight: 1.6 }}
              />
              {user?.plan !== 'premium' && (
                <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 8 }}>
                  ✦ Upgrade to <Link href="/upgrade" style={{ color: 'var(--gold)' }}>Premium</Link> to use AI with your preferences
                </p>
              )}
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn-glass" style={{ flex: 1 }} onClick={() => setStep(3)}>← Back</button>
              <button className="btn-gold" style={{ flex: 2, fontSize: 16, padding: '16px' }} onClick={handleGenerate} disabled={loading}>
                {loading ? '✦ Generating your looks...' : '✦ Generate My Outfits'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)' }}>✦ Loading...</div>}>
      <CreateContent />
    </Suspense>
  );
}
