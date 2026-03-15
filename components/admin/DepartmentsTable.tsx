'use client';
import { useState } from 'react';
import { saveDepartments } from '@/app/(admin)/admin/actions';

interface Department {
  id: string;
  name: string;
  email: string;
  category: string;
  subcategory: string;
  jurisdiction: string;
}

interface Props {
  departments: Department[];
}

export default function DepartmentsTable({ departments: initial }: Props) {
  const [rows, setRows] = useState<Department[]>(initial);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function updateRow(id: string, key: keyof Department, value: string) {
    setRows(prev => prev.map(r => r.id === id ? { ...r, [key]: value } : r));
  }

  function addRow() {
    const newRow: Department = {
      id: `new_${Date.now()}`,
      name: '',
      email: '',
      category: '',
      subcategory: '',
      jurisdiction: 'borough',
    };
    setRows(prev => [...prev, newRow]);
  }

  function deleteRow(id: string) {
    setRows(prev => prev.filter(r => r.id !== id));
  }

  async function handleSave() {
    setSaving(true);
    setMessage(null);
    const result = await saveDepartments(rows);
    setSaving(false);
    setMessage(result.error ? `Error: ${result.error}` : 'Departments saved.');
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900">Department Routing</h2>
        <div className="flex gap-2">
          <button
            onClick={addRow}
            className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            + Add row
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-1.5 text-sm rounded-lg bg-primary text-white font-medium disabled:opacity-40 hover:bg-primary/90"
          >
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </div>

      {message && (
        <p className={`text-sm mb-3 ${message.startsWith('Error') ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Category', 'Subcategory', 'Department Name', 'Email', 'Jurisdiction', ''].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map(row => (
                <tr key={row.id}>
                  {(['category', 'subcategory', 'name', 'email'] as const).map(field => (
                    <td key={field} className="px-2 py-2">
                      <input
                        type={field === 'email' ? 'email' : 'text'}
                        value={row[field]}
                        onChange={e => updateRow(row.id, field, e.target.value)}
                        className="w-full rounded border border-gray-200 px-2 py-1 text-xs focus:border-primary focus:outline-none"
                      />
                    </td>
                  ))}
                  <td className="px-2 py-2">
                    <select
                      value={row.jurisdiction}
                      onChange={e => updateRow(row.id, 'jurisdiction', e.target.value)}
                      className="w-full rounded border border-gray-200 px-2 py-1 text-xs focus:border-primary focus:outline-none"
                    >
                      <option value="borough">borough</option>
                      <option value="state">state</option>
                      <option value="other">other</option>
                    </select>
                  </td>
                  <td className="px-2 py-2">
                    <button
                      onClick={() => deleteRow(row.id)}
                      className="text-red-400 hover:text-red-600 text-xs"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
