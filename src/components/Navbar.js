import { NavLink } from 'react-router-dom';

export default function Navbar({ onLogout }) {
  const baseLinkStyle = {
    padding: '10px 14px',
    borderRadius: 10,
    textDecoration: 'none',
    color: 'var(--text)',
    fontWeight: 600,
  };

  const getActiveStyle = (isActive) => ({
    ...baseLinkStyle,
    color: isActive ? '#fff' : 'var(--text)',
    background: isActive ? 'linear-gradient(90deg, var(--brand-primary), var(--brand-accent))' : 'transparent',
  });

  // Darker, more vibrant letters for TIME KIDS
  const colorfulText = "TIME KIDS".split('').map((letter, index) => {
    const colors = [
      '#8B0000', // Dark Red
      '#006400', // Dark Green
      '#000080', // Navy Blue
      '#4B0082', // Indigo
      '#8B4513', // Saddle Brown
      '#800080', // Purple
      '#2F4F4F', // Dark Slate Gray
      '#B8860B', // Dark Goldenrod
      '#8B008B'  // Dark Magenta
    ];
    
    return (
      <span
        key={index}
        style={{
          fontSize: '1.8rem',
          fontWeight: 900,
          color: colors[index % colors.length],
          textShadow: '3px 3px 6px rgba(0,0,0,0.4)',
          display: 'inline-block',
          transform: letter === ' ' ? 'none' : 'rotate(-2deg)',
          transition: 'all 0.3s ease',
          cursor: 'pointer'
        }}
        onMouseOver={(e) => {
          e.target.style.transform = letter === ' ' ? 'none' : 'rotate(2deg) scale(1.1)';
          e.target.style.textShadow = '4px 4px 8px rgba(0,0,0,0.5)';
        }}
        onMouseOut={(e) => {
          e.target.style.transform = letter === ' ' ? 'none' : 'rotate(-2deg) scale(1)';
          e.target.style.textShadow = '3px 3px 6px rgba(0,0,0,0.4)';
        }}
      >
        {letter}
      </span>
    );
  });

  return (
    <header style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 10, 
      background: 'rgba(255,255,255,0.95)', 
      backdropFilter: 'blur(12px)', 
      borderBottom: '2px solid #d62828',
      boxShadow: '0 4px 20px rgba(214, 40, 40, 0.1)'
    }}>
      <nav className="container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: '16px 0',
        maxWidth: '1200px',
        margin: '0 auto',
        paddingLeft: '20px',
        paddingRight: '20px'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 16,
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          {/* Colorful TIME KIDS Logo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            letterSpacing: '2px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {colorfulText}
          </div>
          
          {/* Subtitle */}
          <div style={{
            fontSize: '0.75rem',
            color: '#d62828',
            fontWeight: 600,
            fontStyle: 'italic',
            marginTop: '-4px',
            textShadow: '1px 1px 2px rgba(214, 40, 40, 0.2)',
            letterSpacing: '0.5px'
          }}>
            The preschool that cares
          </div>
        </div>
        
        <div style={{ 
          display: 'flex', 
          gap: 8, 
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          <NavLink to="/" style={({ isActive }) => getActiveStyle(isActive)}>Home</NavLink>
          <NavLink to="/about" style={({ isActive }) => getActiveStyle(isActive)}>About</NavLink>
          <NavLink to="/programs" style={({ isActive }) => getActiveStyle(isActive)}>Programs</NavLink>
          <NavLink to="/curriculum" style={({ isActive }) => getActiveStyle(isActive)}>Curriculum</NavLink>
          <NavLink to="/media" style={({ isActive }) => getActiveStyle(isActive)}>Media</NavLink>
          <NavLink to="/blog" style={({ isActive }) => getActiveStyle(isActive)}>Blog</NavLink>
          <NavLink to="/contact" style={({ isActive }) => getActiveStyle(isActive)}>Contact</NavLink>
          <NavLink to="/dashboard" style={({ isActive }) => getActiveStyle(isActive)}>Dashboard</NavLink>
          <NavLink to="/add-blog" style={({ isActive }) => getActiveStyle(isActive)}>Add Blog</NavLink>
        </div>
        
        {onLogout ? (
          <button 
            onClick={onLogout} 
            style={{
              background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: 12,
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Logout
          </button>
        ) : null}
      </nav>
    </header>
  );
} 