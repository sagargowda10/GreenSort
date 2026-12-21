import api from './api';

export const getPosts = async () => {
  const { data } = await api.get('/api/community');
  return data;
};

export const createPost = async (formData) => {
  const { data } = await api.post('/api/community', formData);
  return data;
};

export const likePost = async (id) => {
  const { data } = await api.put(`/api/community/${id}/like`, {});
  return data;
};
