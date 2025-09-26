import ImageWithFallback from '../components/ImageWithFallback';

export default function Media() {
  // Sample images for different sections
  const annualDayImages = [
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1517456793572-1393d8b7e258?q=80&auto=format&fit=crop&w=1200'
  ];

  const festivalImages = [
    'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?q=80&auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&auto=format&fit=crop&w=1200'
  ];

  const creativeImages = [
    'https://images.unsplash.com/photo-1532372576444-dda954194ad0?q=80&auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&auto=format&fit=crop&w=1200'
  ];

  const sportsImages = [
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&auto=format&fit=crop&w=1200'
  ];

  const mediaItems = [
    {
      id: 1,
      title: "Annual Day Dance Performance",
      caption: "Our children lit up the stage with energetic dance performances that brought joy to parents and teachers alike.",
      image: annualDayImages[0],
      category: "Annual Day Highlights"
    },
    {
      id: 2,
      title: "Diwali Celebrations",
      caption: "Lighting diyas and sharing sweets – kids learned the spirit of togetherness and culture.",
      image: festivalImages[0],
      category: "Festival Celebrations"
    },
    {
      id: 3,
      title: "Art & Craft Workshop",
      caption: "From painting to clay modeling, students expressed their creativity with enthusiasm.",
      image: creativeImages[0],
      category: "Creative Classrooms"
    },
    {
      id: 4,
      title: "Sports Day Races",
      caption: "Exciting races and team games helped students learn teamwork and healthy competition.",
      image: sportsImages[0],
      category: "Sports & Outdoor Fun"
    },
    {
      id: 5,
      title: "Christmas Carnival",
      caption: "Santa's visit and Christmas carols brought endless smiles to our classrooms.",
      image: festivalImages[1],
      category: "Festival Celebrations"
    },
    {
      id: 6,
      title: "Cultural Stage Show",
      caption: "Students showcased their talents through drama, music, and traditional performances.",
      image: annualDayImages[1],
      category: "Annual Day Highlights"
    }
  ];

  return (
    <div>
      {/* Page Heading and Intro */}
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <h1 style={{ 
          color: '#d62828', 
          fontSize: '2.5rem', 
          marginBottom: 16,
          fontWeight: 700
        }}>
          Moments That Matter – Our Media Gallery
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          color: '#666', 
          maxWidth: '800px', 
          margin: '0 auto',
          lineHeight: 1.6
        }}>
          At our institution, every day is a new adventure filled with learning, creativity, and fun. 
          Explore our gallery to see the exciting activities, cultural celebrations, and joyful memories 
          that shape our students' journey.
        </p>
      </div>

      {/* Main Gallery Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: 24, 
        marginBottom: 40 
      }}>
        {mediaItems.map((item) => (
          <div key={item.id} style={{
            backgroundColor: 'white',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            transition: 'transform 0.3s ease',
            border: '1px solid #e5e7eb'
          }}>
            <div style={{ position: 'relative' }}>
              <ImageWithFallback 
                src={item.image} 
                alt={item.title}
                style={{ 
                  width: '100%', 
                  height: 200, 
                  objectFit: 'cover' 
              }} 
              />
              <div style={{
                position: 'absolute',
                top: 12,
                left: 12,
                backgroundColor: '#d62828',
                color: 'white',
                padding: '4px 12px',
                borderRadius: 20,
                fontSize: '0.8rem',
                fontWeight: 600
              }}>
                {item.category}
              </div>
            </div>
            <div style={{ padding: 20 }}>
              <h3 style={{ 
                color: '#333', 
                marginBottom: 12, 
                fontSize: '1.2rem',
                fontWeight: 600
              }}>
                {item.title}
              </h3>
              <p style={{ 
                color: '#666', 
                lineHeight: 1.6,
                fontSize: '0.95rem'
              }}>
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Section Highlights */}
      <div style={{ marginTop: 60 }}>
        <h2 style={{ 
          textAlign: 'center', 
          color: '#d62828', 
          marginBottom: 40,
          fontSize: '2rem',
          fontWeight: 600
        }}>
          Explore Our Activities
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: 24 
        }}>
          {/* Annual Day Highlights */}
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: 24,
            borderRadius: 16,
            textAlign: 'center',
            border: '2px solid #e9ecef'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>🎭</div>
            <h3 style={{ color: '#d62828', marginBottom: 12, fontSize: '1.3rem' }}>
              Annual Day Highlights
            </h3>
            <p style={{ color: '#666', lineHeight: 1.5 }}>
              Our little stars shine bright during Annual Day with creative performances and cultural showcases.
            </p>
          </div>

          {/* Festival Celebrations */}
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: 24,
            borderRadius: 16,
            textAlign: 'center',
            border: '2px solid #e9ecef'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>🎉</div>
            <h3 style={{ color: '#d62828', marginBottom: 12, fontSize: '1.3rem' }}>
              Festival Celebrations
            </h3>
            <p style={{ color: '#666', lineHeight: 1.5 }}>
              Celebrating diversity through festivals teaches children love, respect, and joy.
            </p>
          </div>

          {/* Creative Classrooms */}
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: 24,
            borderRadius: 16,
            textAlign: 'center',
            border: '2px solid #e9ecef'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>🎨</div>
            <h3 style={{ color: '#d62828', marginBottom: 12, fontSize: '1.3rem' }}>
              Creative Classrooms
            </h3>
            <p style={{ color: '#666', lineHeight: 1.5 }}>
              Hands-on activities help nurture creativity and problem-solving skills.
            </p>
          </div>

          {/* Sports & Outdoor Fun */}
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: 24,
            borderRadius: 16,
            textAlign: 'center',
            border: '2px solid #e9ecef'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>⚽</div>
            <h3 style={{ color: '#d62828', marginBottom: 12, fontSize: '1.3rem' }}>
              Sports & Outdoor Fun
            </h3>
            <p style={{ color: '#666', lineHeight: 1.5 }}>
              Physical activities keep children active, healthy, and full of energy.
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: 60,
        padding: 40,
        backgroundColor: '#d62828', 
        color: 'white', 
        borderRadius: 16 
      }}>
        <h3 style={{ marginBottom: 16, fontSize: '1.8rem' }}>
          Join Our Community
        </h3>
        <p style={{ 
          marginBottom: 24, 
          opacity: 0.9, 
          fontSize: '1.1rem',
          maxWidth: '600px',
          margin: '0 auto 24px'
        }}>
          Be part of our journey in creating memorable moments and meaningful learning experiences for every child.
        </p>
        <button style={{
          backgroundColor: 'white',
          color: '#d62828',
          border: 'none',
          padding: '14px 28px',
          borderRadius: 8,
          fontSize: 16,
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}>
          Learn More About Us
        </button>
      </div>
    </div>
  );
} 