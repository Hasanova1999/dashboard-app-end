import apiClient from './client';
import type { Post } from './types';

const postService = {
  getAll: async (): Promise<Post[]> => {
    const { data } = await apiClient.get<Post[]>('/posts');
    return data;
  },

  getByUserId: async (userId: number): Promise<Post[]> => {
    const { data } = await apiClient.get<Post[]>(`/users/${userId}/posts`);
    return data;
  },
};

export default postService;
