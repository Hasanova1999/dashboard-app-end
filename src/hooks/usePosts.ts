import { useState, useEffect } from 'react';
import postService from '../api/postService';
import type { Post } from '../api/types';

function usePosts(userId?: number) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = userId
        ? await postService.getByUserId(userId)
        : await postService.getAll();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xəta baş verdi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [userId]);

  return { posts, loading, error, refetch: fetchPosts };
}

export default usePosts;
