function Card({ title, description, imageUrl, tags = [] }) {
  return (
    <div style={{
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      overflow: 'hidden',
      maxWidth: '320px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      backgroundColor: 'white'
    }}>
      {/* Placeholder gambar */}
      <div style={{
        height: '180px',
        backgroundColor: '#e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#a0aec0',
        fontSize: '0.9rem'
      }}>
        {imageUrl ? (
          <img src={imageUrl} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span>Placeholder Gambar</span>
        )}
      </div>

      {/* Konten */}
      <div style={{ padding: '16px' }}>
        <h3 style={{ margin: '0 0 8px', fontSize: '1.2rem' }}>{title}</h3>
        <p style={{ margin: '0 0 12px', color: '#718096', fontSize: '0.9rem', lineHeight: '1.5' }}>
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {tags.map((tag, index) => (
              <span key={index} style={{
                backgroundColor: '#ebf8ff',
                color: '#2b6cb0',
                padding: '2px 10px',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: '500'
              }}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
