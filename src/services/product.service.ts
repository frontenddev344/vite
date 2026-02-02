// Product Service - CRUD operations for products
import type { Product } from '../types';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Load products from localStorage or use default mock data
const getStoredProducts = (): Product[] => {
  const stored = localStorage.getItem('products');
  if (stored) {
    return JSON.parse(stored);
  }
  
  // Default products
  const defaultProducts: Product[] = [
    { 
      id: '1', 
      name: 'Laptop Pro', 
      category: 'Electronics', 
      price: 1200, 
      stock: 15, 
      status: 'active',
      description: 'High-performance laptop for professionals',
      image: 'https://via.placeholder.com/150?text=Laptop'
    },
    { 
      id: '2', 
      name: 'Smartphone X', 
      category: 'Electronics', 
      price: 800, 
      stock: 30, 
      status: 'active',
      description: 'Latest smartphone with advanced features',
      image: 'https://via.placeholder.com/150?text=Phone'
    },
    { 
      id: '3', 
      name: 'Tablet Air', 
      category: 'Electronics', 
      price: 500, 
      stock: 20, 
      status: 'active',
      description: 'Lightweight tablet for everyday use',
      image: 'https://via.placeholder.com/150?text=Tablet'
    },
    { 
      id: '4', 
      name: 'Wireless Headphones', 
      category: 'Audio', 
      price: 150, 
      stock: 50, 
      status: 'active',
      description: 'Premium wireless headphones with noise cancellation',
      image: 'https://via.placeholder.com/150?text=Headphones'
    },
  ];
  
  localStorage.setItem('products', JSON.stringify(defaultProducts));
  return defaultProducts;
};

// Save products to localStorage
const saveProducts = (products: Product[]) => {
  localStorage.setItem('products', JSON.stringify(products));
};

/**
 * Get all products
 */
export const getAllProducts = async (): Promise<Product[]> => {
  await delay(500);
  return getStoredProducts();
};

/**
 * Get product by ID
 */
export const getProductById = async (id: string): Promise<Product | null> => {
  await delay(300);
  const products = getStoredProducts();
  return products.find(p => p.id === id) || null;
};

/**
 * Create a new product
 */
export const createProduct = async (productData: Omit<Product, 'id'>): Promise<Product> => {
  await delay(800);
  
  const products = getStoredProducts();
  const newProduct: Product = {
    ...productData,
    id: String(Date.now()), // Simple ID generation
  };
  
  products.push(newProduct);
  saveProducts(products);
  
  return newProduct;
};

/**
 * Update an existing product
 */
export const updateProduct = async (id: string, productData: Partial<Product>): Promise<Product> => {
  await delay(800);
  
  const products = getStoredProducts();
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    throw new Error('Product not found');
  }
  
  products[index] = {
    ...products[index],
    ...productData,
    id, // Ensure ID doesn't change
  };
  
  saveProducts(products);
  
  return products[index];
};

/**
 * Delete a product
 */
export const deleteProduct = async (id: string): Promise<void> => {
  await delay(500);
  
  const products = getStoredProducts();
  const filtered = products.filter(p => p.id !== id);
  
  if (filtered.length === products.length) {
    throw new Error('Product not found');
  }
  
  saveProducts(filtered);
};

