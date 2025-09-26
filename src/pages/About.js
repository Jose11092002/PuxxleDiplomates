import ImageWithFallback from '../components/ImageWithFallback';

export default function About() {
  const coreValues = [
    {
      title: 'Care & Safety',
      description: 'Every child deserves a safe and caring space.',
      icon: '🛡️',
      color: '#FF6B6B',
      bgGradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)'
    },
    {
      title: 'Creativity',
      description: 'Learning through art, play, and imagination.',
      icon: '��',
      color: '#4ECDC4',
      bgGradient: 'linear-gradient(135deg, #4ECDC4 0%, #45B7D1 100%)'
    },
    {
      title: 'Excellence',
      description: 'Continuous improvement in teaching methods.',
      icon: '⭐',
      color: '#96CEB4',
      bgGradient: 'linear-gradient(135deg, #96CEB4 0%, #FFEAA7 100%)'
    },
    {
      title: 'Diversity & Respect',
      description: 'Embracing all cultures and traditions.',
      icon: '🌎',
      color: '#DDA0DD',
      bgGradient: 'linear-gradient(135deg, #DDA0DD 0%, #98D8C8 100%)'
    },
    {
      title: 'Community',
      description: 'Working with families to support every child\'s growth.',
      icon: '👥',
      color: '#FFA726',
      bgGradient: 'linear-gradient(135deg, #FFA726 0%, #FF7043 100%)'
    }
  ];

  const whyChooseUs = [
    'Experienced and caring teachers',
    'Age-appropriate programs with a balance of fun and learning',
    'Engaging curriculum designed for holistic development',
    'Strong parent-school partnership',
    'Safe, hygienic, and child-friendly environment'
  ];

  return (
    <div>
      {/* Header Section */}
      <div style={{
        background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
        color: 'white',
        padding: '40px 0',
        marginBottom: 40,
        borderRadius: '0 0 20px 20px',
        boxShadow: '0 8px 25px rgba(214, 40, 40, 0.3)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', textAlign: 'center' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            marginBottom: 16, 
            fontWeight: 700,
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            ✨ About Us – Inspiring Young Minds
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            opacity: 0.9,
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            We believe that every child is unique, curious, and full of potential. Our goal is to create an environment where children feel safe, loved, and excited to learn every day. Since our founding, we have been committed to delivering high-quality early childhood education that prepares children not just for school, but for life.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Our Story Section */}
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: 20,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          marginBottom: 40,
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            background: 'rgba(214, 40, 40, 0.1)',
            borderRadius: '50%',
            zIndex: 1
          }}></div>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <h2 style={{
              margin: '0 0 20px 0',
              color: '#d62828',
              fontSize: '2rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 12
            }}>
              📖 Our Story
            </h2>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.7,
              color: '#333',
              margin: '0 0 24px 0'
            }}>
              Established in 2010, our institution has grown from a small classroom into a vibrant learning community. Over the years, we have introduced innovative teaching methods that combine structured academics with play-based activities. Our programs are designed to help children explore, discover, and achieve their true potential.
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 20,
              marginTop: 30
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>📅</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#d62828' }}>2010</div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Founded</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>👥</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#d62828' }}>500+</div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Children Served</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🏆</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#d62828' }}>15+</div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: 30,
          marginBottom: 40
        }}>
          {/* Vision Card */}
          <div style={{
            background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
            padding: '30px',
            borderRadius: 20,
            border: '2px solid #d62828',
            boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>👁️</div>
            <h3 style={{
              margin: '0 0 16px 0',
              color: '#d62828',
              fontSize: '1.5rem',
              fontWeight: 700
            }}>
              Our Vision
            </h3>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.6,
              color: '#333',
              fontStyle: 'italic',
              margin: 0
            }}>
              "To nurture young learners into confident, creative, and compassionate individuals who are ready to embrace the future with joy and curiosity."
            </p>
          </div>

          {/* Mission Card */}
          <div style={{
            background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
            padding: '30px',
            borderRadius: 20,
            border: '2px solid #d62828',
            boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🎯</div>
            <h3 style={{
              margin: '0 0 16px 0',
              color: '#d62828',
              fontSize: '1.5rem',
              fontWeight: 700
            }}>
              Our Mission
            </h3>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.6,
              color: '#333',
              fontStyle: 'italic',
              margin: 0
            }}>
              "To provide a safe, stimulating, and fun-filled learning environment that inspires children to love learning and grow holistically."
            </p>
          </div>
        </div>

        {/* Core Values Section */}
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: 20,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          marginBottom: 40
        }}>
          <h2 style={{
            margin: '0 0 30px 0',
            color: '#d62828',
            fontSize: '2rem',
            fontWeight: 700,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12
          }}>
            💎 Our Core Values
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24
          }}>
            {coreValues.map((value, index) => (
              <div
                key={index}
                style={{
                  background: value.bgGradient,
                  padding: '24px',
                  borderRadius: 16,
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 35px rgba(0,0,0,0.2)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{value.icon}</div>
                <h4 style={{
                  margin: '0 0 12px 0',
                  color: 'white',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}>
                  {value.title}
                </h4>
                <p style={{
                  margin: 0,
                  color: 'white',
                  fontSize: '0.95rem',
                  lineHeight: 1.5,
                  opacity: 0.9
                }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div style={{
          background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
          padding: '40px',
          borderRadius: 20,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          marginBottom: 40
        }}>
          <h2 style={{
            margin: '0 0 30px 0',
            color: '#d62828',
            fontSize: '2rem',
            fontWeight: 700,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12
          }}>
            🌟 Why Choose Us
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20
          }}>
            {whyChooseUs.map((reason, index) => (
              <div
                key={index}
                style={{
                  background: 'white',
                  padding: '20px',
                  borderRadius: 12,
                  border: '1px solid #e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  fontSize: '1.5rem',
                  color: '#d62828'
                }}>
                  ✅
                </div>
                <span style={{
                  color: '#333',
                  fontSize: '1rem',
                  fontWeight: 500
                }}>
                  {reason}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Image Gallery Section */}
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: 20,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          marginBottom: 40
        }}>
          <h2 style={{
            margin: '0 0 30px 0',
            color: '#d62828',
            fontSize: '2rem',
            fontWeight: 700,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12
          }}>
            📸 Our Learning Environment
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 20
          }}>
            {[
              // 'https://images.unsplash.com/photo-1548778943-45bd3f2e3c03?q=80&auto=format&fit=crop&w=1200',
              'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&auto=format&fit=crop&w=1200',
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&auto=format&fit=crop&w=1200',
              'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&auto=format&fit=crop&w=1200'
            ].map((image, index) => (
              <div key={index} style={{ borderRadius: 12, overflow: 'hidden' }}>
                <ImageWithFallback
                  src={image}
                  alt={`Learning environment ${index + 1}`}
                  style={{
                    width: '100%',
                    height: 200,
                    objectFit: 'cover',
                    transition: 'all 0.3s ease'
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Closing Note Section */}
        <div style={{
          background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
          color: 'white',
          padding: '40px',
          borderRadius: 20,
          textAlign: 'center',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.3)',
          marginBottom: 40
        }}>
          <div style={{ fontSize: '3rem', marginBottom: 20 }}>💡</div>
          <blockquote style={{
            fontSize: '1.4rem',
            fontStyle: 'italic',
            margin: '0 0 16px 0',
            lineHeight: 1.6,
            fontWeight: 600,
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            "We don't just teach—we inspire. Together with parents, we aim to create lifelong learners and future leaders."
          </blockquote>
          <div style={{
            fontSize: '1.1rem',
            opacity: 0.9,
            fontWeight: 500
          }}>
            – TIME KIDS Preschool Team
          </div>
        </div>

        {/* Call to Action */}
        <div style={{
          background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
          padding: '40px',
          borderRadius: 20,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          textAlign: 'center'
        }}>
          <h3 style={{
            margin: '0 0 16px 0',
            fontSize: '1.8rem',
            fontWeight: 700,
            color: '#d62828'
          }}>
            ✨ Ready to Join Our Family?
          </h3>
          <p style={{
            margin: '0 0 24px 0',
            fontSize: '1.1rem',
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto 24px'
          }}>
            Discover how we can help your child grow, learn, and thrive in a nurturing environment. 
            Contact us today to schedule a visit and see our programs in action!
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
              color: 'white',
              border: 'none',
              padding: '14px 28px',
              borderRadius: 12,
              fontWeight: 700,
              fontSize: '1.1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              📞 Contact Us Today
            </button>
            <button style={{
              background: 'white',
              color: '#d62828',
              border: '2px solid #d62828',
              padding: '14px 28px',
              borderRadius: 12,
              fontWeight: 700,
              fontSize: '1.1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.background = '#d62828';
              e.target.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'white';
              e.target.style.color = '#d62828';
            }}
            >
              📚 View Our Programs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 