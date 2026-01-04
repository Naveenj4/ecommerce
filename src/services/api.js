// src/services/api.js
import { products as initialProducts, categories as initialCategories, combos as initialCombos } from '../data/mockData';

// Helper to get from local storage or initialize
const getLocalData = (key, initialData) => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(initialData));
    return initialData;
  }
  return JSON.parse(data);
};

const setLocalData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialization
getLocalData('products', initialProducts);
getLocalData('categories', initialCategories);
getLocalData('combos', initialCombos);
getLocalData('offers', []); // Initial offers might be empty if not in initial data
getLocalData('users', [
  { id: 1, name: 'Admin User', email: 'ecadmin', password: 'ecpass123', role: 'admin' },
  { id: 2, name: 'Daniel Roel', email: 'daniel@example.com', password: 'password123', role: 'admin' },
  { id: 3, name: 'Naveen', email: 'naveen@dev', password: 'naveenadmin123', role: 'admin' }
]);

export const fetchProducts = async () => {
  return getLocalData('products', initialProducts);
};

export const fetchProductById = async (id) => {
  const products = await fetchProducts();
  return products.find(p => p.id === parseInt(id));
};

export const createProduct = async (productData) => {
  const products = await fetchProducts();
  const newProduct = {
    ...productData,
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1
  };
  const updatedProducts = [newProduct, ...products];
  setLocalData('products', updatedProducts);
  return { success: true, id: newProduct.id };
};

export const updateProduct = async (productData) => {
  const products = await fetchProducts();
  const updatedProducts = products.map(p =>
    p.id === productData.id ? { ...p, ...productData } : p
  );
  setLocalData('products', updatedProducts);
  return { success: true };
};

export const deleteProduct = async (id) => {
  const products = await fetchProducts();
  const updatedProducts = products.filter(p => p.id !== parseInt(id));
  setLocalData('products', updatedProducts);
  return { success: true };
};

export const fetchCategories = async () => {
  return getLocalData('categories', initialCategories);
};

export const createCategory = async (categoryData) => {
  const categories = await fetchCategories();
  const newCategory = { ...categoryData, id: categoryData.id || categoryData.name.toLowerCase().replace(/\s+/g, '-') };
  setLocalData('categories', [...categories, newCategory]);
  return { success: true };
};

export const deleteCategory = async (id) => {
  const categories = await fetchCategories();
  const updatedCategories = categories.filter(c => c.id !== id);
  setLocalData('categories', updatedCategories);
  return { success: true };
};

export const fetchCombos = async () => {
  return getLocalData('combos', initialCombos);
};

export const createCombo = async (comboData) => {
  const combos = await fetchCombos();
  const newCombo = { ...comboData, id: 'c' + Date.now() };
  setLocalData('combos', [...combos, newCombo]);
  return { success: true };
};

export const updateCombo = async (comboData) => {
  const combos = await fetchCombos();
  const updatedCombos = combos.map(c => c.id === comboData.id ? { ...c, ...comboData } : c);
  setLocalData('combos', updatedCombos);
  return { success: true };
};

export const deleteCombo = async (id) => {
  const combos = await fetchCombos();
  const updatedCombos = combos.filter(c => c.id !== id);
  setLocalData('combos', updatedCombos);
  return { success: true };
};

export const fetchOffers = async () => {
  return getLocalData('offers', []);
};

export const createOffer = async (offerData) => {
  const offers = await fetchOffers();
  const newOffer = { ...offerData, id: Date.now() };
  setLocalData('offers', [...offers, newOffer]);
  return { success: true };
};

export const updateOffer = async (offerData) => {
  const offers = await fetchOffers();
  const updatedOffers = offers.map(o => o.id === offerData.id ? { ...o, ...offerData } : o);
  setLocalData('offers', updatedOffers);
  return { success: true };
};

export const deleteOffer = async (id) => {
  const offers = await fetchOffers();
  const updatedOffers = offers.filter(o => o.id !== id);
  setLocalData('offers', updatedOffers);
  return { success: true };
};

export const fetchOrders = async () => {
  // Mock orders for now, can be updated to use localStorage
  return getLocalData('orders', [
    { id: 'ORD-87213', customer: 'Daniel Roel', date: 'Oct 24, 2024', total: '₹1,250', status: 'Delivered' },
    { id: 'ORD-99210', customer: 'Sarah Smith', date: 'Sep 12, 2024', total: '₹850', status: 'Delivered' },
    { id: 'ORD-12093', customer: 'Mike Johnson', date: 'Jan 02, 2025', total: '₹2,400', status: 'Shipped' },
    { id: 'ORD-15422', customer: 'Emily Davis', date: 'Jan 03, 2025', total: '₹450', status: 'Processing' }
  ]);
};

export const fetchCustomers = async () => {
  return getLocalData('customers', [
    { id: 1, name: 'Daniel Roel', email: 'daniel@example.com', phone: '+91 98765 43210', orders: 12, spent: '₹15,400', joined: 'Jan 2024' },
    { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', phone: '+91 87654 32109', orders: 5, spent: '₹4,200', joined: 'Mar 2024' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+91 76543 21098', orders: 2, spent: '₹1,500', joined: 'Nov 2024' },
  ]);
};

export const login = async (email, password) => {
  const users = getLocalData('users', []);
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    const { password, ...userWithoutPassword } = user;
    return { success: true, user: userWithoutPassword };
  }
  throw new Error('Invalid email or password');
};

export const register = async (name, email, password) => {
  const users = getLocalData('users', []);
  if (users.find(u => u.email === email)) {
    throw new Error('Email already registered');
  }
  const newUser = { id: Date.now(), name, email, password, role: 'user' };
  setLocalData('users', [...users, newUser]);
  const { password: p, ...userWithoutPassword } = newUser;
  return { success: true, user: userWithoutPassword };
};

export const logout = async () => {
  return { success: true };
};

export const api = {
  login,
  register,
  logout,
  fetchProducts,
  fetchProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  fetchCategories,
  createCategory,
  deleteCategory,
  fetchCombos,
  createCombo,
  updateCombo,
  deleteCombo,
  fetchOffers,
  createOffer,
  updateOffer,
  deleteOffer,
  deleteOffer,
  fetchOrders,
  fetchCustomers
};
