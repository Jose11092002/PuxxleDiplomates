import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Curriculum from './pages/Curriculum';
import Media from './pages/Media';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddBlog from './pages/AddBlog';
import './App.css';

function App() {
  const [blogs, setBlogs] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleAddBlog = (blog) => {
    const newBlog = { id: `b${Date.now()}`, date: new Date().toISOString(), ...blog };
    setBlogs((prev) => [newBlog, ...prev]);
  };

  const handleDeleteBlog = (blogId) => {
    if (window.confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
      setBlogs((prev) => prev.filter(blog => blog.id !== blogId));
      
      // Enhanced success feedback
      const successMessage = document.createElement('div');
      successMessage.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(220, 38, 38, 0.3);
        z-index: 1000;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideIn 0.3s ease;
      `;
      successMessage.innerHTML = '🗑️ Blog deleted successfully!';
      document.body.appendChild(successMessage);
      
      setTimeout(() => {
        successMessage.remove();
      }, 3000);
    }
  };

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  const Private = ({ element }) => (isAuthenticated ? element : <Navigate to="/login" replace />);

  return (
    <Router>
      <div className="App" style={{ 
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Navbar onLogout={isAuthenticated ? handleLogout : undefined} />
        <main style={{ 
          flex: 1,
          maxWidth: 1000, 
          margin: '0 auto', 
          padding: '0 16px',
          width: '100%'
        }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/curriculum" element={<Curriculum />} />
            <Route path="/media" element={<Media />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/blog" element={<Blog blogs={blogs} onDeleteBlog={handleDeleteBlog} />} />
            <Route path="/blog/:id" element={<BlogDetails blogs={blogs} />} />

            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/dashboard" element={<Private element={<Dashboard blogs={blogs} onAddBlog={handleAddBlog} onDeleteBlog={handleDeleteBlog} />} />} />
            <Route path="/add-blog" element={<Private element={<AddBlog onSubmit={handleAddBlog} />} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
