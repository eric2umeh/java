import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { approveOrder, createOrder, getOrders, getProducts } from '../api/client';
import type { Order, Product } from '../api/types';
import { useAuth } from '../context/AuthContext';

export function OrdersPage() {
  const { hasRole } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [error, setError] = useState('');

  async function loadData() {
    setError('');
    try {
      setOrders(await getOrders());
    } catch {
      setOrders([]);
    }

    try {
      const productList = await getProducts();
      setProducts(productList);
      if (productList.length > 0) {
        setProductId((current) => current || String(productList[0].id));
      }
    } catch {
      setProducts([]);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!productId) {
      setError('Add a product before creating orders.');
      return;
    }

    setError('');
    try {
      await createOrder([{ productId: Number(productId), quantity: Number(quantity) }]);
      setQuantity('1');
      await loadData();
    } catch {
      setError('Could not create order.');
    }
  }

  async function handleApprove(id: number) {
    setError('');
    try {
      await approveOrder(id);
      await loadData();
    } catch {
      setError('Could not approve order.');
    }
  }

  const canCreateOrder = products.length > 0;

  return (
    <div>
      <h2>Purchase orders</h2>

      {!canCreateOrder && (
        <p className="notice">
          You need at least one product first.{' '}
          <Link to="/products">Add a product</Link>
        </p>
      )}

      <form className="inline-form" onSubmit={handleSubmit}>
        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
          disabled={!canCreateOrder}
        >
          {!canCreateOrder ? (
            <option value="">No products available</option>
          ) : (
            products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} (stock: {product.stockQuantity})
              </option>
            ))
          )}
        </select>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
          disabled={!canCreateOrder}
        />
        <button type="submit" disabled={!canCreateOrder}>
          Create order
        </button>
      </form>

      {error && <p className="error">{error}</p>}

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
          {orders.length === 0 ? (
            <tr>
              <td colSpan={hasRole('ADMIN', 'MANAGER') ? 6 : 5} className="muted">
                No orders yet.
              </td>
            </tr>
          ) : (
            orders.map((order) => (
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
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
