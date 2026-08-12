import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const initialCustomers = [
  { id: 'CUST-001', name: 'Alice Johnson', email: 'alice@example.com', phone: '+1 555-0192', totalOrders: 12, totalSpent: 450.50, status: 'Active' },
  { id: 'CUST-002', name: 'Bob Smith', email: 'bob.smith@example.com', phone: '+1 555-0183', totalOrders: 5, totalSpent: 185.00, status: 'Active' },
  { id: 'CUST-003', name: 'Charlie Brown', email: 'charlie@example.com', phone: '+1 555-0144', totalOrders: 1, totalSpent: 29.99, status: 'Inactive' },
  { id: 'CUST-004', name: 'Diana Prince', email: 'diana@example.com', phone: '+1 555-0175', totalOrders: 24, totalSpent: 1240.00, status: 'VIP' },
];

function Customers() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [customers, setCustomers] = useState(initialCustomers);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', email: '', phone: '' });

  // Dynamic theme colors
  const colors = {
    bg: isDark ? '#121212' : '#f8f9fa',
    cardBg: isDark ? '#1e1e1e' : '#ffffff',
    textPrimary: isDark ? '#ffffff' : '#212529',
    textSecondary: isDark ? '#a0a0a0' : '#6c757d',
    border: isDark ? '#333333' : '#dee2e6',
    inputBg: isDark ? '#2a2a2a' : '#ffffff',
    tableHeaderBg: isDark ? '#2a2a2a' : '#e9ecef',
    shadow: isDark ? '0 2px 4px rgba(0,0,0,0.5)' : '0 2px 4px rgba(0,0,0,0.05)',
  };

  // Filtered customer list
  const filteredCustomers = customers.filter(
    (cust) =>
      cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cust.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add new customer handler
  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!newCustomer.name || !newCustomer.email) return;

    const createdCustomer = {
      id: `CUST-00${customers.length + 1}`,
      name: newCustomer.name,
      email: newCustomer.email,
      phone: newCustomer.phone || 'N/A',
      totalOrders: 0,
      totalSpent: 0.0,
      status: 'Active',
    };

    setCustomers([createdCustomer, ...customers]);
    setNewCustomer({ name: '', email: '', phone: '' });
    setShowAddModal(false);
  };

  const getStatusBadge = (status) => {
    let bg = '#28a74522';
    let color = '#28a745';

    if (status === 'VIP') {
      bg = '#ffc10722';
      color = '#ffc107';
    } else if (status === 'Inactive') {
      bg = '#dc354522';
      color = '#dc3545';
    }

    return { backgroundColor: bg, color };
  };

  return (
    <div style={{ ...styles.container, backgroundColor: colors.bg, color: colors.textPrimary }}>
      {/* Top Header */}
      <header style={styles.header}>
        <div style={styles.titleContainer}>
          <button
            onClick={() => navigate(-1)}
            style={{
              ...styles.backBtn,
              backgroundColor: isDark ? '#333333' : '#e9ecef',
              color: colors.textPrimary,
            }}
          >
            ← Back
          </button>
          <h1 style={{ margin: 0, fontSize: '24px' }}>Customer Directory</h1>
        </div>

        <button onClick={() => setShowAddModal(true)} style={styles.addBtn}>
          + Add Customer
        </button>
      </header>

      {/* Action Bar / Search */}
      <section
        style={{
          ...styles.searchCard,
          backgroundColor: colors.cardBg,
          borderColor: colors.border,
          boxShadow: colors.shadow,
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search customer by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            ...styles.searchInput,
            backgroundColor: colors.inputBg,
            color: colors.textPrimary,
            borderColor: colors.border,
          }}
        />
      </section>

      {/* Customer Directory Table */}
      <section
        style={{
          ...styles.tableSection,
          backgroundColor: colors.cardBg,
          borderColor: colors.border,
          boxShadow: colors.shadow,
        }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ ...styles.table, borderColor: colors.border }}>
            <thead>
              <tr style={{ backgroundColor: colors.tableHeaderBg }}>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>ID</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Name</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Contact</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Total Orders</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Total Spent</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((cust) => (
                  <tr key={cust.id} style={{ borderBottom: `1px solid ${colors.border}` }}>
                    <td style={styles.td}>{cust.id}</td>
                    <td style={{ ...styles.td, fontWeight: 'bold' }}>{cust.name}</td>
                    <td style={styles.td}>
                      <div>{cust.email}</div>
                      <small style={{ color: colors.textSecondary }}>{cust.phone}</small>
                    </td>
                    <td style={styles.td}>{cust.totalOrders}</td>
                    <td style={styles.td}>${cust.totalSpent.toFixed(2)}</td>
                    <td style={styles.td}>
                      <span style={{ ...styles.statusBadge, ...getStatusBadge(cust.status) }}>
                        {cust.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ ...styles.td, textAlign: 'center', color: colors.textSecondary }}>
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div style={styles.modalOverlay}>
          <div
            style={{
              ...styles.modalCard,
              backgroundColor: colors.cardBg,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          >
            <h3>Add New Customer</h3>
            <form onSubmit={handleAddCustomer} style={styles.form}>
              <div>
                <label style={styles.label}>Name *</label>
                <input
                  type="text"
                  required
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                  style={{ ...styles.input, backgroundColor: colors.inputBg, color: colors.textPrimary, borderColor: colors.border }}
                />
              </div>
              <div>
                <label style={styles.label}>Email *</label>
                <input
                  type="email"
                  required
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                  style={{ ...styles.input, backgroundColor: colors.inputBg, color: colors.textPrimary, borderColor: colors.border }}
                />
              </div>
              <div>
                <label style={styles.label}>Phone</label>
                <input
                  type="text"
                  value={newCustomer.phone}
                  onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                  style={{ ...styles.input, backgroundColor: colors.inputBg, color: colors.textPrimary, borderColor: colors.border }}
                />
              </div>
              <div style={styles.modalActions}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  style={{ ...styles.cancelBtn, backgroundColor: isDark ? '#333' : '#e9ecef', color: colors.textPrimary }}
                >
                  Cancel
                </button>
                <button type="submit" style={styles.saveBtn}>
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '24px',
    fontFamily: 'Arial, sans-serif',
    minHeight: '100vh',
    transition: 'background-color 0.3s ease, color 0.3s ease',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  titleContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  backBtn: {
    border: 'none',
    padding: '8px 14px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  addBtn: {
    backgroundColor: '#28a745',
    color: '#ffffff',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  searchCard: {
    padding: '16px',
    borderRadius: '8px',
    border: '1px solid',
    marginBottom: '24px',
  },
  searchInput: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '6px',
    border: '1px solid',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  tableSection: {
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '14px',
  },
  th: {
    padding: '12px',
    borderBottom: '2px solid',
    fontWeight: 'bold',
  },
  td: {
    padding: '12px',
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalCard: {
    padding: '24px',
    borderRadius: '8px',
    width: '100%',
    maxWidth: '400px',
    border: '1px solid',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginTop: '16px',
  },
  label: {
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '4px',
    display: 'block',
  },
  input: {
    width: '100%',
    padding: '8px 12px',
    borderRadius: '4px',
    border: '1px solid',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '12px',
  },
  cancelBtn: {
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  saveBtn: {
    backgroundColor: '#007bff',
    color: '#ffffff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};

export default Customers;