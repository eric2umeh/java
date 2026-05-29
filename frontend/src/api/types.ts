export type Role = 'ADMIN' | 'MANAGER' | 'STAFF';

export type OrderStatus = 'DRAFT' | 'APPROVED' | 'FULFILLED' | 'CANCELLED';

export interface AuthResponse {
  token: string;
  email: string;
  fullName: string;
  role: Role;
}

export interface Supplier {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  description?: string;
  unitPrice: number;
  stockQuantity: number;
  reorderLevel: number;
  supplierId: number;
  supplierName: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  status: OrderStatus;
  createdByEmail: string;
  totalAmount: number;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface DashboardSummary {
  supplierCount: number;
  productCount: number;
  orderCount: number;
  lowStockProductCount: number;
  lowStockProducts: Product[];
  recentOrders: Order[];
}
