import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8080/api/books';

export const listBooks = () => axios.get(REST_API_BASE_URL);

export const saveBook = (book) => axios.post(`${REST_API_BASE_URL}/addBook`, book);

export const getBookById = (id) => axios.get(`${REST_API_BASE_URL}/${id}`);

export const updateBook = (id, book) => axios.put(`${REST_API_BASE_URL}/updateBook/${id}`, book);

export const deleteBook = (id) => axios.delete(`${REST_API_BASE_URL}/deleteBook/${id}`);