import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

const SAMPLE_TODOS = [
  {
    id: 101,
    text: 'Praktikum 11 React To-Do List - Teknologi Web (3 SKS | Kelas A)',
    priority: 'Tinggi',
    category: 'Teknologi Web',
    completed: false,
    createdAt: '12 Des, 00:01',
  },
  {
    id: 102,
    text: 'Perancangan ERD & Normalisasi - Sistem Basis Data (3 SKS | Kelas A)',
    priority: 'Tinggi',
    category: 'Sistem Basis Data',
    completed: false,
    createdAt: '12 Des, 00:01',
  },
  {
    id: 103,
    text: 'Studi Kasus Algoritma Pencarian - Konsep Kecerdasan Buatan (2 SKS | Kelas B)',
    priority: 'Sedang',
    category: 'Kecerdasan Buatan',
    completed: false,
    createdAt: '12 Des, 00:01',
  },
  {
    id: 104,
    text: 'Pembuatan Diagram Use Case & Sequence - Pengembangan Perangkat Lunak (2 SKS | Kelas A)',
    priority: 'Sedang',
    category: 'PPL',
    completed: false,
    createdAt: '12 Des, 00:01',
  },
  {
    id: 105,
    text: 'Dokumen Spesifikasi Kebutuhan (SRS) - Analisis Kebutuhan SI (3 SKS | Kelas A)',
    priority: 'Tinggi',
    category: 'Analisis Kebutuhan SI',
    completed: false,
    createdAt: '12 Des, 00:01',
  },
  {
    id: 106,
    text: 'Latihan Uji Hipotesis & Regresi - Statistika dan Probabilitas (3 SKS | Kelas B)',
    priority: 'Sedang',
    category: 'Statistika',
    completed: true,
    createdAt: '11 Des, 21:30',
  },
  {
    id: 107,
    text: 'Review Framework COBIT 2019 - Tata Kelola Teknologi Informasi (3 SKS | Kelas A)',
    priority: 'Rendah',
    category: 'Tata Kelola TI',
    completed: true,
    createdAt: '11 Des, 20:15',
  },
  {
    id: 108,
    text: 'Resume Materi Ideologi & Gerakan - Kemuhammadiyahan (2 SKS | Kelas B)',
    priority: 'Rendah',
    category: 'Kemuhammadiyahan',
    completed: false,
    createdAt: '11 Des, 19:00',
  },
  {
    id: 109,
    text: 'Praktik Perhitungan Azimuth - Pengukuran Arah Kiblat (0 SKS | Kelas A1)',
    priority: 'Rendah',
    category: 'Pengukuran Kiblat',
    completed: true,
    createdAt: '11 Des, 18:00',
  },
];

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('praktikum-todos-krs');
    return saved ? JSON.parse(saved) : SAMPLE_TODOS;
  });
  const [filter, setFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('praktikum-todos-krs', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, priority, category) => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newTodo = {
      id: Date.now(),
      text,
      priority,
      category,
      completed: false,
      createdAt: formattedDate,
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (id, newText, newPriority, newCategory) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: newText,
              priority: newPriority,
              category: newCategory,
            }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const resetWithSamples = () => {
    setTodos(SAMPLE_TODOS);
  };

  const clearAllTodos = () => {
    setTodos([]);
  };

  const priorityWeight = { Tinggi: 3, Sedang: 2, Rendah: 1 };

  const processedTodos = todos
    .filter((todo) => {
      const matchesFilter =
        filter === 'active'
          ? !todo.completed
          : filter === 'completed'
          ? todo.completed
          : true;

      const matchesCategory =
        categoryFilter === 'Semua' ||
        (todo.category || 'Lainnya') === categoryFilter;

      const matchesSearch = todo.text
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesFilter && matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'priority') {
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      return b.id - a.id;
    });

  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = todos.length - completedCount;
  const progressPercent =
    todos.length === 0 ? 0 : Math.round((completedCount / todos.length) * 100);

  const todayLabel = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="app-wrapper">
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      <div className="app-container">
        <header className="app-header">
          <div className="header-top">
            <span className="app-badge">Workspace Perkuliahan</span>
            <span className="header-date">{todayLabel}</span>
          </div>
          <h1 className="app-title">TaskFlow Kuliah</h1>
          <p className="subtitle">
            Daftar tugas aktif berdasarkan mata kuliah semester ini.
          </p>

          <div className="bento-stats">
            <div className="stat-card">
              <span className="stat-value">{todos.length}</span>
              <span className="stat-label">Total Tugas</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{activeCount}</span>
              <span className="stat-label">Berjalan</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{completedCount}</span>
              <span className="stat-label">Selesai</span>
            </div>
          </div>

          <div className="progress-box">
            <div className="progress-header">
              <span>Progres Penyelesaian Tugas</span>
              <strong>{progressPercent}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </header>

        <main className="app-body">
          <TodoForm onAdd={addTodo} />

          <div className="controls-row">
            <div className="search-box">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari tugas atau mata kuliah..."
              />
            </div>

            <select
              className="sort-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter mata kuliah"
            >
              <option value="Semua">Matkul: Semua</option>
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
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Urutkan tugas"
            >
              <option value="newest">Urut: Terbaru</option>
              <option value="priority">Urut: Prioritas</option>
            </select>
          </div>

          <div className="toolbar">
            <div className="filter-buttons">
              <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')}
              >
                Semua
              </button>
              <button
                className={filter === 'active' ? 'active' : ''}
                onClick={() => setFilter('active')}
              >
                Aktif
              </button>
              <button
                className={filter === 'completed' ? 'active' : ''}
                onClick={() => setFilter('completed')}
              >
                Selesai
              </button>
            </div>

            <div className="quick-actions">
              {completedCount > 0 && (
                <button className="clear-btn" onClick={clearCompleted}>
                  Bersihkan Selesai
                </button>
              )}
              <button
                className="sample-btn"
                onClick={resetWithSamples}
                title="Muat ulang daftar tugas mata kuliah"
              >
                Reset Matkul
              </button>
              {todos.length > 0 && (
                <button
                  className="reset-btn"
                  onClick={clearAllTodos}
                  title="Kosongkan semua tugas"
                >
                  Kosongkan
                </button>
              )}
            </div>
          </div>

          <TodoList
            todos={processedTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </main>
      </div>
    </div>
  );
}

export default App;