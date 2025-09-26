export default function Contact() {
  return (
    <div style={{ padding: '20px 0' }}>
      {/* Header Section */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: 40,
        background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
        color: 'white',
        padding: '40px 20px',
        borderRadius: 16,
        marginBottom: 40
      }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          marginBottom: 16, 
          fontWeight: 700,
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Get In Touch With Us
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          opacity: 0.9,
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          We'd love to hear from you! Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 32 }}>
        {/* Contact Form */}
        <div>
          <h2 style={{ 
            color: '#d62828', 
            marginBottom: 24, 
            fontSize: '1.8rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}>
            <span style={{ fontSize: '1.5rem' }}>✉️</span>
            Send Us a Message
          </h2>
          <form onSubmit={(e) => e.preventDefault()} style={{ 
            display: 'grid', 
            gap: 20, 
            padding: 32, 
            border: '2px solid #d62828', 
            borderRadius: 16,
            background: 'linear-gradient(145deg, #ffffff 0%, #fef7f7 100%)',
            boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: 8, 
                fontWeight: 700, 
                color: '#d62828',
                fontSize: '1.1rem'
              }}>
                Your Name
              </label>
              <input 
                placeholder="Enter your full name" 
                style={{ 
                  width: '100%', 
                  padding: 14, 
                  border: '2px solid #e5e7eb', 
                  borderRadius: 12,
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#d62828'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: 8, 
                fontWeight: 700, 
                color: '#d62828',
                fontSize: '1.1rem'
              }}>
                Email Address
              </label>
              <input 
                type="email" 
                placeholder="your.email@example.com" 
                style={{ 
                  width: '100%', 
                  padding: 14, 
                  border: '2px solid #e5e7eb', 
                  borderRadius: 12,
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#d62828'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: 8, 
                fontWeight: 700, 
                color: '#d62828',
                fontSize: '1.1rem'
              }}>
                Your Message
              </label>
              <textarea 
                rows={6} 
                placeholder="Tell us how we can help you..." 
                style={{ 
                  width: '100%', 
                  padding: 14, 
                  border: '2px solid #e5e7eb', 
                  borderRadius: 12,
                  fontSize: '1rem',
                  resize: 'vertical',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#d62828'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
            <button style={{ 
              padding: '16px 24px', 
              background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)', 
              color: '#fff', 
              border: 'none', 
              borderRadius: 12, 
              fontWeight: 700, 
              fontSize: '1.1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div>
          <h2 style={{ 
            color: '#d62828', 
            marginBottom: 24, 
            fontSize: '1.8rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}>
            <span style={{ fontSize: '1.5rem' }}>📍</span>
            Contact Information
          </h2>
          
          <div style={{ 
            padding: 32, 
            border: '2px solid #d62828', 
            borderRadius: 16,
            background: 'linear-gradient(145deg, #ffffff 0%, #fef7f7 100%)',
            boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)'
          }}>
            {/* Visit Us */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 12, 
                marginBottom: 12 
              }}>
                <span style={{ fontSize: '1.5rem' }}></span>
                <h3 style={{ 
                  color: '#d62828', 
                  margin: 0, 
                  fontSize: '1.3rem',
                  fontWeight: 700
                }}>
                  Visit Us
                </h3>
              </div>
              <p style={{ 
                color: '#666', 
                fontSize: '1.1rem',
                lineHeight: 1.6,
                margin: 0,
                paddingLeft: 40
              }}>
                123 Learning Lane<br />
                Education District, City 12345<br />
                Country
              </p>
            </div>

            {/* Call Us */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 12, 
                marginBottom: 12 
              }}>
                <span style={{ fontSize: '1.5rem' }}></span>
                <h3 style={{ 
                  color: '#d62828', 
                  margin: 0, 
                  fontSize: '1.3rem',
                  fontWeight: 700
                }}>
                  Call Us
                </h3>
              </div>
              <p style={{ 
                color: '#666', 
                fontSize: '1.1rem',
                lineHeight: 1.6,
                margin: 0,
                paddingLeft: 40
              }}>
                +91 9876543210<br />
                +91 9876543211<br />
                Mon-Fri: 9:00 AM - 6:00 PM
              </p>
            </div>

            {/* Email Us */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 12, 
                marginBottom: 12 
              }}>
                <span style={{ fontSize: '1.5rem' }}>✉️</span>
                <h3 style={{ 
                  color: '#d62828', 
                  margin: 0, 
                  fontSize: '1.3rem',
                  fontWeight: 700
                }}>
                  Email Us
                </h3>
              </div>
              <p style={{ 
                color: '#666', 
                fontSize: '1.1rem',
                lineHeight: 1.6,
                margin: 0,
                paddingLeft: 40
              }}>
                info@myblogsite.com<br />
                support@myblogsite.com<br />
                We respond within 24 hours
              </p>
            </div>

            {/* Social Media */}
            <div>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 12, 
                marginBottom: 12 
              }}>
                <span style={{ fontSize: '1.5rem' }}></span>
                <h3 style={{ 
                  color: '#d62828', 
                  margin: 0, 
                  fontSize: '1.3rem',
                  fontWeight: 700
                }}>
                  Follow Us
                </h3>
              </div>
              <div style={{ 
                display: 'flex', 
                gap: 16, 
                paddingLeft: 40 
              }}>
                <div style={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#d62828',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  f
                </div>
                <div style={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#d62828',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  t
                </div>
                <div style={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#d62828',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  in
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info Section */}
      <div style={{ 
        marginTop: 60, 
        textAlign: 'center',
        padding: 40,
        background: 'linear-gradient(135deg, #fef7f7 0%, #ffffff 100%)',
        borderRadius: 16,
        border: '2px solid #d62828'
      }}>
        <h3 style={{ 
          color: '#d62828', 
          fontSize: '1.5rem', 
          marginBottom: 16,
          fontWeight: 700
        }}>
          Why Choose Us?
        </h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: 24, 
          marginTop: 24 
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>⚡</div>
            <h4 style={{ color: '#d62828', marginBottom: 8, fontWeight: 600 }}>Quick Response</h4>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>We respond to all inquiries within 24 hours</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>🎯</div>
            <h4 style={{ color: '#d62828', marginBottom: 8, fontWeight: 600 }}>Expert Support</h4>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>Our team is here to help with any questions</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>💝</div>
            <h4 style={{ color: '#d62828', marginBottom: 8, fontWeight: 600 }}>Personal Touch</h4>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>We care about each and every interaction</p>
          </div>
        </div>
      </div>
    </div>
  );
} 