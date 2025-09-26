import ImageWithFallback from '../components/ImageWithFallback';

export default function Curriculum() {
  const curriculumAreas = [
    {
      id: 1,
      title: '🧠 Cognitive Development',
      focus: 'Building thinking, problem-solving, and memory skills.',
      activities: [
        'Puzzles and memory games',
        'Sorting and matching objects',
        'Building with blocks and shapes',
        'Early science experiments ("Why do things sink or float?")'
      ],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&auto=format&fit=crop&w=1200',
      color: '#4ECDC4',
      bgGradient: 'linear-gradient(135deg, #4ECDC4 0%, #45B7D1 100%)'
    },
    {
      id: 2,
      title: '🗣️ Language & Communication',
      focus: 'Strengthening vocabulary, reading, and speaking confidence.',
      activities: [
        'Storytelling and picture reading',
        'Phonics-based learning for reading readiness',
        'Show-and-tell sessions to build speaking skills',
        'Group rhymes and songs'
      ],
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&auto=format&fit=crop&w=1200',
      color: '#FF6B6B',
      bgGradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)'
    },
    {
      id: 3,
      title: '➕ Numeracy & Early Math',
      focus: 'Understanding numbers, logic, and patterns.',
      activities: [
        'Counting games with toys',
        'Shape and size recognition',
        'Simple addition and subtraction with visuals',
        'Number songs and activities'
      ],
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&auto=format&fit=crop&w=1200',
      color: '#96CEB4',
      bgGradient: 'linear-gradient(135deg, #96CEB4 0%, #FFEAA7 100%)'
    },
    {
      id: 4,
      title: '🎨 Arts & Creativity',
      focus: 'Encouraging imagination and expression.',
      activities: [
        'Drawing, painting, and coloring',
        'Clay modeling and craft work',
        'Music and movement activities',
        'Dance, drama, and role play'
      ],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&auto=format&fit=crop&w=1200',
      color: '#DDA0DD',
      bgGradient: 'linear-gradient(135deg, #DDA0DD 0%, #98D8C8 100%)'
    },
    {
      id: 5,
      title: '🏃 Physical Development',
      focus: 'Strengthening motor skills, balance, and overall health.',
      activities: [
        'Outdoor play (running, climbing, cycling)',
        'Indoor yoga and stretching',
        'Fine motor skill activities (threading beads, stacking blocks)',
        'Sports day events'
      ],
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&auto=format&fit=crop&w=1200',
      color: '#FFA726',
      bgGradient: 'linear-gradient(135deg, #FFA726 0%, #FF7043 100%)'
    },
    {
      id: 6,
      title: '🤝 Social & Emotional Skills',
      focus: 'Building empathy, confidence, and cooperation.',
      activities: [
        'Group projects and team games',
        'Sharing and caring activities',
        'Role-play scenarios (shopping, cooking, doctor visit)',
        'Celebrating festivals and birthdays together'
      ],
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&auto=format&fit=crop&w=1200',
      color: '#66BB6A',
      bgGradient: 'linear-gradient(135deg, #66BB6A 0%, #42A5F5 100%)'
    }
  ];

  const dailySchedule = [
    { time: '9:00 AM', activity: 'Circle time & greetings', icon: '🌅' },
    { time: '9:30 AM', activity: 'Phonics & early literacy', icon: '📚' },
    { time: '10:15 AM', activity: 'Math stories & counting', icon: '🔢' },
    { time: '11:00 AM', activity: 'Outdoor play & movement', icon: '��' },
    { time: '11:45 AM', activity: 'Creative art or music', icon: '🎨' },
    { time: '12:30 PM', activity: 'Reflection & storytime', icon: '📖' }
  ];

  const learningOutcomes = [
    'Confident communication and listening',
    'Early numeracy and logical reasoning',
    'Fine and gross motor development',
    'Imagination, collaboration, and empathy',
    'Problem-solving and critical thinking',
    'Social awareness and emotional intelligence'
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
            📚 Our Curriculum – Building Strong Foundations
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            opacity: 0.9,
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Our curriculum is thoughtfully designed to balance academics, creativity, and play. We focus on holistic development—nurturing a child's cognitive, emotional, social, and physical growth. Each activity is age-appropriate and encourages curiosity, creativity, and confidence.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Curriculum Areas Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: 30,
          marginBottom: 60
        }}>
          {curriculumAreas.map((area) => (
            <div
              key={area.id}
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
              {/* Area Header */}
              <div style={{
                background: area.bgGradient,
                padding: '24px',
                textAlign: 'center',
                position: 'relative'
              }}>
                <h3 style={{
                  margin: '0 0 8px 0',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: 'white',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}>
                  {area.title}
                </h3>
                <p style={{
                  margin: 0,
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  fontWeight: 500
                }}>
                  {area.focus}
                </p>
              </div>

              {/* Area Image */}
              <div style={{ position: 'relative' }}>
                <ImageWithFallback
                  src={area.image}
                  alt={area.title}
                  style={{
                    width: '100%',
                    height: 180,
                    objectFit: 'cover'
                  }}
                />
              </div>

              {/* Activities List */}
              <div style={{ padding: '24px' }}>
                <h4 style={{
                  margin: '0 0 16px 0',
                  color: area.color,
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}>
                  ✨ Key Activities
                </h4>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: 12
                }}>
                  {area.activities.map((activity, index) => (
                    <li key={index} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      padding: '8px 0',
                      borderBottom: '1px solid #f0f0f0'
                    }}>
                      <span style={{
                        color: area.color,
                        fontSize: '1.1rem',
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
                        {activity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Daily Schedule Section */}
        <div style={{
          background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
          padding: '40px',
          borderRadius: 20,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          marginBottom: 40
        }}>
          <h3 style={{
            margin: '0 0 24px 0',
            color: '#d62828',
            fontSize: '1.8rem',
            fontWeight: 700,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12
          }}>
            ⏰ A Day in Our Classroom
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20
          }}>
            {dailySchedule.map((item, index) => (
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
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  fontSize: '2rem',
                  minWidth: '50px',
                  textAlign: 'center'
                }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '0.9rem',
                    color: '#d62828',
                    fontWeight: 600,
                    marginBottom: '4px'
                  }}>
                    {item.time}
                  </div>
                  <div style={{
                    fontSize: '1rem',
                    color: '#333',
                    fontWeight: 500
                  }}>
                    {item.activity}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Outcomes Section */}
        <div style={{
          background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
          padding: '40px',
          borderRadius: 20,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          marginBottom: 40
        }}>
          <h3 style={{
            margin: '0 0 24px 0',
            color: '#d62828',
            fontSize: '1.8rem',
            fontWeight: 700,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12
          }}>
            🎯 Learning Outcomes
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 16
          }}>
            {learningOutcomes.map((outcome, index) => (
              <div
                key={index}
                style={{
                  background: 'white',
                  padding: '16px 20px',
                  borderRadius: 12,
                  border: '1px solid #e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span style={{
                  color: '#d62828',
                  fontSize: '1.2rem'
                }}>
                  ✅
                </span>
                <span style={{
                  color: '#333',
                  fontSize: '0.95rem',
                  fontWeight: 500
                }}>
                  {outcome}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Inspirational Quote Section */}
        <div style={{
          background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
          color: 'white',
          padding: '40px',
          borderRadius: 20,
          textAlign: 'center',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.3)',
          marginBottom: 40
        }}>
          <div style={{ fontSize: '3rem', marginBottom: 20 }}></div>
          <blockquote style={{
            fontSize: '1.4rem',
            fontStyle: 'italic',
            margin: '0 0 16px 0',
            lineHeight: 1.6,
            fontWeight: 600,
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            "Our curriculum blends play with learning—because happy children make the best learners."
          </blockquote>
          <div style={{
            fontSize: '1.1rem',
            opacity: 0.9,
            fontWeight: 500
          }}>
            – TIME KIDS Preschool Philosophy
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
            🚀 Ready to Experience Our Curriculum?
          </h3>
          <p style={{
            margin: '0 0 24px 0',
            fontSize: '1.1rem',
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto 24px'
          }}>
            Discover how our holistic approach to learning can benefit your child. 
            Schedule a visit to see our curriculum in action!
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
              📅 Schedule a Visit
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
               View Programs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
