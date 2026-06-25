'use client';

import Link from 'next/link';

export default function Navbar() {

  return (

    <nav>

      <Link href="/dashboard">
        Dashboard
      </Link>

      <Link href="/organizations">
        Organizations
      </Link>

      <Link href="/organizations/create">
        Create Org
      </Link>

    </nav>

  );
}