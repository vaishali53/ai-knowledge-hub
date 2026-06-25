'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div style={styles.dashboardShell}>
        {/* Modern Sidebar Navigation Shell Placeholder */}
        <aside style={styles.sidebar}>
          <div style={styles.logoArea}>
            <span style={styles.logoIcon}>🧠</span>
            <span style={styles.logoText}>KnowledgeHub</span>
          </div>
          <nav style={styles.navMenu}>
            <Link href="/dashboard" style={{ ...styles.navLink, ...styles.navLinkActive }}>
              Dashboard
            </Link>
            <Link href="/organizations" style={styles.navLink}>
              Organizations
            </Link>
            <Link href="/settings" style={styles.navLink}>
              Settings
            </Link>
          </nav>
        </aside>

        {/* Main Workspace Frame */}
        <main style={styles.mainContent}>
          {/* Header Strip */}
          <header style={styles.header}>
            <div>
              <h1 style={styles.title}>AI Knowledge Hub Dashboard</h1>
              <p style={styles.subtitle}>Manage your collaborative tools, integrations, and company workspaces.</p>
            </div>
          </header>

          {/* Action and Metric Grid */}
          <div style={styles.grid}>
            {/* Call To Action Card for Organizations */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={styles.iconWrapper}>🏢</div>
                <h2 style={styles.cardTitle}>Workspaces & Teams</h2>
              </div>
              <p style={styles.cardDescription}>
                Create and configure structural environments to group your internal systems, repositories, and documentation engines.
              </p>
              <Link href="/organizations" style={styles.primaryButton}>
                Create Organization
              </Link>
            </div>

            {/* Feature Placeholder Card */}
            <div style={{ ...styles.card, ...styles.disabledCard }}>
              <div style={styles.cardHeader}>
                <div style={styles.iconWrapper}>⚡</div>
                <h2 style={styles.cardTitle}>Knowledge Base Agents</h2>
              </div>
              <p style={styles.cardDescription}>
                Train private, secure localized AI chat models against parsed organizational documents and database schemas.
              </p>
              <span style={styles.badge}>Coming Soon</span>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

// Enterprise Dashboard Application Theme
const styles: {
  [key: string]: React.CSSProperties;
} = {
  dashboardShell: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f8fafc', // Modern Slate Gray Canvas
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  sidebar: {
    width: '260px',
    backgroundColor: '#ffffff',
    borderRight: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem',
    boxSizing: 'border-box',
  },
  logoArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '2.5rem',
    padding: '0.5rem',
  },
  logoIcon: {
    fontSize: '1.5rem',
  },
  logoText: {
    fontWeight: '700',
    fontSize: '1.15rem',
    color: '#0f172a',
    letterSpacing: '-0.025em',
  },
  navMenu: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
  },
  navLink: {
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    color: '#64748b', // Slate 500
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'background-color 0.15s, color 0.15s',
  },
  navLinkActive: {
    backgroundColor: '#f1f5f9', // Active Highlight Tab
    color: '#2563eb', // Brand Royal Blue
  },
  mainContent: {
    flex: 1,
    padding: '2.5rem 3rem',
    boxSizing: 'border-box',
    overflowY: 'auto',
  },
  header: {
    marginBottom: '2.5rem',
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: '1.5rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#0f172a', // Slate 900
    margin: '0 0 0.5rem 0',
    letterSpacing: '-0.025em',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#64748b', // Slate 500
    margin: 0,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
    boxSizing: 'border-box',
  },
  disabledCard: {
    backgroundColor: '#fafafa',
    opacity: 0.85,
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1rem',
  },
  iconWrapper: {
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    backgroundColor: '#eff6ff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '1.25rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#0f172a',
    margin: 0,
  },
  cardDescription: {
    fontSize: '0.9rem',
    color: '#64748b',
    lineHeight: '1.5',
    margin: '0 0 2rem 0',
    flex: 1,
  },
  primaryButton: {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.95rem',
    textDecoration: 'none',
    textAlign: 'center',
    transition: 'background-color 0.15s',
  },
  badge: {
    alignSelf: 'flex-start',
    padding: '0.25rem 0.625rem',
    backgroundColor: '#f1f5f9',
    color: '#475569',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: '600',
    border: '1px solid #cbd5e1',
  },
};