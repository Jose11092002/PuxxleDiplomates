import { useParams } from 'react-router-dom';
import ImageWithFallback from '../components/ImageWithFallback';

export default function BlogDetails({ blogs }) {
  const { id } = useParams();
  const seeded = [
    { id: 'b1', title: 'The Importance of Early Learning', shortDescription: 'Why early childhood education shapes a child’s future.', content: 'Full content here about early learning...', image: 'https://images.unsplash.com/photo-1541976076758-347942db1970?q=80&auto=format&fit=crop&w=1200', date: new Date().toISOString() },
    { id: 'b2', title: 'Fun Activities for Young Minds', shortDescription: 'How we make learning fun and engaging.', content: 'Full content here about fun activities...', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&auto=format&fit=crop&w=1200', date: new Date().toISOString() },
    { id: 'b3', title: 'Creative Classrooms for Creative Kids', shortDescription: 'Encouraging curiosity through play and projects.', content: 'Full content here about creative classrooms...', image: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?q=80&auto=format&fit=crop&w=1200', date: new Date().toISOString() }
  ];
  const all = (blogs && blogs.length > 0 ? blogs : seeded);
  const blog = all.find((b) => (b.id || encodeURIComponent(b.title)) === id);

  if (!blog) {
    return <p>Blog not found.</p>;
  }

  return (
    <article>
      <h2>{blog.title}</h2>
      <p style={{ color: '#64748b', marginTop: -8 }}>Published {new Date(blog.date || Date.now()).toLocaleDateString()}</p>
      <ImageWithFallback src={blog.image} alt={blog.title} style={{ width: '100%', borderRadius: 12, margin: '8px 0 16px' }} />
      <p style={{ color: '#475569', lineHeight: 1.7 }}>{blog.content}</p>
    </article>
  );
} 