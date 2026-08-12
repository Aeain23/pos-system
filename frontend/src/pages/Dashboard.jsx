import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext'; // Import Theme Context

function Dashboard() {
  const navigate = useNavigate();
  const { theme } = useTheme(); // Access current global theme
  const isDark = theme === 'dark';

  // Retrieve logged-in user details (if saved during login)
  const user = JSON.parse(localStorage.getItem('user')) || { email: 'Admin' };

  // Sample static data for summary cards
  const stats = [
    { title: "Today's Sales", value: "$1,240.50", change: "+12%" },
    { title: "Total Orders", value: "48", change: "+5%" },
    { title: "Low Stock Items", value: "5", change: "Requires Attention" },
    { title: "Total Customers", value: "320", change: "+3 New" },
  ];

  // Dynamic Theme Colors
  const colors = {
    bg: isDark ? '#121212' : '#f8f9fa',
    cardBg: isDark ? '#1e1e1e' : '#ffffff',
    textPrimary: isDark ? '#ffffff' : '#212529',
    textSecondary: isDark ? '#a0a0a0' : '#6c757d',
    border: isDark ? '#333333' : '#dee2e6',
    navCardBg: isDark ? '#2a2a2a' : '#f1f3f5',
    shadow: isDark ? '0 2px 4px rgba(0,0,0,0.5)' : '0 2px 4px rgba(0,0,0,0.05)',
  };

  return (
    <div style={{ ...styles.container, backgroundColor: colors.bg, color: colors.textPrimary }}>
      {/* Header */}
      <header style={styles.header}>
        <div>
          <h1 style={{ margin: 0, color: colors.textSecondary, }}>Dashboard</h1>
          <p style={{ color: colors.textSecondary, marginTop: '4px' }}>
            Welcome back, <strong>{user.email}</strong>!
          </p>
        </div>
        <button onClick={() => navigate('/pos')} style={styles.posButton}>
          Open POS
        </button>
      </header>

      {/* Metrics Summary */}
      <section style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div
            key={index}
            style={{
              ...styles.statCard,
              backgroundColor: colors.cardBg,
              boxShadow: colors.shadow,
              border: `1px solid ${colors.border}`,
            }}
          >
            <span style={{ ...styles.statTitle, color: colors.textSecondary }}>{stat.title}</span>
            <h2 style={{ ...styles.statValue, color: colors.textPrimary }}>{stat.value}</h2>
            <span style={styles.statChange}>{stat.change}</span>
          </div>
        ))}
      </section>

      {/* Quick Navigation Shortcuts */}
      <section
        style={{
          ...styles.quickNavSection,
          backgroundColor: colors.cardBg,
          boxShadow: colors.shadow,
          border: `1px solid ${colors.border}`,
        }}
      >
        <h3 style={{ marginTop: 0 }}>Quick Actions</h3>
        <div style={styles.quickNavGrid}>
          <button
            onClick={() => navigate('/products')}
            style={{
              ...styles.navCard,
              backgroundColor: colors.navCardBg,
              color: colors.textPrimary,
              borderColor: colors.border,
            }}
          >
            📦 Manage Products
          </button>
          <button
            onClick={() => navigate('/orders')}
            style={{
              ...styles.navCard,
              backgroundColor: colors.navCardBg,
              color: colors.textPrimary,
              borderColor: colors.border,
            }}
          >
            📋 View Orders
          </button>
          <button
            onClick={() => navigate('/inventory')}
            style={{
              ...styles.navCard,
              backgroundColor: colors.navCardBg,
              color: colors.textPrimary,
              borderColor: colors.border,
            }}
          >
            🏬 Check Inventory
          </button>
          <button
            onClick={() => navigate('/reports')}
            style={{
              ...styles.navCard,
              backgroundColor: colors.navCardBg,
              color: colors.textPrimary,
              borderColor: colors.border,
            }}
          >
            📊 Sales Reports
          </button>
          <button
            onClick={() => navigate('/customers')}
            style={{
              ...styles.navCard,
              backgroundColor: colors.navCardBg,
              color: colors.textPrimary,
              borderColor: colors.border,
            }}
          >
            👥 Customer List
          </button>
          <button
            onClick={() => navigate('/settings')}
            style={{
              ...styles.navCard,
              backgroundColor: colors.navCardBg,
              color: colors.textPrimary,
              borderColor: colors.border,
            }}
          >
            ⚙️ Settings
          </button>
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
    marginBottom: '24px',
  },
  posButton: {
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '32px',
  },
  statCard: {
    padding: '20px',
    borderRadius: '8px',
    transition: 'background-color 0.3s ease',
  },
  statTitle: {
    fontSize: '14px',
  },
  statValue: {
    margin: '8px 0',
    fontSize: '24px',
  },
  statChange: {
    fontSize: '12px',
    color: '#0d6efd',
    fontWeight: 'bold',
  },
  quickNavSection: {
    padding: '20px',
    borderRadius: '8px',
    transition: 'background-color 0.3s ease',
  },
  quickNavGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '12px',
    marginTop: '16px',
  },
  navCard: {
    padding: '16px',
    border: '1px solid',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    textAlign: 'center',
    transition: 'background-color 0.3s ease, border-color 0.3s ease',
  },
};

export default Dashboard;