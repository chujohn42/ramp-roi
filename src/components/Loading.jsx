const steps = [
  'Analyzing your company profile...',
  'Calculating time savings...',
  'Estimating annual ROI...',
  'Personalizing feature recommendations...',
  'Building your action plan...',
];

import { useEffect, useState } from 'react';

export default function Loading() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % steps.length), 1600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="animate-fade-in" style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 24px', textAlign: 'center',
    }}>
      {/* Animated logo mark */}
      <div style={{ marginBottom: '40px', position: 'relative' }}>
        <div style={{
          width: '80px', height: '80px',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(0,197,55,0.15), rgba(0,197,55,0.05))',
          border: '1px solid rgba(0,197,55,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '36px',
          animation: 'glowPulse 2s ease-in-out infinite',
        }}>
          ⚡
        </div>
        <div style={{
          position: 'absolute',
          inset: '-8px',
          borderRadius: '32px',
          border: '2px solid rgba(0,197,55,0.15)',
          animation: 'glowPulse 2s ease-in-out infinite',
          animationDelay: '0.3s',
        }} />
      </div>

      <h3 style={{
        fontSize: '22px', fontWeight: 700,
        color: '#fff', marginBottom: '12px',
        letterSpacing: '-0.02em',
      }}>
        Generating your personalized analysis
      </h3>

      <p
        key={idx}
        className="animate-fade-in"
        style={{
          fontSize: '15px', color: 'var(--ramp-gray)',
          marginBottom: '40px',
        }}
      >
        {steps[idx]}
      </p>

      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {steps.map((_, i) => (
          <div key={i} style={{
            width: i === idx ? '24px' : '8px',
            height: '8px',
            borderRadius: '999px',
            background: i === idx ? 'var(--ramp-green)' : 'rgba(255,255,255,0.1)',
            transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
            boxShadow: i === idx ? '0 0 8px rgba(0,197,55,0.5)' : 'none',
          }} />
        ))}
      </div>
    </div>
  );
}
