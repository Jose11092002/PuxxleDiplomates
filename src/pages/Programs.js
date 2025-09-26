import ImageWithFallback from '../components/ImageWithFallback';

export default function Programs() {
  const programs = [
    {
      id: 1,
      title: '🎈 Play Group',
      ageRange: 'Age 1.5 – 2.5 years',
      description: 'A warm, caring environment where toddlers explore the world around them through sensory play, music, and storytelling. This stage focuses on emotional bonding and social interaction.',
      highlights: [
        'Circle time with songs and rhymes',
        'Free play with toys and puzzles',
        'Early introduction to colors, shapes, and sounds',
        'Motor skills development through fun activities'
      ],
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&auto=format&fit=crop&w=1200',
      color: '#FF6B6B',
      bgGradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)'
    },
    {
      id: 2,
      title: '🌱 Nursery',
      ageRange: 'Age 2.5 – 3.5 years',
      description: 'Our Nursery program introduces children to structured learning while keeping the joy of discovery alive. It builds the foundation for language, math, and social skills.',
      highlights: [
        'Letter and number recognition through games',
        'Storytelling sessions to spark imagination',
        'Group activities to encourage teamwork',
        'Simple art, craft, and coloring projects'
      ],
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&auto=format&fit=crop&w=1200',
      color: '#4ECDC4',
      bgGradient: 'linear-gradient(135deg, #4ECDC4 0%, #45B7D1 100%)'
    },
    {
      id: 3,
      title: '📚 Kindergarten',
      ageRange: 'Age 3.5 – 5 years',
      description: 'Kindergarten is where learning meets readiness. We prepare children for formal schooling by strengthening academic concepts along with creative expression.',
      highlights: [
        'Phonics-based reading and early writing practice',
        'Beginner-level mathematics (addition, subtraction)',
        'Science experiments and nature walks',
        'Role play and drama to build confidence'
      ],
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&auto=format&fit=crop&w=1200',
      color: '#96CEB4',
      bgGradient: 'linear-gradient(135deg, #96CEB4 0%, #FFEAA7 100%)'
    },
    {
      id: 4,
      title: '🎨 Enrichment Programs',
      ageRange: 'All Ages',
      description: 'Beyond academics, we believe in holistic development. Our enrichment programs help children discover their hidden talents.',
      highlights: [
        'Music and Dance',
        'Yoga and Physical Fitness',
        'Drawing and Painting',
        'Fun with Clay, Blocks, and Building Sets'
      ],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&auto=format&fit=crop&w=1200',
      color: '#DDA0DD',
      bgGradient: 'linear-gradient(135deg, #DDA0DD 0%, #98D8C8 100%)'
    }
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
            🌟 Our Programs – Nurturing Young Minds
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            opacity: 0.9,
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            We offer age-appropriate programs designed to inspire curiosity, build confidence, and develop essential life skills. Each program blends structured learning with play-based activities, ensuring a joyful and engaging experience for every child.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Programs Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: 30,
          marginBottom: 60
        }}>
          {programs.map((program) => (
            <div
              key={program.id}
              style={{
                background: 'white',
                borderRadius: 20,
                overflow: 'hidden',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                border: '2px solid #d62828',
                transition: 'all 0.3s ease',
                position: 'relative'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
              }}
            >
              {/* Program Header */}
              <div style={{
                background: program.bgGradient,
                padding: '24px',
                textAlign: 'center',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: 20,
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  backdropFilter: 'blur(10px)'
                }}>
                  {program.ageRange}
                </div>
                <h3 style={{
                  margin: '0 0 8px 0',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'white',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}>
                  {program.title}
                </h3>
              </div>

              {/* Program Image */}
              <div style={{ position: 'relative' }}>
                <ImageWithFallback
                  src={program.image}
                  alt={program.title}
                  style={{
                    width: '100%',
                    height: 200,
                    objectFit: 'cover'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                  padding: '20px',
                  color: 'white'
                }}>
                  <p style={{
                    margin: 0,
                    fontSize: '0.95rem',
                    lineHeight: 1.5,
                    fontWeight: 500
                  }}>
                    {program.description}
                  </p>
                </div>
              </div>

              {/* Program Highlights */}
              <div style={{ padding: '24px' }}>
                <h4 style={{
                  margin: '0 0 16px 0',
                  color: program.color,
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}>
                  ✨ Program Highlights
                </h4>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: 12
                }}>
                  {program.highlights.map((highlight, index) => (
                    <li key={index} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      padding: '8px 0',
                      borderBottom: '1px solid #f0f0f0'
                    }}>
                      <span style={{
                        color: program.color,
                        fontSize: '1.2rem',
                        marginTop: '2px'
                      }}>
                        🎯
                      </span>
                      <span style={{
                        color: '#666',
                        fontSize: '0.95rem',
                        lineHeight: 1.5,
                        flex: 1
                      }}>
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Program Footer */}
              <div style={{
                background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
                padding: '16px 24px',
                borderTop: '1px solid #e5e7eb',
                textAlign: 'center'
              }}>
                <button style={{
                  background: program.bgGradient,
                  color: 'white',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  width: '100%'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Learn More About This Program
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Inspirational Quote Section */}
        <div style={{
          background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
          padding: '40px',
          borderRadius: 20,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          textAlign: 'center',
          marginBottom: 40
        }}>
          <div style={{ fontSize: '3rem', marginBottom: 20 }}></div>
          <blockquote style={{
            fontSize: '1.3rem',
            fontStyle: 'italic',
            color: '#d62828',
            margin: '0 0 16px 0',
            lineHeight: 1.6,
            fontWeight: 600
          }}>
            "Every child is unique. Our programs are designed to celebrate their individuality and guide them toward a bright future."
          </blockquote>
          <div style={{
            fontSize: '1rem',
            color: '#666',
            fontWeight: 500
          }}>
            – TIME KIDS Preschool Philosophy
          </div>
        </div>

        {/* Call to Action */}
        <div style={{
          background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
          color: 'white',
          padding: '40px',
          borderRadius: 20,
          textAlign: 'center',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.3)'
        }}>
          <h3 style={{
            margin: '0 0 16px 0',
            fontSize: '1.8rem',
            fontWeight: 700
          }}>
            🌈 Ready to Start Your Child's Journey?
          </h3>
          <p style={{
            margin: '0 0 24px 0',
            fontSize: '1.1rem',
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto 24px'
          }}>
            Join our caring community and give your child the best start in life. 
            Contact us today to learn more about our programs and enrollment process.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              background: 'white',
              color: '#d62828',
              border: 'none',
              padding: '14px 28px',
              borderRadius: 12,
              fontWeight: 700,
              fontSize: '1.1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(255, 255, 255, 0.3)'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              📞 Contact Us Today
            </button>
            <button style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid white',
              padding: '14px 28px',
              borderRadius: 12,
              fontWeight: 700,
              fontSize: '1.1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.background = 'white';
              e.target.style.color = '#d62828';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)';
              e.target.style.color = 'white';
            }}
            >
              📚 View Curriculum
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 