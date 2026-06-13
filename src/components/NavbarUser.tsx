'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';

export default function NavbarUser() {
  const { data: session, status } = useSession();

  if (status === 'loading') return null;
  if (!session?.user) return null;

  return (
    <>
      <li>
        <Link href="/profile" style={{
          fontWeight: "700",
          color: "var(--nb-black)",
          textDecoration: "none",
          padding: "6px 14px",
          border: "2px solid var(--nb-black)",
          background: "var(--nb-white)",
          boxShadow: "2px 2px 0 var(--nb-black)",
          display: "inline-block",
        }}>
          Profile
        </Link>
      </li>
      <li>
        <button
          onClick={() => signOut({ callbackUrl: '/signIn' })}
          style={{
            fontWeight: "700",
            color: "var(--nb-black)",
            padding: "6px 14px",
            border: "2px solid var(--nb-black)",
            background: "#ff6b6b",
            boxShadow: "2px 2px 0 var(--nb-black)",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Cerrar Sesión
        </button>
      </li>
      {session.user.image && (
        <li>
          <Image
            height={36}
            width={36}
            src={session.user.image}
            alt="Profile"
            style={{
              border: "2px solid var(--nb-black)",
              boxShadow: "2px 2px 0 var(--nb-black)",
              display: "block",
            }}
          />
        </li>
      )}
    </>
  );
}
