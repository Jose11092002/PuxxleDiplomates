export default function BlogCard({ title, image, shortDescription, content, date, onDelete, showDeleteButton = false }) {
  const preview = shortDescription && shortDescription.trim().length > 0 ? shortDescription : content;
  
  return (
    <article style={{
      border: '2px solid #d62828',
      borderRadius: 16,
      padding: 0,
      marginBottom: 20,
      background: 'linear-gradient(145deg, #ffffff 0%, #fef7f7 100%)',
      boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      position: 'relative'
    }}>
      {/* Image Section */}
      {image ? (
        <div style={{ position: 'relative' }}>
          <img
            src={image}
            alt={title}
            style={{ 
              width: '100%', 
              height: 200, 
              objectFit: 'cover',
              borderBottom: '2px solid #d62828'
            }}
          />
          {/* Date Badge */}
          {date && (
            <div style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
              color: 'white',
              padding: '6px 12px',
              borderRadius: 20,
              fontSize: '0.8rem',
              fontWeight: 600,
              boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)'
            }}>
              {new Date(date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
          )}
        </div>
      ) : (
        <div style={{
          height: 200,
          background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <div style={{ fontSize: '3rem', color: 'white', opacity: 0.8 }}>📝</div>
          {date && (
            <div style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              padding: '6px 12px',
              borderRadius: 20,
              fontSize: '0.8rem',
              fontWeight: 600,
              backdropFilter: 'blur(10px)'
            }}>
              {new Date(date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
          )}
        </div>
      )}

      {/* Content Section */}
      <div style={{ padding: 20 }}>
        <h3 style={{ 
          marginTop: 0, 
          marginBottom: 12, 
          color: '#d62828',
          fontSize: '1.3rem',
          fontWeight: 700,
          lineHeight: 1.4
        }}>
          {title}
        </h3>
        <p style={{ 
          margin: 0, 
          color: '#666', 
          lineHeight: 1.6, 
          display: '-webkit-box', 
          WebkitLineClamp: 3, 
          WebkitBoxOrient: 'vertical', 
          overflow: 'hidden',
          fontSize: '0.95rem'
        }}>
          {preview}
        </p>
        
        {/* Read More Link */}
        <div style={{ 
          marginTop: 16, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between' 
        }}>
          <span style={{
            color: '#d62828',
            fontWeight: 600,
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}>
            Read More →
          </span>
          
          {/* Delete Button */}
          {showDeleteButton && onDelete && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete();
              }}
              style={{
                background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                padding: '8px 12px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: 4
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              🗑️ Delete
            </button>
          )}
        </div>
      </div>
    </article>
  );
} 