import React, { useState } from 'react';

const PostForm = ({ onCreate }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreate({
      title,
      body,
      author: author || 'Anonymous',
      tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
    });
    setTitle('');
    setBody('');
    setAuthor('');
    setTags('');
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h2>Create a new blog post</h2>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        Body
        <textarea value={body} onChange={(e) => setBody(e.target.value)} required />
      </label>
      <label>
        Author
        <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Anonymous" />
      </label>
      <label>
        Tags (comma-separated)
        <input value={tags} onChange={(e) => setTags(e.target.value)} />
      </label>
      <button type="submit">Publish</button>
    </form>
  );
};

export default PostForm;
