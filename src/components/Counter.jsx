import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount(prev => prev + step);
  const decrement = () => setCount(prev => prev - step);
  const reset = () => {
    setCount(0);
    setStep(1);
  };

  // Tentukan warna berdasarkan nilai
  const getColor = () => {
    if (count > 0) return '#38a169';
    if (count < 0) return '#e53e3e';
    return '#4a5568';
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: '2rem',
      maxWidth: '400px',
      margin: '0 auto',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2>Counter App</h2>

      {/* Display count */}
      <p style={{
        fontSize: '4rem',
        fontWeight: 'bold',
        color: getColor(),
        margin: '1rem 0'
      }}>
        {count}
      </p>

      {/* Step selector */}
      <div style={{ marginBottom: '1rem' }}>
        <label>Step: </label>
        <select
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          style={{ padding: '4px 8px', fontSize: '1rem' }}
        >
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        <button onClick={decrement} style={btnStyle('#e53e3e')}>- {step}</button>
        <button onClick={reset} style={btnStyle('#718096')}>Reset</button>
        <button onClick={increment} style={btnStyle('#38a169')}>+ {step}</button>
      </div>

      {/* Status */}
      {count !== 0 && (
        <p style={{ marginTop: '1rem', color: '#a0aec0' }}>
          Nilai saat ini {count > 0 ? 'positif' : 'negatif'}
        </p>
      )}
    </div>
  );
}

// Helper: style tombol
const btnStyle = (bg) => ({
  backgroundColor: bg,
  color: 'white',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  fontSize: '1rem',
  cursor: 'pointer'
});

export default Counter;