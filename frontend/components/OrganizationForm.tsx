'use client';

import { useState } from 'react';
import { createOrganization } from '@/services/organization.service';

export default function OrganizationForm() {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback(null);

    try {
      const result = await createOrganization(name);
      console.log(result);

      setFeedback({
        type: 'success',
        message: 'Organization created successfully!',
      });
      setName(''); // Clear the input on success
    } catch (error) {
      console.error(error);
      setFeedback({
        type: 'error',
        message: 'Organization creation failed. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>New Organization</h1>
          <p style={styles.subtitle}>Set up a collaborative workspace for your team</p>
        </div>

        {feedback && (
          <div
            style={{
              ...styles.banner,
              ...(feedback.type === 'success' ? styles.bannerSuccess : styles.bannerError),
            }}
          >
            {feedback.message}
          </div>
        )}

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Organization Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Acme Corporation"
              style={styles.input}
              disabled={isLoading}
              required
            />
          </div>

          <div style={styles.buttonGroup}>
            <button
              type="submit"
              disabled={isLoading}
              style={{
                ...styles.button,
                ...(isLoading ? styles.buttonDisabled : {}),
              }}
            >
              {isLoading ? 'Creating...' : 'Create Workspace'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Global Dashboard / Settings Card Style Sheet
const styles: {
  [key: string]: React.CSSProperties;
} = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8fafc', // Matches Login/Signup backdrop
    fontFamily: 'system-ui, -apple-system, sans-serif',
    padding: '1.5rem',
  },
  card: {
    width: '100%',
    maxWidth: '480px', // Slightly wider for business setup configurations
    padding: '2.5rem 2.5rem',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 10px 15px -3px rgba(0, 0, 0, 0.05)',
    border: '1px solid #e2e8f0',
    boxSizing: 'border-box',
  },
  header: {
    marginBottom: '2rem',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 0.375rem 0',
    letterSpacing: '-0.025em',
  },
  subtitle: {
    fontSize: '0.875rem',
    color: '#64748b',
    margin: 0,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#334155',
  },
  input: {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
    color: '#0f172a',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.15s ease-in-out',
  },
  banner: {
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    fontSize: '0.875rem',
    marginBottom: '1.5rem',
    fontWeight: '500',
    border: '1px solid',
  },
  bannerSuccess: {
    backgroundColor: '#f0fdf4', // Soft Emerald Green
    borderColor: '#bbf7d0',
    color: '#15803d',
  },
  bannerError: {
    backgroundColor: '#fef2f2', // Soft Red
    borderColor: '#fee2e2',
    color: '#b91c1c',
  },
  buttonGroup: {
    marginTop: '0.5rem',
  },
  button: {
    width: '100%',
    padding: '0.75rem 1rem',
    backgroundColor: '#2563eb', // Standardized Primary Brand Blue
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease-in-out',
  },
  buttonDisabled: {
    backgroundColor: '#93c5fd',
    cursor: 'not-allowed',
  },
};