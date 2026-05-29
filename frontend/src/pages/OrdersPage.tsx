import { useEffect, useState, type FormEvent } from 'react';
import { approveOrder, createOrder, getOrders, getProducts } from '../api/client';
import type { Order, Product } from '../api/types';
import { useAuth } from '../context/AuthContext';

export function OrdersPage() {
  const { hasRole } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('1');

  async function loadData() {
    const [orderList, productList] = await Promise.all([getOrders(), getProducts()]);
    setOrders(orderList);
    setProducts(productList);
    if (!productId && productList[0]) {
      setProductId(String(productList[0].id));
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await createOrder([{ productId: Number(productId), quantity: Number(quantity) }]);
    setQuantity('1');
    await loadData();
  }

  async function handleApprove(id: number) {
    await approveOrder(id);
    await loadData();
  }

  return (
    <div>
      <h2>Purchase orders</h2>

      <form className="inline-form" onSubmit={handleSubmit}>
        <select value={productId} onChange={(e) => setProductId(e.target.value)} required>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name} (stock: {product.stockQuantity})
            </option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <button type="submit">Create order</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Order #</th>
            <th>Status</th>
            <th>Total</th>
            <th>Items</th>
            <th>Created by</th>
            {hasRole('ADMIN', 'MANAGER') && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.orderNumber}</td>
              <td>{order.status}</td>
              <td>€{order.totalAmount}</td>
              <td>
                {order.items.map((item) => (
                  <div key={item.id}>
                    {item.productName} x{item.quantity}
                  </div>
                ))}
              </td>
              <td>{order.createdByEmail}</td>
              {hasRole('ADMIN', 'MANAGER') && (
                <td>
                  {order.status === 'DRAFT' && (
                    <button type="button" onClick={() => handleApprove(order.id)}>
                      Approve
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
