import React from 'react';

const PostList = ({ posts, onDelete }) => {
  if (!posts.length) {
    return <p>No posts yet. Create one to get started.</p>;
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <article key={post._id} className="post-card">
          <div className="post-header">
            <h2>{post.title}</h2>
            <button type="button" onClick={() => onDelete(post._id)}>
              Delete
            </button>
          </div>
          <p>{post.body}</p>
          <div className="post-meta">
            <span>{post.author}</span>
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
          </div>
          {post.tags?.length > 0 && (
            <div className="tag-list">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
};

export default PostList;
