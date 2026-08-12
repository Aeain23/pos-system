import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const sampleReports = [
  { id: 'REP-101', date: '2026-08-10', category: 'Beverages', salesCount: 145, revenue: 435.00, status: 'Completed' },
  { id: 'REP-102', date: '2026-08-11', category: 'Snacks', salesCount: 89, revenue: 267.50, status: 'Completed' },
  { id: 'REP-103', date: '2026-08-11', category: 'Electronics', salesCount: 12, revenue: 1200.00, status: 'Completed' },
  { id: 'REP-104', date: '2026-08-12', category: 'Groceries', salesCount: 210, revenue: 840.25, status: 'Completed' },
  { id: 'REP-105', date: '2026-08-12', category: 'Beverages', salesCount: 5, revenue: 15.00, status: 'Refunded' },
];

function Reports() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [reportType, setReportType] = useState('sales');
  const [dateFilter, setDateFilter] = useState('7days');

  // Dynamic theme palette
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

  const totalRevenue = sampleReports.reduce((acc, curr) => acc + (curr.status === 'Completed' ? curr.revenue : 0), 0);
  const totalTransactions = sampleReports.reduce((acc, curr) => acc + curr.salesCount, 0);

  const handleExportCSV = () => {
    alert('Exporting report data to CSV...');
  };

  return (
    <div style={{ ...styles.container, backgroundColor: colors.bg, color: colors.textPrimary }}>
      {/* Header Bar */}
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
          <h1 style={{ margin: 0, fontSize: '24px' }}>Reports & Analytics</h1>
        </div>

        <button onClick={handleExportCSV} style={styles.exportBtn}>
          📥 Export CSV
        </button>
      </header>

      {/* Filter Controls Bar */}
      <section
        style={{
          ...styles.filterCard,
          backgroundColor: colors.cardBg,
          borderColor: colors.border,
          boxShadow: colors.shadow,
        }}
      >
        <div style={styles.filterGroup}>
          <label style={{ ...styles.label, color: colors.textSecondary }}>Report Type:</label>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            style={{
              ...styles.select,
              backgroundColor: colors.inputBg,
              color: colors.textPrimary,
              borderColor: colors.border,
            }}
          >
            <option value="sales">Sales Summary</option>
            <option value="inventory">Inventory Valuation</option>
            <option value="orders">Orders History</option>
            <option value="customers">Customer Insights</option>
          </select>
        </div>

        <div style={styles.filterGroup}>
          <label style={{ ...styles.label, color: colors.textSecondary }}>Time Range:</label>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            style={{
              ...styles.select,
              backgroundColor: colors.inputBg,
              color: colors.textPrimary,
              borderColor: colors.border,
            }}
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="thisMonth">This Month</option>
          </select>
        </div>
      </section>

      {/* Overview Stat Cards */}
      <section style={styles.statsGrid}>
        <div style={{ ...styles.statCard, backgroundColor: colors.cardBg, borderColor: colors.border, boxShadow: colors.shadow }}>
          <span style={{ color: colors.textSecondary, fontSize: '13px' }}>Total Revenue</span>
          <h2 style={{ margin: '8px 0 0', fontSize: '22px' }}>${totalRevenue.toFixed(2)}</h2>
        </div>
        <div style={{ ...styles.statCard, backgroundColor: colors.cardBg, borderColor: colors.border, boxShadow: colors.shadow }}>
          <span style={{ color: colors.textSecondary, fontSize: '13px' }}>Total Items Sold</span>
          <h2 style={{ margin: '8px 0 0', fontSize: '22px' }}>{totalTransactions}</h2>
        </div>
        <div style={{ ...styles.statCard, backgroundColor: colors.cardBg, borderColor: colors.border, boxShadow: colors.shadow }}>
          <span style={{ color: colors.textSecondary, fontSize: '13px' }}>Average Order Value</span>
          <h2 style={{ margin: '8px 0 0', fontSize: '22px' }}>${(totalRevenue / sampleReports.length).toFixed(2)}</h2>
        </div>
      </section>

      {/* Reports Table Section */}
      <section
        style={{
          ...styles.tableSection,
          backgroundColor: colors.cardBg,
          borderColor: colors.border,
          boxShadow: colors.shadow,
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: '16px' }}>Detailed Breakdowns</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ ...styles.table, borderColor: colors.border }}>
            <thead>
              <tr style={{ backgroundColor: colors.tableHeaderBg }}>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Report ID</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Date</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Category</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Sales Count</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Revenue</th>
                <th style={{ ...styles.th, color: colors.textPrimary, borderColor: colors.border }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {sampleReports.map((item) => (
                <tr key={item.id} style={{ borderBottom: `1px solid ${colors.border}` }}>
                  <td style={styles.td}>{item.id}</td>
                  <td style={styles.td}>{item.date}</td>
                  <td style={styles.td}>{item.category}</td>
                  <td style={styles.td}>{item.salesCount}</td>
                  <td style={styles.td}>${item.revenue.toFixed(2)}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor: item.status === 'Completed' ? '#28a74522' : '#dc354522',
                        color: item.status === 'Completed' ? '#28a745' : '#dc3545',
                      }}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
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
  exportBtn: {
    backgroundColor: '#007bff',
    color: '#ffffff',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  filterCard: {
    display: 'flex',
    gap: '24px',
    padding: '16px 20px',
    borderRadius: '8px',
    border: '1px solid',
    marginBottom: '24px',
    flexWrap: 'wrap',
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
  },
  select: {
    padding: '8px 12px',
    borderRadius: '4px',
    border: '1px solid',
    outline: 'none',
    fontSize: '14px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
  },
  statCard: {
    padding: '18px',
    borderRadius: '8px',
    border: '1px solid',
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
};

export default Reports;