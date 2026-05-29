import axios from 'axios';
import type {
  AuthResponse,
  DashboardSummary,
  Order,
  Product,
  Role,
  Supplier,
} from './types';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/api/auth/login', { email, password });
  return data;
}

export async function register(
  fullName: string,
  email: string,
  password: string,
  role: Role,
): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/api/auth/register', {
    fullName,
    email,
    password,
    role,
  });
  return data;
}

export async function getDashboard(): Promise<DashboardSummary> {
  const { data } = await api.get<DashboardSummary>('/api/dashboard');
  return data;
}

export async function getSuppliers(): Promise<Supplier[]> {
  const { data } = await api.get<Supplier[]>('/api/suppliers');
  return data;
}

export async function createSupplier(payload: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>) {
  const { data } = await api.post<Supplier>('/api/suppliers', payload);
  return data;
}

export async function deleteSupplier(id: number) {
  await api.delete(`/api/suppliers/${id}`);
}

export async function getProducts(): Promise<Product[]> {
  const { data } = await api.get<Product[]>('/api/products');
  return data;
}

export async function createProduct(payload: {
  sku: string;
  name: string;
  description?: string;
  unitPrice: number;
  stockQuantity: number;
  reorderLevel: number;
  supplierId: number;
  active: boolean;
}) {
  const { data } = await api.post<Product>('/api/products', payload);
  return data;
}

export async function getOrders(): Promise<Order[]> {
  const { data } = await api.get<Order[]>('/api/orders');
  return data;
}

export async function createOrder(items: { productId: number; quantity: number }[]) {
  const { data } = await api.post<Order>('/api/orders', { items });
  return data;
}

export async function approveOrder(id: number) {
  const { data } = await api.post<Order>(`/api/orders/${id}/approve`);
  return data;
}
