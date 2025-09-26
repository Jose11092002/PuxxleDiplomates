import { useState } from 'react';

export default function AddBlog({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [content, setContent] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setImageFile(file || null);
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result?.toString() || '');
      reader.readAsDataURL(file);
    } else {
      setImagePreview('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const blog = {
      title: title.trim(),
      shortDescription: shortDescription.trim(),
      content: content.trim(),
      image: imagePreview,
    };
    onSubmit(blog);
    
    // Enhanced success feedback
    const successMessage = document.createElement('div');
    successMessage.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #d62828 0%, #f77f00 100%);
      color: white;
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 8px 25px rgba(214, 40, 40, 0.3);
      z-index: 1000;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 12px;
      animation: slideIn 0.3s ease;
    `;
    successMessage.innerHTML = '✅ Blog added successfully!';
    document.body.appendChild(successMessage);
    
    setTimeout(() => {
      successMessage.remove();
    }, 3000);
  };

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
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px', textAlign: 'center' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            marginBottom: 16, 
            fontWeight: 700,
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            ✍️ Create New Blog Post
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            opacity: 0.9,
            margin: 0
          }}>
            Share your thoughts, experiences, and stories with your audience
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
        {/* Form Container */}
        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 40,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)'
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 24 }}>
            {/* Image Upload Section */}
            <div style={{
              padding: 24,
              border: '2px dashed #d62828',
              borderRadius: 16,
              background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
              textAlign: 'center',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 16, color: '#d62828' }}>🖼️</div>
              <label style={{ 
                display: 'block', 
                marginBottom: 16, 
                fontWeight: 700, 
                color: '#d62828',
                fontSize: '1.2rem'
              }}>
                Blog Featured Image
              </label>
              <div style={{ marginBottom: 16 }}>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange}
                  style={{
                    padding: '12px 24px',
                    border: '2px solid #d62828',
                    borderRadius: 12,
                    background: 'white',
                    color: '#d62828',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                />
              </div>
              {imagePreview ? (
                <div style={{ marginTop: 20 }}>
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={{ 
                      width: '100%', 
                      maxHeight: 300, 
                      objectFit: 'cover', 
                      borderRadius: 12,
                      border: '2px solid #d62828',
                      boxShadow: '0 4px 15px rgba(214, 40, 40, 0.2)'
                    }} 
                  />
                  <p style={{ 
                    marginTop: 12, 
                    color: '#d62828', 
                    fontWeight: 600,
                    fontSize: '0.9rem'
                  }}>
                    ✅ Image uploaded successfully
                  </p>
                </div>
              ) : (
                <p style={{ 
                  color: '#666', 
                  fontSize: '0.95rem',
                  margin: 0
                }}>
                  Choose an image to make your blog post more engaging
                </p>
              )}
            </div>

            {/* Title Input */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: 12, 
                fontWeight: 700, 
                color: '#d62828',
                fontSize: '1.1rem'
              }}>
                📝 Blog Title
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter an engaging title for your blog post"
                style={{ 
                  width: '100%', 
                  padding: 16, 
                  border: '2px solid #e5e7eb', 
                  borderRadius: 12,
                  fontSize: '1.1rem',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#d62828'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            {/* Short Description */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: 12, 
                fontWeight: 700, 
                color: '#d62828',
                fontSize: '1.1rem'
              }}>
                📄 Short Description
              </label>
              <textarea
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Write a brief summary that will appear on the blog list page"
                rows={3}
                style={{ 
                  width: '100%', 
                  padding: 16, 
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

            {/* Content */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: 12, 
                fontWeight: 700, 
                color: '#d62828',
                fontSize: '1.1rem'
              }}>
                 Blog Content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your full blog content here. Share your thoughts, experiences, and insights with your readers..."
                rows={10}
                style={{ 
                  width: '100%', 
                  padding: 16, 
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

            {/* Action Buttons */}
            <div style={{ 
              display: 'flex', 
              gap: 16, 
              justifyContent: 'flex-end',
              marginTop: 20
            }}>
              <button 
                type="button"
                onClick={() => {
                  setTitle('');
                  setShortDescription('');
                  setContent('');
                  setImageFile(null);
                  setImagePreview('');
                }}
                style={{
                  padding: '14px 24px',
                  background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(107, 114, 128, 0.3)'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                🔄 Clear Form
              </button>
              <button 
                type="submit" 
                style={{
                  padding: '14px 32px',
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
                🚀 Publish Blog
              </button>
            </div>
          </form>
        </div>

        {/* Tips Section */}
        <div style={{
          marginTop: 40,
          background: 'linear-gradient(145deg, #fef7f7 0%, #ffffff 100%)',
          padding: 24,
          borderRadius: 16,
          border: '2px solid #d62828',
          boxShadow: '0 8px 25px rgba(214, 40, 40, 0.15)'
        }}>
          <h3 style={{ 
            color: '#d62828', 
            marginBottom: 16, 
            fontSize: '1.3rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}>
            💡 Writing Tips
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: 16 
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>🎯</div>
              <h4 style={{ color: '#d62828', marginBottom: 4, fontWeight: 600 }}>Clear Title</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>Make your title engaging and descriptive</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>📝</div>
              <h4 style={{ color: '#d62828', marginBottom: 4, fontWeight: 600 }}>Quality Content</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>Write valuable and engaging content</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>🖼️</div>
              <h4 style={{ color: '#d62828', marginBottom: 4, fontWeight: 600 }}>Great Images</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>Use high-quality, relevant images</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 