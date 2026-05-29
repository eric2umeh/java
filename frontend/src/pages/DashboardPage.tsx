import { useEffect, useState } from 'react';
import { getDashboard } from '../api/client';
import type { DashboardSummary } from '../api/types';

export function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadDashboard() {
    setLoading(true);
    setError('');
    try {
      setSummary(await getDashboard());
    } catch {
      setError('Failed to load dashboard. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return (
      <div>
        <p className="error">{error}</p>
        <button type="button" onClick={loadDashboard}>
          Retry
        </button>
      </div>
    );
  }

  if (!summary) {
    return null;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="stats-grid">
        <article className="stat-card">
          <h3>Suppliers</h3>
          <p>{summary.supplierCount}</p>
        </article>
        <article className="stat-card">
          <h3>Products</h3>
          <p>{summary.productCount}</p>
        </article>
        <article className="stat-card">
          <h3>Orders</h3>
          <p>{summary.orderCount}</p>
        </article>
        <article className="stat-card warning">
          <h3>Low stock</h3>
          <p>{summary.lowStockProductCount}</p>
        </article>
      </div>

      <section className="panel">
        <h3>Low stock products</h3>
        {summary.lowStockProducts.length === 0 ? (
          <p className="muted">No low stock alerts.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Name</th>
                <th>Stock</th>
                <th>Reorder level</th>
              </tr>
            </thead>
            <tbody>
              {summary.lowStockProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.sku}</td>
                  <td>{product.name}</td>
                  <td>{product.stockQuantity}</td>
                  <td>{product.reorderLevel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="panel">
        <h3>Recent orders</h3>
        {summary.recentOrders.length === 0 ? (
          <p className="muted">No orders yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order #</th>
                <th>Status</th>
                <th>Total</th>
                <th>Created by</th>
              </tr>
            </thead>
            <tbody>
              {summary.recentOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.orderNumber}</td>
                  <td>{order.status}</td>
                  <td>€{order.totalAmount}</td>
                  <td>{order.createdByEmail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
