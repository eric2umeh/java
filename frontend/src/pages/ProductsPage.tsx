import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { createProduct, getProducts, getSuppliers } from '../api/client';
import type { Product, Supplier } from '../api/types';

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [unitPrice, setUnitPrice] = useState('10');
  const [stockQuantity, setStockQuantity] = useState('10');
  const [supplierId, setSupplierId] = useState('');
  const [error, setError] = useState('');

  async function loadData() {
    setError('');
    try {
      const supplierList = await getSuppliers();
      setSuppliers(supplierList);
      if (supplierList.length > 0) {
        setSupplierId((current) => current || String(supplierList[0].id));
      }
    } catch {
      setError('Failed to load suppliers.');
    }

    try {
      setProducts(await getProducts());
    } catch {
      setProducts([]);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!supplierId) {
      setError('Add a supplier before creating products.');
      return;
    }

    setError('');
    try {
      await createProduct({
        sku,
        name,
        description: '',
        unitPrice: Number(unitPrice),
        stockQuantity: Number(stockQuantity),
        reorderLevel: 5,
        supplierId: Number(supplierId),
        active: true,
      });
      setSku('');
      setName('');
      await loadData();
    } catch {
      setError('Could not create product.');
    }
  }

  const canAddProduct = suppliers.length > 0;

  return (
    <div>
      <h2>Products</h2>

      {!canAddProduct && (
        <p className="notice">
          You need at least one supplier first.{' '}
          <Link to="/suppliers">Add a supplier</Link>
        </p>
      )}

      <form className="inline-form" onSubmit={handleSubmit}>
        <input placeholder="SKU" value={sku} onChange={(e) => setSku(e.target.value)} required disabled={!canAddProduct} />
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required disabled={!canAddProduct} />
        <input
          placeholder="Price"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          type="number"
          min="0.01"
          step="0.01"
          required
          disabled={!canAddProduct}
        />
        <input
          placeholder="Stock"
          value={stockQuantity}
          onChange={(e) => setStockQuantity(e.target.value)}
          type="number"
          min="0"
          required
          disabled={!canAddProduct}
        />
        <select
          value={supplierId}
          onChange={(e) => setSupplierId(e.target.value)}
          required
          disabled={!canAddProduct}
        >
          {!canAddProduct ? (
            <option value="">No suppliers available</option>
          ) : (
            suppliers.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))
          )}
        </select>
        <button type="submit" disabled={!canAddProduct}>
          Add product
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Supplier</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan={5} className="muted">
                No products yet.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>€{product.unitPrice}</td>
                <td>{product.stockQuantity}</td>
                <td>{product.supplierName}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
