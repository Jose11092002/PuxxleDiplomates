import { useNavigate } from 'react-router-dom';
import BlogForm from '../components/BlogForm';
import BlogCard from '../components/BlogCard';

export default function Dashboard({ blogs, onAddBlog, onDeleteBlog }) {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #fef7f7 0%, #ffffff 100%)',
      padding: '20px 0'
    }}>
      {/* Header Section */}
      <div style={{
        background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
        color: 'white',
        padding: '30px 0',
        marginBottom: 40,
        borderRadius: '0 0 20px 20px',
        boxShadow: '0 8px 25px rgba(214, 40, 40, 0.3)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            marginBottom: 8, 
            fontWeight: 700,
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            🎯 Admin Dashboard
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            opacity: 0.9,
            margin: 0
          }}>
            Manage your blog content and create engaging posts for your audience
          </p>
        </div>
      </div>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 20px',
        display: 'grid', 
        gridTemplateColumns: '280px 1fr', 
        gap: 30 
      }}>
        {/* Sidebar */}
        <aside style={{ 
          background: 'white',
          border: '2px solid #d62828', 
          borderRadius: 20, 
          padding: 24, 
          height: 'fit-content', 
          position: 'sticky', 
          top: 20,
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{
              width: 60,
              height: 60,
              backgroundColor: '#d62828',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
              fontSize: '1.5rem',
              color: 'white'
            }}>
              👨‍💼
            </div>
            <h3 style={{ 
              margin: 0, 
              color: '#d62828', 
              fontSize: '1.3rem',
              fontWeight: 700
            }}>
              Admin Panel
            </h3>
          </div>
          
          <ul style={{ 
            listStyle: 'none', 
            padding: 0, 
            margin: 0, 
            display: 'grid', 
            gap: 12 
          }}>
            <li>
              {/* <button 
                onClick={() => navigate('/dashboard')} 
                style={{ 
                  width: '100%',
                  padding: '14px 16px',
                  background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 12,
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                📊 View Blogs
              </button> */}
            </li>
            <li>
              <button 
                onClick={() => navigate('/add-blog')} 
                style={{ 
                  width: '100%',
                  padding: '14px 16px',
                  background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 12,
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                ✍️ Add Blog
              </button>
            </li>
          </ul>

          {/* Stats Cards */}
          <div style={{ marginTop: 24 }}>
            <h4 style={{ 
              color: '#d62828', 
              marginBottom: 16, 
              fontSize: '1.1rem',
              fontWeight: 600
            }}>
              📈 Quick Stats
            </h4>
            <div style={{ 
              background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
              padding: 16,
              borderRadius: 12,
              border: '1px solid #d62828',
              marginBottom: 12
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#d62828' }}>
                {blogs.length}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>
                Total Blogs
              </div>
            </div>
            <div style={{ 
              background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
              padding: 16,
              borderRadius: 12,
              border: '1px solid #d62828'
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#d62828' }}>
                {blogs.filter(b => new Date(b.date).toDateString() === new Date().toDateString()).length}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>
                Today's Posts
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main>
          {/* Action Header */}
          <div style={{ 
            background: 'white',
            padding: 24, 
            borderRadius: 16, 
            marginBottom: 24,
            border: '2px solid #d62828',
            boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16
            }}>
              <div>
                <h2 style={{ 
                  marginBottom: 8, 
                  color: '#d62828',
                  fontSize: '1.8rem',
                  fontWeight: 700
                }}>
                  🚀 Content Management
                </h2>
                <p style={{ 
                  margin: 0, 
                  color: '#666',
                  fontSize: '1.1rem'
                }}>
                  Create and manage your blog posts with ease
                </p>
              </div>
              <button 
                onClick={() => navigate('/add-blog')} 
                style={{
                  padding: '14px 24px',
                  background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                ✨ Add New Blog
              </button>
            </div>
          </div>

          {/* Blog Form */}
          <div style={{ marginBottom: 32 }}>
            <BlogForm onAdd={onAddBlog} />
          </div>

          {/* Blogs Table */}
          <div style={{ 
            background: 'white',
            borderRadius: 16,
            border: '2px solid #d62828',
            overflow: 'hidden',
            boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
            marginBottom: 32
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
              color: 'white',
              padding: '20px 24px'
            }}>
              <h3 style={{ 
                margin: 0, 
                fontSize: '1.3rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 12
              }}>
                📋 All Blog Posts
              </h3>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#fef7f7' }}>
                    <th style={{ 
                      textAlign: 'left', 
                      padding: 16, 
                      borderBottom: '2px solid #d62828',
                      color: '#d62828',
                      fontWeight: 700,
                      fontSize: '1rem'
                    }}>
                      📝 Title
                    </th>
                    <th style={{ 
                      textAlign: 'left', 
                      padding: 16, 
                      borderBottom: '2px solid #d62828',
                      color: '#d62828',
                      fontWeight: 700,
                      fontSize: '1rem'
                    }}>
                      📅 Date
                    </th>
                    <th style={{ 
                      textAlign: 'center', 
                      padding: 16, 
                      borderBottom: '2px solid #d62828',
                      color: '#d62828',
                      fontWeight: 700,
                      fontSize: '1rem'
                    }}>
                      🗑️ Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((b, index) => (
                    <tr key={b.id} style={{ 
                      background: index % 2 === 0 ? '#ffffff' : '#fef7f7',
                      transition: 'all 0.3s ease'
                    }}>
                      <td style={{ 
                        padding: 16, 
                        borderBottom: '1px solid #e5e7eb',
                        fontWeight: 600,
                        color: '#333'
                      }}>
                        {b.title}
                      </td>
                      <td style={{ 
                        padding: 16, 
                        borderBottom: '1px solid #e5e7eb',
                        color: '#666'
                      }}>
                        {new Date(b.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </td>
                      <td style={{ 
                        padding: 16, 
                        borderBottom: '1px solid #e5e7eb',
                        textAlign: 'center'
                      }}>
                        <button 
                          onClick={() => onDeleteBlog(b.id)}
                          style={{
                            padding: '10px 20px',
                            background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: 10,
                            fontWeight: 700,
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            margin: '0 auto'
                          }}
                          onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {blogs.length === 0 ? (
                    <tr>
                      <td colSpan="3" style={{ 
                        padding: 40, 
                        textAlign: 'center',
                        color: '#666',
                        fontSize: '1.1rem'
                      }}>
                        <div style={{ fontSize: '3rem', marginBottom: 16, opacity: 0.5 }}>👀</div>
                        <div>No blog posts yet. Create your first post!</div>
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>

          {/* Blog Cards Preview */}
          {blogs.length > 0 && (
            <div style={{ 
              background: 'white',
              padding: 24,
              borderRadius: 16,
              border: '2px solid #d62828',
              boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)'
            }}>
              <h3 style={{ 
                color: '#d62828', 
                marginBottom: 20, 
                fontSize: '1.3rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 12
              }}>
                📝 Blog Preview
              </h3>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                gap: 20 
              }}>
                {blogs.map((b) => (
                  <div key={b.id} style={{
                    border: '1px solid #e5e7eb',
                    borderRadius: 12,
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}>
                    <BlogCard {...b} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
} 