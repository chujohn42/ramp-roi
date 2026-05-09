import { useState } from 'react';
import ProgressBar from './ProgressBar';

const questions = [
  {
    id: 'employeeCount',
    step: 1,
    label: 'How many employees does your company have?',
    sublabel: 'This helps us estimate total time savings across your team.',
    type: 'select',
    options: ['1–10', '11–50', '51–200', '201–500', '501–1,000', '1,000+'],
    icon: '👥',
  },
  {
    id: 'monthlySpend',
    step: 2,
    label: 'What is your estimated monthly business spend?',
    sublabel: 'Include T&E, software, vendors, and other company expenses.',
    type: 'select',
    options: ['Under $10K', '$10K–$50K', '$50K–$200K', '$200K–$500K', '$500K–$1M', 'Over $1M'],
    icon: '💳',
  },
  {
    id: 'currentTools',
    step: 3,
    label: 'Which tools do you currently use to manage expenses?',
    sublabel: 'Select all that apply — or describe your current setup.',
    type: 'multiselect',
    options: ['Excel / Google Sheets', 'Expensify', 'Concur', 'QuickBooks', 'NetSuite', 'Paper receipts only', 'Nothing formal'],
    icon: '🛠',
  },
  {
    id: 'reconciliationHours',
    step: 4,
    label: 'How many hours per month does your team spend on manual reconciliation?',
    sublabel: 'Think: matching receipts, fixing coding errors, chasing approvals.',
    type: 'select',
    options: ['Under 5 hrs', '5–15 hrs', '15–40 hrs', '40–80 hrs', '80–160 hrs', 'Over 160 hrs'],
    icon: '⏱',
  },
  {
    id: 'receiptIssues',
    step: 5,
    label: 'How many expense report issues or missing receipts do you deal with monthly?',
    sublabel: 'Issues include missing receipts, wrong GL codes, or policy violations.',
    type: 'select',
    options: ['Fewer than 10', '10–25', '25–50', '50–100', '100–250', 'Over 250'],
    icon: '🧾',
  },
  {
    id: 'spendVisibility',
    step: 6,
    label: 'How would you describe your real-time spend visibility?',
    sublabel: 'How quickly can you answer "How much have we spent this month?"',
    type: 'select',
    options: [
      'Real-time — I know instantly',
      'Within a day',
      'Within a week',
      'End of month only',
      'Honestly, I\'m not sure',
    ],
    icon: '📊',
  },
  {
    id: 'bookCloseTime',
    step: 7,
    label: 'How long does your monthly financial close take?',
    sublabel: 'From when the month ends to when books are finalized.',
    type: 'select',
    options: ['1–3 days', '4–7 days', '8–14 days', '15–21 days', 'Over 3 weeks'],
    icon: '📅',
  },
  {
    id: 'painPoint',
    step: 8,
    label: 'What is your single biggest pain point with expense management today?',
    sublabel: 'Be specific — this personalizes your recommendations.',
    type: 'textarea',
    placeholder: 'e.g. "Employees lose receipts and I spend hours chasing them down before close..."',
    icon: '🎯',
  },
];

const btn = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '14px 28px',
  borderRadius: '12px',
  fontFamily: 'var(--font)',
  fontSize: '15px',
  fontWeight: 600,
  cursor: 'pointer',
  border: 'none',
  transition: 'all 0.2s ease',
  letterSpacing: '-0.01em',
};

export default function Form({ onSubmit }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [direction, setDirection] = useState('right');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const q = questions[step];
  const value = answers[q.id] ?? (q.type === 'multiselect' ? [] : '');
  const isLast = step === questions.length - 1;

  const isValid = () => {
    if (q.type === 'multiselect') return (value).length > 0;
    return String(value).trim().length > 0;
  };

  const go = (dir) => {
    setDirection(dir > 0 ? 'right' : 'left');
    setStep((s) => s + dir);
  };

  const handleSelect = (opt) => {
    setAnswers((a) => ({ ...a, [q.id]: opt }));
  };

  const handleMulti = (opt) => {
    const arr = Array.isArray(value) ? value : [];
    const next = arr.includes(opt) ? arr.filter((x) => x !== opt) : [...arr, opt];
    setAnswers((a) => ({ ...a, [q.id]: next }));
  };

  const handleNext = async () => {
    if (!isValid()) return;
    if (isLast) {
      setIsSubmitting(true);
      await onSubmit(answers);
      setIsSubmitting(false);
    } else {
      go(1);
    }
  };

  const animClass = direction === 'right' ? 'animate-slide-right' : 'animate-slide-left';

  return (
    <div style={{ width: '100%', maxWidth: '620px', margin: '0 auto' }}>
      <ProgressBar current={step + 1} total={questions.length} />

      <div key={step} className={`animate-fade-in-up`}>
        {/* Question header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'var(--ramp-green-light)',
            fontSize: '22px',
            marginBottom: '16px',
            border: '1px solid rgba(0,197,55,0.2)',
          }}>
            {q.icon}
          </div>
          <h2 style={{
            fontSize: '22px',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.3,
            letterSpacing: '-0.02em',
            marginBottom: '8px',
          }}>
            {q.label}
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--ramp-gray)', lineHeight: 1.5 }}>
            {q.sublabel}
          </p>
        </div>

        {/* Input area */}
        {q.type === 'select' && (
          <div style={{ display: 'grid', gap: '10px' }}>
            {q.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelect(opt)}
                style={{
                  ...btn,
                  width: '100%',
                  justifyContent: 'flex-start',
                  padding: '14px 18px',
                  background: value === opt
                    ? 'var(--ramp-green-light)'
                    : 'var(--ramp-surface)',
                  border: `1.5px solid ${value === opt ? 'var(--ramp-green)' : 'var(--ramp-border)'}`,
                  color: value === opt ? 'var(--ramp-green)' : '#e0e0e0',
                  borderRadius: '10px',
                  fontWeight: value === opt ? 600 : 400,
                  fontSize: '15px',
                  letterSpacing: 0,
                  transition: 'all 0.15s ease',
                }}
              >
                <span style={{
                  display: 'inline-block',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  border: `2px solid ${value === opt ? 'var(--ramp-green)' : 'rgba(255,255,255,0.2)'}`,
                  marginRight: '12px',
                  flexShrink: 0,
                  background: value === opt ? 'var(--ramp-green)' : 'transparent',
                  position: 'relative',
                  transition: 'all 0.15s ease',
                }}>
                  {value === opt && (
                    <span style={{
                      position: 'absolute', inset: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#000', fontSize: '11px', fontWeight: 700,
                    }}>✓</span>
                  )}
                </span>
                {opt}
              </button>
            ))}
          </div>
        )}

        {q.type === 'multiselect' && (
          <div style={{ display: 'grid', gap: '10px' }}>
            {q.options.map((opt) => {
              const sel = Array.isArray(value) && value.includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => handleMulti(opt)}
                  style={{
                    ...btn,
                    width: '100%',
                    justifyContent: 'flex-start',
                    padding: '14px 18px',
                    background: sel ? 'var(--ramp-green-light)' : 'var(--ramp-surface)',
                    border: `1.5px solid ${sel ? 'var(--ramp-green)' : 'var(--ramp-border)'}`,
                    color: sel ? 'var(--ramp-green)' : '#e0e0e0',
                    borderRadius: '10px',
                    fontWeight: sel ? 600 : 400,
                    fontSize: '15px',
                    letterSpacing: 0,
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '18px',
                    height: '18px',
                    borderRadius: '4px',
                    border: `2px solid ${sel ? 'var(--ramp-green)' : 'rgba(255,255,255,0.2)'}`,
                    marginRight: '12px',
                    flexShrink: 0,
                    background: sel ? 'var(--ramp-green)' : 'transparent',
                    color: '#000',
                    fontSize: '11px',
                    fontWeight: 700,
                    transition: 'all 0.15s ease',
                  }}>
                    {sel && '✓'}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {q.type === 'textarea' && (
          <textarea
            value={value}
            onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
            placeholder={q.placeholder}
            rows={5}
            style={{
              width: '100%',
              padding: '16px 18px',
              background: 'var(--ramp-surface)',
              border: '1.5px solid var(--ramp-border)',
              borderRadius: '12px',
              color: '#fff',
              fontSize: '15px',
              fontFamily: 'var(--font)',
              resize: 'vertical',
              outline: 'none',
              transition: 'border-color 0.15s',
              lineHeight: 1.6,
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--ramp-green)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--ramp-border)'}
          />
        )}

        {/* Nav buttons */}
        <div style={{
          display: 'flex',
          gap: '12px',
          marginTop: '28px',
          alignItems: 'center',
        }}>
          {step > 0 && (
            <button
              onClick={() => go(-1)}
              style={{
                ...btn,
                background: 'transparent',
                border: '1.5px solid var(--ramp-border)',
                color: 'var(--ramp-gray)',
                padding: '14px 20px',
              }}
            >
              ← Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!isValid() || isSubmitting}
            style={{
              ...btn,
              flex: 1,
              justifyContent: 'center',
              background: isValid() && !isSubmitting
                ? 'linear-gradient(135deg, var(--ramp-green-dark), var(--ramp-green))'
                : 'rgba(255,255,255,0.07)',
              color: isValid() && !isSubmitting ? '#000' : 'rgba(255,255,255,0.3)',
              cursor: isValid() && !isSubmitting ? 'pointer' : 'not-allowed',
              boxShadow: isValid() && !isSubmitting ? '0 4px 20px rgba(0,197,55,0.3)' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            {isSubmitting ? (
              <>
                <span style={{
                  display: 'inline-block',
                  width: '16px', height: '16px',
                  border: '2px solid rgba(0,0,0,0.3)',
                  borderTopColor: '#000',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }} />
                Analyzing...
              </>
            ) : isLast ? (
              'Generate My ROI Analysis →'
            ) : (
              'Continue →'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
