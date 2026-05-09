export default function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);

  return (
    <div style={{ marginBottom: '32px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px',
      }}>
        <span style={{ fontSize: '13px', color: 'var(--ramp-gray)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          Step {current} of {total}
        </span>
        <span style={{ fontSize: '13px', color: 'var(--ramp-green)', fontWeight: 600 }}>
          {pct}%
        </span>
      </div>
      <div style={{
        height: '4px',
        background: 'rgba(255,255,255,0.07)',
        borderRadius: '999px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: 'linear-gradient(90deg, var(--ramp-green-dark), var(--ramp-green))',
          borderRadius: '999px',
          transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
          boxShadow: '0 0 12px rgba(0,197,55,0.5)',
        }} />
      </div>
    </div>
  );
}
