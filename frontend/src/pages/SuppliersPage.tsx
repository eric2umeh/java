import { useEffect, useState, type FormEvent } from 'react';
import { createSupplier, deleteSupplier, getSuppliers } from '../api/client';
import type { Supplier } from '../api/types';
import { useAuth } from '../context/AuthContext';

export function SuppliersPage() {
  const { hasRole } = useAuth();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  async function loadSuppliers() {
    setSuppliers(await getSuppliers());
  }

  useEffect(() => {
    loadSuppliers();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await createSupplier({ name, email, phone, address: '', active: true });
    setName('');
    setEmail('');
    setPhone('');
    await loadSuppliers();
  }

  async function handleDelete(id: number) {
    await deleteSupplier(id);
    await loadSuppliers();
  }

  return (
    <div>
      <h2>Suppliers</h2>

      <form className="inline-form" onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <button type="submit">Add supplier</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            {hasRole('ADMIN', 'MANAGER') && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {suppliers.map((supplier) => (
            <tr key={supplier.id}>
              <td>{supplier.name}</td>
              <td>{supplier.email}</td>
              <td>{supplier.phone}</td>
              <td>{supplier.active ? 'Active' : 'Inactive'}</td>
              {hasRole('ADMIN', 'MANAGER') && (
                <td>
                  <button type="button" onClick={() => handleDelete(supplier.id)}>
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
