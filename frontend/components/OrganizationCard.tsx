import { Organization } from '@/types/organization.types';

interface Props {
  organization: Organization;
}

export default function OrganizationCard({ organization }: Props) {
  // Helper to determine badge colors based on the subscription plan
  const getPlanBadgeStyle = (plan: string) => {
    const normalizedPlan = plan?.toLowerCase();
    if (normalizedPlan === 'enterprise') {
      return { backgroundColor: '#f5f3ff', color: '#6d28d9', borderColor: '#ddd6fe' }; // Purple
    }
    if (normalizedPlan === 'premium' || normalizedPlan === 'pro') {
      return { backgroundColor: '#eff6ff', color: '#1d4ed8', borderColor: '#bfdbfe' }; // Blue
    }
    return { backgroundColor: '#f1f5f9', color: '#475569', borderColor: '#cbd5e1' }; // Slate Gray for Free/Basic
  };

  const badgeStyle = getPlanBadgeStyle(organization.plan);

  return (
    <div style={styles.card}>
      <div style={styles.content}>
        {/* Organization Avatar/Icon Placeholder */}
        <div style={styles.avatar}>
          {organization.name ? organization.name.charAt(0).toUpperCase() : 'O'}
        </div>

        {/* Text Information Group */}
        <div style={styles.infoGroup}>
          <h3 style={styles.name}>{organization.name}</h3>
          <p style={styles.metaText}>Workspace ID: {organization.id || 'N/A'}</p>
        </div>
      </div>

      {/* Dynamic Plan Badge */}
      <span
        style={{
          ...styles.badge,
          ...badgeStyle,
        }}
      >
        {organization.plan || 'Free'}
      </span>
    </div>
  );
}

// Reusable Dashboard Grid Card Layout
const styles: {
  [key: string]: React.CSSProperties;
} = {
  card: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.25rem 1.5rem',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    border: '1px solid #e2e8f0', // Slate 200 border
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
    boxSizing: 'border-box',
    width: '100%',
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  avatar: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    backgroundColor: '#f1f5f9', // Light slate avatar background
    color: '#0f172a', // Dark slate text
    fontWeight: '600',
    fontSize: '1.1rem',
    border: '1px solid #e2e8f0',
  },
  infoGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  name: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#0f172a', // Slate 900
    margin: 0,
    letterSpacing: '-0.01em',
  },
  metaText: {
    fontSize: '0.75rem',
    color: '#94a3b8', // Slate 400
    margin: 0,
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px', // Fully rounded capsule look
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'capitalize',
    border: '1px solid',
  },
};