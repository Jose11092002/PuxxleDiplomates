import { useState } from 'react';

export default function BlogForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onAdd({ title: title.trim(), image: image.trim(), content: content.trim() });
    setTitle('');
    setImage('');
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'grid',
      gap: 12,
      marginBottom: 24,
      padding: 16,
      border: '1px dashed #e5e7eb',
      borderRadius: 12,
      background: '#fafafa'
    }}>
      <div>
        <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>Title</label>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: '100%', padding: 10, border: '1px solid #cbd5e1', borderRadius: 8 }}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>Image URL</label>
        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={{ width: '100%', padding: 10, border: '1px solid #cbd5e1', borderRadius: 8 }}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>Content</label>
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          style={{ width: '100%', padding: 10, border: '1px solid #cbd5e1', borderRadius: 8 }}
        />
      </div>
      <button type="submit" style={{
        width: '100%',
        padding: 12,
        backgroundColor: '#d62828',
        color: '#fff',
        border: 'none',
        borderRadius: 8,
        fontSize: 16,
        fontWeight: 700,
        cursor: 'pointer'
      }}>Add Blog</button>
    </form>
  );
} 