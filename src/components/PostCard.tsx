import { useState } from 'react';
import type { Post } from '../api/types';

interface PostCardProps {
  post: Post;
}

function PostCard({ post }: PostCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="post-card">
      <h3 className="post-title">{post.title}</h3>
      <p className={`post-body ${expanded ? 'expanded' : ''}`}>{post.body}</p>
      <button onClick={() => setExpanded(!expanded)} className="toggle-btn">
        {expanded ? '▲ Daha az' : '▼ Daha çox'}
      </button>
    </div>
  );
}

export default PostCard;
