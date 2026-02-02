// Mock API Service
import type { LoginCredentials, RegisterData, AuthResponse, Order, Product, UserData } from '../types';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock users storage (in real app, this would be a backend)
const mockUsers = [
  { id: '1', name: 'Admin User', email: 'admin@example.com', password: 'admin123' },
  { id: '2', name: 'John Doe', email: 'john@example.com', password: 'password123' },
];

// Mock data storage
let mockOrders: Order[] = [
  { id: '1', customer: 'John Doe', product: 'Laptop', amount: 1200, status: 'pending', date: '2024-01-15' },
  { id: '2', customer: 'Jane Smith', product: 'Phone', amount: 800, status: 'completed', date: '2024-01-14' },
  { id: '3', customer: 'Bob Johnson', product: 'Tablet', amount: 500, status: 'completed', date: '2024-01-13' },
  { id: '4', customer: 'Alice Brown', product: 'Headphones', amount: 150, status: 'pending', date: '2024-01-12' },
];

// Products are now managed by product.service.ts
// This is kept for backward compatibility with Dashboard
let mockProducts: Product[] = [];

let mockUsersData: UserData[] = [
  { id: '1', name: 'Admin User', email: 'admin@example.com', role: 'Admin', status: 'active', joinDate: '2024-01-01' },
  { id: '2', name: 'John Doe', email: 'john@example.com', role: 'User', status: 'active', joinDate: '2024-01-05' },
  { id: '3', name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active', joinDate: '2024-01-10' },
  { id: '4', name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'inactive', joinDate: '2024-01-08' },
];

/**
 * Login API
 */
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  await delay(1000); // Simulate network delay

  const user = mockUsers.find(
    u => u.email === credentials.email && u.password === credentials.password
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const token = `mock-token-${user.id}-${Date.now()}`;
  
  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};

/**
 * Register API
 */
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  await delay(1000); // Simulate network delay

  // Check if user already exists
  const existingUser = mockUsers.find(u => u.email === data.email);
  if (existingUser) {
    throw new Error('User with this email already exists');
  }

  // Validate password match
  if (data.password !== data.confirmPassword) {
    throw new Error('Passwords do not match');
  }

  // Create new user
  const newUser = {
    id: String(mockUsers.length + 1),
    name: data.name,
    email: data.email,
    password: data.password,
  };

  mockUsers.push(newUser);

  const token = `mock-token-${newUser.id}-${Date.now()}`;
  
  return {
    token,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
  };
};

/**
 * Get Dashboard Stats
 */
export const getDashboardStats = async () => {
  await delay(500);
  
  const totalOrders = mockOrders.length;
  const revenue = mockOrders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.amount, 0);
  const totalUsers = mockUsersData.length;
  const pendingOrders = mockOrders.filter(o => o.status === 'pending').length;

  return {
    totalOrders,
    revenue,
    totalUsers,
    pendingOrders,
  };
};

/**
 * Get Latest Orders
 */
export const getLatestOrders = async (limit: number = 5): Promise<Order[]> => {
  await delay(500);
  return mockOrders.slice(0, limit);
};

/**
 * Get All Orders
 */
export const getAllOrders = async (): Promise<Order[]> => {
  await delay(500);
  return mockOrders;
};

/**
 * Get All Products
 * Note: This is kept for backward compatibility. 
 * For CRUD operations, use product.service.ts instead.
 */
export const getAllProducts = async (): Promise<Product[]> => {
  await delay(500);
  // Try to get from localStorage (product service) or return empty array
  try {
    const stored = localStorage.getItem('products');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading products:', error);
  }
  return mockProducts;
};

/**
 * Get All Users
 */
export const getAllUsers = async (): Promise<UserData[]> => {
  await delay(500);
  return mockUsersData;
};

