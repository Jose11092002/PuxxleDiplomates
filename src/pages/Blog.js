import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';

export default function Blog({ blogs, onDeleteBlog }) {
  const hasBlogs = blogs && blogs.length > 0;

  return (
    <div>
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
            📚 Our Blog Posts
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            opacity: 0.9,
            margin: 0
          }}>
            Discover insights, stories, and experiences from our community
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Blog Stats */}
        <div style={{
          background: 'white',
          padding: 24,
          borderRadius: 16,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)',
          marginBottom: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16
        }}>
          <div>
            <h2 style={{ 
              margin: 0, 
              color: '#d62828',
              fontSize: '1.8rem',
              fontWeight: 700
            }}>
              📖 Blog Posts
            </h2>
            <p style={{ 
              margin: '8px 0 0 0', 
              color: '#666',
              fontSize: '1.1rem'
            }}>
              {blogs ? blogs.length : 0} {blogs && blogs.length === 1 ? 'post' : 'posts'} available
            </p>
          </div>
          <Link 
            to="/add-blog" 
            style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
              color: 'white',
              padding: '14px 24px',
              borderRadius: 12,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '1.1rem',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            ✍️ Add New Post
          </Link>
        </div>
        
        {hasBlogs ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 24
          }}>
            {blogs.map((blog) => (
              <div key={blog.id} style={{ position: 'relative' }}>
                <Link 
                  to={`/blog/${blog.id || encodeURIComponent(blog.title)}`} 
                  style={{ textDecoration: 'none' }}
                >
                  <BlogCard 
                    {...blog} 
                    showDeleteButton={true}
                    onDelete={() => onDeleteBlog(blog.id)}
                  />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
            borderRadius: 20,
            border: '2px dashed #d62828',
            boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: 24, opacity: 0.7 }}>📝</div>
            <h3 style={{ 
              color: '#d62828', 
              marginBottom: 12, 
              fontSize: '1.5rem',
              fontWeight: 700
            }}>
              No blog posts yet
            </h3>
            <p style={{ 
              color: '#666', 
              marginBottom: 32,
              fontSize: '1.1rem',
              maxWidth: '400px',
              margin: '0 auto 32px'
            }}>
              Start sharing your stories and experiences with our community. 
              Create your first blog post today!
            </p>
            <Link 
              to="/add-blog" 
              style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #d62828 0%, #f77f00 100%)',
                color: 'white',
                padding: '16px 32px',
                borderRadius: 12,
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(214, 40, 40, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                margin: '0 auto',
                width: 'fit-content'
              }}
            >
              ✨ Create Your First Post
            </Link>
          </div>
        )}
      </div>
    </div>
  );
} 