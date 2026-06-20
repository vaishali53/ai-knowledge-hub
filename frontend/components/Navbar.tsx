'use client';

import { logout }
from '@/lib/auth';

export default function Navbar() {

  return (
    <button
      onClick={logout}
    >
      Logout
    </button>
  );
}