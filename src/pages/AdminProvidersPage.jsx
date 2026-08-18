import { useState } from 'react'
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminProviderRow from '../components/admin/AdminProviderRow'
import providersData from '../data/providers'

const AdminProvidersPage = () => {
  const [search, setSearch] = useState('')

  const filtered = providersData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.specializations.some((s) => s.includes(search.toLowerCase()))
  )

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: '1.5rem', margin: 0 }}>
            Manage Providers
          </h1>
          <input
            placeholder="Search providers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
            style={{ maxWidth: '260px' }}
          />
        </div>

        <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '650px' }}>
              <thead>
                <tr style={{ background: 'var(--gray-50)', borderBottom: '1px solid var(--gray-200)' }}>
                  {['Provider', 'Specialization', 'Rating', 'Jobs', 'Verified', 'Actions'].map((h) => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((provider) => (
                  <AdminProviderRow key={provider.id} provider={provider} />
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-400)' }}>
              No providers found.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminProvidersPage