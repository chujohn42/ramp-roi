const featureIcons = {
  card: '💳',
  receipt: '🧾',
  analytics: '📊',
  autopilot: '🤖',
  bill: '📄',
  travel: '✈️',
  reimbursement: '💸',
  approval: '✅',
};

function ScoreRing({ score }) {
  const radius = 52;
  const circ = 2 * Math.PI * radius;
  const pct = score / 10;
  const dash = circ * pct;

  const color = score >= 8 ? '#00c537' : score >= 5 ? '#f59e0b' : '#ef4444';

  return (
    <div style={{ position: 'relative', width: '140px', height: '140px' }} className="animate-score">
      <svg width="140" height="140" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="70" cy="70" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <circle
          cx="70" cy="70" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: '36px', fontWeight: 800, color, lineHeight: 1, letterSpacing: '-0.02em' }}>
          {score}
        </span>
        <span style={{ fontSize: '12px', color: 'var(--ramp-gray)', fontWeight: 500 }}>/10</span>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, delay, prefix = '', suffix = '' }) {
  return (
    <div
      className={`animate-count-up delay-${delay}`}
      style={{
        background: 'var(--ramp-surface)',
        border: '1px solid var(--ramp-border)',
        borderRadius: '16px',
        padding: '24px',
        flex: 1,
        minWidth: '200px',
      }}
    >
      <div style={{ fontSize: '13px', color: 'var(--ramp-gray)', fontWeight: 500, marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
      </div>
      <div style={{ fontSize: '34px', fontWeight: 800, color: 'var(--ramp-green)', letterSpacing: '-0.03em', lineHeight: 1 }}>
        {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
      </div>
      {sub && (
        <div style={{ fontSize: '13px', color: 'var(--ramp-gray)', marginTop: '8px', lineHeight: 1.5 }}>
          {sub}
        </div>
      )}
    </div>
  );
}

function FeatureCard({ feature, delay }) {
  const icon = featureIcons[feature.icon] || '⚡';
  return (
    <div
      className={`animate-fade-in-up delay-${delay}`}
      style={{
        background: 'var(--ramp-surface)',
        border: '1px solid var(--ramp-border)',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        gap: '16px',
        alignItems: 'flex-start',
        transition: 'border-color 0.2s',
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(0,197,55,0.3)'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--ramp-border)'}
    >
      <div style={{
        width: '44px', height: '44px', flexShrink: 0,
        borderRadius: '12px',
        background: 'var(--ramp-green-light)',
        border: '1px solid rgba(0,197,55,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '20px',
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>
          {feature.name}
        </div>
        <div style={{ fontSize: '14px', color: 'var(--ramp-gray)', lineHeight: 1.6 }}>
          {feature.benefit}
        </div>
      </div>
    </div>
  );
}

function ActionStep({ item, delay }) {
  return (
    <div
      className={`animate-fade-in-up delay-${delay}`}
      style={{
        display: 'flex',
        gap: '20px',
        alignItems: 'flex-start',
        padding: '20px 0',
        borderBottom: '1px solid var(--ramp-border)',
      }}
    >
      <div style={{
        flexShrink: 0,
        width: '40px', height: '40px',
        borderRadius: '50%',
        background: 'var(--ramp-green-light)',
        border: '2px solid rgba(0,197,55,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '13px', fontWeight: 800, color: 'var(--ramp-green)',
      }}>
        W{item.week}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
          {item.title}
        </div>
        <div style={{ fontSize: '14px', color: 'var(--ramp-gray)', lineHeight: 1.6 }}>
          {item.description}
        </div>
      </div>
    </div>
  );
}

export default function Results({ data, onReset }) {
  return (
    <div style={{ width: '100%', maxWidth: '720px', margin: '0 auto' }}>
      {/* Hero */}
      <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'var(--ramp-green-light)',
          border: '1px solid rgba(0,197,55,0.25)',
          borderRadius: '999px',
          padding: '6px 16px',
          fontSize: '13px', fontWeight: 600, color: 'var(--ramp-green)',
          marginBottom: '20px',
          letterSpacing: '0.04em', textTransform: 'uppercase',
        }}>
          ✦ Your ROI Analysis is Ready
        </div>
        <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', marginBottom: '12px', lineHeight: 1.2 }}>
          Here's what Ramp could do<br />for your business
        </h2>
        <p style={{ fontSize: '16px', color: 'var(--ramp-gray)', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto' }}>
          {data.readinessSummary}
        </p>
      </div>

      {/* Readiness Score */}
      <div
        className="animate-fade-in-up delay-100"
        style={{
          background: 'linear-gradient(135deg, rgba(0,197,55,0.06) 0%, rgba(0,168,46,0.03) 100%)',
          border: '1px solid rgba(0,197,55,0.2)',
          borderRadius: '20px',
          padding: '32px',
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          marginBottom: '24px',
          flexWrap: 'wrap',
        }}
      >
        <ScoreRing score={data.readinessScore} />
        <div style={{ flex: 1, minWidth: '220px' }}>
          <div style={{ fontSize: '13px', color: 'var(--ramp-green)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
            Ramp Readiness Score
          </div>
          <div style={{ fontSize: '26px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '8px' }}>
            {data.readinessLabel}
          </div>
          <div style={{ fontSize: '14px', color: 'var(--ramp-gray)', lineHeight: 1.6 }}>
            {data.readinessSummary}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <StatCard
          label="Hours Saved / Month"
          value={data.hoursSavedPerMonth}
          sub={data.hoursSavedBreakdown}
          delay={200}
          suffix=" hrs"
        />
        <StatCard
          label="Est. Annual Savings"
          value={data.annualDollarSavings}
          sub={data.dollarSavingsBreakdown}
          delay={300}
          prefix="$"
        />
      </div>

      {/* Top Features */}
      <div className="animate-fade-in-up delay-400" style={{ marginBottom: '24px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '4px' }}>
            Top Ramp Features for You
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--ramp-gray)' }}>
            Personalized based on your company profile and pain points.
          </p>
        </div>
        <div style={{ display: 'grid', gap: '12px' }}>
          {data.topFeatures.map((f, i) => (
            <FeatureCard key={i} feature={f} delay={(i + 4) * 100} />
          ))}
        </div>
      </div>

      {/* 4-Week Action Plan */}
      <div
        className="animate-fade-in-up delay-600"
        style={{
          background: 'var(--ramp-surface)',
          border: '1px solid var(--ramp-border)',
          borderRadius: '20px',
          padding: '28px',
          marginBottom: '24px',
        }}
      >
        <div style={{ marginBottom: '8px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '4px' }}>
            Your 4-Week Launch Plan
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--ramp-gray)' }}>
            A concrete roadmap to get up and running with Ramp.
          </p>
        </div>
        {data.actionPlan.map((item, i) => (
          <ActionStep key={i} item={item} delay={(i + 6) * 100} />
        ))}
      </div>

      {/* Closing insight */}
      <div
        className="animate-fade-in-up delay-700"
        style={{
          background: 'linear-gradient(135deg, rgba(0,197,55,0.08), rgba(0,197,55,0.03))',
          border: '1px solid rgba(0,197,55,0.2)',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '32px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '22px', marginBottom: '10px' }}>💡</div>
        <p style={{ fontSize: '15px', color: '#d0d0d0', lineHeight: 1.7, fontStyle: 'italic' }}>
          "{data.closingInsight}"
        </p>
      </div>

      {/* CTA */}
      <div className="animate-fade-in-up delay-800" style={{ textAlign: 'center', marginBottom: '16px' }}>
        <a
          href="https://ramp.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '16px 40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #00a82e, #00c537)',
            color: '#000',
            fontWeight: 700,
            fontSize: '16px',
            textDecoration: 'none',
            boxShadow: '0 4px 24px rgba(0,197,55,0.35)',
            letterSpacing: '-0.01em',
            transition: 'transform 0.2s, box-shadow 0.2s',
            marginBottom: '16px',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,197,55,0.45)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,197,55,0.35)'; }}
        >
          Get Started with Ramp →
        </a>
        <div style={{ marginTop: '12px' }}>
          <button
            onClick={onReset}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--ramp-gray)',
              fontSize: '14px',
              cursor: 'pointer',
              fontFamily: 'var(--font)',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
          >
            Start over with different answers
          </button>
        </div>
      </div>
    </div>
  );
}
