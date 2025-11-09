import axios from 'axios';
import { getAuthHeader } from './auth';

const API_URL = 'http://localhost:5000/api/posts';

// Get all posts
export const getAllPosts = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const url = queryParams ? `${API_URL}?${queryParams}` : API_URL;
  const response = await axios.get(url);
  return response.data;
};

// Get single post
export const getPost = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Create post
export const createPost = async (postData) => {
  const response = await axios.post(API_URL, postData, getAuthHeader());
  return response.data;
};

// Update post
export const updatePost = async (id, postData) => {
  const response = await axios.put(`${API_URL}/${id}`, postData, getAuthHeader());
  return response.data;
};

// Delete post
export const deletePost = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, getAuthHeader());
  return response.data;
};

// Like/Unlike post
export const toggleLike = async (id) => {
  const response = await axios.post(`${API_URL}/${id}/like`, {}, getAuthHeader());
  return response.data;
};

// Get comments for a post
export const getComments = async (postId) => {
  const response = await axios.get(`${API_URL}/${postId}/comments`);
  return response.data;
};

// Add comment
export const addComment = async (postId, text) => {
  const response = await axios.post(
    `${API_URL}/${postId}/comments`,
    { text },
    getAuthHeader()
  );
  return response.data;
};

// Delete comment
export const deleteComment = async (postId, commentId) => {
  const response = await axios.delete(
    `${API_URL}/${postId}/comments/${commentId}`,
    getAuthHeader()
  );
  return response.data;
};

