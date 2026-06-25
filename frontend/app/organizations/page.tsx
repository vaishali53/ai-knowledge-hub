'use client';

import OrganizationForm
from '@/components/OrganizationForm';

import ProtectedRoute
from '@/components/ProtectedRoute';

export default function OrganizationsPage() {

  return (
    <ProtectedRoute>

      <div
        style={{
          padding: '40px',
        }}
      >
        <h1>
          Create Organization
        </h1>

        <OrganizationForm />

      </div>

    </ProtectedRoute>
  );
}