import React, { useEffect, useState } from 'react';
import { getPosts, createPost, deletePost } from './api/posts';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const result = await getPosts();
        setPosts(result);
      } catch (err) {
        setError('Could not load posts');
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const handleCreate = async (post) => {
    try {
      const newPost = await createPost(post);
      setPosts((prev) => [newPost, ...prev]);
      setError(null);
    } catch (err) {
      setError('Failed to create post');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post._id !== id));
    } catch (err) {
      setError('Failed to delete post');
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>MERN Blog</h1>
      </header>
      <main>
        <PostForm onCreate={handleCreate} />
        {error && <div className="error">{error}</div>}
        {loading ? <p>Loading posts...</p> : <PostList posts={posts} onDelete={handleDelete} />}
      </main>
    </div>
  );
}

export default App;
