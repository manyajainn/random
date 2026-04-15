import axios from 'axios';

const BASE = 'http://localhost:5000/api/products';

export const createProduct = (data) => axios.post(BASE, data);
export const getProducts   = ()     => axios.get(BASE);
export const getProduct    = (id)   => axios.get(`${BASE}/${id}`);
export const updateProduct = (id, data) => axios.put(`${BASE}/${id}`, data);
export const deleteProduct = (id)   => axios.delete(`${BASE}/${id}`);