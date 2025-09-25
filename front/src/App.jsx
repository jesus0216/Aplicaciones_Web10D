import React, { useEffect, useState } from 'react';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);

  // cargar posts desde nuestro backend
  const loadPosts = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/posts');
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error('Error cargando posts', err);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="app-root">
      <div className="mobile-frame">
        <header className="mobile-header">
          <h1>Posts App</h1>
        </header>

        <main className="mobile-body">
          <PostForm onCreated={post => setPosts(p => [post, ...p])} />
          <PostList
            posts={posts}
            onDeleted={id => setPosts(p => p.filter(x => x.id !== id))}
            onUpdated={updated => setPosts(p => p.map(x => x.id === updated.id ? updated : x))}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
