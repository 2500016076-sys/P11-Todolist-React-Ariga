import { useState } from 'react';

function DynamicList() {
  const [items, setItems] = useState([
    { id: 1, text: 'Belajar React', done: false },
    { id: 2, text: 'Mengerjakan praktikum', done: false },
  ]);
  const [inputText, setInputText] = useState('');

  // Tambah item
  const addItem = () => {
    if (inputText.trim() === '') return;
    const newItem = {
      id: Date.now(),
      text: inputText.trim(),
      done: false,
    };
    setItems(prev => [...prev, newItem]);
    setInputText('');
  };

  // Hapus item
  const removeItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  // Toggle done
  const toggleDone = (id) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  // Handle enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addItem();
  };

  const doneCount = items.filter(item => item.done).length;

  return (
    <div style={{
      maxWidth: '500px',
      margin: '0 auto',
      padding: '2rem',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2>Daftar Kegiatan</h2>
      <p style={{ color: '#a0aec0', fontSize: '0.85rem' }}>
        {doneCount} dari {items.length} selesai
      </p>

      {/* Input tambah item */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Tambah kegiatan baru..."
          style={{
            flex: 1,
            padding: '10px 12px',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            fontSize: '1rem'
          }}
        />
        <button onClick={addItem} style={{
          backgroundColor: '#4299e1',
          color: 'white',
          border: 'none',
          padding: '10px 16px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '1rem'
        }}>
          Tambah
        </button>
      </div>

      {/* List items */}
      {items.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#a0aec0', padding: '2rem' }}>
          Belum ada kegiatan. Tambahkan kegiatan baru!
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {items.map(item => (
            <li key={item.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderBottom: '1px solid #f0f0f0',
            }}>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleDone(item.id)}
                style={{ width: '18px', height: '18px' }}
              />
              <span style={{
                flex: 1,
                textDecoration: item.done ? 'line-through' : 'none',
                color: item.done ? '#a0aec0' : '#2d3748'
              }}>
                {item.text}
              </span>
              <button onClick={() => removeItem(item.id)} style={{
                backgroundColor: 'transparent',
                color: '#e53e3e',
                border: '1px solid #e53e3e',
                padding: '4px 12px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.85rem'
              }}>
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DynamicList;
