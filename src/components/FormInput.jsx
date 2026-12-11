import { useState } from 'react';

function FormInput() {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    pesan: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nama && formData.email && formData.pesan) {
      setSubmitted(true);
    } else {
      alert("Mohon isi semua field!");
    }
  };

  const handleReset = () => {
    setFormData({ nama: '', email: '', pesan: '' });
    setSubmitted(false);
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '1rem',
    boxSizing: 'border-box'
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '0 auto',
      padding: '2rem',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2>Form Kontak</h2>

      {submitted ? (
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#38a169' }}>Terima kasih, {formData.nama}!</h3>
          <p>Pesan Anda telah dikirim ke {formData.email}</p>
          <p style={{ fontStyle: 'italic', color: '#718096' }}>"{formData.pesan}"</p>
          <button onClick={handleReset} style={{
            backgroundColor: '#4299e1',
            color: 'white',
            border: 'none',
            padding: '10px 24px',
            borderRadius: '8px',
            cursor: 'pointer',
            marginTop: '1rem'
          }}>
            Kirim Pesan Lagi
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
              Nama
            </label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              placeholder="Masukkan nama"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Masukkan email"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
              Pesan
            </label>
            <textarea
              name="pesan"
              value={formData.pesan}
              onChange={handleChange}
              placeholder="Tulis pesan Anda"
              rows={4}
              style={inputStyle}
            />
          </div>

          {/* Preview */}
          {formData.nama && (
            <p style={{ color: '#a0aec0', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Preview: Pesan dari <strong>{formData.nama}</strong>
              {formData.email && <> ({formData.email})</>}
            </p>
          )}

          <button type="submit" style={{
            width: '100%',
            backgroundColor: '#4299e1',
            color: 'white',
            border: 'none',
            padding: '12px',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>
            Kirim
          </button>
        </form>
      )}
    </div>
  );
}

export default FormInput;