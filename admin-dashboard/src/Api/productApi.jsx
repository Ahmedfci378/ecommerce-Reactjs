import axios from 'axios';

const baseUrl = 'http://localhost:3005/products';

const getAllProducts = async () => axios.get(baseUrl);
const getProductById = async (productId) => axios.get(`${baseUrl}/${productId}`);
const addNewProduct = async (product) => axios.post(baseUrl, product);
const deleteProduct = async (productId) => axios.delete(`${baseUrl}/${productId}`);
const updateProduct = async (productId, product) => axios.put(`${baseUrl}/${productId}`, product);

export { getAllProducts, getProductById, addNewProduct, deleteProduct, updateProduct };
