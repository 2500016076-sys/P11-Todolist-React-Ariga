import { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority || 'Sedang');
  const [editCategory, setEditCategory] = useState(
    todo.category || 'Teknologi Web'
  );

  const handleSave = () => {
    if (!editText.trim()) return;
    onEdit(todo.id, editText.trim(), editPriority, editCategory);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditPriority(todo.priority || 'Sedang');
    setEditCategory(todo.category || 'Teknologi Web');
    setIsEditing(false);
  };

  const priorityKey = (todo.priority || 'Sedang').toLowerCase();

  return (
    <li
      className={`todo-item border-${priorityKey} ${
        todo.completed ? 'completed' : ''
      }`}
    >
      <div className="todo-left">
        <label className="custom-checkbox">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />
          <span className="checkmark" />
        </label>

        {isEditing ? (
          <div className="edit-group">
            <input
              type="text"
              className="edit-input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSave();
                if (e.key === 'Escape') handleCancel();
              }}
              autoFocus
            />
            <div className="edit-selects">
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="mini-select"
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
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value)}
                className="mini-select"
              >
                <option value="Tinggi">Tinggi</option>
                <option value="Sedang">Sedang</option>
                <option value="Rendah">Rendah</option>
              </select>
            </div>
          </div>
        ) : (
          <div className="todo-content">
            <div className="todo-title-row">
              <span className="todo-text">{todo.text}</span>
              <span className="badge-category">{todo.category || 'Kuliah'}</span>
              <span className={`badge badge-${priorityKey}`}>
                <span className="badge-dot" />
                {todo.priority}
              </span>
            </div>
            {todo.createdAt && (
              <span className="todo-date">Dibuat: {todo.createdAt}</span>
            )}
          </div>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button onClick={handleSave} className="save-btn">
              Simpan
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              Batal
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="edit-btn"
              disabled={todo.completed}
            >
              Edit
            </button>
            <button onClick={() => onDelete(todo.id)} className="delete-btn">
              Hapus
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TodoItem;