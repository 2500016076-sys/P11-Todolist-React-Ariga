import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('Sedang');
  const [category, setCategory] = useState('Teknologi Web');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd(text.trim(), priority, category);
    setText('');
    setPriority('Sedang');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis tugas kuliah baru..."
      />
      <div className="form-selects">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="category-select"
          aria-label="Mata kuliah"
        >
          <option value="Teknologi Web">Teknologi Web</option>
          <option value="Sistem Basis Data">Sistem Basis Data</option>
          <option value="Kecerdasan Buatan">Kecerdasan Buatan</option>
          <option value="PPL">Peng. Perangkat Lunak</option>
          <option value="Analisis Kebutuhan SI">Analisis Kebutuhan SI</option>
          <option value="Statistika">Statistika & Probabilitas</option>
          <option value="Tata Kelola TI">Tata Kelola TI</option>
          <option value="Kemuhammadiyahan">Kemuhammadiyahan</option>
          <option value="Pengukuran Kiblat">Pengukuran Arah Kiblat</option>
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="priority-select"
          aria-label="Prioritas tugas"
        >
          <option value="Tinggi">Tinggi</option>
          <option value="Sedang">Sedang</option>
          <option value="Rendah">Rendah</option>
        </select>
        <button type="submit">Tambah</button>
      </div>
    </form>
  );
}

export default TodoForm;