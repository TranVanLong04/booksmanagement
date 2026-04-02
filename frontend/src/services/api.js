import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('books-app-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = (payload) => api.post('/login', payload);
export const register = (payload) => api.post('/register', payload);
export const getBooks = (search) => api.get('/books', { params: { q: search } });
export const getBook = (id) => api.get(`/books/${id}`);
export const borrowBook = (book_id) => api.post('/borrow', { book_id });
export const getHistory = () => api.get('/borrow/history');
export const requestReturn = (borrow_id) => api.post('/borrow/return-request', { borrow_id });
export const getUsers = () => api.get('/users');
export const getReturnRequests = () => api.get('/borrow/requests');
export const approveRequest = (borrow_id) => api.put('/borrow/approve-request', { borrow_id });
export const createBook = (payload) => api.post('/books', payload);
export const updateBook = (id, payload) => api.put(`/books/${id}`, payload);
export const deleteBook = (id) => api.delete(`/books/${id}`);
export const getProfile = () => api.get('/profile');
export const updateProfile = (payload) => api.put('/profile', payload);
