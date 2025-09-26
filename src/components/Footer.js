import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ 
      marginTop: 60,
      background: 'linear-gradient(135deg, #d62828 0%, #f77f00 50%, #d62828 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Background Elements */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        left: '-50px',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        top: '-30px',
        right: '-30px',
        width: '150px',
        height: '150px',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '-40px',
        left: '20%',
        width: '100px',
        height: '100px',
        background: 'rgba(255, 255, 255, 0.06)',
        borderRadius: '50%',
        animation: 'float 7s ease-in-out infinite'
      }}></div>

      <div className="container" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: 40,
        padding: '60px 20px 40px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Company Info */}
        <div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 12, 
            marginBottom: 20 
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: 900,
              display: 'flex',
              gap: 2
            }}>
              <span style={{ color: '#FFD700', transform: 'rotate(-10deg)' }}>T</span>
              <span style={{ color: '#FF6B6B', transform: 'rotate(5deg)' }}>I</span>
              <span style={{ color: '#4ECDC4', transform: 'rotate(-5deg)' }}>M</span>
              <span style={{ color: '#45B7D1', transform: 'rotate(8deg)' }}>E</span>
              <span style={{ color: '#96CEB4', marginLeft: '8px', transform: 'rotate(-8deg)' }}>K</span>
              <span style={{ color: '#FFEAA7', transform: 'rotate(3deg)' }}>I</span>
              <span style={{ color: '#DDA0DD', transform: 'rotate(-3deg)' }}>D</span>
              <span style={{ color: '#98D8C8', transform: 'rotate(6deg)' }}>S</span>
            </div>
          </div>
          <p style={{ 
            fontSize: '1.1rem', 
            marginBottom: 16, 
            opacity: 0.9,
            lineHeight: 1.6
          }}>
            The preschool that cares about every child's journey. 
            We create magical learning experiences that last a lifetime.
          </p>
          <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '1.2rem' }}>📍</span>
              <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>123 Learning Lane, City, Country</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '1.2rem' }}>📞</span>
              <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>+91 9876543210</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '1.2rem' }}>✉️</span>
              <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>info@timekids.com</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ 
            marginTop: 0, 
            marginBottom: 20, 
            fontSize: '1.3rem',
            fontWeight: 700,
            color: '#FFD700',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            🚀 Quick Links
          </h4>
          <ul style={{ 
            listStyle: 'none', 
            padding: 0, 
            margin: 0, 
            display: 'grid', 
            gap: 12 
          }}>
            {[
              { name: '🏠 Home', icon: '🏠', path: '/' },
              { name: '👥 About Us', icon: '👥', path: '/about' },
              { name: '📚 Programs', icon: '📚', path: '/programs' },
              { name: '📖 Curriculum', icon: '📖', path: '/curriculum' },
              { name: '📸 Media', icon: '📸', path: '/media' },
              { name: '�� Blog', icon: '��', path: '/blog' },
              { name: '📞 Contact', icon: '��', path: '/contact' }
            ].map((link, index) => (
              <li key={index}>
                <Link 
                  to={link.path}
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '1rem',
                    fontWeight: 500,
                    opacity: 0.9,
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '4px 0'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.opacity = '1';
                    e.target.style.transform = 'translateX(8px)';
                    e.target.style.color = '#FFD700';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.opacity = '0.9';
                    e.target.style.transform = 'translateX(0)';
                    e.target.style.color = 'white';
                  }}
                >
                  <span style={{ fontSize: '1.1rem' }}>{link.icon}</span>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect & Social */}
        <div>
          <h4 style={{ 
            marginTop: 0, 
            marginBottom: 20, 
            fontSize: '1.3rem',
            fontWeight: 700,
            color: '#FFD700',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            🌟 Connect With Us
          </h4>
          <p style={{ 
            marginBottom: 24, 
            fontSize: '1rem',
            opacity: 0.9,
            lineHeight: 1.6
          }}>
            Follow our latest updates, stories, and magical moments from our preschool community.
          </p>
          
          {/* Social Media Icons */}
          <div style={{ 
            display: 'flex', 
            gap: 16, 
            marginBottom: 24 
          }}>
            {[
              { icon: '👍', name: 'Facebook', color: '#1877F2' },
              { icon: '��', name: 'Twitter', color: '#1DA1F2' },
              { icon: '��', name: 'Instagram', color: '#E4405F' },
              { icon: '��', name: 'YouTube', color: '#FF0000' }
            ].map((social, index) => (
              <div
                key={index}
                style={{
                  width: 50,
                  height: 50,
                  background: `linear-gradient(135deg, ${social.color} 0%, ${social.color}CC 100%)`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  fontSize: '1.5rem'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-5px) scale(1.1)';
                  e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                }}
                title={social.name}
              >
                {social.icon}
              </div>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: 20,
            borderRadius: 12,
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <h5 style={{ 
              margin: '0 0 12px 0', 
              fontSize: '1.1rem',
              color: '#FFD700'
            }}>
              📧 Stay Updated
            </h5>
            <p style={{ 
              margin: '0 0 16px 0', 
              fontSize: '0.9rem',
              opacity: 0.9
            }}>
              Get our latest news and updates
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input 
                type="email" 
                placeholder="Your email" 
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  border: 'none',
                  borderRadius: 8,
                  fontSize: '0.9rem',
                  outline: 'none'
                }}
              />
              <button style={{
                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                color: '#d62828',
                border: 'none',
                padding: '10px 16px',
                borderRadius: 8,
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div style={{ 
        textAlign: 'center', 
        padding: '20px 0', 
        borderTop: '1px solid rgba(255, 255, 255, 0.2)',
        background: 'rgba(0, 0, 0, 0.1)',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: 8,
          marginBottom: 8
        }}>
          <span style={{ fontSize: '1.2rem' }}>❤️</span>
          <span style={{ fontSize: '1rem', opacity: 0.9 }}>
            Made with love for our little learners
          </span>
          <span style={{ fontSize: '1.2rem' }}>❤️</span>
        </div>
        <div style={{ 
          fontSize: '0.9rem', 
          opacity: 0.8,
          fontWeight: 500
        }}>
          © 2025 TIME KIDS Preschool. All rights reserved. | 
          <span style={{ margin: '0 8px' }}>🌈</span>
          Creating magical learning experiences
          <span style={{ margin: '0 8px' }}>🌈</span>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </footer>
  );
} 