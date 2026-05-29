import { useEffect, useState, type FormEvent } from 'react';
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

  async function loadData() {
    const [productList, supplierList] = await Promise.all([getProducts(), getSuppliers()]);
    setProducts(productList);
    setSuppliers(supplierList);
    if (!supplierId && supplierList[0]) {
      setSupplierId(String(supplierList[0].id));
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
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
  }

  return (
    <div>
      <h2>Products</h2>

      <form className="inline-form" onSubmit={handleSubmit}>
        <input placeholder="SKU" value={sku} onChange={(e) => setSku(e.target.value)} required />
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input
          placeholder="Price"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          type="number"
          min="0.01"
          step="0.01"
          required
        />
        <input
          placeholder="Stock"
          value={stockQuantity}
          onChange={(e) => setStockQuantity(e.target.value)}
          type="number"
          min="0"
          required
        />
        <select value={supplierId} onChange={(e) => setSupplierId(e.target.value)} required>
          {suppliers.map((supplier) => (
            <option key={supplier.id} value={supplier.id}>
              {supplier.name}
            </option>
          ))}
        </select>
        <button type="submit">Add product</button>
      </form>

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
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.sku}</td>
              <td>{product.name}</td>
              <td>€{product.unitPrice}</td>
              <td>{product.stockQuantity}</td>
              <td>{product.supplierName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
